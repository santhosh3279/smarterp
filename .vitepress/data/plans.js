// ─────────────────────────────────────────────────────────────────────────────
// PRICING — edit this file to change the rates shown on the home and pricing pages.
// All prices below are PLACEHOLDERS. Replace `price` with real figures before going live.
// Set `price: null` to show "Contact us" instead of a number.
// ─────────────────────────────────────────────────────────────────────────────

export const currency = '₹'
export const billingNote = 'Prices exclude GST. Billed per company, per year.'

// Shown above the plan cards on the home and pricing pages.
export const startingPrice = 'Plans start at ₹10,000 onwards'

// Plans mirror the licence tiers in the app (LICENSE_TIERS in ssplbilling/api/license_api.py).
// Tiers are cumulative: each plan includes every screen of the plans before it.
export const plans = [
  {
    id: 'ultra-lite',
    name: 'Ultra Lite',
    tagline: 'One counter getting off paper',
    tabs: 1,
    price: null, // TODO: set exact yearly price
    // `priceText` overrides the formatted price, e.g. for a "starts at" figure.
    priceText: '₹10,000',
    pricePrefix: 'Starts at',
    period: 'onwards',
    highlights: [
      'Sales Invoice & POS Billing',
      'Cashier Desk on desktop and phone',
      'Payment Receipt & Customer Ledger',
      'Cash Box Entry & Daily Report',
    ],
    cta: 'Talk to us',
  },
  {
    id: 'lite',
    name: 'Lite',
    tagline: 'Shops that buy, label and report',
    tabs: 3,
    price: null, // TODO: set yearly price
    period: '/ year',
    highlights: [
      'Everything in Ultra Lite',
      'Quotation & Sales Order',
      'Cancellation & Modify Submitted Bill',
      'Purchase Invoice, Price List Update & Purchase Desk',
      'Barcode printing & Item Barcodes on phone',
      'Stock Ledger, Outstanding & 9 business reports',
    ],
    cta: 'Talk to us',
  },
  {
    id: 'standard',
    name: 'Standard',
    tagline: 'Traders with stores and books',
    tabs: 10,
    price: null, // TODO: set yearly price
    period: '/ year',
    featured: true,
    highlights: [
      'Everything in Lite',
      'Purchase Order & Landed Cost Voucher',
      'Store Transfer, Repack & Stock Reconciliation',
      'General Ledger, Party Bills, Journal, Cheques & reconciliation',
      'Bank statement import & Paytm receipts',
      'Discount rules, cost center & batch reports',
    ],
    cta: 'Book a demo',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Multi-store groups with staff and catalogues',
    tabs: 100,
    price: null, // TODO: set yearly price, or keep null for "Contact us"
    period: '/ year',
    highlights: [
      'Everything in Standard',
      'Mobile Bill and Stock Check on phones',
      'WhatsApp integration: bills, pay links and chat',
      'Online catalogue and ordering for wholesale',
      'In-store TV Display',
      'HRMS with eSSL attendance machines',
      'Incentive earn / redeem program',
      'Order Reminder, Loading Receipt & Parcel Address',
    ],
    cta: 'Contact sales',
  },
]

// `tabs` = concurrent tabs the licence allows (max_tabs in the app's licence) across all users.

// AMC (annual maintenance contract) — shown under the plan cards, above Additional information.
export const amc = {
  // AMC = 15% of the implementation cost, per year (from year 2).
  rate: 0.15,
  priceText: '15% of implementation cost',
  price: null,
  unit: 'per year',
  note: 'Keeps your Smart ERP updated and supported after the first year.',
  services: [
    'Software updates and bug fixes',
    'New features released during the AMC period',
    'Remote support during business hours',
    'Licence renewal without reinstalling',
    'Help with printers, Paytm machines and WhatsApp setup',
    'Health check and backup review once a year',
  ],
  notIncluded: [
    'On-site visits (charged per visit)',
    'New customisations, reports or print formats',
    'Hardware: servers, printers, scanners, card machines',
    'Data entry and data migration',
    'Third-party fees: Paytm, WhatsApp gateway, SMS, VPS, AI subscriptions',
    'Fixes for issues caused by changes made outside Smart ERP',
  ],
}

// Cloud hosting packages (Smart ERP hosted on a Hostinger VPS). Shown on the home page and pricing page.
export const cloudHosting = {
  provider: 'Hostinger',
  priceText: '₹2,500',
  suffix: 'onwards',
}

// Shown as its own section under the plan cards.
export const additionalInfo = [
  { title: 'Paytm seamless integration', details: 'Card and UPI payments from Paytm are recorded on the bill automatically — no retyping amounts or references.' },
  { title: 'QR straight to the EDC machine', details: 'Send the bill amount to the Paytm EDC (card swiping) machine, which shows the UPI QR to the customer. Card swipes are recorded the same way.' },
  { title: 'All common printers', details: 'Thermal receipt printers, barcode label printers, laser and inkjet printers — any printer your computer can print to.' },
  { title: 'Cloud hosting', details: 'Smart ERP hosted for you on a Hostinger VPS: no server to buy, no upfront hardware cost. Packages start at ₹2,500 onwards.' },
  { title: 'Bank integration', details: 'Import bank statements, match them to the ledger and post the missing entries.' },
  { title: 'WhatsApp integration', details: 'Send bills, ledgers and pay links on WhatsApp, and chat with customers from Smart ERP. Included in Enterprise.' },
]


// One-time and optional charges shown under the plan cards.
export const extras = [
  { item: 'Implementation, data migration & setup', price: null, unit: 'one-time' }, // TODO
  { item: 'On-site staff training (per day)', price: null, unit: 'per day' }, // TODO
  { item: 'AI Chat (add-on, any plan)', price: null, unit: 'per year' }, // TODO
  { item: 'Single screen from a higher plan (add-on)', price: null, unit: 'per screen / year' }, // TODO
  { item: 'AMC — annual maintenance after year 1', priceText: '15% of implementation cost', unit: 'per year' },
]

export function formatPrice(value) {
  if (value === null || value === undefined) return 'Contact us'
  return currency + Number(value).toLocaleString('en-IN')
}
