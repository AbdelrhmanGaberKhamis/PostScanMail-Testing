Target: https://app-prestage.postscanmail.com/login
Type: Focused regression on PRESTAGE — PSM-12097 Display USD currency identifier for Canadian stores
env: prestage

> Detailed beta charters: test/psm-12097/01..05-*.md.
> RULES (user): a store is Canadian only if its Country in Manager (Edit Store → address panel, https://manager-prestage.postscanmail.com/dashboard/stores-list/<id>/edit — never Save) is "Canada". Format "$10.00 USD" / "$10 USD/month"; TOTALS only; story screens only (Add Address, registration while/after selecting address, Plan Overview, Change Plan, shipment total, downloaded receipts + billing statements). On-screen Billing Statements page and mixed multi-store statements are out of scope (observations).
> Beta findings to RE-VERIFY: D35 receipt + invoice PDFs of a Canadian store show "$10.00" without USD; D36 (PSM-12505) "$15 USD/month" truncated on store cards at 375/768 (and wraps mid-word in registration at 1280).
> Prestage: Mailbox https://app-prestage.postscanmail.com, Manager https://manager-prestage.postscanmail.com, Operator https://operator-prestage.postscanmail.com. Account abdelrhman@softxpertdev.com (environments/prestage.json; never print passwords). Registration URL pattern: https://app-prestage.postscanmail.com/registration?store=<id>&address=<id>&plan=<id> (ids from the app's GET /stores?…&state=non_us_states call). PDFs: save under $SESSION_DIR/logs and read with `pdftotext -layout`.
> WRITES ALLOWED: add a Canadian address to abdelrhman@ (if he has none), register qa.psm12097.pre1@softxpertdev.com on a Canadian store (test card 4111 1111 1111 1111, 12/30, 123), create ONE mail item in a Canadian store for abdelrhman@ (Manager → Edit Store → Remote Login → Operator → Upload By Customer; complete QC if the customer can't see it) and ship it.

## U1: Add Address prices
1. Non US Locations: Canadian stores "$NN USD/month" (verify Country = Canada in Manager for at least one); non-Canadian international + US stores "$NN/month". One Canadian plan step: monthly/annual with USD.
2. 375 px and 768 px: D36.
## U2: Registration
1. While selecting an address (Non US Locations) and after (plan step): Canadian with USD, US/Swiss without. Complete one Canadian registration (qa.psm12097.pre1@) → Plan Overview with USD; download Receipt + PDF → D35.
## U3: Plan Overview / Change Plan (abdelrhman@ with a Canadian subscription)
1. Canadian subscription with USD, US without; Change Plan prices.
## U4: Shipment total + PDFs
1. Ship the Canadian-store item: footer total "Shipping Cost: $X USD"; charged == displayed; Receipt + statement PDF of that charge (D35). US item control: no USD.
## U5: API
1. Store list API prices numeric, unchanged; another account cannot download abdelrhman@'s receipt (use psm-pre-noauth → 401).
