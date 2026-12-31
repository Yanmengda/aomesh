<script setup>
import { ref } from 'vue'
import { parseNum } from '../../utils.js'

const pct = ref(20)
const base = ref(150)
const a = ref(50)
const b = ref(200)
</script>

<template>
  <div class="panel">
    <div class="field-row">
      <div class="field">
        <label>Percent (%)</label>
        <input v-model.number="pct" type="number" />
      </div>
      <div class="field">
        <label>Of number</label>
        <input v-model.number="base" type="number" />
      </div>
    </div>

    <div v-if="Number.isFinite(pct) && Number.isFinite(base)" class="result-box">
      <div>{{ pct }}% of {{ base }} =</div>
      <div class="big">{{ ((parseNum(pct) / 100) * parseNum(base)).toFixed(2) }}</div>
    </div>

    <hr style="margin:20px 0;border:none;border-top:1px solid var(--c-border)" />

    <div class="field-row">
      <div class="field">
        <label>Value A</label>
        <input v-model.number="a" type="number" />
      </div>
      <div class="field">
        <label>Value B</label>
        <input v-model.number="b" type="number" />
      </div>
    </div>

    <div v-if="Number.isFinite(a) && Number.isFinite(b)" class="result-box">
      <table>
        <tr>
          <td>{{ a }} is what % of {{ b }}?</td>
          <td>{{ b ? ((parseNum(a) / parseNum(b)) * 100).toFixed(2) + '%' : '—' }}</td>
        </tr>
        <tr>
          <td>Change from {{ a }} to {{ b }}</td>
          <td>{{ a ? (((parseNum(b) - parseNum(a)) / Math.abs(parseNum(a))) * 100).toFixed(2) + '%' : '—' }}</td>
        </tr>
      </table>
      <p v-if="a === 0 || b === 0">A dash means the calculation would divide by zero.</p>
    </div>
  </div>
</template>
