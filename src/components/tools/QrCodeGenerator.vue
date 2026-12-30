<script setup>
import { ref, onMounted, nextTick } from 'vue'

const text = ref('https://example.com')
const size = ref(300)
const canvasRef = ref(null)
const err = ref('')

async function generate() {
  err.value = ''
  try {
    await nextTick()
    if (!canvasRef.value) return
    // 按需动态加载 qrcode，避免首屏加载
    const { default: QRCode } = await import('qrcode')
    await QRCode.toCanvas(canvasRef.value, text.value, {
      width: size.value,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: { dark: '#000000', light: '#ffffff' }
    })
  } catch (e) {
    err.value = 'Unable to generate QR code: ' + e.message
  }
}

async function download(fmt) {
  try {
    const canvas = canvasRef.value
    if (!canvas) return
    const { default: QRCode } = await import('qrcode')
    if (fmt === 'png') {
      const a = document.createElement('a')
      a.href = canvas.toDataURL('image/png')
      a.download = 'qr-code.png'
      a.click()
    } else {
      QRCode.toString(text.value, { type: 'svg', width: size.value, margin: 2 }, (err2, svg) => {
        if (err2) return
        const blob = new Blob([svg], { type: 'image/svg+xml' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'qr-code.svg'
        a.click()
        URL.revokeObjectURL(url)
      })
    }
  } catch (e) {
    err.value = 'Download failed: ' + e.message
  }
}

onMounted(generate)
</script>

<template>
  <div class="panel">
    <div class="field">
      <label>Text or URL</label>
      <textarea v-model="text" rows="3" placeholder="Paste a URL or text"></textarea>
    </div>
    <div class="field">
      <label>Size (px)</label>
      <input v-model.number="size" type="number" min="100" max="1000" step="10" />
    </div>
    <button class="btn" @click="generate">Generate QR Code</button>
    <p v-if="err" style="color:var(--c-accent-red)">{{ err }}</p>
    <div style="margin-top:20px; text-align:center">
      <canvas ref="canvasRef"></canvas>
      <div style="margin-top:16px; display:flex; gap:10px; justify-content:center">
        <button class="btn secondary" @click="download('png')">Download PNG</button>
        <button class="btn secondary" @click="download('svg')">Download SVG</button>
      </div>
    </div>
  </div>
</template>
