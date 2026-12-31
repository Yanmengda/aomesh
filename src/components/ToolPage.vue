<script setup>
import RelatedLinks from './RelatedLinks.vue'
import { computed, defineAsyncComponent } from 'vue'
import AdSlot from './AdSlot.vue'

const props = defineProps({ tool: { type: Object, required: true } })

// 工具组件按需异步加载 —— 每个工具及内部重依赖（jsPDF/qrcode）各自成为独立 chunk
const componentMap = {
  'loan-calculator': () => import('./tools/LoanCalculator.vue'),
  'interest-calculator': () => import('./tools/InterestCalculator.vue'),
  'profit-calculator': () => import('./tools/ProfitCalculator.vue'),
  'date-calculator': () => import('./tools/DateCalculator.vue'),
  'bmi-calculator': () => import('./tools/BmiCalculator.vue'),
  'tax-estimator': () => import('./tools/TaxEstimator.vue'),
  'qr-code-generator': () => import('./tools/QrCodeGenerator.vue'),
  'invoice-generator': () => import('./tools/InvoiceGenerator.vue'),
  'percentage-calculator': () => import('./tools/PercentageCalculator.vue'),
  'discount-calculator': () => import('./tools/DiscountCalculator.vue')
}

const activeComponent = computed(() => {
  const loader = componentMap[props.tool.id]
  return loader ? defineAsyncComponent(loader) : null
})
</script>

<template>
  <div class="container tool-page">
    <nav class="breadcrumb">
      <a href="/">Home</a> &rsaquo; {{ tool.category }} &rsaquo; {{ tool.name }}
    </nav>

    <h1>{{ tool.headline }}</h1>
    <p class="lead">{{ tool.description }}</p>

    <component :is="activeComponent" />

    <AdSlot />

    <section class="faq">
      <h2>Frequently Asked Questions</h2>
      <details v-for="(f, i) in tool.faq" :key="i" class="faq-item">
        <summary>{{ f.q }}</summary>
        <p>{{ f.a }}</p>
      </details>
    </section>
    <RelatedLinks :tool-id="tool.id" />
  </div>
</template>
