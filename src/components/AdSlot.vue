<script setup>
import {ref,onMounted} from 'vue'
const client = import.meta.env.VITE_ADSENSE_CLIENT
const slot = import.meta.env.VITE_ADSENSE_SLOT
const enabled = /^ca-pub-\d{16}$/.test(client) && /^\d{10}$/.test(slot)
const unit = ref(null)
onMounted(()=>{
  if (!enabled || !unit.value) return
  if (!document.getElementById('adsense-js')) {
    const script=document.createElement('script')
    script.id='adsense-js'
    script.async=true
    script.crossOrigin='anonymous'
    script.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+client
    document.head.appendChild(script)
  }
  ;(window.adsbygoogle=window.adsbygoogle||[]).push({})
})
</script>
<template>
  <div v-if="enabled" class="ad-slot">
    <ins ref="unit" class="adsbygoogle" style="display:block" :data-ad-client="client"
      :data-ad-slot="slot" data-ad-format="auto" data-full-width-responsive="true" />
  </div>
</template>
