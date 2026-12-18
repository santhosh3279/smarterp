---
description: "Paytm and UPI in Smart ERP: send amounts to the Paytm EDC machine, UPI QR, pay links on WhatsApp, Paytm receipts and unknown payments."
---

# Paytm & UPI

Smart ERP works with Paytm EDC (card swiping) machines and Paytm UPI, so digital payments are recorded without retyping amounts or references.

## At the Cashier Desk and POS Billing

Each cashier is assigned their own Paytm EDC machine.

### Sending the QR straight to the EDC machine

The cashier never types the amount on the machine. Smart ERP sends it, the machine shows a UPI QR for that amount, and the bill is updated when the customer pays.

<EdcQrFlow />

- **Card or UPI on the machine** — the amount in the Card or UPI box is sent to the cashier's machine. When the customer pays, the amount and reference are filled in and locked.
- **UPI QR on the machine** — show a UPI QR for the bill amount on the cashier's Paytm machine.
- **Pay link on WhatsApp** (Enterprise) — send the customer a QR picture or a tappable pay link on WhatsApp, for customers who are not at the counter.

When the machine payment clears the balance, the bill is posted automatically — the cashier does not need to press submit.

Closing a request that is still waiting moves it to the **UPI queue**, so the cashier can serve the next customer and come back. The bill is settled when the payment arrives.

::: tip No double payment
A bill cannot be settled twice from two open tabs, and you are warned before posting a UPI or card amount that was never sent to the machine or the phone.
:::

## Paytm Receipt

**Paytm Receipt** collects money from a customer against their ledger, outside a bill. It shows the customer's balance and sends the request to the card machine or as a QR / pay link on WhatsApp. When the payment arrives, the Payment Entry is created automatically and linked to outstanding bills.

## Paytm Unknown Payments

Payments that reach your Paytm account without being started in Smart ERP are listed in **Paytm Unknown Payments**. Book each one as a receipt against the right customer, or delete it. Filter by day and by POS ID.

A payment that arrived this way can also be linked straight to the bill from the Cashier Desk or POS Billing payment panel. The picker shows the cashier's own POS ID and today's payments first, with how many minutes ago each one arrived.
