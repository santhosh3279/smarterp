<script setup>
const groups = [
  {
    title: 'At the counter',
    intro: 'Built for the rush hour, when the queue is long and nobody has time for a mouse.',
    items: [
      { title: 'Bill at keyboard speed', text: 'Scan or type item codes, Tab through qty and discount, save with F8.' },
      { title: 'Two-step or one-screen billing', text: 'Billers save drafts and the cashier collects split payments, or bill and collect on one POS Billing screen.' },
      { title: 'Instant search, even offline', text: 'Items and customers are cached in the browser, so search returns in milliseconds.' },
      { title: 'Easy screens with big letters', text: 'Large, clear text that counter staff read easily on a busy floor and pick up on day one.' },
      { title: 'EDC card machine payments', text: 'Send the bill amount to the Paytm EDC machine. It shows the UPI QR or takes the card, and the payment lands on the bill.' },
      { title: 'Bill from a phone', text: 'Mobile Bill with camera barcode scanning, Cashier Mobile and Stock Check for the shop floor.' },
      { title: 'Live across counters', text: 'Bill panels and ledger balances update on every screen the moment an invoice is saved.' },
    ],
  },
  {
    title: 'Money and stock',
    intro: 'Every bill moves cash, stock, GST and ledgers together, so the books close themselves.',
    items: [
      { title: 'Cash by floor, shop and counter', text: 'See cash collected on every floor, in every shop and at every counter, with day-end counts by denomination.' },
      { title: 'Stock that stays right', text: 'Stock updates as bills are saved. Store transfer, repack, landed cost and physical stock reconciliation built in.' },
      { title: 'Know what to reorder', text: 'Suggested safety stock and order quantities from past sales, last year\'s season and supplier schemes, ready to turn into a purchase order.' },
      { title: 'MRP batches', text: 'A new MRP opens a new batch with its own prices, so old and new stock are billed at the right rate.' },
      { title: 'Party Bills', text: 'Every paid, unpaid and draft bill of a customer or supplier on one screen, with the payments linked to each.' },
      { title: 'GST ready', text: 'GSTIN validation on every party and invoice, plus E-Invoicing and E-Way Bill from the invoice.' },
      { title: 'Online store with offers', text: 'Turn your catalogue into an online store. Put offers on products, and customers order at their own prices.' },
      { title: 'Discounts and incentives', text: 'Slab discount rules, customer-specific prices, offer pages and an incentive earn and redeem program.' },
      { title: 'Paytm and WhatsApp', text: 'Share UPI pay links, collect dues on Paytm, and send bills to customers on WhatsApp.' },
      { title: 'Reports owners read', text: 'Daily report, store-wise sales, fast movers, stock aging, outstanding customers and cash flow.' },
    ],
  },
  {
    title: 'Running it safely',
    intro: 'Your data, your printers, your people. Each one set up the way your shop works.',
    items: [
      { title: 'Cloud backup every 6 hours', text: 'Data is backed up to the cloud automatically, so a server problem never costs you a day of bills.' },
      { title: 'Attendance and payroll', text: 'Punches from eSSL machines, shifts with grace periods, and salary worked out day by day with short hours and overtime.' },
      { title: 'Role-based access', text: 'Give each user only the screens they need. Billers, cashiers and accounts staff see their own dashboards.' },
      { title: 'Works with your printers', text: 'Thermal, barcode label, laser and inkjet. Map each bill type to its own printer.' },
      { title: 'Ask AI Chat', text: 'Optional add-on. Ask about sales, stock, outstanding or P&L in plain words and get tables, charts and Excel back.' },
    ],
  },
]
</script>

<template>
  <div class="hf">
    <section v-for="g in groups" :key="g.title" class="hf-group">
      <header class="hf-head">
        <h3>{{ g.title }}</h3>
        <p>{{ g.intro }}</p>
      </header>
      <dl class="hf-list">
        <div v-for="it in g.items" :key="it.title" class="hf-item">
          <dt>{{ it.title }}</dt>
          <dd>{{ it.text }}</dd>
        </div>
      </dl>
    </section>
  </div>
</template>

<style scoped>
.hf-group {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 20px 48px;
  padding: 36px 0;
  border-top: 2px solid var(--se-ink);
}
.hf-group:first-child { padding-top: 28px; }
@media (min-width: 900px) {
  .hf-group { grid-template-columns: minmax(0, 1fr) minmax(0, 2.4fr); }
}
.hf-head h3 {
  font-family: var(--se-display);
  font-stretch: 85%;
  font-size: 30px;
  font-weight: 700;
  line-height: 1.1;
  margin: 0;
  color: var(--se-ink);
}
.hf-head p {
  margin: 10px 0 0;
  max-width: 34ch;
  color: var(--vp-c-text-2);
  font-size: 15px;
  line-height: 1.55;
}
.hf-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 24px 36px;
  margin: 0;
}
.hf-item { margin: 0; }
.hf-item dt {
  font-size: 17px;
  font-weight: 700;
  line-height: 1.35;
  color: var(--vp-c-text-1);
}
.hf-item dd {
  margin: 6px 0 0;
  font-size: 15px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}
</style>
