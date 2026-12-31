<script setup>
import { computed } from 'vue'
import { guides } from '../data/guides.js'
import { getToolById } from '../data/tools.js'
import { states } from '../data/states.js'

const props = defineProps({
  toolId: {type: String, required: true},
  currentGuide: String,
  statePage: Boolean
})

const companions = {
  'loan-calculator': ['interest-calculator','date-calculator'],
  'interest-calculator': ['loan-calculator','percentage-calculator'],
  'profit-calculator': ['discount-calculator','invoice-generator'],
  'date-calculator': ['invoice-generator','loan-calculator'],
  'tax-estimator': ['invoice-generator','discount-calculator'],
  'invoice-generator': ['tax-estimator','date-calculator','qr-code-generator'],
  'qr-code-generator': ['invoice-generator'],
  'percentage-calculator': ['discount-calculator','profit-calculator'],
  'discount-calculator': ['percentage-calculator','tax-estimator','profit-calculator']
}
const relatedTools = computed(() => {
  const ids = props.statePage ? ['loan-calculator'] : [...(companions[props.toolId] || [])]
  if (props.currentGuide) ids.unshift(props.toolId)
  return ids.map(getToolById).filter(Boolean)
})
const readings = computed(() => guides.filter(g => {
  if (props.statePage) return ['is-refinancing-my-mortgage-worth-it','what-is-an-amortization-schedule','should-i-pay-off-my-mortgage-early'].includes(g.slug)
  return g.toolId === props.toolId && g.slug !== props.currentGuide
}))
const directory = computed(() => !props.statePage && props.toolId === 'loan-calculator' &&
  (!props.currentGuide || props.currentGuide === 'is-refinancing-my-mortgage-worth-it'))
const alphabetical = [...states].sort((a,b) => a.name.localeCompare(b.name,'en'))
</script>

<template>
  <nav class="panel related" aria-label="Related tools and guides">
    <section v-if="relatedTools.length">
      <h2>{{ currentGuide || statePage ? 'Open a standalone tool' : 'Related tools' }}</h2>
      <ul>
        <li v-for="t in relatedTools" :key="t.id"><a :href="'/tool/'+t.id">{{ t.id === 'tax-estimator' ? 'Sales Tax & Federal Income Tax Calculator' : t.name }}</a></li>
      </ul>
    </section>
    <section v-if="readings.length">
      <h2>{{ statePage ? 'Refinancing guides' : 'Related guides' }}</h2>
      <ul>
        <li v-for="g in readings" :key="g.slug"><a :href="'/guide/'+g.slug">{{ g.h1 }}</a></li>
      </ul>
    </section>
    <details v-if="directory">
      <summary>Check refinance costs and county loan limits by state</summary>
      <ul class="states">
        <li v-for="s in alphabetical" :key="s.id"><a :href="'/refinance/'+s.id">{{ s.name }}</a></li>
      </ul>
    </details>
  </nav>
</template>

<style scoped>
.related { display:grid; gap:20px; margin-top:24px }
h2,summary { font-size:1.1rem; margin:0; font-weight:650 }
ul { list-style:none; padding:0; margin:6px 0 0 }
a { display:inline-block; padding:6px 0; line-height:1.4; text-decoration:underline; text-underline-offset:3px }
summary { color:var(--c-primary); cursor:pointer }
.states { display:grid; grid-template-columns:repeat(auto-fit,minmax(140px,1fr)); gap:0 12px }
</style>
