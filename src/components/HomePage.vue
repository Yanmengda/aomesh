<script setup>
import AdSlot from './AdSlot.vue'
import { guides } from '../data/guides.js'
import { states } from '../data/states.js'

defineProps({
  tools: { type: Array, required: true },
  categories: { type: Array, required: true }
})
</script>

<template>
  <div>
    <section class="hero container">
      <h1>Free Online Tools &amp; Calculators</h1>
      <p>
        Loan, interest, profit, BMI and tax calculators, plus a QR code generator, invoice generator and more.
        Fast, accurate and 100% private — everything runs in your browser.
      </p>
      <AdSlot />
    </section>

    <section class="container">
      <div class="tool-grid">
        <a v-for="t in tools" :key="t.id" :href="'#/tool/' + t.id" class="tool-card">
          <span class="icon">{{ t.icon }}</span>
          <h3>{{ t.name }}</h3>
          <p>{{ t.headline }}</p>
          <span class="cat">{{ t.category }}</span>
        </a>
      </div>
    </section>

    <section class="container static-page">
      <h2>Popular guides</h2>
      <ul>
        <li v-for="g in guides" :key="g.id">
          <a :href="'#/guide/' + g.slug">{{ g.h1 }}</a>
        </li>
      </ul>
    </section>

    <section class="container static-page">
      <h2>Refinance by state</h2>
      <ul>
        <li v-for="s in states" :key="s.id">
          <a :href="'#/refinance/' + s.id">Refinance a mortgage in {{ s.name }}</a>
        </li>
      </ul>
    </section>

    <section class="container static-page">
      <h2>Why use {{ 'UToolkit' }}?</h2>
      <p>
        Unlike most tool sites, we never upload your data to a server. Every calculator and generator runs
        client-side in your own browser, which means:
      </p>
      <ul>
        <li><strong>Private by design</strong> — your numbers and files never leave your device.</li>
        <li><strong>Instant</strong> — no waiting for a server to respond.</li>
        <li><strong>No signup, no tricks</strong> — every tool is free and unlimited.</li>
      </ul>
    </section>
  </div>
</template>
