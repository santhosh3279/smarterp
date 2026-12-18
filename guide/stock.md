---
description: "Inventory in Smart ERP: store transfer, repack, stock reconciliation, barcodes, item variants, batches and MRP batches."
---

# Inventory & stock

Stock is updated automatically by sales and purchase bills. The screens below handle everything else.

| Screen | Use it to |
|---|---|
| **Store Transfer** (Shift+F9) | Move stock between stores or warehouses |
| **Repack Entry** | Convert bulk stock into smaller packs, or raw items into finished goods |
| **Stock Reconciliation** | Correct system stock to match a physical count |
| **Stock Check** | Look up stock and selling price quickly, including on a phone |
| **Landed Cost Voucher** | Add freight and other charges to stock value |
| **Print Barcodes** | Print barcode labels for items |
| **Loading Receipt** | Record goods loaded onto a vehicle for dispatch |
| **Parcel Address** | Keep delivery addresses for parcels and print labels |

## Physical stock count

1. Count the stock in the store.
2. Open **Stock Reconciliation** and select the warehouse.
3. Enter the counted quantity for each item. The difference is shown.
4. Submit. Stock and stock value are adjusted.

## Printing barcodes

1. Open **Print Barcodes**.
2. Add items and the number of labels for each.
3. Print to the label printer.

## Items, variants and batches

- **Variants** — mark an item as a template with attributes (size, colour) and create or link its variants from the item window. Templates are hidden from billing search; only variants are billed.
- **Batches** — enable batch tracking on the item's Batch tab. Purchase Invoice picks or creates the batch; Store Transfer, Stock Reconciliation and billing show a batch column.
- **MRP batches** — each batch can have its own price list. When a supplier's MRP changes, open Price List Update from the Purchase Invoice and choose **+ New Batch**: enter the new MRP and the batch is created with the current selling rates, named from the MRP (and the expiry date, when set).
- **Convert to Batch Item** — in Modify Submitted, convert one or many existing items to batch items at once.
- **Item Barcodes** — on a phone, scan to add barcodes and UOM conversions to an existing item.

## Related reports

Stock Status, Stock Aging, Fast Moving Items and Material Transfer — see [Reports](./reports). The Stock Status Report also suggests safety stock, max stock and minimum order quantities — see [Stock Status Report and Suggest](./reports#stock-status-report-and-suggest).
