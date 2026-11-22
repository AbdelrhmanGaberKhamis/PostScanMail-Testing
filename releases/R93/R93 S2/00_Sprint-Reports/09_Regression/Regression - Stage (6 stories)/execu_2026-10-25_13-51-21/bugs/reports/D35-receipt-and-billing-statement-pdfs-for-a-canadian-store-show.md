# [PSM-12097][Stage] Receipt and billing-statement PDFs for a Canadian store show totals without "USD"

> **Status (2026-10-25):** Still present (not filed)

## Description
Receipt and billing-statement PDFs for a Canadian store show totals without "USD". Found in the stage regression.

Story: PSM-12097 · Severity: Medium

## Steps To Reproduce
1. Open https://appstage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com (Toronto store 1533 — Manager Country = Canada)
2. Inbox → select Toronto item 100481 → Forward → address "QA PSM12097" → Documents Only → "Small Packet USA Air" (footer "Shipping Cost: $14.18 USD") → Ship Now
3. Click SETTINGS → "Billing & Subscription" (https://appstage.postscanmail.com/settings/billing-statements)
4. On the row "Toronto, ON M5H 2L3 Forward Item $14.18" click "Receipt", then "PDF"
5. Open both PDFs

## Expected Results
Totals read "$14.18 USD".

## Actual Results
Receipt # 160331222 and Invoice # 160331222 show "$14.18" only; no USD anywhere.

## Attachments
- [usdship-135121-8294-u4-canadian-shipping-cost-usd.png](../screenshots/usdship-135121-8294-u4-canadian-shipping-cost-usd.png)
- [usdship-135121-8294-u4-billing-statements-charge.png](../screenshots/usdship-135121-8294-u4-billing-statements-charge.png)
- [usdship-135121-8294-u4-receipt-forward-160331222.pdf](../screenshots/usdship-135121-8294-u4-receipt-forward-160331222.pdf)
- [usdship-135121-8294-u4-invoice-forward-160331222.pdf](../screenshots/usdship-135121-8294-u4-invoice-forward-160331222.pdf)
- [usdship-135121-8294-u4-receipt-forward-160331222.txt](../screenshots/usdship-135121-8294-u4-receipt-forward-160331222.txt)
- [usdship-135121-8294-u4-invoice-forward-160331222.txt](../screenshots/usdship-135121-8294-u4-invoice-forward-160331222.txt)

## Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)
