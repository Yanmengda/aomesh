<script setup>
import { ref, computed } from 'vue'
import { parseNum } from '../../utils.js'

const unit = ref('metric')
const heightCm = ref(175)
const weightKg = ref(70)
const heightFt = ref(5)
const heightIn = ref(9)
const weightLb = ref(154)

const result = computed(() => {
  let bmi
  if (unit.value === 'metric') {
    const m = parseNum(heightCm.value) / 100
    const kg = parseNum(weightKg.value)
    if (m <= 0 || kg <= 0) return null
    bmi = kg / (m * m)
  } else {
    const totalIn = parseNum(heightFt.value) * 12 + parseNum(heightIn.value)
    const lb = parseNum(weightLb.value)
    if (![heightFt.value,heightIn.value,weightLb.value].every(Number.isFinite) || heightFt.value < 0 || heightIn.value < 0 || heightIn.value >= 12 || totalIn <= 0 || lb <= 0) return null
    bmi = (703 * lb) / (totalIn * totalIn)
  }

  if (!Number.isFinite(bmi)) return null
  let category, color
  if (bmi < 18.5) { category = 'Underweight'; color = '#0284c7' }
  else if (bmi < 25) { category = 'Healthy weight'; color = '#16a34a' }
  else if (bmi < 30) { category = 'Overweight'; color = '#d97706' }
  else { category = 'Obese'; color = '#dc2626' }

  return { bmi: bmi.toFixed(1), category, color }
})
</script>

<template>
  <div class="panel">
    <div class="field">
      <label>Unit system</label>
      <select v-model="unit">
        <option value="metric">Metric (cm / kg)</option>
        <option value="imperial">Imperial (ft / in / lb)</option>
      </select>
    </div>

    <template v-if="unit === 'metric'">
      <div class="field-row">
        <div class="field">
          <label>Height (cm)</label>
          <input v-model.number="heightCm" type="number" min="0" />
        </div>
        <div class="field">
          <label>Weight (kg)</label>
          <input v-model.number="weightKg" type="number" min="0" />
        </div>
      </div>
    </template>
    <template v-else>
      <div class="field-row">
        <div class="field">
          <label>Height (ft)</label>
          <input v-model.number="heightFt" type="number" min="0" />
        </div>
        <div class="field">
          <label>Height (in)</label>
          <input v-model.number="heightIn" type="number" min="0" />
        </div>
      </div>
      <div class="field">
        <label>Weight (lb)</label>
        <input v-model.number="weightLb" type="number" min="0" />
      </div>
    </template>

    <p>For adults age 20 and older. BMI is a screening measure, not a diagnosis. <a href="https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html">CDC categories</a> use the unrounded value.</p>
    <p v-if="!result" role="status">Enter a positive height and weight. Inches must be between 0 and 12, excluding 12.</p>
    <div v-if="result" class="result-box" :style="{ borderColor: result.color }">
      <div>Your BMI</div>
      <div class="big" :style="{ color: result.color }">{{ result.bmi }}</div>
      <table>
        <tr><td>Category</td><td :style="{ color: result.color }">{{ result.category }}</td></tr>
      </table>
    </div>
  </div>
</template>
