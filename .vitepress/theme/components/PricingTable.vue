<script setup>
import { plans, extras, billingNote, additionalInfo, amc, formatPrice, startingPrice } from '../../data/plans.js'
import { withBase } from 'vitepress'

defineProps({
  showExtras: { type: Boolean, default: false },
})
</script>

<template>
  <div class="pricing">
    <p class="starting">{{ startingPrice }}</p>
    <div class="plans">
      <div v-for="plan in plans" :key="plan.id" class="plan" :class="{ featured: plan.featured }">
        <div v-if="plan.featured" class="badge">Most popular</div>
        <h3>{{ plan.name }}</h3>
        <p class="tagline">{{ plan.tagline }}</p>
        <div class="price">
          <span v-if="plan.pricePrefix" class="prefix">{{ plan.pricePrefix }}</span>
          <span class="amount">{{ plan.priceText || formatPrice(plan.price) }}</span>
          <span v-if="plan.priceText || plan.price !== null" class="period">{{ plan.period }}</span>
        </div>
        <p class="tabs">{{ plan.tabs }} concurrent tab{{ plan.tabs === 1 ? '' : 's' }}</p>
        <ul class="highlights">
          <li v-for="h in plan.highlights" :key="h">{{ h }}</li>
        </ul>
        <a class="cta" :href="withBase('/contact')">{{ plan.cta }}</a>
      </div>
    </div>
    <p class="note">
      AI Chat is an add-on for any plan, and any single screen from a higher plan can be added on.
      {{ billingNote }}
    </p>

    <div class="amc">
      <div class="amc-head">
        <h3>AMC — Annual Maintenance Contract</h3>
        <span class="amc-price">{{ amc.priceText || formatPrice(amc.price) }}<span class="period"> {{ amc.unit }}</span></span>
      </div>
      <p class="amc-note">{{ amc.note }}</p>
      <div class="amc-lists">
        <div>
          <h4>Included</h4>
          <ul class="amc-services">
            <li v-for="s in amc.services" :key="s">{{ s }}</li>
          </ul>
        </div>
        <div>
          <h4>Not included</h4>
          <ul class="amc-services amc-excluded">
            <li v-for="s in amc.notIncluded" :key="s">{{ s }}</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="additional">
      <h3>Additional information</h3>
      <div class="additional-grid">
        <div v-for="a in additionalInfo" :key="a.title" class="additional-item">
          <strong>{{ a.title }}</strong>
          <p>{{ a.details }}</p>
        </div>
      </div>
    </div>

    <table v-if="showExtras" class="extras">
      <thead>
        <tr><th>Optional service</th><th>Rate</th><th>Billed</th></tr>
      </thead>
      <tbody>
        <tr v-for="e in extras" :key="e.item">
          <td>{{ e.item }}</td>
          <td>{{ e.priceText || formatPrice(e.price) }}</td>
          <td>{{ e.unit }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.plans {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  margin-top: 16px;
}
@media (min-width: 640px) {
  .plans { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 1100px) {
  .plans { grid-template-columns: repeat(4, 1fr); }
}
.plan {
  position: relative;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  padding: 24px;
  background: var(--vp-c-bg-soft);
}
.plan.featured {
  border: 2px solid var(--vp-c-brand-1);
}
.badge {
  position: absolute;
  top: -12px;
  right: 20px;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-size: 12px;
  font-weight: 600;
  padding: 2px 10px;
  border-radius: 999px;
}
.plan h3 {
  margin: 0;
  font-size: 20px;
  border: none;
  padding: 0;
}
.tagline {
  margin: 4px 0 16px;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.5;
}
.price {
  margin-bottom: 12px;
}
.amount {
  font-size: 30px;
  font-weight: 700;
}
.period {
  color: var(--vp-c-text-2);
  margin-left: 4px;
}
.prefix {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}
.starting {
  display: inline-block;
  margin: 0;
  padding: 4px 14px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 700;
}
.tabs {
  margin: 0 0 12px;
  font-size: 14px;
  font-weight: 600;
}
.amc {
  margin-top: 28px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  padding: 20px 24px;
  background: var(--vp-c-bg-soft);
}
.amc-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
}
.amc h3 {
  margin: 0;
  font-size: 18px;
  border: none;
  padding: 0;
}
.amc-price {
  font-size: 20px;
  font-weight: 700;
}
.amc-note {
  margin: 6px 0 12px;
  font-size: 14px;
  color: var(--vp-c-text-2);
}
.amc-lists {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px 32px;
}
.amc-lists h4 {
  margin: 0 0 6px;
  font-size: 14px;
  font-weight: 700;
}
.amc-services {
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 14px;
}
.amc-services li {
  position: relative;
  padding-left: 22px;
  line-height: 1.6;
}
.amc-services li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--vp-c-brand-1);
  font-weight: 700;
}
.amc-excluded li::before {
  content: '✕';
  color: var(--vp-c-text-3);
}
.additional {
  margin-top: 28px;
}
.additional h3 {
  margin: 0 0 12px;
  font-size: 18px;
  border: none;
  padding: 0;
}
.additional-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}
.additional-item {
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 16px 18px;
}
.additional-item strong {
  font-size: 15px;
}
.additional-item p {
  margin: 6px 0 0;
  font-size: 14px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}
.highlights {
  list-style: none;
  padding: 0;
  margin: 0 0 12px;
  font-size: 14px;
}
.highlights {
  flex: 1;
}
.highlights li {
  padding-left: 22px;
  position: relative;
  line-height: 1.6;
  margin: 4px 0;
}
.highlights li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--vp-c-brand-1);
  font-weight: 700;
}
.cta {
  display: block;
  text-align: center;
  padding: 10px 16px;
  border-radius: 20px;
  font-weight: 600;
  text-decoration: none !important;
  border: 1px solid var(--vp-c-brand-1);
  color: var(--vp-c-brand-1) !important;
}
.featured .cta {
  background: var(--vp-c-brand-1);
  color: var(--vp-c-white) !important;
}
.note {
  font-size: 13px;
  color: var(--vp-c-text-2);
  margin-top: 12px;
}
.extras {
  margin-top: 24px;
  width: 100%;
  display: table;
}
</style>
