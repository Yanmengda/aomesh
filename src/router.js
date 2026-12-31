import { tools, SITE } from './data/tools.js'
import { guides } from './data/guides.js'
import { states } from './data/states.js'

const info = {
  privacy: ['Privacy Policy', 'How UToolkit handles calculator inputs, hosting logs, external links, advertising and privacy questions.'],
  terms: ['Terms of Service', 'Read the conditions for using UToolkit, including limitations of estimates and acceptable use.'],
  about: ['About UToolkit', 'Learn why UToolkit makes free calculators and generators that run directly in your browser.'],
  contact: ['Contact Us', 'Report a calculation error, request a tool or send feedback to the UToolkit project.']
}

export const pages = [
  { path: '/', title: 'Free Online Tools — Calculators, Generators & Converters | UToolkit', description: SITE.tagline },
  ...tools.map(t => ({ ...t, path: '/tool/' + t.id, tool:t })),
  ...guides.map(g => ({ ...g, path: '/guide/' + g.slug, guide:g })),
  ...states.map(state => ({
    path: '/refinance/' + state.id, state,
    title: state.name + ' Mortgage Refinance Calculator | UToolkit',
    description: 'Compare payments and estimate break-even time for a mortgage refinance in '+state.name+'. Use your own loan terms and local cost estimates.',
    keywords: [state.name+' mortgage refinance',state.name+' refinance calculator']
  })),
  ...Object.entries(info).map(([name,[title,description]]) => ({
    path:'/'+name, name, title:title+' | UToolkit', description
  }))
]
export const routes = new Map(pages.map(page=>[page.path,page]))
if (routes.size !== pages.length) throw Error('Duplicate page path')
