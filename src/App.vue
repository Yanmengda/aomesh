<script setup>
import { ref, onMounted } from 'vue'
import { tools, categories, SITE } from './data/tools.js'
import ToolPage from './components/ToolPage.vue'
import GuidePage from './components/GuidePage.vue'
import StateGuidePage from './components/StateGuidePage.vue'
import HomePage from './components/HomePage.vue'
import StaticPage from './components/StaticPage.vue'

const { page } = defineProps({ page: {type:Object, required:true} })
const {tool:currentTool,guide:currentGuide,state:currentState,name:isStatic}=page
const measure = 'G-HJ00B9WXX8'
const preference = 'utk-analytics-v1'
const showChoices = ref(false)
const applied = ref(false)
const settingsButton = ref(null)
let started = false

function readChoice() {
  try {
    const saved = JSON.parse(localStorage.getItem(preference))
    if (saved && saved.until > Date.now() && typeof saved.allow === 'boolean') return saved.allow
  } catch {}
  return null
}

function startAnalytics() {
  if (started || location.hostname !== 'aomesh.com' || navigator.globalPrivacyControl) return
  started = true
  let referrer = ''
  try { referrer = new URL(document.referrer).origin + '/' } catch {}
  window.dataLayer = window.dataLayer || []
  function gtag(){ window.dataLayer.push(arguments) }
  gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
  const fields = {page_location:'https://aomesh.com'+page.path, page_referrer:referrer, page_title:page.title}
  gtag('set', fields)
  gtag('js',new Date())
  gtag('config',measure,{
    ...fields, send_page_view:false,
    allow_google_signals:false,allow_ad_personalization_signals:false,
    cookie_expires:15552000,cookie_update:false
  })
  gtag('event','page_view',{...fields,send_to:measure})
  const script = document.createElement('script')
  script.async = true
  script.referrerPolicy = 'no-referrer'
  script.src = 'https://www.googletagmanager.com/gtag/js?id='+measure
  document.head.appendChild(script)
}
function stopAnalytics() {
  window['ga-disable-'+measure] = true
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim()
    if (name === '_ga' || name === '_ga_HJ00B9WXX8') {
      for(const domain of ['', '; Domain=aomesh.com']) document.cookie=name+'=; Max-Age=0; Path=/'+domain
    }
  }
  if(started) location.reload()
}
function applyChoice(allow) {
  showChoices.value = allow === null && !navigator.globalPrivacyControl
  applied.value = allow === true && !navigator.globalPrivacyControl
  if(applied.value) {
    window['ga-disable-'+measure] = false
    startAnalytics()
  } else stopAnalytics()
}
function openChoices(){ showChoices.value=true; window.scrollTo(0,0) }
function choose(allow) {
  try { localStorage.setItem(preference,JSON.stringify({allow,until:Date.now()+15552000000})) } catch {}
  applyChoice(allow)
  if(settingsButton.value?.matches(':focus')) settingsButton.value.blur()
}
const gpc = ref(false)
onMounted(()=>{
  gpc.value = !!navigator.globalPrivacyControl
  applyChoice(readChoice())
  window.addEventListener('storage', e=>{ if(!e.key || e.key===preference) applyChoice(readChoice()) })
  window.addEventListener('pageshow', e=>{ if(e.persisted) applyChoice(readChoice()) })
})
</script>

<template>
  <div>
    <header class="site-header">
      <div class="container inner">
        <a href="/" class="logo"><span class="dot"></span>{{ SITE.name }}</a>
        <nav>
          <a href="/" class="nav-link">Tools</a>
          <a href="/about" class="nav-link">About</a>
          <a href="/contact" class="nav-link">Contact</a>
        </nav>
      </div>
    </header>
    <aside v-if="showChoices" class="consent" aria-label="Analytics choices" aria-live="polite">
      <div class="container consent-inner">
        <p v-if="gpc">Global Privacy Control is on. Analytics is off. <a href="/privacy">Privacy policy</a></p>
        <p v-else><strong>Optional analytics</strong> · May we use Google Analytics cookies to count visits and see where visitors come from? Tool inputs stay on your device. <a href="/privacy">Privacy policy</a></p>
        <div class="choices">
          <button type="button" @click="choose(false)">{{ gpc ? 'Close' : 'Decline' }}</button>
          <button v-if="!gpc" type="button" @click="choose(true)">Allow analytics</button>
        </div>
      </div>
    </aside>


    <main>
      <HomePage v-if="page.path === '/'" :tools="tools" :categories="categories" />
      <ToolPage v-else-if="currentTool" :tool="currentTool" />
      <GuidePage v-else-if="currentGuide" :guide="currentGuide" />
      <StateGuidePage v-else-if="currentState" :state="currentState" />
      <StaticPage v-else-if="isStatic" :page="isStatic" />
      <HomePage v-else :tools="tools" :categories="categories" />
    </main>

    <footer class="site-footer">
      <div class="container">
        <div class="inner">
          <div class="col">
            <h4>{{ SITE.name }}</h4>
            <p style="margin:0 0 10px">{{ SITE.tagline }}</p>
          </div>
          <div class="col">
            <h4>Popular Tools</h4>
            <ul>
              <li v-for="t in tools.slice(0, 6)" :key="t.id">
                <a :href="'/tool/' + t.id">{{ t.name }}</a>
              </li>
            </ul>
          </div>
          <div class="col">
            <h4>Company</h4>
            <ul>
              <li><a href="/about">About</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms of Service</a></li>
              <li><button ref="settingsButton" type="button" class="analytics-settings" @click="openChoices">Cookie settings<span v-if="applied"> · Analytics on</span></button></li>
            </ul>
          </div>
        </div>
        <div class="disclaimer">
          All tools run 100% in your browser — your tool inputs stay on your device. Results are for informational
          purposes only and not financial, medical or legal advice. © {{ new Date().getFullYear() }} {{ SITE.name }}.
        </div>
      </div>
    </footer>
  </div>
</template>
<style scoped>
.consent{background:#eef4ff;border-bottom:1px solid #c7dafc;color:#1b355a;font-size:14px}
.consent-inner,.choices{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.consent-inner{padding-block:14px;justify-content:space-between}
.consent p{margin:0;flex:1 1 370px;line-height:1.5}
.choices button{background:white;color:#164391;border:1px solid #5380bc;border-radius:8px;padding:10px 14px;font:inherit;font-weight:600;cursor:pointer}
.choices button:hover,.choices button:focus-visible{background:#163e80;color:white}
.analytics-settings{background:none;border:0;color:inherit;text-decoration:underline;font:inherit;cursor:pointer;padding:0}
</style>
