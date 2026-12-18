---
description: "Payments and ledgers in Smart ERP: receipts, bank statement import and reconciliation, Party Bills, General Ledger, cheques and cash box entries."
---

# Payments & ledgers

## Payment Receipt

**Payment Receipt** (Shift+F3) records money received from a customer or paid to a supplier.

1. Choose **Receive** or **Pay**.
2. Select the party.
3. Enter the amount and mode (cash, bank, UPI, cheque).
4. Optionally allocate against outstanding bills.
5. Save.

## Bank Statement import

Upload the bank statement as Excel or PDF. Columns are mapped once per bank, each line is matched against ledger entries already booked, and the missing ones are posted one by one.

- The live ledger balance of the selected bank is shown while you work.
- A statement line that matches a pending cheque or standing instruction is cleared in one click instead of being posted again.
- The **Not in Bank** tab lists bank ledger entries that are missing from the statement, with the party for each, so wrong entries can be found and cancelled.

## Paytm receipts

**Paytm Receipt** sends a payment request to the customer's phone or the shop's card machine and books the Payment Entry automatically when the customer pays. **Paytm Unknown Payments** lists money received through Paytm that was not started from Smart ERP, so it can be receipted against the right customer. See [Paytm & UPI](./paytm).

## Customer Ledger

**Customer Ledger** (Shift+F6) shows every transaction of a customer with a running balance. Click any line to see the voucher behind it. Balances refresh live when a new bill or payment is posted.

## General Ledger

Browse any account — cash, bank, expenses, income — with running balance and date filters. Arrow buttons move the dates by one day, and a button in the header shows or hides cancelled entries.

## Party Bills

**Party Bills** (Standard plan) shows every paid, unpaid and draft bill of one customer or supplier — or of all customers or suppliers between two dates.

- Month buttons and filter boxes under each column heading narrow the list; a status filter picks paid, unpaid or draft.
- The **Payments and journals** tab lists the entries linked to the bills, with their account, and lets you unlink an entry from a bill.

## Journal / Contra

**Journal Contra** (Shift+F8) records manual adjustments and transfers between cash and bank accounts.

## Cash Box Entry

Record day-to-day shop expenses paid in cash.

## Cheque Register

Track cheques received and issued, with their clearing status. Cheque amounts can be allocated to outstanding bills when entered.

**Standing instructions** are kept in the same register. Set them to **Auto** and they are paid on the due date.

## Unreconciled Entries & Payment Reconciliation

List payments not yet matched to invoices and link them, so that outstanding balances are accurate. A daily automatic reconcile can be switched on from the Unreconciled page.

## Chart of Accounts

View the account tree and create new accounts where permitted.
