import { defineConfig } from 'vitepress'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'

// Set SITE_BASE=/docs/ when nginx serves the site under a sub-path instead of its own domain.
const base = process.env.SITE_BASE || '/'

// Public address of the site, e.g. SITE_URL=https://www.example.com. Needed for the sitemap,
// canonical links, robots.txt and absolute share-image URLs; they are left out when it is unset.
const siteUrl = (process.env.SITE_URL || '').replace(/\/$/, '')
const abs = (path) => (siteUrl ? siteUrl + base.replace(/\/$/, '') + path : base.replace(/\/$/, '') + path)

const siteName = 'Smart ERP'
const defaultDescription =
  'GST billing, POS, stock and accounts software for Indian shops, built on ERPNext.'

// Structured data for the home page: who makes Smart ERP and what it is.
const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'Sundaram and Sons Private Ltd.',
      brand: siteName,
      url: abs('/'),
      logo: abs('/logo.png'),
      email: 'smarterp96@gmail.com',
      telephone: '+91-9400319157',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: '+91-9400319157',
        email: 'smarterp96@gmail.com',
        areaServed: 'IN',
        availableLanguage: ['en'],
      },
    },
    {
      '@type': 'SoftwareApplication',
      name: siteName,
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Billing and POS software',
      operatingSystem: 'Web browser',
      description: defaultDescription,
      url: abs('/'),
      image: abs('/og-image.png'),
      offers: {
        '@type': 'Offer',
        price: '10000',
        priceCurrency: 'INR',
        description: 'Plans start at ₹10,000 onwards, per company per year, excluding GST.',
        url: abs('/pricing'),
      },
    },
  ],
}

export default defineConfig({
  base,
  lang: 'en-IN',
  title: siteName,
  titleTemplate: ':title | Smart ERP',
  description: defaultDescription,
  cleanUrls: true,
  ...(siteUrl ? { sitemap: { hostname: siteUrl + base } } : {}),

  // Per-page share tags and canonical link, from each page's title and description.
  transformPageData(pageData) {
    const fm = pageData.frontmatter
    const path = '/' + pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    const title = fm.layout === 'home' ? `${fm.title} | ${siteName}` : `${pageData.title} | ${siteName}`
    const description = fm.description || defaultDescription
    fm.head ??= []
    fm.head.push(
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
    )
    if (siteUrl) {
      fm.head.push(['link', { rel: 'canonical', href: abs(path) }], ['meta', { property: 'og:url', content: abs(path) }])
    }
    if (fm.layout === 'home') {
      fm.head.push(['script', { type: 'application/ld+json' }, JSON.stringify(homeJsonLd)])
    }
  },

  // robots.txt: allow everything, and point to the sitemap when the site address is known.
  buildEnd({ outDir }) {
    const lines = ['User-agent: *', 'Allow: /']
    if (siteUrl) lines.push('', `Sitemap: ${abs('/sitemap.xml')}`)
    writeFileSync(join(outDir, 'robots.txt'), lines.join('\n') + '\n')
  },
  srcExclude: ['README.md'],
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: `${base}favicon.png` }],
    ['meta', { name: 'theme-color', content: '#13224f' }],
    ['meta', { property: 'og:site_name', content: siteName }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'en_IN' }],
    ['meta', { property: 'og:image', content: abs('/og-image.png') }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: 'Smart ERP: GST billing, POS and stock software for Indian shops' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    // Anek Latin: display headings on the home page. Includes the ₹ sign.
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Anek+Latin:wdth,wght@75..125,400..800&display=swap' }],
  ],

  vite: {
    server: {
      // Requests arrive through nginx with the public host name; allow them in dev mode.
      allowedHosts: true,
    },
  },

  themeConfig: {
    logo: { src: '/logo-mark.png', alt: 'Smart ERP' },
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Pricing', link: '/pricing' },
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Features', link: '/features' },
      { text: 'FAQ', link: '/faq' },
      { text: 'Contact', link: '/contact' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Start here',
          items: [
            { text: 'Getting started', link: '/guide/getting-started' },
            { text: 'Dashboard & navigation', link: '/guide/dashboard' },
            { text: 'Keyboard shortcuts', link: '/guide/shortcuts' },
          ],
        },
        {
          text: 'Daily work',
          items: [
            { text: 'Sales & billing', link: '/guide/sales' },
            { text: 'Cashier desk', link: '/guide/cashier' },
            { text: 'POS & phone billing', link: '/guide/pos-mobile' },
            { text: 'Purchase', link: '/guide/purchase' },
            { text: 'Inventory & stock', link: '/guide/stock' },
            { text: 'Payments & ledgers', link: '/guide/accounts' },
            { text: 'Paytm & UPI', link: '/guide/paytm' },
          ],
        },
        {
          text: 'More modules',
          items: [
            { text: 'Pricing, discounts & offers', link: '/guide/discounts' },
            { text: 'Catalogue & TV Display', link: '/guide/catalogue' },
            { text: 'WhatsApp & email', link: '/guide/whatsapp' },
            { text: 'AI Chat', link: '/guide/ai-chat' },
            { text: 'GST & compliance', link: '/guide/gst' },
            { text: 'Incentives & loyalty', link: '/guide/incentives' },
            { text: 'HRMS & payroll', link: '/guide/hrms' },
            { text: 'Reports', link: '/guide/reports' },
          ],
        },
        {
          text: 'Administration',
          items: [
            { text: 'Users, access & settings', link: '/guide/admin' },
            { text: 'Printing', link: '/guide/printing' },
          ],
        },
      ],
    },
    search: { provider: 'local' },
    outline: [2, 3],
    footer: {
      message: 'Smart ERP — built on Frappe / ERPNext v16. Call <a href="tel:+919400319157">+91 94003 19157</a> or email <a href="mailto:smarterp96@gmail.com">smarterp96@gmail.com</a>',
      copyright: `© ${new Date().getFullYear()} Sundaram and Sons Private Ltd.`,
    },
  },
})
