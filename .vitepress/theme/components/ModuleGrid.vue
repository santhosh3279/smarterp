<script setup>
// modules.json groups the app's dashboard tiles for visitors (ids from LICENSE_TIERS in
// ssplbilling/api/license_api.py); tiers.json is a copy of license_tiers from license_features.json.
import modules from '../../data/modules.json'
import { tiers, free, addons } from '../../data/tiers.json'

const tierOf = {}
for (const t of tiers) for (const id of t.tiles) tierOf[id] = { id: t.id, label: t.label }
for (const id of free) tierOf[id] = { id: 'free', label: 'Free' }
for (const id of addons) tierOf[id] = { id: 'addon', label: 'Add-on' }

const categories = Object.entries(modules).map(([name, items]) => ({
  name,
  items: items.map((i) => ({ ...i, tier: tierOf[i.id] })),
}))
</script>

<template>
  <p class="legend">
    Badge = lowest plan that includes the screen. Plans are cumulative, so every higher plan includes it too. Add-on screens are bought separately for any plan.
  </p>
  <div class="module-grid">
    <div v-for="cat in categories" :key="cat.name" class="module">
      <h3>{{ cat.name }}</h3>
      <span class="count">{{ cat.items.length }} screens</span>
      <ul>
        <li v-for="item in cat.items" :key="item.id">
          <span>{{ item.name }}</span>
          <span v-if="item.tier" class="tier" :class="'tier-' + item.tier.id">{{ item.tier.label }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.module-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
  margin-top: 16px;
}
.module {
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 18px 20px;
  background: var(--vp-c-bg-soft);
}
.module h3 {
  margin: 0;
  font-size: 17px;
  border: none;
  padding: 0;
}
.count {
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.module ul {
  margin: 10px 0 0;
  font-size: 14px;
  line-height: 1.7;
  list-style: none;
  padding-left: 0;
}
.module li {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
}
.legend {
  font-size: 14px;
  color: var(--vp-c-text-2);
}
.tier {
  flex: none;
  font-size: 11px;
  font-weight: 600;
  padding: 0 8px;
  border-radius: 999px;
  line-height: 1.7;
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
}
.tier-lite { color: var(--vp-c-brand-1); border-color: var(--vp-c-brand-soft); }
.tier-standard { color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); border-color: transparent; }
.tier-enterprise { color: var(--vp-c-bg); background: var(--vp-c-brand-1); border-color: transparent; }
.tier-addon { color: var(--vp-c-warning-1, #b45309); border-color: currentColor; }
.tier-free { color: var(--vp-c-green-1, #16a34a); border-color: currentColor; }
</style>
