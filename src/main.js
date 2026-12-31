import { createApp } from 'vue'
import App from './App.vue'
import { routes } from './router.js'
import './style.css'

// Full document navigation preserves native browser history, including back/forward.
const legacy = location.hash.slice(1).replace(/\/+$/, '')
const path = location.pathname.replace(/\/+$/, '') || '/'
if (path === '/' && legacy && routes.has(legacy)) {
  location.replace(legacy + location.search)
} else if (routes.has(path)) {
  createApp(App, {page:routes.get(path)}).mount('#app')
}
