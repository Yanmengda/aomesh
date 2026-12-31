<script setup>
import { ref, computed } from 'vue'

const mode = ref('difference')
const startDate = ref('2026-01-01')
const endDate = ref('2026-12-31')
const baseDate = ref('2026-01-01')
const addDays = ref(30)
const addUnit = ref('days')

const result = computed(() => {
  if (mode.value === 'difference') {
    const s = new Date(startDate.value)
    const e = new Date(endDate.value)
    if (isNaN(s) || isNaN(e)) return null
    const ms = Math.abs(e - s)
    const days = Math.round(ms / 86400000)
    const weeks = (days / 7).toFixed(1)
    const months = (days / 30.44).toFixed(1)
    const years = (days / 365.25).toFixed(2)
    return { label: 'Difference', value: `${days} days`, detail: `${weeks} weeks · ${months} months · ${years} years` }
  } else {
    const b = new Date(baseDate.value)
    if (isNaN(b)) return null
    const n = addDays.value
    if (!Number.isSafeInteger(n)) return null
    const unit = addUnit.value
    const d = new Date(b)
    if (unit === 'days' || unit === 'weeks') {
      d.setUTCDate(d.getUTCDate() + n * (unit === 'weeks' ? 7 : 1))
    } else {
      const month = b.getUTCMonth() + n * (unit === 'years' ? 12 : 1)
      d.setUTCMonth(month + 1, 0)
      d.setUTCDate(Math.min(b.getUTCDate(), d.getUTCDate()))
    }
    if (!Number.isFinite(+d) || d.getUTCFullYear() < 1 || d.getUTCFullYear() > 9999) return null
    return {
      label: 'Result date',
      value: d.toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
      detail: `Adding ${n} ${unit}`
    }
  }
})
</script>

<template>
  <div class="panel">
    <div class="field">
      <label>Mode</label>
      <select v-model="mode">
        <option value="difference">Days between two dates</option>
        <option value="add">Add / subtract time</option>
      </select>
    </div>

    <template v-if="mode === 'difference'">
      <div class="field-row">
        <div class="field">
          <label>Start date</label>
          <input v-model="startDate" type="date" />
        </div>
        <div class="field">
          <label>End date</label>
          <input v-model="endDate" type="date" />
        </div>
      </div>
    </template>

    <template v-else>
      <div class="field">
        <label>Base date</label>
        <input v-model="baseDate" type="date" />
      </div>
      <div class="field-row">
        <div class="field">
          <label>Amount</label>
          <input v-model.number="addDays" type="number" step="1" />
        </div>
        <div class="field">
          <label>Unit</label>
          <select v-model="addUnit">
            <option value="days">Days</option>
            <option value="weeks">Weeks</option>
            <option value="months">Months</option>
            <option value="years">Years</option>
          </select>
        </div>
      </div>
    </template>

    <p v-if="mode === 'add'">Use whole numbers. If the target month is shorter, the date moves to its last day.</p>
    <p v-if="!result" role="status">Check dates and use whole units within years 1–9999.</p>
    <div v-if="result" class="result-box">
      <div>{{ result.label }}</div>
      <div class="big" style="font-size:1.5rem">{{ result.value }}</div>
      <table><tr><td></td><td>{{ result.detail }}</td></tr></table>
    </div>
  </div>
</template>
