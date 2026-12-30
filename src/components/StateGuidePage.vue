<script setup>
import { computed, defineAsyncComponent } from 'vue'
import AdSlot from './AdSlot.vue'
import { currency } from '../utils.js'

const props = defineProps({ state: { type: Object, required: true } })

const LoanCalculator = defineAsyncComponent(() => import('./tools/LoanCalculator.vue'))

const title = computed(() => `Refinance Your Mortgage in ${props.state.name}: Rates & Calculator`)
const description = computed(
  () =>
    `Learn about mortgage refinancing in ${props.state.name}, typical rates, ${props.state.propertyTaxLabel}, and hot markets like ${props.state.hotspots.slice(0, 3).join(', ')}. Use a free calculator to compare your new payment.`
)
</script>

<template>
  <div class="container tool-page">
    <nav class="breadcrumb">
      <a href="#/">Home</a> &rsaquo; Refinance &rsaquo; {{ state.name }}
    </nav>

    <h1>Refinance Your Mortgage in {{ state.name }}</h1>
    <p class="lead">
      Thinking about refinancing your home loan in {{ state.name }}? Here's what to know about the
      {{ state.name }} market, typical costs, and how to tell whether refinancing makes sense for you.
    </p>

    <article class="panel">
      <section style="margin-bottom:20px">
        <h2 style="font-size:1.25rem;margin:0 0 8px">The {{ state.name }} refinance market</h2>
        <p style="color:#334155">{{ state.marketNote }}</p>
      </section>

      <section style="margin-bottom:20px">
        <h2 style="font-size:1.25rem;margin:0 0 8px">Home prices &amp; property taxes</h2>
        <p style="color:#334155">
          The median home price in {{ state.name }} is around
          <strong>{{ currency(state.medianHomePrice, 0) }}</strong
          >, and the state is known for {{ state.propertyTaxLabel }}. Because property tax is a major
          part of the monthly bill, many {{ state.name }} homeowners refinance to lower their mortgage
          payment and offset these costs.
        </p>
        <p style="color:#334155">
          Popular markets for refinancing include
          <strong>{{ state.hotspots.join(', ') }}</strong
          >.
        </p>
      </section>

      <section style="margin-bottom:20px">
        <h2 style="font-size:1.25rem;margin:0 0 8px">Refinance rates &amp; costs</h2>
        <p style="color:#334155">{{ state.rateContext }}</p>
      </section>

      <section>
        <h2 style="font-size:1.25rem;margin:0 0 8px">How to decide if refinancing pays off</h2>
        <p style="color:#334155">
          The key is the break-even point: divide your closing costs (typically 2–5% of the loan) by
          your monthly savings. If you plan to stay in your {{ state.name }} home beyond that point,
          refinancing is likely worth it. Use the calculator below to model your new loan.
        </p>
      </section>
    </article>

    <LoanCalculator />

    <AdSlot />

    <section class="faq">
      <h2>Frequently Asked Questions About Refinancing in {{ state.name }}</h2>
      <details class="faq-item">
        <summary>When should I refinance my mortgage in {{ state.name }}?</summary>
        <p>
          Generally when you can lower your rate by 0.5–1% or more and plan to stay in your
          {{ state.name }} home past the break-even point. Homeowners with significant equity often
          also refinance to drop PMI or access cash.
        </p>
      </details>
      <details class="faq-item">
        <summary>What are typical closing costs in {{ state.name }}?</summary>
        <p>
          Closing costs usually run 2–5% of the loan amount, covering appraisal, title, origination
          and recording fees. On higher-priced {{ state.name }} homes, the percentage can be lower
          while the dollar amount is still large.
        </p>
      </details>
      <details class="faq-item">
        <summary>Is a cash-out refinance common in {{ state.name }}?</summary>
        <p>
          Yes — especially in markets like {{ state.hotspots.slice(0, 2).join(' and ') }}, where rising
          home values have built equity. Cash-out refinances are often used for renovations or debt
          consolidation.
        </p>
      </details>
    </section>
  </div>
</template>
