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
// Amounts use integer cents. Percentages use hundredths of a percent.
const item = ref(24)
const packing = ref(4)
const flat = ref(0.50)
const feeRate = ref(5)
const target = ref(30)
const coupon = ref(5)
const quote = computed(() => {
  const raw = [item.value, packing.value, flat.value, feeRate.value, target.value, coupon.value]
  if (!raw.every(x => Number.isFinite(x) && x >= 0 && x <= 1000000 &&
        Math.abs(x * 100 - Math.round(x * 100)) < 0.000001))
    return { error: 'Fill in all fields with nonnegative numbers up to 1,000,000. Use at most two decimal places.' }
  const [unit, other, fee, rate, goal, off] = raw.map(x => BigInt(Math.round(x * 100)))
  const costs = unit + other + fee
  const share = 10000n - rate - goal
  if (share <= 0n) return { error: 'The fee rate and target margin must add up to less than 100%.' }
  if (!costs) return { error: 'Enter at least one positive dollar cost to calculate a selling price.' }
  const charge = price => (price * rate + 5000n) / 10000n
  let price = (costs * 10000n + share - 1n) / share
  // A platform fee rounded up to the next cent can erase a small margin.
  while ((price - costs - charge(price)) * 10000n < price * goal) price++
  function breakdown(value) {
    const commission = charge(value)
    const profit = value - costs - commission
    return { price: Number(value)/100, fee: Number(commission)/100,
      profit: Number(profit)/100, margin: (100*Number(profit)/Number(value)).toFixed(2),
      meets: profit * 10000n >= value * goal }
  }
  return { base: breakdown(price), sale: off < price ? breakdown(price - off) : null,
    list: Number(price + off)/100 }
})
function checkPrice() {
  if (!quote.value.base) return
  cost.value = item.value
  revenue.value = quote.value.base.price
  extraCosts.value = Number((packing.value + flat.value + quote.value.base.fee).toFixed(2))
}
</script>

<template>
  <div class="panel">
    <div class="field-row">
      <div class="field">
        <label for="cost">Cost price ($)</label>
        <input id="cost" v-model.number="cost" type="number" min="0" step="0.01" />
      </div>
      <div class="field">
        <label for="revenue">Sell price / revenue ($)</label>
        <input id="revenue" v-model.number="revenue" type="number" min="0" step="0.01" />
      </div>
    </div>
    <div class="field">
      <label for="extraCosts">Additional costs ($, optional — fees, shipping, etc.)</label>
      <input id="extraCosts" v-model.number="extraCosts" type="number" min="0" step="0.01" />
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
  <section class="panel pricing">
    <h2>Find a selling price for your target margin</h2>
    <p>Use a separate set of costs below. Include packing and shipping in other costs. Enter each fee only once.</p>
    <div class="field-row">
      <div class="field"><label for="price-item">Product cost ($)</label><input id="price-item" type="number" step="0.01" min="0" v-model.number="item" /></div>
      <div class="field"><label for="price-packing">Other costs per order ($)</label><input id="price-packing" type="number" step="0.01" min="0" v-model.number="packing" /></div>
      <div class="field"><label for="price-flat">Fixed fee per sale ($)</label><input id="price-flat" type="number" step="0.01" min="0" v-model.number="flat" /></div>
      <div class="field"><label for="price-feeRate">Fee on sale price (%)</label><input id="price-feeRate" type="number" step="0.01" min="0" v-model.number="feeRate" /></div>
      <div class="field"><label for="price-target">Target margin (%)</label><input id="price-target" type="number" step="0.01" min="0" v-model.number="target" /></div>
      <div class="field"><label for="price-coupon">Coupon to test ($)</label><input id="price-coupon" type="number" step="0.01" min="0" v-model.number="coupon" /></div>
    </div>
    <div aria-live="polite" class="result-box">
      <p v-if="quote.error">{{ quote.error }}</p>
      <template v-else>
        <div>Suggested selling price before any coupon</div>
        <div class="big">{{ currency(quote.base.price) }}</div>
        <table>
          <thead><tr><th scope="col">Per order</th><th scope="col">Full price</th><th scope="col">With coupon</th></tr></thead>
          <tbody>
            <tr v-for="row in [['price','Revenue'],['fee','% fee in $'],['profit','Profit'],['margin','Margin']]" :key="row[0]">
              <th scope="row">{{ row[1] }}</th>
              <td v-for="key in ['base','sale']" :key="key">{{ !quote[key] ? '—' : row[0] === 'margin' ? quote[key].margin + '%' : currency(quote[key][row[0]]) }}</td>
            </tr>
          </tbody>
        </table>
        <p v-if="!quote.sale">Use a coupon smaller than the suggested price to see a positive sale price.</p>
        <p v-else-if="coupon > 0">{{ quote.sale.meets ? 'The sale meets your target.' : 'The sale falls below your target.' }}</p>
        <p v-if="coupon > 0">To receive {{ currency(quote.base.price) }} after a {{ currency(coupon) }} coupon, list at <strong>{{ currency(quote.list) }}</strong>.</p>
      </template>
    </div>
    <p>The price covers dollar costs divided by the share left after fees and margin. We round the price up and raise it if rounding the percentage fee to cents would miss the target. Profit covers only the costs entered.</p>
    <a v-if="quote.base" href="#cost" @click="checkPrice">Copy full-price figures to the calculator above</a>
  </section>
</template>
<style scoped>
.pricing p {margin:12px 0}
.pricing .field {min-width:0}
.pricing .result-box {overflow-wrap:anywhere}
.pricing th,.pricing td {text-align:right;font-size:0.9rem;padding:8px 3px}
.pricing th:first-child {text-align:left}
.pricing table {table-layout:fixed}
#cost {scroll-margin-top:130px}
@media(max-width:480px){.pricing .result-box{padding:12px}.pricing{padding:16px}}
</style>
