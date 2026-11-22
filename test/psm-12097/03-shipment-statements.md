Target: https://appbeta.postscanmail.com/login
Type: Exploratory charters — PSM-12097 Mailbox: USD for Canadian stores — Shipment total cost, downloaded billing statements and receipts
env: beta

> STORY: monetary values related to a store whose country is CANADA show "USD" after the amount; other stores keep "$" only; amounts, taxes, duties, fees, insurance, billing, refunds unchanged.
> EXPECTED FORMAT (user): **"$10.00 USD"**. Only TOTALS must carry USD (line items such as postage, handling, insurance may stay "$"). Scope = the story's list (shipment total cost; downloaded billing statements and receipts). Ready to Ship / Shipped Items lists, the on-screen Billing Statements page and Balance Due are OUT of scope → record as observations only.
> Account: abdelrhman@softxpertdev.com (600811; password from environments/beta.json users.mailbox_user). Addresses: Anaheim CA + Enterprise AL (US) and "Canada, 21320" (store 24181, CANADA). Recon: Billing Statements has "Canada, 21320 Forward Item $1309.87" (receipt) and many "Anaheim, CA 92801 Forward Item" rows; a "Monthly Subscriptions & Additional Fees" row covers several stores.
> Receipt download = Billing & Subscription → Billing Statements → "Receipt" / "PDF" links (API GET /api/v2/billing-statements/{id}/actions/download?download_type=2|1). Extract text with `pdftotext -layout "<file>" -`. Save every PDF in $SESSION_DIR/logs.
> WRITES ALLOWED (user): complete flows. You may request ONE shipment of a mail item that belongs to the Canadian address and ONE of a US item (cheapest carrier option, ship to the account's saved address-book address; if none exists add "QA PSM12097, 1950 W Corporate Way, Anaheim CA 92801"). Payment: saved card CC 1111 or 4111 1111 1111 1111 exp 12/30 CVV 123. Record displayed total vs charged amount.
> Evidence: screenshots of every total; exact strings; network for ship submit (status + amounts). ~3 s between loads.

## Charter S1: Shipment total — Canadian store item
1. Find a mail item whose address is "Canada, 21320" (Inbox / All; the item address label shows the store). Start Ship / Forward. On the shipping-options and summary step record every amount; expected the TOTAL is "$<n> USD"; line items may be "$".
2. Complete the shipment. Record charged amount == displayed total. Then note (observation only) how it shows in Ready to Ship / Shipped Items.

## Charter S2: Shipment total — US store item (regression)
1. Same with an item of the Anaheim address: total "$<n>" with NO USD. Complete it (or stop at the summary if no shippable item), record amounts.

## Charter S3: Downloaded receipts
1. Download the Receipt PDF for the "Canada, 21320 Forward Item $1309.87" row and for S1's charge: expected total shows "USD", amount unchanged ($1309.87).
2. Download the Receipt PDF for an "Anaheim, CA 92801 Forward Item" row and for S2's charge: NO "USD".

## Charter S4: Downloaded billing statements
1. Download the statement PDF ("PDF" link) for a Canadian row, a US row and the mixed "Monthly Subscriptions & Additional Fees" / "Subscriptions" row. Record the currency identifier on each total and on each store line; note how the mixed statement handles it (observation if ambiguous).
2. Observation only: on-screen Billing Statements rows for Canadian charges (shown "$1309.87" in recon).

## Charter S5: Responsive
1. Ship-request summary of S1 at 375×812: total with USD visible, not truncated. Screenshot.
