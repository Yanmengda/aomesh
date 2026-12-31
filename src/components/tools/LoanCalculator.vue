<script setup>
import { ref, computed } from 'vue'
import { currency, parseNum } from '../../utils.js'

const amount = ref(200000)
const rate = ref(6.5)
const years = ref(30)
const showSchedule = ref(false)

const result = computed(() => {
  const P = parseNum(amount.value)
  const r = parseNum(rate.value) / 100 / 12
  const n = parseNum(years.value) * 12
  if (![amount.value,rate.value,years.value].every(Number.isFinite) || P <= 0 || r < 0 || n < 1 || n > 600 || !Number.isInteger(n)) return null

  const monthly = r === 0 ? P / n : P * r / -Math.expm1(-n * Math.log1p(r))
  const total = monthly * n
  if (!Number.isFinite(total)) return null
  const interest = r === 0 ? 0 : Math.max(0, total - P)
  return { monthly, total, interest, payments: n, P, r }
})

// 分期还款表（前 12 期 + 每年里程碑节点，避免渲染全部行）
const schedule = computed(() => {
  if (!result.value || !showSchedule.value) return []
  const { P, r, monthly, payments } = result.value
  const rows = []
  let balance = P
  const yearMarks = new Set([12, 60, 120, 180, 240, 300])
  for (let i = 1; i <= payments; i++) {
    const interestPortion = balance * r
    const principalPortion = monthly - interestPortion
    balance -= principalPortion
    if (balance < 0 || i === payments) balance = 0
    if (i <= 12 || yearMarks.has(i) || i === payments) {
      rows.push({ n: i, payment: monthly, principal: principalPortion, interest: interestPortion, balance })
    }
  }
  return rows
})
</script>

<template>
  <div class="panel">
    <div class="field-row">
      <div class="field">
        <label>Loan amount ($)</label>
        <input v-model.number="amount" type="number" min="0" step="1000" />
      </div>
      <div class="field">
        <label>Annual interest rate (%)</label>
        <input v-model.number="rate" type="number" min="0" step="0.01" />
      </div>
    </div>
    <div class="field">
      <label>Loan term (years)</label>
      <input v-model.number="years" type="number" min="0" max="50" step="any" />
    </div>

    <p v-if="!result" role="status">Enter a positive amount, a nonnegative rate and a term of 1–600 whole months expressed in years.</p>
    <div v-if="result" class="result-box">
      <div>Monthly payment</div>
      <div class="big">{{ currency(result.monthly) }}</div>
      <table>
        <tr><td>Number of payments</td><td>{{ result.payments }}</td></tr>
        <tr><td>Total repayment</td><td>{{ currency(result.total) }}</td></tr>
        <tr><td>Total interest paid</td><td>{{ currency(result.interest) }}</td></tr>
      </table>
    </div>

    <button class="btn secondary" style="margin-top:12px" @click="showSchedule = !showSchedule">
      {{ showSchedule ? 'Hide' : 'Show' }} amortization highlights
    </button>

    <div v-if="showSchedule && schedule.length" class="result-box" style="overflow-x:auto">
      <table>
        <thead>
          <tr>
            <th style="text-align:left">#</th>
            <th style="text-align:right">Payment</th>
            <th style="text-align:right">Principal</th>
            <th style="text-align:right">Interest</th>
            <th style="text-align:right">Balance</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in schedule" :key="row.n">
            <td>{{ row.n }}</td>
            <td>{{ currency(row.payment) }}</td>
            <td>{{ currency(row.principal) }}</td>
            <td>{{ currency(row.interest) }}</td>
            <td>{{ currency(row.balance) }}</td>
          </tr>
        </tbody>
      </table>
      <p style="font-size:0.8rem;color:var(--c-text-muted);margin-top:8px">
        Showing the first 12 payments and yearly milestones (payments 12, 60, 120…). Early payments are mostly interest; principal grows over time.
      </p>
    </div>
  </div>
</template>
