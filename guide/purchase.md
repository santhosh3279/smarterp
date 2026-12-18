---
description: "Purchase in Smart ERP: purchase invoices, Purchase Desk, purchase orders, price list updates, schemes, agreed rates, Order Reminder and Auto PO."
---

# Purchase

## Purchase Invoice

1. Open **Purchase Invoice**.
2. Select the supplier (create a new one inline if needed — GSTIN and pincode are checked).
3. Enter the supplier's bill number and date.
4. Add items with quantity and rate. New items can be created from the same screen, including a photo.
5. Save. The invoice is staged for review.

While entering rows:

- Type sums such as `120*12` or `450-30` in the rate field.
- Type the net rate in the DISC column and the discount % is worked out for you.
- Click **Amount** to see the tax-inclusive value.
- A floating window shows the highlighted item's purchase schemes, and a row billed above the supplier's agreed rate turns red.

Supplier bill number, supplier bill date and remarks can be corrected on a submitted purchase invoice. The same supplier bill number cannot be entered twice for one supplier in a fiscal year.

## Purchase Desk

**Purchase Desk** (Shift+F4) lists staged purchase invoices. A supervisor checks them and submits — stock and supplier ledger are updated on submit.

## Purchase Order

**Purchase Order** (Shift+F7) records what you ordered from a supplier. Receive it later as a purchase invoice.

## Price List Update

Update selling or buying rates for many items at once — useful after a supplier price change. For batch items, pick a batch to see and edit its own prices, or create a new MRP batch.

## Pack size, schemes and agreed rates

The item's **Pack & Schemes** tab records the pack size, the supplier's schemes (for example 10 + 1 free) and **supplier agreed rates**. Purchase Invoice uses them to show the schemes while billing and to flag any row billed above the agreed rate.

## Competitive Items

Group items that compete on price into a **Competitive Item** with its own price list percentages. When the item's purchase rate changes, Price List Update applies those percentages ahead of the supplier's own percentages.

## Order Reminder

**Order Reminder** lists the suppliers due for ordering today, based on each supplier's ordering schedule, so nothing is missed on busy days.

- **Periodic** tab — suppliers due by schedule.
- **Stock Based Order** tab — suppliers with items below minimum stock.
- **Create PO** opens the **Auto PO** window, where quantities are prefilled from stock levels and each item's pack size and schemes are shown. Review them, update the forecast if needed, and create the purchase order.

## Landed Cost Voucher

Spread freight, loading and other charges across the items of a purchase so that stock value reflects the true cost.
