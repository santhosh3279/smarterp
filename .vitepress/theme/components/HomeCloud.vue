<script setup>
import { withBase } from 'vitepress'
import { cloudHosting } from '../../data/plans.js'

const points = [
  { title: 'No server at the shop', text: `Smart ERP runs on a ${cloudHosting.provider} VPS. Counters open it in a browser.` },
  { title: 'No upfront hardware cost', text: 'Pay for a cloud package instead of buying and maintaining a server.' },
  { title: 'Every branch on one system', text: 'Shops, godowns and the office connect over the internet to the same data.' },
  { title: 'Backups every 6 hours', text: 'Your data is copied to the cloud automatically, four times a day.' },
]
</script>

<template>
  <section class="hs hc" aria-labelledby="hc-title">
    <div class="hc-copy">
      <h2 id="hc-title">Worry less about hardware.</h2>
      <p class="hc-lead">
        Run Smart ERP on our affordable cloud packages on {{ cloudHosting.provider }}. We host it for you,
        so there is no server to buy and nothing to look after at the shop.
      </p>
      <p class="hc-price">
        <span class="hc-from">Cloud packages start at</span>
        <span class="hc-amount">{{ cloudHosting.priceText }}</span>
        <span class="hc-suffix">{{ cloudHosting.suffix }}</span>
      </p>
      <a class="hc-btn" :href="withBase('/contact')">Ask about cloud hosting</a>
      <p class="hc-alt">Prefer your own server? Smart ERP runs on your premises too.</p>
    </div>
    <dl class="hc-points">
      <div v-for="p in points" :key="p.title">
        <dt>{{ p.title }}</dt>
        <dd>{{ p.text }}</dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
.hc {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 40px;
  align-items: start;
}
@media (min-width: 900px) {
  .hc { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 72px; }
}
.hc h2 {
  font-family: var(--se-display);
  font-stretch: 80%;
  font-weight: 700;
  font-size: clamp(32px, 4.6vw, 48px);
  line-height: 1.02;
  color: var(--se-ink);
  margin: 0;
  max-width: 14ch;
}
.hc-lead {
  margin: 16px 0 0;
  max-width: 48ch;
  font-size: 18px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}
.hc-price {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
  margin: 28px 0 0;
  color: var(--vp-c-text-1);
}
.hc-from { font-size: 16px; font-weight: 600; flex-basis: 100%; color: var(--vp-c-text-2); }
.hc-amount {
  font-family: var(--se-display);
  font-stretch: 85%;
  font-weight: 700;
  font-size: 44px;
  line-height: 1;
  color: var(--se-ink);
}
.hc-suffix { font-size: 17px; color: var(--vp-c-text-2); }
.hc-btn {
  display: inline-block;
  margin-top: 24px;
  padding: 0 24px;
  line-height: 48px;
  border-radius: 8px;
  background: #1d5fd0;
  color: #fff;
  font-size: 17px;
  font-weight: 600;
  text-decoration: none;
}
.hc-btn:hover { background: #0e1b45; }
.hc-alt { margin: 14px 0 0; font-size: 14px; color: var(--vp-c-text-2); }

.hc-points {
  margin: 0;
  display: grid;
  gap: 0;
  border-top: 2px solid var(--se-ink);
}
.hc-points > div {
  padding: 18px 0;
  border-bottom: 1px solid var(--vp-c-divider);
}
.hc-points dt { font-size: 17px; font-weight: 700; color: var(--vp-c-text-1); }
.hc-points dd { margin: 4px 0 0; font-size: 15px; line-height: 1.55; color: var(--vp-c-text-2); }
</style>
