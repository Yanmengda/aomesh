<script setup>
import { ref, computed } from 'vue'
import { currency, parseNum } from '../../utils.js'

const cost = ref(40)
const revenue = ref(100)
const extraCosts = ref(0)

const result = computed(() => {
  const c = parseNum(cost.value)
  const r = parseNum(revenue.value)
  const e = parseNum(extraCosts.value)
  if (![cost.value,revenue.value,e].every(Number.isFinite) || r <= 0 || c < 0 || e < 0) return null

  const grossProfit = r - c
  const netProfit = r - c - e
  const grossMargin = (grossProfit / r) * 100
  const netMargin = (netProfit / r) * 100
  const markup = c > 0 ? ((r - c) / c) * 100 : 0
  return { grossProfit, netProfit, grossMargin, netMargin, markup }
})
</script>

<template>
  <div class="panel">
    <div class="field-row">
      <div class="field">
        <label>Cost price ($)</label>
        <input v-model.number="cost" type="number" min="0" step="0.01" />
      </div>
      <div class="field">
        <label>Sell price / revenue ($)</label>
        <input v-model.number="revenue" type="number" min="0" step="0.01" />
      </div>
    </div>
    <div class="field">
      <label>Additional costs ($, optional — fees, shipping, etc.)</label>
      <input v-model.number="extraCosts" type="number" min="0" step="0.01" />
    </div>

    <p v-if="!result" role="status">Enter nonnegative costs and positive revenue.</p>
    <div v-if="result" class="result-box">
      <div>Gross profit</div>
      <div class="big">{{ currency(result.grossProfit) }}</div>
      <table>
        <tr><td>Gross margin</td><td>{{ result.grossMargin.toFixed(2) }}%</td></tr>
        <tr><td>Net profit</td><td>{{ currency(result.netProfit) }}</td></tr>
        <tr><td>Net margin</td><td>{{ result.netMargin.toFixed(2) }}%</td></tr>
        <tr><td>Markup</td><td>{{ cost > 0 ? result.markup.toFixed(2) + '%' : 'N/A (zero cost)' }}</td></tr>
      </table>
    </div>
  </div>
</template>
