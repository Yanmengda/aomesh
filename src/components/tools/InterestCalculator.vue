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
  if (P <= 0 || t <= 0 || n <= 0) return null

  // 复利 + 定期追加
  const rn = r / n
  const periods = n * t
  let future = P
  if (c > 0) {
    future = P * Math.pow(1 + rn, periods) + c * ((Math.pow(1 + rn, periods) - 1) / rn)
  } else {
    future = P * Math.pow(1 + rn, periods)
  }
  const interest = future - P - (c > 0 ? c * periods : 0)
  return { future, interest, contributions: c > 0 ? c * periods : 0 }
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

    <div v-if="result" class="result-box">
      <div>Future value</div>
      <div class="big">{{ currency(result.future) }}</div>
      <table>
        <tr><td>Total contributions</td><td>{{ currency(result.contributions) }}</td></tr>
        <tr><td>Total interest earned</td><td>{{ currency(result.interest) }}</td></tr>
      </table>
    </div>
  </div>
</template>
