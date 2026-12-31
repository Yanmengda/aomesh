<script setup>
import RelatedLinks from './RelatedLinks.vue'
import { ref, computed, watch, defineAsyncComponent } from 'vue'
import limits from './countyLimits.js'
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
const county = ref('')
const units = ref(1)
const amount = ref('')
const byArea = computed(() => new Map(limits[props.state.abbr].flatMap(row =>
  row[8].map(name => [name, row])
)))
const names = computed(() => [...byArea.value.keys()].sort())
const selected = computed(() => byArea.value.get(county.value))
const money = n => '$' + n.toLocaleString('en-US')
const groups = computed(() => {
  const grouped = new Map()
  for (const name of names.value) {
    const limit = byArea.value.get(name)[4]
    if (!grouped.has(limit)) grouped.set(limit, [])
    grouped.get(limit).push(name)
  }
  return [...grouped.entries()].sort((a,b) => a[0]-b[0])
})
function comparison(limit) {
  const cents = Math.round(amount.value * 100)
  if (!Number.isSafeInteger(cents) || cents <= 0) return 'Enter a positive loan balance to compare.'
  const diff = cents - limit * 100
  if (diff === 0) return 'Exactly at the limit'
  return currency(Math.abs(diff) / 100) + (diff > 0 ? ' above' : ' below')
}
watch(() => props.state.id, () => {
  county.value = ''
  amount.value = ''
  units.value = 1
  fees.value = 3000
  saving.value = 125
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
      <h2>{{ state.name }} conforming loan limits by county</h2>
      <p v-if="groups.length === 1">In 2027, the one-unit limit is <strong>{{ money(groups[0][0]) }}</strong> across all {{ names.length }} areas in {{ state.name }}.</p>
      <p v-else>In 2027, the one-unit limit ranges from <strong>{{ money(groups[0][0]) }}</strong> in {{ groups[0][1][0] }} to <strong>{{ money(groups.at(-1)[0]) }}</strong> in {{ groups.at(-1)[1][0] }}. Check the property's location below.</p>
      <div class="field">
        <label for="county">County or equivalent area in {{ state.name }}</label>
        <select id="county" v-model="county">
          <option value="">Choose one of {{ names.length }} areas</option>
          <option v-for="name in names" :key="name" :value="name">{{ name }}</option>
        </select>
      </div>
      <div class="field-row">
        <div class="field"><label for="units">Housing units</label>
          <select id="units" v-model.number="units"><option v-for="n in 4" :key="n" :value="n">{{ n }}</option></select>
        </div>
        <div class="field"><label for="proposed">New loan amount ($, optional)</label>
          <input type="number" id="proposed" min="0.01" step="0.01" placeholder="e.g. 850000" v-model.number="amount">
        </div>
      </div>
      <div aria-live="polite">
        <div v-if="selected" class="limits">
          <div v-for="(year,i) in [2026,2027]" :key="year">
            {{ year }} · {{ units }}-unit limit
            <strong>{{ money(selected[4*i + units - 1]) }}</strong>
            <span v-if="amount !== ''">{{ comparison(selected[4*i + units - 1]) }}</span>
          </div>
        </div>
      </div>
      <p>Use the proposed new principal, including financed fees, rather than the home value. The year is when Fannie Mae or Freddie Mac acquires the mortgage. Ask your lender which year applies. This comparison checks only the amount and does not determine approval.</p>
      <details>
        <summary>View all {{ state.name }} one-unit limits for 2027</summary>
        <p v-for="[limit, areas] in groups" :key="limit"><strong>{{ money(limit) }}</strong> · {{ areas.join(' · ') }}</p>
      </details>
      <p>Source · <a href="https://www.fhfa.gov/data/conforming-loan-limit">FHFA county loan limits for 2026 and 2027</a></p>
    </article>
    <article class="panel">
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
    <RelatedLinks tool-id="loan-calculator" state-page />
  </div>
</template>

<style scoped>
.limits { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr)); gap:12px }
.limits div { padding:16px; background:#eff6ff; border-radius:10px; color:#17365a; overflow-wrap:anywhere }
.limits strong { display:block; font-size:1.35rem }
summary { cursor:pointer; color:var(--c-primary); font-weight:600 }
.field { min-width:0 }
.panel p, details { margin:12px 0 }
</style>
