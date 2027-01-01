<script setup>
import { computed, ref } from 'vue'
import { currency } from '../utils.js'
const props = defineProps({ refinance: Boolean })
const principal = ref(250000), rate = ref(7), term = ref(300)
const newRate = ref(6), newTerm = ref(300), fees = ref(5000), stay = ref(60)
const extra = ref(200)
const valid = (x,max) => Number.isFinite(x) && x >= 0 && x <= max
const months = x => Number.isInteger(x) && x > 0 && x <= 600
function schedule(apr,n,add=0) {
  const r = apr / 1200
  let balance = principal.value, interest = 0, elapsed = 0, atExit = 0
  const payment = r ? balance*r / -Math.expm1(-n*Math.log1p(r)) : balance/n
  while (elapsed < n && balance > 1e-7) {
    const charge = balance*r
    balance = Math.max(0,balance - (payment - charge + add))
    interest += charge
    elapsed++
    if (elapsed <= stay.value) atExit = interest
  }
  return {payment,interest,elapsed,atExit}
}
const cents = x => Math.round(x*100)/100
const result = computed(() => {
  if (!valid(principal.value,1e9) || principal.value < 1 || !valid(rate.value,100) || !months(term.value)) return null
  const old = schedule(rate.value,term.value)
  if (!props.refinance) {
    if (!valid(extra.value,1e9)) return null
    const next = schedule(rate.value,term.value,extra.value)
    return {old,next}
  }
  if (!months(stay.value) || !valid(newRate.value,100) || !months(newTerm.value) || !valid(fees.value,1e9)) return null
  const next = schedule(newRate.value,newTerm.value)
  const saving = cents(old.payment) - cents(next.payment)
  const recovery = saving > 0 ? Math.ceil(Math.round(fees.value*100)/Math.round(saving*100)) : null
  return {old,next,saving,recovery,
    exit:cents(next.atExit+fees.value-old.atExit),
    life:cents(next.interest+fees.value-old.interest)}
})
function difference(n) {
  return n === 0 ? 'Same cost' : currency(Math.abs(n)) + (n > 0 ? ' more' : ' less')
}
</script>
<template>
  <section class="panel mortgage">
    <h2>{{ refinance ? 'Compare two fixed-rate mortgages' : 'Extra principal payment calculator' }}</h2>
    <p>Use the balance you owe today and the number of monthly payments left. Estimates exclude taxes, insurance and escrow.</p>
    <div class="field"><label for="balance">Outstanding principal ($)</label><input id="balance" type="number" min="1" step="0.01" v-model.number="principal"></div>
    <div class="field-row">
      <div class="field"><label for="existing-rate">Current rate (%)</label><input id="existing-rate" type="number" min="0" step="any" v-model.number="rate"></div>
      <div class="field"><label for="remaining">Months left</label><input id="remaining" type="number" min="1" max="600" v-model.number="term"></div>
    </div>
    <div v-if="refinance" class="field-row">
      <div class="field"><label for="offer">New rate (%)</label><input id="offer" type="number" min="0" step="any" v-model.number="newRate"></div>
      <div class="field"><label for="duration">New term (months)</label><input id="duration" type="number" min="1" max="600" v-model.number="newTerm"></div>
      <div class="field"><label for="cash">Upfront cash costs ($)</label><input id="cash" type="number" min="0" step="0.01" v-model.number="fees"></div>
      <div class="field"><label for="stay">Months until sale</label><input id="stay" type="number" min="1" max="600" v-model.number="stay"></div>
    </div>
    <div v-else class="field"><label for="extra">Extra principal each month ($)</label><input id="extra" type="number" min="0" step="0.01" v-model.number="extra"></div>
    <div class="comparison" aria-live="polite">
      <template v-if="result">
        <p>Current monthly principal and interest <strong>{{ currency(result.old.payment) }}</strong></p>
        <template v-if="refinance">
          <p>New monthly principal and interest <strong>{{ currency(result.next.payment) }}</strong></p>
          <p>Cash fee recovery from lower payments
            <strong v-if="fees === 0">No cash fees</strong>
            <strong v-else-if="result.recovery === null">No monthly savings</strong>
            <strong v-else-if="result.recovery > Math.min(term,newTerm)">Beyond the shorter term</strong>
            <strong v-else>{{ result.recovery }} months</strong>
          </p>
          <p>Refinance cost difference at month {{ stay }} <strong>{{ difference(result.exit) }}</strong></p>
          <p>Cost difference if both loans run to maturity <strong>{{ difference(result.life) }}</strong></p>
        </template>
        <template v-else>
          <p>Estimated payments remaining <strong>{{ result.next.elapsed }} months</strong></p>
          <p>Time saved <strong>{{ term-result.next.elapsed }} months</strong></p>
          <p>Interest saved <strong>{{ currency(result.old.interest-result.next.interest) }}</strong></p>
        </template>
      </template>
      <p v-else>Complete all fields. Use whole months from 1 to 600, rates from 0% to 100%, a balance of at least $1 and nonnegative costs. Amounts are limited to $1 billion.</p>
    </div>
    <p v-if="refinance">Both loans start with the same balance. Costs compare accumulated interest plus cash fees, assuming the remaining balance is repaid at sale. Excludes cash out, financed fees and the time value of money. Fee recovery uses payments rounded to cents. <a href="https://myhome.freddiemac.com/refinancing/planning-to-refinance">Freddie Mac refinancing guide</a></p>
    <p v-else>Assumes the extra amount goes to principal from the next payment onward and the regular payment stays fixed. The final payment may be smaller. Check your loan for <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-a-prepayment-penalty-en-1957/">prepayment penalties</a>, which this estimate excludes.</p>
  </section>
</template>
<style scoped>
.mortgage p {margin:12px 0}
.field {min-width:0}
.comparison {padding:6px 16px;background:#eff6ff;color:#193554;border-radius:10px}
.comparison p {display:flex;justify-content:space-between;gap:4px 14px;flex-wrap:wrap}
</style>
