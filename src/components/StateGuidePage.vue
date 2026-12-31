<script setup>
import { ref, computed, defineAsyncComponent } from 'vue'
import AdSlot from './AdSlot.vue'
import { currency } from '../utils.js'

const props = defineProps({ state: { type: Object, required: true } })

const LoanCalculator = defineAsyncComponent(() => import('./tools/LoanCalculator.vue'))

const fees = ref(3000)
const saving = ref(125)
const months = computed(() => {
  if (![fees.value,saving.value].every(Number.isFinite) || fees.value < 0 || saving.value <= 0) return null
  const n = Math.ceil(Math.round(fees.value * 100) / Math.round(saving.value * 100))
  return Number.isSafeInteger(n) ? n : null
})
</script>

<template>
  <div class="container tool-page">
    <nav class="breadcrumb">
      <a href="/">Home</a> &rsaquo; Refinance &rsaquo; {{ state.name }}
    </nav>

    <h1>Refinance Your Mortgage in {{ state.name }}</h1>
    <p class="lead">Compare a proposed loan with your existing mortgage in {{ state.name }}. Bring your own lender quote. This calculator does not provide current rates or appraisals.</p>
    <article class="panel">
      <h2>Build a {{ state.name }} example</h2>
      <p>For practice, try a hypothetical home value of {{ currency(state.medianHomePrice) }} with 20% equity. Enter {{ currency(state.medianHomePrice * 0.8) }} as the loan amount. This is an example, not a market median.</p>
      <p>For a property in {{ state.hotspots.join(', ') }} or elsewhere in {{ state.name }}, replace that amount with your actual payoff balance plus any fees rolled into the new loan.</p>
      <h2>Compare like with like</h2>
      <p>Compare principal and interest on both loans. Check local property tax and insurance separately. A longer term can reduce the payment while increasing total interest.</p>
      <h2>When would the savings cover the fees?</h2>
      <p>Divide upfront costs by monthly savings. For example, $3,000 divided by $125 gives 24 months. With zero or negative savings, there is no payment-based break-even. Compare balances at your planned move date, too.</p>
      <div class="field-row">
        <div class="field"><label for="fees">Upfront fees paid in cash ($)</label><input id="fees" type="number" min="0" step="0.01" v-model.number="fees"></div>
        <div class="field"><label for="saving">Old payment minus new payment ($/month)</label><input id="saving" type="number" step="0.01" v-model.number="saving"></div>
      </div>
      <p aria-live="polite" v-if="months !== null"><strong>{{ months }} months</strong> to recover cash fees through payment savings. Exclude financed fees here if they are already in the new payment.</p>
      <p v-else>Enter nonnegative fees and positive savings. Without savings there is no payment-based break-even.</p>
      <a href="https://www.consumerfinance.gov/owning-a-home/loan-estimate/">Review the CFPB loan estimate guide</a>
    </article>
    <LoanCalculator />
    <AdSlot />
  </div>
</template>
