<script setup>
import { tools, categories, SITE } from './data/tools.js'
import ToolPage from './components/ToolPage.vue'
import GuidePage from './components/GuidePage.vue'
import StateGuidePage from './components/StateGuidePage.vue'
import HomePage from './components/HomePage.vue'
import StaticPage from './components/StaticPage.vue'

const { page } = defineProps({ page: {type:Object, required:true} })
const {tool:currentTool,guide:currentGuide,state:currentState,name:isStatic}=page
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
