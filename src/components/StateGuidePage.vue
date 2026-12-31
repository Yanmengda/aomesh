<script setup>
import { computed, defineAsyncComponent } from 'vue'
import AdSlot from './AdSlot.vue'
import { currency } from '../utils.js'

const props = defineProps({ state: { type: Object, required: true } })

const LoanCalculator = defineAsyncComponent(() => import('./tools/LoanCalculator.vue'))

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
      <p>For practice, try a hypothetical home value of {{ currency(state.medianHomePrice, 0) }} with 20% equity. Enter {{ currency(state.medianHomePrice * 0.8, 0) }} as the loan amount. This is an example, not a market median.</p>
      <p>For a property in {{ state.hotspots.join(', ') }} or elsewhere in {{ state.name }}, replace that amount with your actual payoff balance plus any fees rolled into the new loan.</p>
      <h2>Compare like with like</h2>
      <p>Compare principal and interest on both loans. Check local property tax and insurance separately. A longer term can reduce the payment while increasing total interest.</p>
      <h2>When would the savings cover the fees?</h2>
      <p>Divide upfront costs by monthly savings. For example, $3,000 divided by $125 gives 24 months. With zero or negative savings, there is no payment-based break-even. Compare balances at your planned move date, too.</p>
      <a href="https://www.consumerfinance.gov/owning-a-home/loan-estimate/">Review the CFPB loan estimate guide</a>
    </article>
    <LoanCalculator />
    <AdSlot />
  </div>
</template>
