---
description: "Create sales bills in Smart ERP: keyboard entry, barcode scanning, batches, multi-UOM items, offers, quotations, sales orders and corrections."
---

# Sales & billing

Billing in Smart ERP is done in **two steps**: the biller prepares the bill as a draft, and the cashier collects payment and submits it. This keeps the billing counter moving while payment is handled separately.

```
Biller: Sales Invoice  ──save draft──▶  Cashier Desk  ──collect & submit──▶  Printed bill
```

Small shops that bill and collect at the same counter can use [Single Entry](#single-entry) instead.

## Creating a bill

1. Open **Sales Invoice** from the Dashboard (or press **F2** for a new bill).
2. Choose the **series** (Page Up jumps to it). The series decides the price list, tax rate and print format.
3. Select the **customer**. Search by name, mobile number or code. Press the create option to add a new customer with address and GSTIN.
4. Add items:
   - Scan the barcode, or type the item code and press **Enter**, or
   - Search by item name.
5. Enter the **quantity**. Rate and discount fill in from the price list and discount rules; change them if you are allowed to.
6. Press **End** to jump to discount, then **Ctrl+S** or **F8** to save.

The bill is now a **draft** and appears at the Cashier Desk. Stock is updated when the bill is saved.

::: tip Customer history
While billing, you can view the customer's previous purchases and outstanding balance without leaving the screen.
:::

## Editing or deleting a draft

Open the draft from the bill list, make changes and save again. Drafts can be deleted until the cashier submits them.

## Single Entry

For counters where the same person bills and collects payment, **Single Entry** combines both steps into one screen.

## Quotation

**Quotation** (Shift+F10) records a price offer for a customer without affecting stock. Convert it into a sales order or bill when the customer confirms.

## Sales Order

Use **Sales Order** to book an order now and bill it later — for example, when goods are packed and dispatched over several days.

When the goods are ready, **Create Sales Invoice** on a submitted order makes a draft bill with the order's items and taxes, using your own warehouse, cost center and the series price list. The draft opens in Sales Invoice for review.

## Catalogue

**Catalogue Viewer** shows items with images and offers, so customers can browse and build an order with the salesperson. The cart turns into an order or bill. See [Catalogue & TV Display](./catalogue) for setting up catalogues, customer logins and in-store screens.

## Customer Enquiry

Record what a customer asked for that you didn't have in stock. Use it to plan purchases.

## Batches and multi-UOM items

For batch-tracked items, a batch picker opens on the row so you choose the batch being sold. For items sold in several units (piece, box, case), you pick the unit first and then the quantity, and the conversion factor is shown next to the UOM on every row.

Changing the item on a row asks for confirmation first, on new and saved bills alike, so a stray keystroke does not replace an item.

## Offers while billing

When an item has a discount rule, its offer shows on the row as you enter quantity — including a hint such as "add 2 more to get the offer" when the customer is close to the next slab.

## Corrections after submit

| Need | Screen |
|---|---|
| Cancel a submitted bill | **Cancellation** — stock, ledger and incentive entries are reversed automatically |
| Change the date of a submitted bill | **Modify Submitted** |

Both screens are normally limited to supervisors.
