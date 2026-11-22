# [PSM-12097][Prestage] Receipt and billing-statement PDFs for a Canadian store show totals without "USD"

> **Status (2026-10-21):** Still present (not filed)

## Description
Receipt and billing-statement PDFs for a Canadian store show totals without "USD". Found in the prestage regression of PSM-12097.

Story: PSM-12097 · Severity: Medium

## Steps To Reproduce
1. Open https://app-prestage.postscanmail.com/login and log in as qa.psm12097.pre1@softxpertdev.com (Toronto store — Manager Country = Canada)
2. Click SETTINGS → "Billing & Subscription" (https://app-prestage.postscanmail.com/settings/billing-statements)
3. On the row "10/21/2026 Monthly Subscription $10.00" click "Receipt" and then "PDF"
4. Open both PDFs

## Expected Results
Totals read "$10.00 USD" (AC: downloaded statements and receipts show the identifier of the associated store).

## Actual Results
Receipt: "Amount Paid $10.00", "Amount Charged $10.00"; Invoice # 160248734: "Total Paid | Card $10.00" — no USD, though the invoice prints "Toronto, ON M5H 2L3".

> **Re-confirmed 2026-10-22** on a Toronto shipment (statement 3187938): Forward dialog "Shipping Cost: $14.14 USD"; Receipt # 160248769 and the statement PDF show "$14.14" without USD.

## Attachments
- [usd-185358-8242-u2-pre1-billing-statements.png](../screenshots/usd-185358-8242-u2-pre1-billing-statements.png)
- [usd-185358-8242-u2-pre1-plan-overview.png](../screenshots/usd-185358-8242-u2-pre1-plan-overview.png)
- [usd-185358-8242-u2-pre1-signup-Receipt.pdf](../screenshots/usd-185358-8242-u2-pre1-signup-Receipt.pdf)
- [usd-185358-8242-u2-pre1-signup-PDF.pdf](../screenshots/usd-185358-8242-u2-pre1-signup-PDF.pdf)
- [usd-185358-8242-u2-pre1-signup-Receipt.txt](../screenshots/usd-185358-8242-u2-pre1-signup-Receipt.txt)
- [usd-185358-8242-u2-pre1-signup-PDF.txt](../screenshots/usd-185358-8242-u2-pre1-signup-PDF.txt)

- [cashipping-121842-310e-v3-toronto-carrier-summary-usd.png](../screenshots/cashipping-121842-310e-v3-toronto-carrier-summary-usd.png)
- [cashipping-121842-310e-v4-billing-statements-receipt-pdf-row.png](../screenshots/cashipping-121842-310e-v4-billing-statements-receipt-pdf-row.png)
- [cashipping-121842-310e-v4-receipt-160248769.pdf](../screenshots/cashipping-121842-310e-v4-receipt-160248769.pdf)
- [cashipping-121842-310e-v4-statement-pdf-160248769.pdf](../screenshots/cashipping-121842-310e-v4-statement-pdf-160248769.pdf)
## Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)
