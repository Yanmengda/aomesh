<script setup>
import { ref, computed } from 'vue'
import { currency, parseNum } from '../../utils.js'

const business = ref({ name: 'Acme Studio', email: 'hello@acmestudio.com', phone: '+1 (555) 000-0000', address: '123 Main St, New York, NY' })
const client = ref({ name: 'Client Name', email: 'client@example.com', address: '456 Oak Ave, Boston, MA' })
const invoice = ref({ number: 'INV-2026-001', date: new Date(Date.now() - new Date().getTimezoneOffset()*60000).toISOString().slice(0, 10), due: '', taxRate: 0, notes: 'Thank you for your business!' })
const items = ref([{ desc: 'Web design', qty: 1, price: 500 }, { desc: 'Development', qty: 3, price: 150 }])

function addItem() {
  items.value.push({ desc: '', qty: 1, price: 0 })
}
function removeItem(i) {
  items.value.splice(i, 1)
}

// Round each item before summing. Express tax and totals in integer cents.
const cents = amount => Math.round((amount + Number.EPSILON * Math.abs(amount)) * 100)
const lineCents = item => cents(item.qty * item.price)
const totals = computed(() => {
  const rate = invoice.value.taxRate
  if (!Number.isFinite(rate) || rate < 0 || rate > 100 ||
      items.value.some(it => !Number.isFinite(it.qty) || it.qty <= 0 ||
        !Number.isFinite(it.price) || it.price < 0 || cents(it.price) / 100 !== it.price)) return null
  const sub = items.value.reduce((sum,it) => sum + lineCents(it),0)
  const tax = cents(sub * rate / 10000)
  if (!Number.isSafeInteger(sub + tax)) return null
  return {subtotal:sub/100,tax:tax/100,total:(sub+tax)/100}
})

async function download() {
  // 按需动态加载 jsPDF，避免首屏加载
  const [{ jsPDF }, { default: autoTable }] = await Promise.all([
    import('jspdf'),
    import('jspdf-autotable')
  ])
  if (!totals.value) return
  const doc = new jsPDF()
  const b = business.value
  const c = client.value
  const inv = invoice.value
  const t = totals.value

  doc.setFontSize(20)
  doc.setTextColor(37, 99, 235)
  doc.text('INVOICE', 14, 20)
  doc.setFontSize(10)
  doc.setTextColor(60, 60, 60)
  doc.text(b.name, 14, 30)
  doc.text(b.email, 14, 35)
  doc.text(b.address || b.phone, 14, 40)

  doc.text('Bill To:', 14, 55)
  doc.text(c.name, 14, 60)
  doc.text(c.email, 14, 65)
  if (c.address) doc.text(c.address, 14, 70)

  doc.text(`Invoice #: ${inv.number}`, 150, 30, { align: 'right' })
  doc.text(`Date: ${inv.date}`, 150, 35, { align: 'right' })
  if (inv.due) doc.text(`Due: ${inv.due}`, 150, 40, { align: 'right' })

  autoTable(doc, {
    startY: 80,
    head: [['Description', 'Qty', 'Unit Price', 'Amount']],
    body: items.value.map((it) => [it.desc, it.qty, currency(parseNum(it.price)), currency(lineCents(it)/100)]),
    theme: 'striped',
    headStyles: { fillColor: [37, 99, 235] }
  })

  let y = doc.lastAutoTable.finalY + 10
  if (y > 255) { doc.addPage(); y = 20 }
  doc.text(`Subtotal: ${currency(t.subtotal)}`, 150, y, { align: 'right' })
  y += 6
  if (t.tax > 0) { doc.text(`Tax (${inv.taxRate}%): ${currency(t.tax)}`, 150, y, { align: 'right' }); y += 6 }
  doc.setFontSize(12)
  doc.setTextColor(37, 99, 235)
  doc.text(`Total: ${currency(t.total)}`, 150, y, { align: 'right' })

  if (inv.notes) {
    doc.setFontSize(9)
    doc.setTextColor(100, 100, 100)
    for (const line of doc.splitTextToSize(inv.notes, 175)) {
      y += 6
      if (y > 280) { doc.addPage(); y = 20 }
      doc.text(line, 14, y)
    }
  }

  doc.save(`${inv.number || 'invoice'}.pdf`)
}
</script>

<template>
  <div class="panel">
    <h3 style="margin-top:0">Your business</h3>
    <div class="field-row">
      <div class="field"><label>Business name</label><input v-model="business.name" /></div>
      <div class="field"><label>Email</label><input v-model="business.email" /></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Phone</label><input v-model="business.phone" /></div>
      <div class="field"><label>Address</label><input v-model="business.address" /></div>
    </div>

    <h3>Bill to</h3>
    <div class="field-row">
      <div class="field"><label>Client name</label><input v-model="client.name" /></div>
      <div class="field"><label>Client email</label><input v-model="client.email" /></div>
    </div>
    <div class="field"><label>Client address</label><input v-model="client.address" /></div>

    <h3>Invoice details</h3>
    <div class="field-row">
      <div class="field"><label>Invoice number</label><input v-model="invoice.number" /></div>
      <div class="field"><label>Date</label><input type="date" v-model="invoice.date" /></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Tax rate (%)</label><input type="number" step="0.01" v-model.number="invoice.taxRate" /></div>
      <div class="field"><label>Due date (optional)</label><input type="date" v-model="invoice.due" /></div>
    </div>

    <h3>Line items</h3>
    <div v-for="(it, i) in items" :key="i" class="field-row" style="margin-bottom:8px">
      <div class="field" style="grid-column: span 2"><label>Description</label><input v-model="it.desc" /></div>
      <div class="field"><label>Qty</label><input type="number" min="0" step="any" v-model.number="it.qty" /></div>
      <div class="field"><label>Unit price ($)</label><input type="number" min="0" step="0.01" v-model.number="it.price" /></div>
    </div>
    <div style="display:flex;gap:10px;margin:10px 0 16px">
      <button class="btn secondary" @click="addItem">+ Add item</button>
      <button v-if="items.length > 1" class="btn secondary" @click="removeItem(items.length - 1)">Remove last</button>
    </div>

    <div class="field"><label>Notes</label><textarea rows="2" v-model="invoice.notes"></textarea></div>

    <p v-if="!totals" role="status">Check the tax rate (0–100%), positive quantities and nonnegative unit prices with up to two decimals.</p>
    <div v-if="totals" class="result-box">
      <table>
        <tr><td>Subtotal</td><td>{{ currency(totals.subtotal) }}</td></tr>
        <tr><td>Tax ({{ invoice.taxRate }}%)</td><td>{{ currency(totals.tax) }}</td></tr>
        <tr style="font-weight:800"><td>Total</td><td style="color:var(--c-primary);font-size:1.2rem">{{ currency(totals.total) }}</td></tr>
      </table>
    </div>

    <button class="btn" style="margin-top:16px" :disabled="!totals" @click="download">Download PDF Invoice</button>
  </div>
</template>
