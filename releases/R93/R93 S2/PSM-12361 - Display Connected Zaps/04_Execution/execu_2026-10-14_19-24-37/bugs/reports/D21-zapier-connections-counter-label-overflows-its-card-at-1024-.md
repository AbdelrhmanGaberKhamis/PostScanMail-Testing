# [PSM-12361][Mailbox][Zapier] "Zapier Connections" counter label overflows its card at 1024 px

> **Status (2026-10-15):** Accepted — Open

## Description
At a 1024 × 768 viewport the second counter card on the Zapier page shows the label "Zapier Connections" running 11 px past the card border.

Story: PSM-12361 (Display Connected Zaps) · Severity: Low

## Steps To Reproduce
1. Set the browser window to 1024 × 768
2. Open https://appbeta.postscanmail.com/login
3. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
4. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
5. Click "SETTINGS" in the left side menu
6. Scroll the settings side menu to the "Integrations" group and click "Zapier"
7. Look at the second counter card ("Zapier Connections")

## Expected Results
The label stays inside the card (wraps or truncates).

## Actual Results
"Connections" crosses the card border (text right edge 652 px vs card right edge 641 px).

## Attachments
- [ui-192437-774c-s51-rerun-1024-zapier-connections-card-overflow.png](../screenshots/ui-192437-774c-s51-rerun-1024-zapier-connections-card-overflow.png)
- [ui-192437-774c-s51-rerun-1024-statcard-overflow.log](../screenshots/ui-192437-774c-s51-rerun-1024-statcard-overflow.log)

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Account Owner abdelrhman@softxpertdev.com; tablet landscape 1024 × 768
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37
