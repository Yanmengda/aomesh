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
          ['Hosting and retention', 'Cloudflare delivers this site and may process IP addresses, requested URLs and technical logs for security and delivery. Do not put financial or personal information in a URL or public issue. Calculator entries are not saved by this site. Downloaded files remain on your device until you delete them.'],
          ['Advertising and analytics', 'This release does not enable Google Analytics or advertising. If Google AdSense is activated, Google and partners may use cookies, including DoubleClick cookies, to deliver or measure ads. You can manage cookies in your browser and ad preferences at myadcenter.google.com.'],
          ['Links and correspondence', 'External services such as GitHub have their own policies. Messages to hello@aomesh.com are forwarded by Cloudflare to our inbox. We use the information you send to handle your request. Public reports may remain visible indefinitely. Please do not submit confidential information or information about children. The site is not directed to children under 13.'],
          ['Privacy choices', 'Depending on your location, you may have rights to access, correct or delete personal information, or object to processing. We do not sell personal information. See Contact for questions. Do not post private details publicly.'],
          ['Last updated', 'December 31, 2026']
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
          ['Reporting a problem', 'Include the tool name, your browser and an example using fictional values. Reports on GitHub are public. Never include personal, financial or account details.']
        ]
      }
    default:
      return {
        title: 'About UToolkit',
        body: [
          ['Our mission', 'UToolkit builds fast, free, privacy-first online tools. Every calculator and generator runs 100% in your browser — no signup, no uploading calculator inputs.'],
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
    <p v-if="page === 'contact' || page === 'privacy'">Email <a href="mailto:hello@aomesh.com">hello@aomesh.com</a> for private questions. Please omit sensitive information.</p>
    <p v-if="page === 'contact'"><a href="https://github.com/Yanmengda/aomesh/issues">Open the UToolkit issue tracker</a> (GitHub account required to post)</p>
    <p v-if="page === 'privacy'"><a href="/contact">Contact UToolkit</a> · <a href="https://myadcenter.google.com/">Google ad settings</a></p>
  </div>
</template>
