<script setup>
// AdSense 广告位预埋组件。
// 过审前不渲染任何空框，页面保持干净；过审后在下方 ADSENSE_CLIENT_ID 填入
// 「ca-pub-xxxxxxxx」即可一键全站开启广告。
const ADSENSE_CLIENT_ID = '' // e.g. 'ca-pub-1234567890123456'
</script>

<template>
  <div v-if="ADSENSE_CLIENT_ID" class="ad-slot">
    <ins
      class="adsbygoogle"
      style="display: block"
      data-ad-client="ADSENSE_CLIENT_ID"
      data-ad-slot=""
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  </div>
</template>
