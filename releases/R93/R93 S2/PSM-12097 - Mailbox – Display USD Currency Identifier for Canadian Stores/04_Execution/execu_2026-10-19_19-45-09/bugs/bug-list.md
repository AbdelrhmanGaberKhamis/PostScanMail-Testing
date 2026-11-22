# Bug list — PSM-12097 USD for Canadian stores (beta)

**All bugs from the PSM-12097 runs, with their latest status.** Updated 2026-10-20. Full report (online): https://claude.ai/artifact/Y9mRaPKnQqFpSFhCGbgGq3

| # | Severity | Title | Status | Jira | Report |
|---|---|---|---|---|---|
| D35 | Medium | Receipt and billing-statement PDFs for a Canadian store show totals without "USD" | **Open** | Not filed | [D35-receipt-and-billing-statement-pdfs-for-a-canadian-store-show-totals-wi.md](./reports/D35-receipt-and-billing-statement-pdfs-for-a-canadian-store-show-totals-wi.md) |
| D36 | Low | Canadian "Starting at $NN USD/month" store price is cut off on small screens (Add Address and registration) | **Filed** | [PSM-12505](https://softxpert.atlassian.net/browse/PSM-12505) | [D36-canadian-starting-at-nn-usd-month-store-price-is-cut-off-on-small-scre.md](./reports/D36-canadian-starting-at-nn-usd-month-store-price-is-cut-off-on-small-scre.md) |

**Withdrawn:** shipment total / receipts / statements of "Canada, 21320" (store 24181) — the store is Brunei in Manager, "$" is correct (user rule).

---

# D35 · [PSM-12097][Mailbox] Receipt and billing-statement PDFs for a Canadian store show totals without "USD"

> **Status (2026-10-20):** Filed — [PSM-12505](https://softxpert.atlassian.net/browse/PSM-12505) — assignee and Caused By nader.hany, priority Low, sprint R93 S2, relates to PSM-12097

### Description
For a customer whose store is Canadian (Manager Country = Canada), the downloaded receipt and billing statement (invoice) PDFs show totals with "$" only. PSM-12097 requires downloaded billing statements and receipts to display the identifier of the associated store ("USD" for Canadian stores). The on-screen prices of the same account already show "$10.00 USD / mo".

Story: PSM-12097 · Severity: Medium

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login and log in as qa.psm12097.reg1@softxpertdev.com (account with only the Toronto store — Manager Country = Canada)
2. Click SETTINGS → Account Settings → "Billing & Subscription" (https://appbeta.postscanmail.com/settings/billing-statements)
3. Click the row "10/19/2026 Monthly Subscription $10.00" to expand it
4. Click "Receipt" and open "Receipt # 156487471 Oct 2026.pdf"
5. Click "PDF" and open "Invoice # 156487471 Oct 2026.pdf"

### Expected Results
Totals show the identifier of the Canadian store: Receipt "Amount Paid $10.00 USD" / "Amount Charged $10.00 USD"; Invoice "Current Charges $10.00 USD" / "Total Paid | Card $10.00 USD" (AC: downloaded billing statements and receipts display the identifier based on the associated store).

### Actual Results
Receipt: "Amount Paid $10.00", "Summary $10.00", "Amount Charged $10.00". Invoice: "Price $10.00", "Current Charges $10.00", "Total Paid | Card $10.00". "USD" appears nowhere. Amounts are correct ($10.00 charged = displayed "$10.00 USD / mo").

### Attachments
- [register-194509-fc41-G3-11-billing-statement-expanded.png](./screenshots/register-194509-fc41-G3-11-billing-statement-expanded.png)
- [register-194509-fc41-G3-receipt.pdf](./screenshots/register-194509-fc41-G3-receipt.pdf)
- [register-194509-fc41-G3-statement.pdf](./screenshots/register-194509-fc41-G3-statement.pdf)
- [register-194509-fc41-G3-receipt-pdftotext.log](./screenshots/register-194509-fc41-G3-receipt-pdftotext.log)
- [register-194509-fc41-G3-statement-pdftotext.log](./screenshots/register-194509-fc41-G3-statement-pdftotext.log)

### Environments
- **Environment:** Beta — Mailbox web app (https://appbeta.postscanmail.com)
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900
- **OS:** Windows 11
- **Date found:** 2026-10-19/20 (UTC)

---

# D36 · [PSM-12097][Mailbox] Canadian "Starting at $NN USD/month" store price is cut off on small screens (Add Address and registration)

> **Status (2026-10-20):** Filed — [PSM-12505](https://softxpert.atlassian.net/browse/PSM-12505) — assignee and Caused By nader.hany, priority Low, sprint R93 S2, relates to PSM-12097

### Description
The new "USD" makes the Canadian "Starting at" price longer than the price column of the store cards, so it is truncated with an ellipsis (and wraps mid-word in registration on desktop). Non-Canadian prices fit.

Story: PSM-12097 · Severity: Low

### Steps To Reproduce
1. Set the browser window to 375 × 812 (or use a phone)
2. Open https://appbeta.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
3. Click SETTINGS → Account Settings → "Manage Addresses" (https://appbeta.postscanmail.com/settings/addresses) → "Add Address"
4. Click "Non US Locations" and look at the "Starting at" price on the Vancouver and Montreal cards
5. Same in registration: open https://appbeta.postscanmail.com/registration?store=1533&address=2621&plan=20565 logged out → "Add More Addresses" → "Non US Locations"

### Expected Results
The full price "$15 USD/month" / "$25 USD/month" is visible on every screen size.

### Actual Results
At 375 px (and 768 px in registration) the text is truncated with an ellipsis: "$15 USD/...", "$25 USD/...", "$10 USD/..." — the billing period is lost and there is no tooltip. At 1280 px in registration it wraps mid-word "USD/m" / "onth". Non-Canadian "$30/month" fits; the longer USD string overflows the price column (p.store-address, overflow hidden, text 100 px in a 74–84 px box).

### Attachments
- [plans-194509-fc41-P6-nonus-cards-375x812.png](./screenshots/plans-194509-fc41-P6-nonus-cards-375x812.png)
- [register-194509-fc41-G4-375-nonus-page1-prices.png](./screenshots/register-194509-fc41-G4-375-nonus-page1-prices.png)
- [register-194509-fc41-G4-1280-nonus-page1.png](./screenshots/register-194509-fc41-G4-1280-nonus-page1.png)
- [plans-194509-fc41-P6-nonus-cards-responsive.log](./screenshots/plans-194509-fc41-P6-nonus-cards-responsive.log)

### Environments
- **Environment:** Beta — Mailbox web app (https://appbeta.postscanmail.com)
- **Browser:** Chromium (Playwright, headless) at 375 × 812, 768 × 1024 and 1280 × 720
- **OS:** Windows 11
- **Date found:** 2026-10-19/20 (UTC)
