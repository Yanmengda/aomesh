// 极简 hash 路由 + SEO meta 管理（纯静态部署友好）
import { SITE } from './data/tools.js'

export function getRoute() {
  const hash = window.location.hash.replace(/^#/, '') || '/'
  return hash.replace(/\/+$/, '') || '/'
}

export function setMeta(item, kind = 'tool') {
  const head = document.head
  const set = (sel, attrs) => {
    let el = head.querySelector(sel)
    if (!el) {
      el = document.createElement(sel.startsWith('meta') ? 'meta' : 'link')
      head.appendChild(el)
    }
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v))
  }

  if (item) {
    const url = kind === 'guide' ? '/' + item.slug : kind === 'state' ? '/refinance/' + item.id : item.path
    document.title = item.title
    set('meta[name="description"]', { name: 'description', content: item.description })
    set('link[rel="canonical"]', { rel: 'canonical', href: SITE.domain + url })
    set('meta[property="og:title"]', { property: 'og:title', content: item.title })
    set('meta[property="og:description"]', { property: 'og:description', content: item.description })
    if (item.keywords) {
      set('meta[name="keywords"]', { name: 'keywords', content: item.keywords.join(', ') })
    }
  } else {
    document.title = `Free Online Tools — Calculators, Generators & Converters | ${SITE.name}`
  }
}

let _injectFaq = null
export function injectFaqSchema(faq) {
  const head = document.head
  if (_injectFaq) head.removeChild(_injectFaq)
  if (!faq || !faq.length) return
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  }
  const s = document.createElement('script')
  s.type = 'application/ld+json'
  s.textContent = JSON.stringify(schema)
  head.appendChild(s)
  _injectFaq = s
}
