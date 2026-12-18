<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

// Feature slideshow in the home hero. Each slide is an illustration drawn in HTML/CSS
// (no image files), with a caption underneath. Slide 1 is the printed bill.
const slides = [
  { id: 'bill', title: 'Bill at keyboard speed', text: 'Scan or type item codes, Tab through qty and discount, save with F8.' },
  { id: 'mobile', title: 'Bill from a phone', text: 'Scan barcodes with the phone camera, enter qty on the keypad and save. The running total stays in view.' },
  { id: 'split', title: 'Split payments at the cashier desk', text: 'Take one bill in cash, UPI and card. The balance shows zero before you submit.' },
  { id: 'edc', title: 'UPI QR on the EDC machine', text: 'Smart ERP sends the amount to the card machine. The customer scans and the bill settles.' },
  { id: 'cash', title: 'Cash by floor, shop and counter', text: 'See what every counter collected, with day-end counts by denomination.' },
  { id: 'gst', title: 'GST ready', text: 'E-Invoice IRN and E-Way Bill straight from the invoice, with GSTIN checked on every party.' },
  { id: 'whatsapp', title: 'Bills on WhatsApp', text: 'Send the bill PDF and a UPI pay link to the customer in one tap.' },
  { id: 'store', title: 'Your online store, with ease', text: 'Create your online store from your catalogue and put offers on products. Customers order at their own prices.' },
  { id: 'backup', title: 'Cloud backup every 6 hours', text: 'Your data is copied to the cloud four times a day, without anyone remembering to do it.' },
]

const items = [
  { name: 'Cotton saree', qty: '1 × 1,450.00', amount: '1,450.00' },
  { name: 'Bath towel set', qty: '2 × 320.00', amount: '640.00' },
  { name: 'Steel tiffin box', qty: '1 × 385.00', amount: '385.00' },
]

const splits = [
  { mode: 'Cash', amount: '500.00', share: 500, cls: 's-cash' },
  { mode: 'UPI', amount: '1,475.00', share: 1475, cls: 's-upi' },
  { mode: 'Card', amount: '500.00', share: 500, cls: 's-card' },
]

const counters = [
  { place: 'Ground floor', counter: 'Counter 1', amount: '48,250' },
  { place: 'Ground floor', counter: 'Counter 2', amount: '36,900' },
  { place: 'First floor', counter: 'Counter 3', amount: '52,410' },
]
const notes = ['₹500 × 196', '₹200 × 48', '₹100 × 61']

const products = [
  { name: 'Cotton saree', price: '1,450', offer: '15% off', tone: 't-rose' },
  { name: 'Steel tiffin box', price: '385', offer: '10 + 1 free', tone: 't-steel' },
  { name: 'Bath towel set', price: '320', offer: '', tone: 't-teal' },
  { name: 'Brass lamp', price: '890', offer: '', tone: 't-gold' },
]

const backups = [
  { time: '00:00', done: true },
  { time: '06:00', done: true },
  { time: '12:00', done: true },
  { time: '18:00', done: false },
]

// A made-up QR pattern: 1 = dark cell. Finder squares in three corners, noise elsewhere.
const qr = (() => {
  const n = 21
  const cells = []
  const finder = (r, c) => {
    const inBox = (r0, c0) => r >= r0 && r < r0 + 7 && c >= c0 && c < c0 + 7
    for (const [r0, c0] of [[0, 0], [0, n - 7], [n - 7, 0]]) {
      if (inBox(r0, c0)) {
        const rr = r - r0, cc = c - c0
        const ring = rr === 0 || rr === 6 || cc === 0 || cc === 6
        const core = rr >= 2 && rr <= 4 && cc >= 2 && cc <= 4
        return ring || core ? 1 : 0
      }
    }
    return -1
  }
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const f = finder(r, c)
      cells.push(f >= 0 ? f : ((r * 7 + c * 13 + r * c) % 5 < 2 ? 1 : 0))
    }
  }
  return cells
})()

const current = ref(0)
const playing = ref(true)
const hovered = ref(false)
const focused = ref(false)
const reduced = ref(false)
let timer = null
const DWELL = 6000

const running = computed(() => playing.value && !hovered.value && !focused.value && !reduced.value)

function go(i) {
  current.value = (i + slides.length) % slides.length
}
function next() { go(current.value + 1) }
function prev() { go(current.value - 1) }

function tick() {
  clearTimeout(timer)
  timer = setTimeout(() => {
    if (running.value) next()
    tick()
  }, current.value === 0 ? DWELL + 2500 : DWELL) // first slide waits for the bill to finish printing
}

function onKey(e) {
  if (e.key === 'ArrowRight') { next(); e.preventDefault() }
  if (e.key === 'ArrowLeft') { prev(); e.preventDefault() }
}

function onFocusOut(e) {
  if (!e.currentTarget.contains(e.relatedTarget)) focused.value = false
}

onMounted(() => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  reduced.value = mq.matches
  if (reduced.value) playing.value = false
  tick()
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <section
    class="hs-show"
    aria-roledescription="carousel"
    aria-label="Smart ERP features"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
    @focusin="focused = true"
    @focusout="onFocusOut"
    @keydown="onKey"
  >
    <div class="stage" :aria-live="running ? 'off' : 'polite'">
      <div
        v-for="(s, i) in slides"
        :key="s.id"
        class="slide"
        :class="{ active: i === current }"
        role="group"
        aria-roledescription="slide"
        :aria-label="`${i + 1} of ${slides.length}: ${s.title}`"
        :aria-hidden="i !== current"
        :inert="i !== current || undefined"
      >
        <div class="art" aria-hidden="true">
          <!-- 1. Printed bill -->
          <template v-if="s.id === 'bill'">
            <div class="printer-slot"></div>
            <div class="paper">
              <div class="receipt">
                <p class="r-shop">Your Shop Name</p>
                <p class="r-meta">GSTIN 33ABCDE1234F1Z5</p>
                <p class="r-meta">Bill SINV-1042</p>
                <p class="r-meta">18-12-2026 11:42</p>
                <hr />
                <div v-for="(it, k) in items" :key="it.name" class="r-item" :style="{ '--d': k }">
                  <span class="r-name">{{ it.name }}</span>
                  <span class="r-qty">{{ it.qty }}</span>
                  <span class="r-amt">{{ it.amount }}</span>
                </div>
                <hr class="r-late" style="--d: 3" />
                <div class="r-row r-late" style="--d: 3"><span>GST included</span><span>118.00</span></div>
                <div class="r-row r-total r-late" style="--d: 4"><span>Total</span><span>₹ 2,475.00</span></div>
                <div class="r-row r-late" style="--d: 5"><span>Cash</span><span>500.00</span></div>
                <div class="r-row r-late" style="--d: 5.5"><span>UPI on EDC</span><span>1,975.00</span></div>
                <p class="r-paid r-late" style="--d: 6.5">Paid in full</p>
              </div>
            </div>
          </template>

          <!-- 2. Split payment at the cashier desk -->
          <div v-else-if="s.id === 'split'" class="panel">
            <p class="p-head">Cashier Desk</p>
            <p class="p-sub">Bill SINV-1042, Walk-in customer</p>
            <div class="bar">
              <span v-for="p in splits" :key="p.mode" :class="p.cls" :style="{ flexGrow: p.share }"></span>
            </div>
            <div v-for="p in splits" :key="p.mode" class="p-row">
              <span><i :class="['dot', p.cls]"></i>{{ p.mode }}</span>
              <span class="num">{{ p.amount }}</span>
            </div>
            <div class="p-row p-total"><span>Bill total</span><span class="num">₹ 2,475.00</span></div>
            <div class="p-row p-ok"><span>Balance</span><span class="num">0.00</span></div>
            <p class="p-btn">Submit payment</p>
          </div>

          <!-- 3. UPI QR on the EDC machine -->
          <div v-else-if="s.id === 'edc'" class="edc">
            <div class="edc-screen">
              <div class="qr">
                <i v-for="(c, k) in qr" :key="k" :class="{ on: c }"></i>
              </div>
              <p class="edc-amt">Pay ₹ 1,475.00</p>
              <p class="edc-note">Scan with any UPI app</p>
            </div>
            <div class="edc-keys"><i v-for="k in 9" :key="k"></i></div>
            <p class="edc-label">Amount sent from Smart ERP</p>
          </div>

          <!-- 4. Cash by floor and counter -->
          <div v-else-if="s.id === 'cash'" class="panel">
            <p class="p-head">Cash at day end</p>
            <p class="p-sub">Main shop, 18-12-2026</p>
            <div v-for="c in counters" :key="c.counter" class="p-row p-split">
              <span><b>{{ c.counter }}</b><small>{{ c.place }}</small></span>
              <span class="num">₹ {{ c.amount }}</span>
            </div>
            <div class="p-row p-total"><span>All counters</span><span class="num">₹ 1,37,560</span></div>
            <div class="notes">
              <span v-for="n in notes" :key="n">{{ n }}</span>
            </div>
          </div>

          <!-- 5. GST: e-invoice and e-way bill -->
          <div v-else-if="s.id === 'gst'" class="panel gst">
            <div class="gst-top">
              <div>
                <p class="p-head">Tax invoice</p>
                <p class="p-sub">SINV-1042, B2B</p>
              </div>
              <div class="qr qr-sm">
                <i v-for="(c, k) in qr" :key="k" :class="{ on: c }"></i>
              </div>
            </div>
            <div class="p-row"><span>Buyer GSTIN</span><span class="num ok">33PQRSX5678K1Z2 ✓</span></div>
            <div class="p-row"><span>IRN</span><span class="num">9f3c 5a…e81 a71e</span></div>
            <div class="p-row"><span>Ack no.</span><span class="num">1124 1000 5612</span></div>
            <div class="p-row"><span>E-Way Bill</span><span class="num">3412 5678 9012</span></div>
            <p class="stamp">E-Invoice generated</p>
          </div>

          <!-- 6. Bill on WhatsApp -->
          <div v-else-if="s.id === 'mobile'" class="phone mb">
            <div class="mb-screen">
              <div class="mb-cam">
                <div class="mb-code"><i v-for="k in 28" :key="k" :style="{ width: (k % 3 === 0 ? 4 : k % 2 ? 2 : 1) + 'px' }"></i></div>
                <span class="mb-laser"></span>
              </div>
              <div class="mb-item">
                <span class="mb-line">Line 4</span>
                <b>Steel tiffin box</b>
                <span class="mb-row"><span>Qty 2 × 385.00</span><span>770.00</span></span>
                <span class="mb-offer">Add 1 more for 10% off</span>
              </div>
              <div class="mb-total"><span>Bill total</span><b>₹ 2,860.00</b></div>
              <div class="mb-keys">
                <i v-for="k in ['1','2','3','4','5','6','7','8','9','.','0','⌫']" :key="k">{{ k }}</i>
              </div>
              <div class="mb-actions"><span>Add &amp; Scan</span><span class="mb-save">Add &amp; Save</span></div>
            </div>
          </div>

          <div v-else-if="s.id === 'whatsapp'" class="phone">
            <div class="phone-top">
              <b>Your Shop Name</b>
              <small>Business account</small>
            </div>
            <div class="chat">
              <div class="bubble">
                <p>Hello Priya, thank you for shopping with us. Your bill is attached.</p>
                <div class="pdf"><span class="pdf-icon">PDF</span><span>SINV-1042.pdf<small>₹ 2,475.00</small></span></div>
                <p class="paylink">Pay ₹ 2,475.00 by UPI</p>
                <span class="time">11:43 ✓✓</span>
              </div>
            </div>
          </div>

          <!-- Online store -->
          <div v-else-if="s.id === 'store'" class="shop">
            <div class="shop-bar"><i></i><i></i><i></i><span>your-shop/catalogue</span></div>
            <div class="shop-head">
              <b>Your Shop Name</b>
              <span class="shop-cart">Cart 3</span>
            </div>
            <p class="shop-hello">Hello Priya, your prices are shown</p>
            <div class="shop-grid">
              <div v-for="pr in products" :key="pr.name" class="shop-card">
                <div class="shop-img" :class="pr.tone">
                  <span v-if="pr.offer" class="shop-offer">{{ pr.offer }}</span>
                </div>
                <p class="shop-name">{{ pr.name }}</p>
                <p class="shop-price"><b>₹ {{ pr.price }}</b><small>GST incl.</small></p>
                <span class="shop-add">Add to cart</span>
              </div>
            </div>
          </div>

          <!-- 7. Cloud backup every 6 hours -->
          <div v-else-if="s.id === 'backup'" class="panel">
            <p class="p-head">Cloud backup</p>
            <p class="p-sub">Today, 18-12-2026</p>
            <ol class="timeline">
              <li v-for="b in backups" :key="b.time" :class="{ done: b.done }">
                <span class="node">{{ b.done ? '✓' : '' }}</span>
                <span class="t">{{ b.time }}</span>
                <small>{{ b.done ? 'Saved' : 'Next' }}</small>
              </li>
            </ol>
            <div class="p-row p-ok"><span>Last backup</span><span class="num">12:00, complete</span></div>
            <div class="p-row"><span>Next backup</span><span class="num">18:00</span></div>
          </div>
        </div>

        <div class="caption">
          <p class="cap-title">{{ s.title }}</p>
          <p v-if="s.id === 'bill'">
            Scan or type item codes, <kbd>Tab</kbd> through qty and discount, and <kbd class="k-save">F8</kbd> saves the bill.
          </p>
          <p v-else>{{ s.text }}</p>
        </div>
      </div>
    </div>

    <div class="controls">
      <button type="button" class="ctl" aria-label="Previous slide" @click="prev">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" /></svg>
      </button>
      <div class="dots" role="group" aria-label="Choose a slide">
        <button
          v-for="(s, i) in slides"
          :key="s.id"
          type="button"
          class="dot-btn"
          :class="{ on: i === current }"
          :aria-label="`Show slide ${i + 1}: ${s.title}`"
          :aria-current="i === current ? 'true' : undefined"
          @click="go(i)"
        ></button>
      </div>
      <button type="button" class="ctl" aria-label="Next slide" @click="next">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" /></svg>
      </button>
      <button
        type="button"
        class="ctl"
        :aria-label="playing ? 'Pause slideshow' : 'Play slideshow'"
        @click="playing = !playing"
      >
        <svg v-if="playing" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5v10M13 5v10" /></svg>
        <svg v-else viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.5v11l8.5-5.5z" class="fill" /></svg>
      </button>
    </div>
  </section>
</template>

<style scoped>
/* The navy counter top that every illustration sits on. */
.hs-show {
  position: relative;
  border-radius: 20px;
  background: var(--se-counter);
  padding: 28px 24px 20px;
  width: 100%;
  max-width: 440px;
  justify-self: center;
  color: #c9d3ea;
}

/* All slides share one grid cell, so the stage keeps the height of the tallest slide. */
.stage { display: grid; }
.slide {
  grid-area: 1 / 1;
  display: flex;
  flex-direction: column;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.45s ease, visibility 0s linear 0.45s;
}
.slide.active {
  opacity: 1;
  visibility: visible;
  transition: opacity 0.45s ease, visibility 0s;
}
.art {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 430px;
}

.caption { margin-top: 20px; text-align: center; }
.caption .cap-title {
  font-family: var(--se-display);
  font-stretch: 85%;
  font-weight: 700;
  font-size: 24px;
  line-height: 1.15;
  color: #fff;
  margin: 0;
}
.caption p:not(.cap-title) {
  margin: 6px auto 0;
  max-width: 38ch;
  font-size: 15px;
  line-height: 1.5;
  min-height: 4.5em;
}
.caption kbd {
  display: inline-block;
  padding: 0 7px;
  border-radius: 5px;
  background: #22336b;
  color: #fff;
  font-family: inherit;
  font-weight: 700;
  font-size: 13px;
  line-height: 22px;
  box-shadow: 0 2px 0 #07112e;
}
.caption .k-save { animation: press 0.3s ease-out calc(1s + 6 * 0.32s) both; }

/* ── Shared paper panel ── */
.panel {
  background: #fdfdfb;
  color: #1b1f2a;
  border-radius: 10px;
  padding: 20px;
  font-size: 14px;
  line-height: 1.5;
  box-shadow: 0 10px 0 -4px #0b1638;
}
.panel p { margin: 0; }
.p-head { font-weight: 700; font-size: 17px; }
.p-sub { color: #4a5263; font-size: 13px; margin-bottom: 14px !important; }
.p-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 7px 0;
  border-top: 1px solid #e3e7ef;
}
.p-row .num { font-variant-numeric: tabular-nums; text-align: right; }
.p-total { font-weight: 700; border-top: 2px solid #1b1f2a; }
.p-ok { color: #0d7a52; font-weight: 700; }
.p-split b { display: block; font-weight: 600; }
.p-split small { display: block; color: #4a5263; font-size: 12px; }
.p-btn {
  margin-top: 14px !important;
  text-align: center;
  background: #1d5fd0;
  color: #fff;
  font-weight: 700;
  border-radius: 6px;
  line-height: 40px;
}
.ok { color: #0d7a52; }

/* Split payment bar */
.bar {
  display: flex;
  gap: 3px;
  height: 14px;
  margin-bottom: 10px;
}
.bar span { flex-basis: 0; border-radius: 3px; }
.s-cash { background: #0d7a52; }
.s-upi { background: #1d5fd0; }
.s-card { background: #19a7bd; }
.dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 8px; }

/* Denomination chips */
.notes { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
.notes span {
  font-size: 12px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 4px;
  background: #eef2fa;
  color: #22336b;
}

/* ── Printed bill (slide 1) ── */
.printer-slot {
  height: 10px;
  margin: 0 18px;
  border-radius: 5px;
  background: #050b1f;
  box-shadow: inset 0 2px 3px rgba(0, 0, 0, 0.6);
}
.paper { overflow: hidden; margin: -5px 30px 0; }
.receipt {
  padding: 20px 18px 24px;
  background: #fdfdfb;
  color: #1b1f2a;
  font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.5;
  clip-path: polygon(
    0 0, 100% 0, 100% calc(100% - 8px),
    95% 100%, 90% calc(100% - 8px), 85% 100%, 80% calc(100% - 8px), 75% 100%, 70% calc(100% - 8px),
    65% 100%, 60% calc(100% - 8px), 55% 100%, 50% calc(100% - 8px), 45% 100%, 40% calc(100% - 8px),
    35% 100%, 30% calc(100% - 8px), 25% 100%, 20% calc(100% - 8px), 15% 100%, 10% calc(100% - 8px),
    5% 100%, 0 calc(100% - 8px)
  );
  animation: feed 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.2s both;
}
.receipt p { margin: 0; }
.receipt hr { border: 0; border-top: 1px dashed #9aa3b5; margin: 9px 0; }
.r-shop { font-weight: 700; font-size: 15px; text-align: center; }
.r-meta { text-align: center; color: #4a5263; font-size: 12px; }
.r-item { display: grid; grid-template-columns: 1fr auto; column-gap: 12px; margin-bottom: 5px; }
.r-name { grid-column: 1 / -1; }
.r-qty { color: #4a5263; }
.r-amt { text-align: right; }
.r-row { display: flex; justify-content: space-between; }
.r-total { font-weight: 700; font-size: 16px; margin: 4px 0 8px; }
.r-paid {
  margin-top: 12px !important;
  text-align: center;
  font-weight: 700;
  color: #0d7a52;
  border: 2px solid #0d7a52;
  border-radius: 4px;
  padding: 2px 0;
  transform: rotate(-3deg);
}
.r-item, .r-late {
  animation: line 0.35s ease-out both;
  animation-delay: calc(1s + var(--d) * 0.32s);
}
.r-paid { animation-name: stamp; animation-duration: 0.4s; }

/* ── EDC machine (slide 3) ── */
.edc {
  align-self: center;
  width: 230px;
  padding: 18px 18px 22px;
  border-radius: 26px;
  background: #1f2937;
  box-shadow: inset 0 0 0 2px #111827, 0 10px 0 -4px #0b1638;
}
.edc-screen {
  background: #f8fafc;
  border-radius: 8px;
  padding: 14px 14px 10px;
  text-align: center;
  color: #111827;
}
.qr {
  display: grid;
  grid-template-columns: repeat(21, 1fr);
  width: 150px;
  aspect-ratio: 1;
  margin: 0 auto;
  padding: 6px;
  background: #fff;
}
.qr i.on { background: #111827; }
.qr-sm { width: 72px; padding: 3px; flex: none; }
.edc-amt { margin: 10px 0 0; font-weight: 700; font-size: 16px; }
.edc-note { margin: 0; font-size: 12px; color: #4a5263; }
.edc-keys {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-top: 16px;
}
.edc-keys i { height: 18px; border-radius: 4px; background: #4b5563; }
.edc-label { margin: 14px 0 0; text-align: center; font-size: 12px; color: #c9d3ea; }

/* ── GST (slide 5) ── */
.gst-top { display: flex; justify-content: space-between; gap: 12px; align-items: flex-start; }
.stamp {
  margin-top: 14px !important;
  text-align: center;
  font-weight: 700;
  color: #1d5fd0;
  border: 2px solid #1d5fd0;
  border-radius: 4px;
  padding: 2px 0;
  transform: rotate(-2deg);
}

/* ── Mobile Bill (slide 2) ── */
.mb { width: 250px; padding: 10px; }
.mb-screen {
  background: #f4f6fa;
  border-radius: 18px;
  overflow: hidden;
  color: #1b1f2a;
  font-size: 13px;
}
.mb-cam {
  position: relative;
  height: 92px;
  background: #2b3445;
  display: grid;
  place-items: center;
}
.mb-code {
  display: flex;
  gap: 2px;
  align-items: stretch;
  height: 46px;
  padding: 6px 10px;
  background: #fff;
  border-radius: 3px;
}
.mb-code i { background: #111827; }
.mb-laser {
  position: absolute;
  left: 22px;
  right: 22px;
  top: 50%;
  height: 2px;
  background: #ef4444;
  box-shadow: 0 0 6px #ef4444;
}
.mb-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 12px;
  background: #e7f6ee;
  border-bottom: 1px solid #d5dbe6;
}
.mb-line { font-size: 11px; color: #4a5263; }
.mb-row { display: flex; justify-content: space-between; font-variant-numeric: tabular-nums; }
.mb-offer { font-size: 11px; font-weight: 700; color: #b45309; }
.mb-total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 8px 12px;
  font-size: 13px;
}
.mb-total b { font-size: 17px; }
.mb-keys {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 5px;
  padding: 0 10px;
}
.mb-keys i {
  font-style: normal;
  text-align: center;
  font-weight: 700;
  font-size: 15px;
  line-height: 30px;
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 1px 0 #cfd6e3;
}
.mb-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  padding: 10px;
  font-weight: 700;
  font-size: 13px;
  text-align: center;
}
.mb-actions span { line-height: 34px; border-radius: 6px; background: #dfe6f3; color: #22336b; }
.mb-actions .mb-save { background: #1d5fd0; color: #fff; }

/* ── Online store ── */
.shop {
  background: #fdfdfb;
  color: #1b1f2a;
  border-radius: 10px;
  overflow: hidden;
  font-size: 13px;
  box-shadow: 0 10px 0 -4px #0b1638;
}
.shop-bar {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 10px;
  background: #e3e7ef;
}
.shop-bar i { width: 8px; height: 8px; border-radius: 50%; background: #b8c0d0; }
.shop-bar span {
  margin-left: 8px;
  flex: 1;
  padding: 2px 8px;
  border-radius: 4px;
  background: #fff;
  color: #4a5263;
  font-size: 11px;
}
.shop-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px 0;
  font-size: 15px;
}
.shop-cart {
  font-size: 12px;
  font-weight: 700;
  color: #fff;
  background: #1d5fd0;
  border-radius: 999px;
  padding: 2px 10px;
}
.shop-hello { margin: 2px 14px 10px; font-size: 12px; color: #4a5263; }
.shop-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  padding: 0 14px 14px;
}
.shop-card { margin: 0; }
.shop-card p { margin: 0; }
.shop-img {
  position: relative;
  height: 66px;
  border-radius: 6px;
}
.t-rose { background: linear-gradient(135deg, #f6c7d4 0 50%, #eaa6ba 50%); }
.t-steel { background: radial-gradient(circle at 50% 60%, #c9d1dc 0 30%, #e9edf3 31%); }
.t-teal { background: repeating-linear-gradient(0deg, #bfe7e3 0 10px, #a6dcd6 10px 20px); }
.t-gold { background: radial-gradient(circle at 50% 70%, #e8c36a 0 24%, #f7ead0 25%); }
.shop-offer {
  position: absolute;
  top: 6px;
  left: 6px;
  font-size: 11px;
  font-weight: 700;
  color: #fff;
  background: #c2410c;
  border-radius: 4px;
  padding: 1px 6px;
}
.shop-name { margin-top: 6px !important; font-weight: 600; font-size: 12px; }
.shop-price { display: flex; align-items: baseline; gap: 6px; }
.shop-price small { font-size: 10px; color: #4a5263; }
.shop-add {
  display: block;
  margin-top: 5px;
  text-align: center;
  font-size: 11px;
  font-weight: 700;
  line-height: 24px;
  border-radius: 5px;
  color: #1d5fd0;
  border: 1px solid #1d5fd0;
}

/* ── WhatsApp phone ── */
.phone {
  align-self: center;
  width: 260px;
  border-radius: 28px;
  padding: 12px;
  background: #1f2937;
  box-shadow: 0 10px 0 -4px #0b1638;
}
.phone-top {
  background: #075e54;
  color: #fff;
  border-radius: 18px 18px 0 0;
  padding: 12px 14px;
  font-size: 14px;
}
.phone-top b, .phone-top small { display: block; }
.phone-top small { opacity: 0.8; font-size: 12px; }
.chat {
  background: #ece5dd;
  border-radius: 0 0 18px 18px;
  padding: 16px 12px 28px;
  min-height: 250px;
}
.bubble {
  position: relative;
  background: #fff;
  color: #1b1f2a;
  border-radius: 10px 10px 10px 2px;
  padding: 10px 10px 20px;
  font-size: 13px;
  line-height: 1.45;
}
.bubble p { margin: 0; }
.pdf {
  display: flex;
  gap: 10px;
  align-items: center;
  margin: 8px 0;
  padding: 8px;
  border-radius: 6px;
  background: #f1f3f6;
  font-weight: 600;
}
.pdf small { display: block; font-weight: 400; color: #4a5263; }
.pdf-icon {
  flex: none;
  font-size: 10px;
  font-weight: 700;
  color: #fff;
  background: #c62828;
  border-radius: 3px;
  padding: 6px 5px;
}
.paylink { color: #1d5fd0; font-weight: 600; text-decoration: underline; }
.time { position: absolute; right: 8px; bottom: 4px; font-size: 11px; color: #4a5263; }

/* ── Backup timeline (slide 7) ── */
.timeline {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin: 8px 0 16px;
  padding: 0;
  position: relative;
}
.timeline::before {
  content: '';
  position: absolute;
  top: 15px;
  left: 12.5%;
  right: 12.5%;
  border-top: 2px solid #c8d0e0;
}
.timeline li { position: relative; text-align: center; margin: 0; }
.node {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  margin: 0 auto 6px;
  border-radius: 50%;
  border: 2px dashed #8a94a8;
  background: #fdfdfb;
  font-weight: 700;
}
.done .node { border: 0; background: #0d7a52; color: #fff; }
.timeline .t { display: block; font-weight: 700; font-variant-numeric: tabular-nums; }
.timeline small { color: #4a5263; font-size: 12px; }

/* ── Controls ── */
.controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
}
.ctl {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: #fff;
  background: #22336b;
}
.ctl:hover { background: #2e4488; }
.ctl svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.ctl svg .fill { fill: currentColor; stroke: none; }
.dots { display: flex; gap: 2px; padding: 0 4px; }
.dot-btn {
  width: 22px;
  height: 36px;
  display: grid;
  place-items: center;
}
.dot-btn::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 4px;
  background: #4a5a8c;
  transition: width 0.2s, background-color 0.2s;
}
.dot-btn.on::before { width: 18px; background: var(--se-cyan); }
.hs-show button:focus-visible {
  outline: 3px solid var(--se-cyan);
  outline-offset: 2px;
  border-radius: 18px;
}

@keyframes feed { from { transform: translateY(-100%); } }
@keyframes line { from { opacity: 0; } }
@keyframes stamp { from { opacity: 0; transform: rotate(-3deg) scale(1.4); } }
@keyframes press {
  50% { transform: translateY(2px); box-shadow: 0 0 0 #07112e; background: var(--se-cyan); color: #04122e; }
  to { background: var(--se-cyan); color: #04122e; }
}

@media (max-width: 480px) {
  .hs-show { padding: 22px 14px 16px; }
  .paper { margin: -5px 14px 0; }
  .art { min-height: 410px; }
}

@media (prefers-reduced-motion: reduce) {
  .slide, .slide.active { transition: none; }
  .receipt, .r-item, .r-late, .r-paid, .caption .k-save { animation: none; }
  .caption .k-save { background: var(--se-cyan); color: #04122e; }
}
</style>
