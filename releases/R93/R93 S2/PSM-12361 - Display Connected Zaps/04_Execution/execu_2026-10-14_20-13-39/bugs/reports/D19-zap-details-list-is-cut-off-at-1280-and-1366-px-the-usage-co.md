# [PSM-12361][Mailbox][Zapier] Zap Details list is cut off at 1280 and 1366 px: the Usage column is hidden and cannot be scrolled to

> **Status (2026-10-15):** Fixed — Verified 2026-10-15 13:49 UTC: list scrolls at 1280 px; Usage readable at 1366 px


## Description
The Connected Zaps list on the Details page is clipped at common laptop widths. ".connections-table" has overflow-x: hidden with 1033 px of content in an 890 px (1280) or 976 px (1366) container, so the Usage column is fully hidden at 1280 and partly cut at 1366, with no scrollbar. It is fine at 1440 and wider, and at 1024 the same table scrolls inside its container.

Story: PSM-12361 (Display Connected Zaps) · Severity: Medium

## Steps To Reproduce
1. Set the browser window to 1280 × 720
2. Open https://appbeta.postscanmail.com/login
3. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
4. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
5. Click "SETTINGS" in the left side menu
6. Scroll the settings side menu to the "Integrations" group and click "Zapier"
7. In the "Zapier Connections" table click "Details" on the "Abdelrhman Is Testing" row
8. Set "Status" to "All"
9. Look at the right edge of the Connected Zaps list
10. Resize the window to 1366 × 768 and look again

## Expected Results
All five columns (Connected Zaps / Created on / Last Triggered / Status / Usage) are visible, or the list scrolls horizontally.

## Actual Results
1280 × 720: the Usage column is completely hidden ("2 Usage", "4 Usage" cannot be seen). 1366 × 768: Usage is cut by 57 of 140 px. No horizontal scrollbar.

## Attachments
- [retry-201339-5bac-sC-details-577211-all-1280x720.png](../screenshots/retry-201339-5bac-sC-details-577211-all-1280x720.png)
- [retry-201339-5bac-sC-details-577211-all-1366x768.png](../screenshots/retry-201339-5bac-sC-details-577211-all-1366x768.png)
- [retry-201339-5bac-sC-usage-column-measurements.log](../screenshots/retry-201339-5bac-sC-usage-column-measurements.log)

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Account Owner abdelrhman@softxpertdev.com; desktop 1280 × 720 and 1366 × 768
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37 (re-checked in execu_2026-10-14_20-13-39)
