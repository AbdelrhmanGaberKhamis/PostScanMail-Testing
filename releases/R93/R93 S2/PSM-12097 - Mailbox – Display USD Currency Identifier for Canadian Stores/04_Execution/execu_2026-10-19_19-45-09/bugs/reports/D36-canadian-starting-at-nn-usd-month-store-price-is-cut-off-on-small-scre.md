# [PSM-12097][Mailbox] Canadian "Starting at $NN USD/month" store price is cut off on small screens (Add Address and registration)

> **Status (2026-10-20):** Filed — [PSM-12505](https://softxpert.atlassian.net/browse/PSM-12505) — assignee and Caused By nader.hany, priority Low, sprint R93 S2, relates to PSM-12097

## Description
The new "USD" makes the Canadian "Starting at" price longer than the price column of the store cards, so it is truncated with an ellipsis (and wraps mid-word in registration on desktop). Non-Canadian prices fit.

Story: PSM-12097 · Severity: Low

## Steps To Reproduce
1. Set the browser window to 375 × 812 (or use a phone)
2. Open https://appbeta.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
3. Click SETTINGS → Account Settings → "Manage Addresses" (https://appbeta.postscanmail.com/settings/addresses) → "Add Address"
4. Click "Non US Locations" and look at the "Starting at" price on the Vancouver and Montreal cards
5. Same in registration: open https://appbeta.postscanmail.com/registration?store=1533&address=2621&plan=20565 logged out → "Add More Addresses" → "Non US Locations"

## Expected Results
The full price "$15 USD/month" / "$25 USD/month" is visible on every screen size.

## Actual Results
At 375 px (and 768 px in registration) the text is truncated with an ellipsis: "$15 USD/...", "$25 USD/...", "$10 USD/..." — the billing period is lost and there is no tooltip. At 1280 px in registration it wraps mid-word "USD/m" / "onth". Non-Canadian "$30/month" fits; the longer USD string overflows the price column (p.store-address, overflow hidden, text 100 px in a 74–84 px box).

## Attachments
- [plans-194509-fc41-P6-nonus-cards-375x812.png](../screenshots/plans-194509-fc41-P6-nonus-cards-375x812.png)
- [register-194509-fc41-G4-375-nonus-page1-prices.png](../screenshots/register-194509-fc41-G4-375-nonus-page1-prices.png)
- [register-194509-fc41-G4-1280-nonus-page1.png](../screenshots/register-194509-fc41-G4-1280-nonus-page1.png)
- [plans-194509-fc41-P6-nonus-cards-responsive.log](../screenshots/plans-194509-fc41-P6-nonus-cards-responsive.log)

## Environments
- **Environment:** Beta — Mailbox web app (https://appbeta.postscanmail.com)
- **Browser:** Chromium (Playwright, headless) at 375 × 812, 768 × 1024 and 1280 × 720
- **OS:** Windows 11
- **Date found:** 2026-10-19/20 (UTC)
