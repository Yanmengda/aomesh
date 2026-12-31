import { build,loadEnv } from 'vite'
import { readFile,writeFile,mkdir,rm } from 'node:fs/promises'
import { dirname } from 'node:path'
import { pages } from './src/router.js'
import { SITE } from './src/data/tools.js'

const env=loadEnv('production',process.cwd())
const client=env.VITE_ADSENSE_CLIENT
if(client && !/^ca-pub-\d{16}$/.test(client)) throw Error('Invalid publisher ID')
if(env.VITE_ADSENSE_SLOT && (!client || !/^\d{10}$/.test(env.VITE_ADSENSE_SLOT))) throw Error('Invalid ad configuration')
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function head(p){
  const url=SITE.domain+p.path
  const meta=[
    '<title>'+esc(p.title)+'</title>',
    '<link rel="canonical" href="'+esc(url)+'">',
    '<meta name="description" content="'+esc(p.description)+'">',
    '<meta name="twitter:card" content="summary">'
  ]
  if(p.keywords?.length)meta.push('<meta name="keywords" content="'+esc(p.keywords.join(', '))+'">')
  if(client)meta.push('<meta name="google-adsense-account" content="'+client+'">')
  for(const [k,v] of Object.entries({title:p.title,description:p.description,url,type:p.guide?'article':'website',site_name:SITE.name}))
    meta.push('<meta property="og:'+k+'" content="'+esc(v)+'">')
  const graph=[{'@type':'WebPage',url,name:p.title,description:p.description}]
  if(p.path==='/')for(const type of ['Organization','WebSite'])graph.push({'@type':type,name:SITE.name,url})
  if(p.faq?.length)graph.push({'@type':'FAQPage',mainEntity:p.faq.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))})
  meta.push('<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')+'</script>')
  return meta.join('\n')
}
await build()
await build({build:{ssr:'src/render.js',outDir:'.ssg',copyPublicDir:false,rollupOptions:{output:{entryFileNames:'render.mjs'}}}})
const {render}=await import('./.ssg/render.mjs')
const template=await readFile('dist/index.html','utf8')
const urls=[]
for(const page of pages){
  if(!/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(page.path)||!page.title||!page.description)throw Error(page.path)
  const body=await render(page)
  const html=template.replace('<!--page-head-->',()=>head(page)).replace('<div id="app"></div>',()=>'<div id="app">'+body+'</div>')
  if(!html.includes('<h1')||!html.includes('rel="canonical"')||html.includes('href="#/'))throw Error('Invalid output '+page.path)
  const file='dist'+(page.path==='/'?'/index':page.path)+'.html'
  await mkdir(dirname(file),{recursive:true})
  await writeFile(file,html)
  urls.push('  <url><loc>'+SITE.domain+page.path+'</loc></url>')
}
await writeFile('dist/sitemap.xml',['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',...urls,'</urlset>',''].join('\n'))
await writeFile('dist/404.html','<!doctype html><html lang="en"><title>Page not found | UToolkit</title><meta name="robots" content="noindex"><h1>Page not found</h1><a href="/">Browse tools</a></html>')
await rm('.ssg',{recursive:true,force:true})
console.log('Generated '+pages.length+' pages')
