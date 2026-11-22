# [PSM-12361][Mailbox][Zapier] Zap Details page opened by URL loses the mailbox name, email and avatar

> **Status (2026-10-15):** Fixed — Verified 2026-10-15: name, email and avatar shown on 3/3 direct loads and after F5


## Description
When the Details page is loaded by its URL (address bar), the header loses the mailbox identity: the breadcrumb reads "Zapier /", the avatar shows "57" (the first digits of the user id) and no name or email is shown. Counters and the Zap list load normally. Opening the same page with the "Details" button shows the name correctly. The summary and users/{id} API responses contain no name or email, so the header seems to depend on state passed from the list page.

Story: PSM-12361 (Display Connected Zaps) · Severity: Medium

## Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" in the left side menu
5. Scroll the settings side menu to the "Integrations" group and click "Zapier"
6. Wait until the "Zapier Connections" table is shown
7. In the address bar enter https://appbeta.postscanmail.com/settings/integrations/zapier/577211 and press Enter
8. Wait about 8 seconds and look at the breadcrumb and the header card

## Expected Results
Breadcrumb "Zapier / Abdelrhman Is Testing", avatar "AT", name "Abdelrhman Is Testing" and email abdelrhman@softxpertdev.com — the same as when opened with the "Details" button.

## Actual Results
Breadcrumb "Zapier /", avatar "57", empty name and email (3 of 3 attempts). Counters 26 / 5 / 21 and the list load normally.

## Attachments
- [retry-201339-5bac-sB-attempt1-details-577211-direct-load.png](../screenshots/retry-201339-5bac-sB-attempt1-details-577211-direct-load.png)
- [retry-201339-5bac-sB-contrast-details-577211-via-details-click.png](../screenshots/retry-201339-5bac-sB-contrast-details-577211-via-details-click.png)
- [retry-201339-5bac-sB-details-direct-load.log](../screenshots/retry-201339-5bac-sB-details-direct-load.log)

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Account Owner abdelrhman@softxpertdev.com; /settings/integrations/zapier/577211 loaded by URL
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37 (re-checked in execu_2026-10-14_20-13-39)
