<script setup>
import { ref, computed } from 'vue'
import { currency, parseNum } from '../../utils.js'

const mode = ref('add')
const price = ref(100)
const rate = ref(8.25)

// income tax 简易估算（2026 美国单身边际税率档位，仅供参考）
const income = ref(75000)
const filingStatus = ref('single')

const brackets = {
  single: [
    { up: 12400, rate: 0.10 },
    { up: 50400, rate: 0.12 },
    { up: 105700, rate: 0.22 },
    { up: 201775, rate: 0.24 },
    { up: 256225, rate: 0.32 },
    { up: 640600, rate: 0.35 },
    { up: Infinity, rate: 0.37 }
  ],
  married: [
    { up: 24800, rate: 0.10 },
    { up: 100800, rate: 0.12 },
    { up: 211400, rate: 0.22 },
    { up: 403550, rate: 0.24 },
    { up: 512450, rate: 0.32 },
    { up: 768700, rate: 0.35 },
    { up: Infinity, rate: 0.37 }
  ]
}

const salesResult = computed(() => {
  const p = parseNum(price.value)
  const r = parseNum(rate.value) / 100
  if (![price.value, rate.value].every(Number.isFinite) || p < 0 || r < 0) return null
  if (mode.value === 'add') {
    const tax = p * r
    return { tax, total: p + tax }
  } else if (mode.value === 'reverse') {
    if (1 + r <= 0) return null
    const preTax = p / (1 + r)
    const tax = p - preTax
    return { tax, total: p, preTax }
  }
  return null
})

const incomeResult = computed(() => {
  if (!Number.isFinite(income.value) || income.value < 0) return null
  const inc = parseNum(income.value)
  const bs = brackets[filingStatus.value]
  const standardDeduction = filingStatus.value === 'single' ? 16100 : 32200
  let taxable = Math.max(0, inc - standardDeduction)
  let tax = 0
  let prev = 0
  for (const b of bs) {
    if (taxable <= 0) break
    const amount = Math.min(taxable, b.up - prev)
    tax += amount * b.rate
    taxable -= amount
    prev = b.up
  }
  const effective = inc > 0 ? (tax / inc) * 100 : 0
  return { tax, taxable: Math.max(0, inc - standardDeduction), effective, standardDeduction }
})
</script>

<template>
  <div class="panel">
    <div class="field">
      <label>Mode</label>
      <select v-model="mode">
        <option value="add">Sales tax — add to price</option>
        <option value="reverse">Sales tax — reverse (price before tax)</option>
        <option value="income">Income tax estimate (US)</option>
      </select>
    </div>

    <template v-if="mode === 'add' || mode === 'reverse'">
      <div class="field-row">
        <div class="field">
          <label>{{ mode === 'add' ? 'Price ($)' : 'Total price with tax ($)' }}</label>
          <input v-model.number="price" type="number" min="0" step="0.01" />
        </div>
        <div class="field">
          <label>Sales tax rate (%)</label>
          <input v-model.number="rate" type="number" min="0" step="0.01" />
        </div>
      </div>
      <div v-if="salesResult" class="result-box">
        <div>Sales tax</div>
        <div class="big">{{ currency(salesResult.tax) }}</div>
        <table>
          <tr v-if="mode === 'add'"><td>Total (with tax)</td><td>{{ currency(salesResult.total) }}</td></tr>
          <tr v-else><td>Price before tax</td><td>{{ currency(salesResult.preTax) }}</td></tr>
        </table>
      </div>
    </template>

    <template v-else>
      <div class="field-row">
        <div class="field">
          <label>Ordinary income before the standard deduction ($)</label>
          <input v-model.number="income" type="number" min="0" step="1000" />
        </div>
        <div class="field">
          <label>Filing status</label>
          <select v-model="filingStatus">
            <option value="single">Single</option>
            <option value="married">Married filing jointly</option>
          </select>
        </div>
      </div>
      <div v-if="incomeResult" class="result-box">
        <div>Estimated federal tax</div>
        <div class="big">{{ currency(incomeResult.tax) }}</div>
        <table>
          <tr><td>Standard deduction</td><td>{{ currency(incomeResult.standardDeduction) }}</td></tr>
          <tr><td>Taxable income</td><td>{{ currency(incomeResult.taxable) }}</td></tr>
          <tr><td>Effective tax rate</td><td>{{ incomeResult.effective.toFixed(1) }}%</td></tr>
        </table>
        <p style="font-size:0.8rem;color:var(--c-text-muted);margin-top:8px">
          Tax year 2026 · <a href="https://www.irs.gov/newsroom/working-families-tax-cuts-individuals-and-workers">IRS brackets and standard deductions</a>. Based on ordinary income only. Excludes credits, extra deductions, capital gains rates, AMT, state and payroll taxes. This estimate may differ from filing tables.
        </p>
      </div>
    </template>
    <p v-if="mode === 'income' ? !incomeResult : !salesResult" role="status">Enter nonnegative numbers in all fields.</p>
  </div>
</template>
