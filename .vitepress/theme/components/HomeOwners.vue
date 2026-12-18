<script setup>
import { withBase } from 'vitepress'

const points = [
  {
    title: 'Many shops, one umbrella',
    text: 'Run every shop, godown and counter under one company. Stock, cash and bills stay in one system, and each user works in their own store.',
    link: '/contact',
    linkText: 'Tell us about your shops',
  },
  {
    title: 'Easy reports',
    text: 'Daily report, store-wise sales, fast movers, stock aging and outstanding customers, ready at day end and exported to Excel in a click.',
    link: '/guide/reports',
    linkText: 'Browse the reports',
  },
  {
    title: 'Easy monitoring',
    text: 'Watch cash by floor, shop and counter, and see bills and ledger balances update on every screen the moment they are saved.',
    link: '/guide/cashier',
    linkText: 'Cash and counters',
  },
  {
    title: 'Forecast orders in a few clicks',
    text: "Smart ERP suggests what to order from past sales, last year's season and supplier schemes. Review it in the Auto PO window and create the purchase order.",
    link: '/guide/reports#stock-status-report-and-suggest',
    linkText: 'How Suggest works',
  },
]
</script>

<template>
  <section class="ho" aria-labelledby="ho-title">
    <div class="ho-inner">
      <h2 id="ho-title">One owner, many shops.</h2>
      <ul class="ho-list">
        <li v-for="p in points" :key="p.title">
          <h3>{{ p.title }}</h3>
          <p>{{ p.text }}</p>
          <a :href="withBase(p.link)">{{ p.linkText }}</a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.ho {
  background: var(--se-tint);
  padding: 56px max(24px, calc((100% - 1104px) / 2)) 60px;
}
.ho-inner { max-width: 1104px; margin: 0 auto; }
.ho h2 {
  font-family: var(--se-display);
  font-stretch: 80%;
  font-weight: 700;
  font-size: clamp(28px, 3.6vw, 38px);
  line-height: 1.05;
  color: var(--se-ink);
  margin: 0 0 28px;
}
.ho-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 28px;
}
@media (min-width: 640px) {
  .ho-list { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 40px; }
}
@media (min-width: 1024px) {
  .ho-list { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px; }
}
.ho-list li {
  margin: 0;
  padding-top: 16px;
  border-top: 3px solid var(--se-blue);
  display: flex;
  flex-direction: column;
}
.ho-list h3 {
  font-family: var(--se-display);
  font-stretch: 85%;
  font-weight: 700;
  font-size: 23px;
  line-height: 1.15;
  color: var(--se-ink);
  margin: 0;
}
.ho-list p {
  margin: 10px 0 0;
  font-size: 15px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
  flex: 1;
}
.ho-list a {
  margin-top: 12px;
  font-size: 15px;
  font-weight: 600;
  color: var(--se-blue);
  text-decoration: underline;
  text-underline-offset: 4px;
}
</style>
