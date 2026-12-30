<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { tools, categories, getToolById, SITE } from './data/tools.js'
import { getGuideBySlug } from './data/guides.js'
import { getStateById } from './data/states.js'
import { getRoute, setMeta, injectFaqSchema } from './router.js'
import ToolPage from './components/ToolPage.vue'
import GuidePage from './components/GuidePage.vue'
import StateGuidePage from './components/StateGuidePage.vue'
import HomePage from './components/HomePage.vue'
import StaticPage from './components/StaticPage.vue'
import AdSlot from './components/AdSlot.vue'

const route = ref(getRoute())

function navigate() {
  route.value = getRoute()
  window.scrollTo(0, 0)
}

onMounted(() => {
  window.addEventListener('hashchange', navigate)
})

const currentTool = computed(() => {
  if (route.value.startsWith('/tool/')) {
    return getToolById(route.value.replace('/tool/', ''))
  }
  return null
})

const currentGuide = computed(() => {
  if (route.value.startsWith('/guide/')) {
    return getGuideBySlug(route.value.replace('/guide/', ''))
  }
  return null
})

const currentState = computed(() => {
  if (route.value.startsWith('/refinance/')) {
    return getStateById(route.value.replace('/refinance/', ''))
  }
  return null
})

const isStatic = computed(() =>
  ['/privacy', '/terms', '/about', '/contact'].includes(route.value)
)

watch(
  [route, currentTool, currentGuide, currentState],
  () => {
    if (currentTool.value) {
      setMeta(currentTool.value, 'tool')
      injectFaqSchema(currentTool.value.faq)
    } else if (currentGuide.value) {
      setMeta(currentGuide.value, 'guide')
      injectFaqSchema(currentGuide.value.faq)
    } else if (currentState.value) {
      const s = currentState.value
      setMeta(
        {
          title: `Refinance Your Mortgage in ${s.name}: Rates & Calculator`,
          description:
            `Learn about mortgage refinancing in ${s.name}, typical rates, ${s.propertyTaxLabel}, and hot markets like ${s.hotspots.slice(0, 3).join(', ')}. Use a free calculator to compare your new payment.`,
          keywords: [
            `refinance ${s.name}`,
            `mortgage refinance ${s.name}`,
            `refinance rates ${s.name}`,
            `${s.name} refinance calculator`
          ]
        },
        'state'
      )
      injectFaqSchema(null)
    } else {
      setMeta(null)
      injectFaqSchema(null)
    }
  },
  { immediate: true }
)
</script>

<template>
  <div>
    <header class="site-header">
      <div class="container inner">
        <a href="#/" class="logo"><span class="dot"></span>{{ SITE.name }}</a>
        <nav>
          <a href="#/" class="nav-link">Tools</a>
          <a href="#/about" class="nav-link">About</a>
          <a href="#/contact" class="nav-link">Contact</a>
        </nav>
      </div>
    </header>

    <main>
      <HomePage v-if="route.value === '/' || route.value === ''" :tools="tools" :categories="categories" />
      <ToolPage v-else-if="currentTool" :tool="currentTool" />
      <GuidePage v-else-if="currentGuide" :guide="currentGuide" />
      <StateGuidePage v-else-if="currentState" :state="currentState" />
      <StaticPage v-else-if="isStatic" :page="route.value.replace('/', '')" />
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
                <a :href="'#/tool/' + t.id">{{ t.name }}</a>
              </li>
            </ul>
          </div>
          <div class="col">
            <h4>Company</h4>
            <ul>
              <li><a href="#/about">About</a></li>
              <li><a href="#/contact">Contact</a></li>
              <li><a href="#/privacy">Privacy Policy</a></li>
              <li><a href="#/terms">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div class="disclaimer">
          All tools run 100% in your browser — your data never leaves your device. Results are for informational
          purposes only and not financial, medical or legal advice. © {{ new Date().getFullYear() }} {{ SITE.name }}.
        </div>
      </div>
    </footer>
  </div>
</template>
