Target: https://managerbeta.postscanmail.com/
Type: Re-check charters — PSM-12097 shipment total + receipt/statement PDF for a REAL Canadian store (Toronto, store 1533)
env: beta

> CANADIAN STORE RULE (user, 2026-10-20): a store is Canadian only if its Country in Manager (Edit Store → address panel) is "Canada". Toronto 1533 = Canada. Store 24181 "test" ("Canada, 21320") = Brunei Darussalam → NOT Canadian ("$" only is correct there).
> EXPECTED FORMAT (user): TOTALS for Canadian-store charges show "$<n> USD" (e.g. "Shipping Cost: $12.34 USD"); line items may stay "$". In scope: shipment total cost, downloaded receipt and billing-statement PDFs for the Canadian charge. The on-screen Billing Statements page and mixed multi-store statements are OUT of scope (observations only).
> Account: abdelrhman@softxpertdev.com (account 600811) now has a Toronto subscription (store 1533, 133 Richmond St W Ste 207, added 2026-10-19, subscription 462808). Passwords: environments/beta.json (manager_super_admin, mailbox_user) — never print.
> WRITES ALLOWED (user): create ONE test mail item in the Toronto store for abdelrhman@ and ship it. Payment: saved card CC 1111 or 4111 1111 1111 1111 exp 12/30 CVV 123. Never Close a store/account; never Save on Manager Edit Store pages.
> Evidence: screenshots of every step; exact amount strings; network for upload and ship (status + amounts); PDFs saved under $SESSION_DIR/logs, text via `pdftotext -layout "<file>" -`.

## Charter C1: Create a mail item in the Toronto store
1. Log in at https://managerbeta.postscanmail.com/ (manager_super_admin). Open https://managerbeta.postscanmail.com/dashboard/stores-list/1533/edit and click "Remote Login" (Operator portal of store 1533 opens, maybe in a new tab).
2. In that Operator session find the customer abdelrhman@softxpertdev.com / "Abdelrhman Gaber" (Customers → search) and upload / add ONE mail item (Envelope or small package, sender "QA PSM12097", weight ~4 oz; use a small image if a scan is required — e.g. any PNG from test/.ui-baselines). Record mail ID.
3. If the Toronto Operator cannot add mail for this customer (e.g. mailbox not active yet / no remote login), report BLOCKED with the exact message and screenshot.

## Charter C2: Ship the Canadian item — total
1. Log in at https://appbeta.postscanmail.com/login as abdelrhman@. Find the new item (address label Toronto). Forward it to the saved address-book address (Kenai, AK) or any saved address; pick the cheapest carrier.
2. Record the footer "Shipping Cost" and any total. Expected "$<n> USD". Then Ship Now; record charged amount (Billing Statements row) == displayed.
3. Regression control: open (do NOT ship) the Forward dialog for an Anaheim item → total "$<n>" without USD.

## Charter C3: Receipt and statement PDF of the Canadian shipment
1. Billing & Subscription → Billing Statements → the new "Toronto, ON … Forward Item" row → "Receipt" and "PDF". Expected totals "$<n> USD". Record exact strings.
2. Observation only: how the on-screen row shows the amount.
