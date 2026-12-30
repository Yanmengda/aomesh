<script setup>
import { computed } from 'vue'

const props = defineProps({ page: { type: String, default: 'about' } })

const content = computed(() => {
  switch (props.page) {
    case 'privacy':
      return {
        title: 'Privacy Policy',
        body: [
          ['Our approach to privacy', 'UToolkit is designed to be private by default. All tools on this site run entirely in your web browser. The data you enter — numbers, text or files — is processed locally on your device and is never uploaded to or stored on our servers.'],
          ['What we do not collect', 'We do not require an account or signup to use any tool. We do not collect, store or process the values you enter into our calculators or generators.'],
          ['Cookies and analytics', 'We may use privacy-respecting analytics to understand aggregate, anonymous traffic patterns (such as page views) so we can improve the site. We may also display advertising that uses its own cookies, subject to the ad provider\u0027s policies.'],
          ['Third-party ads', 'We may show advertising served by third parties such as Google AdSense. These providers may use cookies or similar technologies to serve relevant ads. You can control personalized advertising through your browser settings or the ad provider\u0027s opt-out tools.'],
          ['Contact', 'If you have questions about this policy, please reach out via our contact page.']
        ]
      }
    case 'terms':
      return {
        title: 'Terms of Service',
        body: [
          ['Acceptance', 'By using UToolkit, you agree to these terms. If you do not agree, please do not use the site.'],
          ['No professional advice', 'The tools on this site are provided for informational and general purposes only. Results should not be considered financial, medical, legal or tax advice. Always consult a qualified professional before making decisions based on these tools.'],
          ['As-is basis', 'The tools are provided "as is" without warranties of any kind. While we aim for accuracy, we do not guarantee results are error-free or suitable for your specific situation.'],
          ['Acceptable use', 'You agree not to misuse the site, attempt to disrupt its operation, or use it in violation of applicable laws.'],
          ['Limitation of liability', 'To the maximum extent permitted by law, UToolkit and its operators shall not be liable for any damages arising from the use of, or inability to use, these tools.'],
          ['Changes', 'We may update these terms from time to time. Continued use of the site constitutes acceptance of the revised terms.']
        ]
      }
    case 'contact':
      return {
        title: 'Contact Us',
        body: [
          ['Get in touch', "We\u0027d love to hear from you. Whether you have a feature request, found a bug, or have a business inquiry, please reach out."],
          ['Email', 'You can email us at: hello@aomesh.com'],
          ['Response time', 'We typically respond within 1–2 business days.']
        ]
      }
    default:
      return {
        title: 'About UToolkit',
        body: [
          ['Our mission', 'UToolkit builds fast, free, privacy-first online tools. Every calculator and generator runs 100% in your browser — no signup, no uploads, no tracking.'],
          ['Why we built it', 'Most online tools are slow, cluttered with ads, or require you to create an account and upload sensitive data. We believe useful tools should be instant, clean and private by default.'],
          ['How it works', 'Because everything runs client-side, your data never leaves your device. This makes our tools faster and more private than server-based alternatives.']
        ]
      }
  }
})
</script>

<template>
  <div class="container static-page">
    <h1>{{ content.title }}</h1>
    <section v-for="(s, i) in content.body" :key="i">
      <h2 v-if="s[0]">{{ s[0] }}</h2>
      <p>{{ s[1] }}</p>
    </section>
  </div>
</template>
