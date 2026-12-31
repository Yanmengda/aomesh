<script setup>
import { ref, computed } from 'vue'
import { currency, parseNum } from '../../utils.js'

const price = ref(80)
const discount = ref(25)
const type = ref('percent')

const result = computed(() => {
  const p = parseNum(price.value)
  const d = parseNum(discount.value)
  if (![price.value,discount.value].every(Number.isFinite) || p < 0 || d < 0) return null
  let discountAmount, finalPrice

  if (type.value === 'percent') {
    discountAmount = p * (d / 100)
  } else if (type.value === 'sale') {
    if (d > p) return null
    discountAmount = p - d
  } else {
    discountAmount = d
  }
  discountAmount = Math.min(p, discountAmount)
  finalPrice = Math.max(0, p - discountAmount)
  const percent = p > 0 ? (discountAmount / p) * 100 : 0
  return { discountAmount, finalPrice, savings: discountAmount, percent }
})
</script>

<template>
  <div class="panel">
    <div class="field-row">
      <div class="field">
        <label>Original price ($)</label>
        <input v-model.number="price" type="number" min="0" step="0.01" />
      </div>
      <div class="field">
        <label>Discount type</label>
        <select v-model="type">
          <option value="percent">Percent off (%)</option>
          <option value="fixed">Fixed amount ($)</option>
          <option value="sale">Known sale price ($)</option>
        </select>
      </div>
    </div>
    <div class="field">
      <label>{{ type === 'percent' ? 'Discount (%)' : type === 'sale' ? 'Sale price ($)' : 'Discount ($)' }}</label>
      <input v-model.number="discount" type="number" min="0" step="0.01" />
    </div>

    <p v-if="result && (type === 'percent' ? discount > 100 : discount > price)">Savings are capped at the original price.</p>
    <p v-if="!result" role="status">Use nonnegative values. Sale price cannot exceed original price.</p>
    <div v-if="result" class="result-box">
      <div>Final price</div>
      <div class="big">{{ currency(result.finalPrice) }}</div>
      <table>
        <tr><td>You save</td><td>{{ currency(result.savings) }}</td></tr>
        <tr><td>Discount</td><td>{{ result.percent.toFixed(2) }}%</td></tr>
      </table>
    </div>
  </div>
</template>
