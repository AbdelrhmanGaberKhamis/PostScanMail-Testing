# [PSM-12097][Mailbox] Receipt and billing-statement PDFs for a Canadian store show totals without "USD"

> **Status (2026-10-20):** Open — Not filed

## Description
For a customer whose store is Canadian (Manager Country = Canada), the downloaded receipt and billing statement (invoice) PDFs show totals with "$" only. PSM-12097 requires downloaded billing statements and receipts to display the identifier of the associated store ("USD" for Canadian stores). The on-screen prices of the same account already show "$10.00 USD / mo".

Story: PSM-12097 · Severity: Medium

## Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login and log in as qa.psm12097.reg1@softxpertdev.com (account with only the Toronto store — Manager Country = Canada)
2. Click SETTINGS → Account Settings → "Billing & Subscription" (https://appbeta.postscanmail.com/settings/billing-statements)
3. Click the row "10/19/2026 Monthly Subscription $10.00" to expand it
4. Click "Receipt" and open "Receipt # 156487471 Oct 2026.pdf"
5. Click "PDF" and open "Invoice # 156487471 Oct 2026.pdf"

## Expected Results
Totals show the identifier of the Canadian store: Receipt "Amount Paid $10.00 USD" / "Amount Charged $10.00 USD"; Invoice "Current Charges $10.00 USD" / "Total Paid | Card $10.00 USD" (AC: downloaded billing statements and receipts display the identifier based on the associated store).

## Actual Results
Receipt: "Amount Paid $10.00", "Summary $10.00", "Amount Charged $10.00". Invoice: "Price $10.00", "Current Charges $10.00", "Total Paid | Card $10.00". "USD" appears nowhere. Amounts are correct ($10.00 charged = displayed "$10.00 USD / mo").

## Attachments
- [register-194509-fc41-G3-11-billing-statement-expanded.png](../screenshots/register-194509-fc41-G3-11-billing-statement-expanded.png)
- [register-194509-fc41-G3-receipt.pdf](../screenshots/register-194509-fc41-G3-receipt.pdf)
- [register-194509-fc41-G3-statement.pdf](../screenshots/register-194509-fc41-G3-statement.pdf)
- [register-194509-fc41-G3-receipt-pdftotext.log](../screenshots/register-194509-fc41-G3-receipt-pdftotext.log)
- [register-194509-fc41-G3-statement-pdftotext.log](../screenshots/register-194509-fc41-G3-statement-pdftotext.log)

## Environments
- **Environment:** Beta — Mailbox web app (https://appbeta.postscanmail.com)
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900
- **OS:** Windows 11
- **Date found:** 2026-10-19/20 (UTC)
