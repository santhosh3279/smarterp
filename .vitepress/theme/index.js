import DefaultTheme from 'vitepress/theme'
import PricingTable from './components/PricingTable.vue'
import ModuleGrid from './components/ModuleGrid.vue'
import EdcQrFlow from './components/EdcQrFlow.vue'
import HomeHero from './components/HomeHero.vue'
import HomeFeatures from './components/HomeFeatures.vue'
import HomeCloud from './components/HomeCloud.vue'
import HomeOwners from './components/HomeOwners.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('PricingTable', PricingTable)
    app.component('ModuleGrid', ModuleGrid)
    app.component('EdcQrFlow', EdcQrFlow)
    app.component('HomeHero', HomeHero)
    app.component('HomeFeatures', HomeFeatures)
    app.component('HomeCloud', HomeCloud)
    app.component('HomeOwners', HomeOwners)
  },
}
