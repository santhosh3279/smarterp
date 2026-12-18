<script setup>
import { withBase } from 'vitepress'
import { startingPrice, billingNote } from '../../data/plans.js'

import HeroSlides from './HeroSlides.vue'
</script>

<template>
  <section class="hh" aria-labelledby="hh-title">
    <div class="hh-copy">
      <h1 id="hh-title" class="hh-title"><span>You grow the business.</span> <span>We handle the hard part.</span></h1>
      <p class="hh-lead">
        Smart ERP is GST billing, POS, stock and accounts software for Indian shops, built on ERPNext.
        Billers type at keyboard speed, the cashier collects split payments, and GST, stock and
        ledgers update on their own.
      </p>
      <div class="hh-actions">
        <a class="hh-btn primary" :href="withBase('/contact')">Book a demo</a>
        <a class="hh-btn" :href="withBase('/pricing')">See plans</a>
        <a class="hh-link" :href="withBase('/guide/getting-started')">Read the guide</a>
      </div>
      <p class="hh-price">{{ startingPrice }}. {{ billingNote }}</p>
    </div>

    <HeroSlides />
  </section>
</template>

<style scoped>
.hh {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 48px;
  align-items: center;
  max-width: 1152px;
  margin: 0 auto;
  padding: 40px 24px 56px;
}
@media (min-width: 960px) {
  .hh {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    gap: 64px;
    padding: 72px 24px 88px;
  }
}

.hh-title {
  font-family: var(--se-display);
  font-stretch: 78%;
  font-weight: 700;
  font-size: clamp(42px, 7.2vw, 80px);
  line-height: 0.98;
  letter-spacing: -0.01em;
  color: var(--se-ink);
  margin: 0;
  max-width: 13ch;
  text-wrap: balance;
}
.hh-title span { display: block; }
.hh-title span + span { margin-top: 0.12em; }
.hh-lead {
  margin: 28px 0 0;
  max-width: 54ch;
  font-size: 19px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
.hh-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 16px;
  margin-top: 32px;
}
.hh-btn {
  display: inline-block;
  padding: 0 24px;
  line-height: 48px;
  border-radius: 8px;
  font-size: 17px;
  font-weight: 600;
  text-decoration: none;
  color: var(--se-ink);
  border: 2px solid var(--se-ink);
  transition: background-color 0.15s, color 0.15s;
}
.hh-btn:hover { background: var(--se-ink); color: var(--vp-c-bg); }
.hh-btn.primary { background: #1d5fd0; border-color: #1d5fd0; color: #fff; }
.hh-btn.primary:hover { background: #0e1b45; border-color: #0e1b45; color: #fff; }
.hh-link {
  font-weight: 600;
  color: var(--se-blue);
  text-underline-offset: 4px;
}
.hh-price {
  margin: 20px 0 0;
  font-size: 15px;
  color: var(--vp-c-text-2);
}

.hh a:focus-visible {
  outline: 3px solid var(--se-cyan);
  outline-offset: 3px;
}
</style>
