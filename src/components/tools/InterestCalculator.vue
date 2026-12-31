<script setup>
import { ref, computed } from 'vue'
import { currency, parseNum } from '../../utils.js'

const principal = ref(5000)
const rate = ref(7)
const years = ref(30)
const frequency = ref('monthly')
const contribution = ref(200)

const freqMap = { daily: 365, weekly: 52, monthly: 12, quarterly: 4, yearly: 1 }

const result = computed(() => {
  const P = parseNum(principal.value)
  const r = parseNum(rate.value) / 100
  const t = parseNum(years.value)
  const n = freqMap[frequency.value]
  const c = parseNum(contribution.value)
  if (![principal.value, rate.value, years.value, c].every(Number.isFinite) ||
      P < 0 || c < 0 || r < 0 || t <= 0 || !Number.isInteger(t * 12)) return null
  const months = t * 12
  const contributions = months * c
  // Deposits occur at month end regardless of the compounding interval.
  let interest
  if (frequency.value === 'simple') {
    interest = P * r * t + c * r * months * (months - 1) / 24
  } else {
    const logMonth = n * Math.log1p(r / n) / 12
    const growth = Math.expm1(logMonth * months)
    const deposits = logMonth === 0 ? contributions : c * growth / Math.expm1(logMonth)
    interest = Math.max(0, P * growth + deposits - contributions)
  }
  const future = P + contributions + interest
  if (!Number.isFinite(future)) return null
  return { future, interest, contributions }
})
</script>

<template>
  <div class="panel">
    <div class="field-row">
      <div class="field">
        <label>Initial amount ($)</label>
        <input v-model.number="principal" type="number" min="0" step="100" />
      </div>
      <div class="field">
        <label>Annual interest rate (%)</label>
        <input v-model.number="rate" type="number" min="0" step="0.01" />
      </div>
    </div>
    <div class="field-row">
      <div class="field">
        <label>Years to grow</label>
        <input v-model.number="years" type="number" min="1" step="1" />
      </div>
      <div class="field">
        <label>Compounding frequency</label>
        <select v-model="frequency">
          <option value="simple">Simple interest (no compounding)</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="quarterly">Quarterly</option>
          <option value="yearly">Yearly</option>
        </select>
      </div>
    </div>
    <div class="field">
      <label>Monthly contribution ($, optional — e.g. recurring investment)</label>
      <input v-model.number="contribution" type="number" min="0" step="10" />
    </div>

    <p>Deposits arrive at month end. Compound projections use the equivalent monthly rate. Simple interest accrues only on deposited principal.</p>
    <p v-if="!result" role="status">Use nonnegative amounts and rates, and a positive term in whole months expressed in years.</p>
    <div v-if="result" class="result-box">
      <div>Future value</div>
      <div class="big">{{ currency(result.future) }}</div>
      <table>
        <tr><td>Additional deposits</td><td>{{ currency(result.contributions) }}</td></tr>
        <tr><td>Total interest earned</td><td>{{ currency(result.interest) }}</td></tr>
      </table>
    </div>
  </div>
</template>
