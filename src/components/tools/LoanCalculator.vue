<script setup>
import { ref, computed } from 'vue'
import { currency, parseNum } from '../../utils.js'

const amount = ref(200000)
const rate = ref(6.5)
const term = ref(30)
const unit = ref('years')
const examples = [
  ['Home · 30 years', 200000, 6.5, 360],
  ['Auto · 60 months', 20000, 6, 60],
  ['Auto · 48 months', 20000, 6, 48],
  ['0% · 12 months', 1200, 0, 12]
]
function loadExample([, principal, percent, months]) {
  amount.value = principal
  rate.value = percent
  unit.value = months === 360 ? 'years' : 'months'
  term.value = unit.value === 'years' ? months / 12 : months
}
function changeUnit(event) {
  const next = event.target.value
  if (Number.isFinite(term.value) && next !== unit.value) {
    term.value = next === 'years' ? term.value / 12 : Number((term.value * 12).toFixed(10))
  }
  unit.value = next
}
const showSchedule = ref(false)

const result = computed(() => {
  const P = parseNum(amount.value)
  const r = parseNum(rate.value) / 100 / 12
  const raw = term.value * (unit.value === 'years' ? 12 : 1)
  const n = Math.round(raw)
  if (![amount.value,rate.value,term.value].every(Number.isFinite) || P <= 0 || r < 0 || n < 1 || n > 600 || Math.abs(raw - n) > 1e-8) return null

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
    <div class="examples" aria-label="Loan examples" role="group">
      <strong>Try an example</strong>
      <button type="button" v-for="example in examples" :key="example[0]" @click="loadExample(example)">{{ example[0] }}</button>
    </div>
    <div class="field-row">
      <div class="field">
        <label for="loan-principal">Loan amount ($)</label>
        <input id="loan-principal" v-model.number="amount" type="number" min="0" step="0.01" />
      </div>
      <div class="field">
        <label for="loan-rate">Annual interest rate (%)</label>
        <input id="loan-rate" v-model.number="rate" type="number" min="0" step="any" />
      </div>
    </div>
    <div class="field-row">
      <div class="field">
        <label for="loan-term">Loan term ({{ unit }})</label>
        <input id="loan-term" v-model.number="term" type="number" min="0" :max="unit === 'years' ? 50 : 600" step="any" />
      </div>
      <div class="field">
        <label for="loan-unit">Term unit</label>
        <select id="loan-unit" :value="unit" @change="changeUnit">
          <option value="years">Years</option>
          <option value="months">Months</option>
        </select>
      </div>
    </div>
    <p class="note">Fixed rate, equal end-of-month payments. Excludes taxes, insurance and fees.</p>
    <p v-if="!result" role="status">Enter a positive amount, a nonnegative rate and a term of 1–600 whole months.</p>
    <div v-if="result" class="result-box" aria-live="polite">
      <div>Monthly principal and interest</div>
      <div class="big">{{ currency(result.monthly) }}</div>
      <table>
        <tr><td>First payment · interest</td><td>{{ currency(result.P * result.r) }}</td></tr>
        <tr><td>First payment · principal</td><td>{{ currency(result.monthly - result.P * result.r) }}</td></tr>
        <tr><td>Number of payments</td><td>{{ result.payments }}</td></tr>
        <tr><td>Total repayment</td><td>{{ currency(result.total) }}</td></tr>
        <tr><td>Total interest paid</td><td>{{ currency(result.interest) }}</td></tr>
      </table>
    </div>

    <p class="note" v-if="result">Totals use unrounded payments. Displayed amounts round independently to cents.</p>
    <button v-if="result" class="btn secondary" style="margin-top:12px" @click="showSchedule = !showSchedule">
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
        First 12 payments, selected later milestones and the final payment. At 0% the entire payment goes to principal.
      </p>
    </div>
  </div>
</template>

<style scoped>
.examples {display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:18px}
.examples button {cursor:pointer;padding:9px 11px;background:#eff6ff;color:#17479a;border:1px solid #bdd4fa;border-radius:8px;font:inherit;font-size:.9rem}
.examples button:hover {background:#dbeafe}
.note {font-size:.9rem;color:#475569;margin:12px 0}
.field {min-width:0}
.result-box {overflow-wrap:anywhere}
.result-box table th {white-space:nowrap}
</style>
