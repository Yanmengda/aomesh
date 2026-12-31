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
        Your tool inputs stay in your browser. No account required.
      </p>
      <AdSlot />
    </section>

    <section class="container">
      <div class="tool-grid">
        <a v-for="t in tools" :key="t.id" :href="'/tool/' + t.id" class="tool-card">
          <span class="icon">{{ t.icon }}</span>
          <h3>{{ t.name }}</h3>
          <p>{{ t.headline }}</p>
          <span class="cat">{{ t.category }}</span>
        </a>
      </div>
    </section>

    <section class="container static-page">
      <h2>How-to guides</h2>
      <ul>
        <li v-for="g in guides" :key="g.id">
          <a :href="'/guide/' + g.slug">{{ g.h1 }}</a>
        </li>
      </ul>
    </section>

    <section class="container static-page">
      <h2>Refinance calculators and county loan limits by state</h2>
      <ul>
        <li v-for="s in states" :key="s.id">
          <a :href="'/refinance/' + s.id">Refinance a mortgage in {{ s.name }}</a>
        </li>
      </ul>
    </section>

    <section class="container static-page">
      <h2>Why use {{ 'UToolkit' }}?</h2>
      <p>
        Your calculations, QR codes and PDFs are generated locally. You can use every tool without allowing analytics.
        See <a href="/privacy">how optional analytics works</a> or change your choice in Cookie settings.
      </p>
    </section>
  </div>
</template>
