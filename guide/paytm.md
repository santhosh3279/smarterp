# Paytm & UPI

Smart ERP works with Paytm card machines and Paytm UPI, so digital payments are recorded without retyping amounts or references.

## At the Cashier Desk and POS Billing

Each cashier is assigned their own Paytm machine.

- **Card or UPI on the machine** — the amount in the Card or UPI box is sent to the cashier's machine. When the customer pays, the amount and reference are filled in and locked.
- **UPI QR on the machine** — show a UPI QR for the bill amount on the cashier's Paytm machine.
- **Pay link on WhatsApp** (Enterprise) — send the customer a QR picture or a tappable pay link on WhatsApp, for customers who are not at the counter.

Closing a request that is still waiting moves it to the **UPI queue**, so the cashier can serve the next customer and come back. The bill is settled when the payment arrives.

::: tip No double payment
A bill cannot be settled twice from two open tabs, and you are warned before posting a UPI or card amount that was never sent to the machine or the phone.
:::

## Paytm Receipt

**Paytm Receipt** collects money from a customer against their ledger, outside a bill. It shows the customer's balance and sends the request to the card machine or as a QR / pay link on WhatsApp. When the payment arrives, the Payment Entry is created automatically and linked to outstanding bills.

## Paytm Unknown Payments

Payments that reach your Paytm account without being started in Smart ERP are listed in **Paytm Unknown Payments**. Book each one as a receipt against the right customer, or delete it. Filter by day and by POS ID.
