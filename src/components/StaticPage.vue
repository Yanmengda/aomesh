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
          ['Optional Google Analytics', 'We load Google Analytics 4 only after you choose Allow analytics. Google receives technical information such as your IP address, browser and device information, a cookie identifier, the page you visit, the referring site and engagement signals. We use this to understand traffic and improve the site. We send the canonical page address without query strings and do not track form entries. We do not enable advertising or Google signals.'],
          ['Your choice', 'All tools work if you decline. We remember your choice locally for up to 180 days. Analytics cookies are set for up to 180 days. Use Cookie settings in the footer to change your choice or withdraw consent. Declining stops future measurement and clears this site’s GA cookies. We honor Global Privacy Control.'],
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
          ['Why we built it', 'We built UToolkit so you can compare loan payments, prepare a PDF invoice or generate a QR code without opening an account.'],
          ['Checking results', 'Compare the assumptions in each example with your own situation. County loan limits use FHFA tables for the indicated acquisition year. The federal tax estimate uses a simplified model and omits credits.'],
          ['Corrections', 'If a result looks wrong, send us the page address, fictional test inputs and the expected result. For a data correction, include a link to the original source.'],
          ['How it works', 'Your browser processes the values you enter. Hosting and optional visit measurement are described in our Privacy Policy. Declining analytics leaves every calculator available.']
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
    <p v-if="page === 'privacy'"><a href="/contact">Contact UToolkit</a> · <a href="https://myadcenter.google.com/">Google ad settings</a> · <a href="https://policies.google.com/technologies/partner-sites">How Google uses data</a></p>
  </div>
</template>
