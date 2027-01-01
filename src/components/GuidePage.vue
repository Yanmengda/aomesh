<script setup>
import MortgageComparison from './MortgageComparison.vue'
import RelatedLinks from './RelatedLinks.vue'
import { computed, defineAsyncComponent } from 'vue'
import { getToolById } from '../data/tools.js'
import AdSlot from './AdSlot.vue'

const props = defineProps({ guide: { type: Object, required: true } })

const componentMap = {
  'percentage-calculator': () => import('./tools/PercentageCalculator.vue'),
  'discount-calculator': () => import('./tools/DiscountCalculator.vue'),
  'loan-calculator': () => import('./tools/LoanCalculator.vue'),
  'interest-calculator': () => import('./tools/InterestCalculator.vue'),
  'profit-calculator': () => import('./tools/ProfitCalculator.vue'),
  'date-calculator': () => import('./tools/DateCalculator.vue'),
  'bmi-calculator': () => import('./tools/BmiCalculator.vue'),
  'tax-estimator': () => import('./tools/TaxEstimator.vue'),
  'invoice-generator': () => import('./tools/InvoiceGenerator.vue'),
  'qr-code-generator': () => import('./tools/QrCodeGenerator.vue')
}

const tool = computed(() => getToolById(props.guide.toolId))
const activeComponent = computed(() => {
  const loader = componentMap[props.guide.toolId]
  return loader ? defineAsyncComponent(loader) : null
})
</script>

<template>
  <div class="container tool-page">
    <nav class="breadcrumb">
      <a href="/">Home</a> &rsaquo; Guides &rsaquo; {{ tool ? tool.name : 'Guide' }}
    </nav>

    <h1>{{ guide.h1 }}</h1>
    <p class="lead">{{ guide.intro }}</p>

    <article class="panel">
      <section v-for="(s, i) in guide.sections" :key="i" style="margin-bottom:20px">
        <h2 style="font-size:1.25rem;margin:0 0 8px">{{ s.h }}</h2>
        <p style="color:#334155">{{ s.p }}</p>
      </section>
    </article>

    <MortgageComparison v-if="guide.id === 'mortgage-refinance'" refinance />
    <MortgageComparison v-else-if="guide.id === 'pay-off-mortgage-early'" />
    <component v-else :is="activeComponent" />

    <AdSlot />

    <section class="faq">
      <h2>Frequently Asked Questions</h2>
      <details v-for="(f, i) in guide.faq" :key="i" class="faq-item">
        <summary>{{ f.q }}</summary>
        <p>{{ f.a }}</p>
      </details>
    </section>
    <RelatedLinks :tool-id="guide.toolId" :current-guide="guide.slug" />
  </div>
</template>
