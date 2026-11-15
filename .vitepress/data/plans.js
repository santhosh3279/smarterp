// ─────────────────────────────────────────────────────────────────────────────
// PRICING — edit this file to change the rates shown on the home and pricing pages.
// All prices below are PLACEHOLDERS. Replace `price` with real figures before going live.
// Set `price: null` to show "Contact us" instead of a number.
// ─────────────────────────────────────────────────────────────────────────────

export const currency = '₹'
export const billingNote = 'Prices exclude GST. Billed per company, per year.'

// Plans mirror the licence tiers in the app (LICENSE_TIERS in ssplbilling/api/license_api.py).
// Tiers are cumulative: each plan includes every screen of the plans before it.
export const plans = [
  {
    id: 'ultra-lite',
    name: 'Ultra Lite',
    tagline: 'One counter getting off paper',
    price: null, // TODO: set yearly price, e.g. 15000
    period: '/ year',
    highlights: [
      'Sales Invoice, POS Billing & Mobile Bill',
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
    tagline: 'Wholesale traders with stores and books',
    price: null, // TODO: set yearly price
    period: '/ year',
    featured: true,
    highlights: [
      'Everything in Lite',
      'Purchase Order & Landed Cost Voucher',
      'Store Transfer, Repack & Stock Reconciliation',
      'General Ledger, Journal, Cheques & reconciliation',
      'Bank statement import & Paytm receipts',
      'Discount rules, cost center & batch reports',
    ],
    cta: 'Book a demo',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Multi-store groups with staff and catalogues',
    price: null, // TODO: set yearly price, or keep null for "Contact us"
    period: '/ year',
    highlights: [
      'Everything in Standard',
      'Online catalogue and ordering for wholesale',
      'In-store TV Display',
      'HRMS with eSSL attendance machines',
      'Incentive earn / redeem program',
      'Order Reminder, Loading Receipt & Parcel Address',
    ],
    cta: 'Contact sales',
  },
]

// Free with every plan — never licence gated in the app.
export const freeScreens = ['Stock Check', 'WhatsApp Link & Chat', 'Competitive Items', 'Document Print']

// One-time and optional charges shown under the plan cards.
export const extras = [
  { item: 'Implementation, data migration & setup', price: null, unit: 'one-time' }, // TODO
  { item: 'On-site staff training (per day)', price: null, unit: 'per day' }, // TODO
  { item: 'AI Chat (add-on, any plan)', price: null, unit: 'per year' }, // TODO
  { item: 'Single screen from a higher plan (add-on)', price: null, unit: 'per screen / year' }, // TODO
  { item: 'Annual support & updates after year 1', price: null, unit: 'per year' }, // TODO
]

export function formatPrice(value) {
  if (value === null || value === undefined) return 'Contact us'
  return currency + Number(value).toLocaleString('en-IN')
}
