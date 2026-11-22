# [PSM-12485][Icon] Shipped or picked-up Government Mail items show a generic document icon while labelled "Government Mail"

> **Status (2026-10-18):** Not a bug — Existing pattern: opened and scanned copies use this icon (user, 2026-10-18)

## Description
Government Mail items with status Shipment Complete or Pickup Complete show the generic blue document icon (envelope-scanned.png) in All Mail Items, Scan Archive and the details header, while the tooltip and label say "Government Mail". Service of Process items behave the same, so this may be an existing pattern — PO to confirm whether the new icon should be kept for these statuses.

Story: PSM-12485 · Severity: Low

## Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "All Mail Items" and go to page 6
5. Find Mail ID 857574 (Shipment Complete) and 857572 (Pickup Complete)
6. Hover the item-type icon
7. Click "Scan Archive" and open 857574

## Expected Results
The government building icon (outline or opened), matching the "Government Mail" label.

## Actual Results
Generic document icon (envelope-scanned.png) with tooltip "Government Mail".

## Attachments
- [mbcore-193445-61f2-s7-crop-allmail-row-857574.png](../screenshots/mbcore-193445-61f2-s7-crop-allmail-row-857574.png)
- [mbcore-193445-61f2-s7-crop-allmail-row-857572.png](../screenshots/mbcore-193445-61f2-s7-crop-allmail-row-857572.png)
- [mbcore-193445-61f2-s6-scan-archive-details-857574.png](../screenshots/mbcore-193445-61f2-s6-scan-archive-details-857574.png)

## Environments
- **Environment:** Beta — Mailbox https://appbeta.postscanmail.com, Operator https://operatorbeta.postscanmail.com
- **Context:** Mailbox abdelrhman@softxpertdev.com
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated
- **OS:** Windows 11
- **Date found:** 2026-10-18 (UTC), run execu_2026-10-18_19-34-45
