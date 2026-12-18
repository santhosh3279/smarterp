<script setup>
const steps = [
  { title: 'Bill is ready', text: 'The cashier enters the UPI amount on the Cashier Desk or POS Billing screen.' },
  { title: 'Sent to the EDC machine', text: "Smart ERP sends the amount straight to the cashier's own Paytm EDC machine — no typing on the machine." },
  { title: 'QR on the machine', text: 'The EDC machine shows a UPI QR for exactly that amount.' },
  { title: 'Customer scans and pays', text: 'The customer scans with any UPI app — GPay, PhonePe, Paytm or their bank app.' },
  { title: 'Bill settles itself', text: 'The amount and reference are filled in and locked on the bill. Card swipes work the same way.' },
]
</script>

<template>
  <div class="edc-flow">
    <svg
      class="edc-svg"
      viewBox="0 0 900 340"
      role="img"
      aria-labelledby="edc-flow-title edc-flow-desc"
    >
      <title id="edc-flow-title">Sending a UPI QR from Smart ERP to the EDC machine</title>
      <desc id="edc-flow-desc">
        The bill amount goes from the Smart ERP counter screen to the Paytm EDC machine, which shows a UPI QR.
        The customer scans it with a phone, and the payment confirmation comes back to the bill.
      </desc>

      <defs>
        <marker id="edc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" class="fill-brand" />
        </marker>
        <marker id="edc-arrow-ok" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" class="fill-ok" />
        </marker>
      </defs>

      <!-- Counter screen -->
      <g transform="translate(20,40)">
        <rect x="0" y="0" width="220" height="150" rx="10" class="box" />
        <rect x="0" y="0" width="220" height="26" rx="10" class="fill-brand" />
        <rect x="0" y="16" width="220" height="10" class="fill-brand" />
        <text x="12" y="18" class="t-head">Smart ERP · Cashier Desk</text>
        <text x="14" y="50" class="t-small">Bill  SINV-1042</text>
        <text x="14" y="72" class="t-small">Cash</text>
        <text x="206" y="72" class="t-small" text-anchor="end">₹ 250</text>
        <text x="14" y="94" class="t-small">UPI</text>
        <rect x="120" y="80" width="90" height="20" rx="4" class="field" />
        <text x="204" y="95" class="t-small t-bold" text-anchor="end">₹ 1,000</text>
        <line x1="14" y1="110" x2="206" y2="110" class="rule" />
        <text x="14" y="132" class="t-bold">Total</text>
        <text x="206" y="132" class="t-bold" text-anchor="end">₹ 1,250</text>
        <rect x="70" y="150" width="80" height="12" class="box" />
        <rect x="40" y="162" width="140" height="8" rx="3" class="box" />
        <text x="110" y="200" class="t-label" text-anchor="middle">Counter PC</text>
      </g>

      <!-- Arrow: amount to EDC -->
      <path d="M250,95 C300,95 320,95 368,95" class="arrow" marker-end="url(#edc-arrow)" />
      <text x="310" y="82" class="t-small" text-anchor="middle">₹ 1,000 sent</text>
      <text x="310" y="114" class="t-muted" text-anchor="middle">over the internet</text>

      <!-- EDC machine -->
      <g transform="translate(380,20)">
        <rect x="0" y="0" width="150" height="230" rx="18" class="device" />
        <rect x="14" y="16" width="122" height="122" rx="6" class="screen" />
        <!-- QR code -->
        <g transform="translate(35,26)">
          <rect x="0" y="0" width="80" height="80" class="qr-bg" />
          <g class="qr">
            <rect x="4" y="4" width="22" height="22" /><rect x="54" y="4" width="22" height="22" /><rect x="4" y="54" width="22" height="22" />
            <rect x="9" y="9" width="12" height="12" class="qr-bg" /><rect x="59" y="9" width="12" height="12" class="qr-bg" /><rect x="9" y="59" width="12" height="12" class="qr-bg" />
            <rect x="12" y="12" width="6" height="6" /><rect x="62" y="12" width="6" height="6" /><rect x="12" y="62" width="6" height="6" />
            <rect x="32" y="6" width="6" height="6" /><rect x="42" y="12" width="6" height="6" /><rect x="32" y="20" width="10" height="6" />
            <rect x="32" y="34" width="6" height="6" /><rect x="44" y="30" width="6" height="10" /><rect x="56" y="34" width="10" height="6" />
            <rect x="6" y="34" width="10" height="6" /><rect x="20" y="40" width="6" height="6" /><rect x="68" y="44" width="8" height="6" />
            <rect x="34" y="48" width="6" height="8" /><rect x="46" y="54" width="10" height="6" /><rect x="60" y="56" width="6" height="10" />
            <rect x="34" y="64" width="10" height="6" /><rect x="50" y="68" width="6" height="8" /><rect x="66" y="70" width="10" height="6" />
          </g>
        </g>
        <text x="75" y="124" class="t-screen" text-anchor="middle">Pay ₹ 1,000</text>
        <g class="keys">
          <rect x="22" y="152" width="30" height="16" rx="4" /><rect x="60" y="152" width="30" height="16" rx="4" /><rect x="98" y="152" width="30" height="16" rx="4" />
          <rect x="22" y="174" width="30" height="16" rx="4" /><rect x="60" y="174" width="30" height="16" rx="4" /><rect x="98" y="174" width="30" height="16" rx="4" />
        </g>
        <rect x="30" y="204" width="90" height="6" rx="3" class="slot" />
        <text x="75" y="262" class="t-label" text-anchor="middle">Paytm EDC machine</text>
      </g>

      <!-- Arrow: scan -->
      <path d="M545,95 C590,95 610,95 648,95" class="arrow dashed" marker-end="url(#edc-arrow)" />
      <text x="597" y="82" class="t-small" text-anchor="middle">scan QR</text>
      <text x="597" y="114" class="t-muted" text-anchor="middle">any UPI app</text>

      <!-- Phone -->
      <g transform="translate(660,30)">
        <rect x="0" y="0" width="96" height="170" rx="14" class="device" />
        <rect x="8" y="16" width="80" height="136" rx="6" class="screen" />
        <circle cx="48" cy="62" r="20" class="fill-ok" />
        <path d="M38,62 L46,70 L59,55" class="tick" />
        <text x="48" y="104" class="t-screen" text-anchor="middle">Paid</text>
        <text x="48" y="120" class="t-screen-small" text-anchor="middle">₹ 1,000</text>
        <text x="48" y="208" class="t-label" text-anchor="middle">Customer's phone</text>
      </g>

      <!-- Confirmation back to the bill -->
      <path d="M708,250 C708,330 130,330 130,252" class="arrow ok" marker-end="url(#edc-arrow-ok)" />
      <rect x="305" y="298" width="300" height="28" rx="14" class="pill" />
      <text x="455" y="317" class="t-ok" text-anchor="middle">Paid ✓ amount &amp; reference filled on the bill</text>
    </svg>

    <ol class="edc-steps">
      <li v-for="s in steps" :key="s.title">
        <strong>{{ s.title }}</strong>
        <span>{{ s.text }}</span>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.edc-flow {
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  padding: 20px;
  background: var(--vp-c-bg-soft);
  margin: 16px 0;
}
.edc-svg {
  display: block;
  width: 100%;
  height: auto;
  font-family: var(--vp-font-family-base);
}
.box { fill: var(--vp-c-bg); stroke: var(--vp-c-divider); stroke-width: 1.5; }
.field { fill: var(--vp-c-brand-soft); stroke: var(--vp-c-brand-1); stroke-width: 1.5; }
.rule { stroke: var(--vp-c-divider); stroke-width: 1.5; }
.device { fill: #1f2937; stroke: #111827; stroke-width: 2; }
.screen { fill: #f8fafc; }
.qr-bg { fill: #ffffff; }
.qr rect:not(.qr-bg) { fill: #111827; }
.keys rect { fill: #4b5563; }
.slot { fill: #0b0f17; }
.fill-brand { fill: var(--vp-c-brand-1); }
.fill-ok { fill: #16a34a; }
.tick { fill: none; stroke: #ffffff; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
.arrow { fill: none; stroke: var(--vp-c-brand-1); stroke-width: 2.5; }
.arrow.dashed { stroke-dasharray: 6 5; }
.arrow.ok { stroke: #16a34a; stroke-dasharray: 6 5; }
.pill { fill: var(--vp-c-bg); stroke: #16a34a; stroke-width: 1.5; }
.t-head { fill: #ffffff; font-size: 12px; font-weight: 700; }
.t-small { fill: var(--vp-c-text-1); font-size: 13px; }
.t-bold { fill: var(--vp-c-text-1); font-size: 14px; font-weight: 700; }
.t-muted { fill: var(--vp-c-text-2); font-size: 12px; }
.t-label { fill: var(--vp-c-text-1); font-size: 14px; font-weight: 700; }
.t-screen { fill: #111827; font-size: 13px; font-weight: 700; }
.t-screen-small { fill: #374151; font-size: 12px; }
.t-ok { fill: #16a34a; font-size: 13px; font-weight: 700; }

.edc-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px;
  list-style: none;
  counter-reset: edc;
  padding: 0;
  margin: 20px 0 0;
}
.edc-steps li {
  counter-increment: edc;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 12px 14px;
  background: var(--vp-c-bg);
  font-size: 14px;
  line-height: 1.5;
  margin: 0;
}
.edc-steps li::before {
  content: counter(edc);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-size: 12px;
  font-weight: 700;
  margin-right: 6px;
}
.edc-steps strong { display: inline; }
.edc-steps span { display: block; margin-top: 4px; color: var(--vp-c-text-2); }
</style>
