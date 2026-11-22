# [PSM-12352][Error handling] Zapier Details page for a user outside the account renders a broken empty page instead of a not-found message

> **Jira:** [PSM-12489](https://softxpert.atlassian.net/browse/PSM-12489) · Assignee: nader.hany · Priority: Low · Relates to PSM-12352 · Filed 2026-10-14 with screenshot + console log attached

## Description
The Zapier Details page (/settings/integrations/zapier/{userId}) does not handle a user ID that is not in the logged-in account. The backend correctly answers 404 for both data calls, so no data from the other account is exposed. But the page still renders the Details layout: an empty breadcrumb ("Zapier /"), a stray "57" avatar, all counters at 0 and an empty Connected Zaps table. There is no not-found message and no redirect. Users who follow a stale or shared link see a broken page.

Severity: Low

## Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email tj@softxpertdev.com and the Account Owner password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"
4. Paste https://appbeta.postscanmail.com/settings/integrations/zapier/577211 in the address bar and press Enter (577211 is a user of another customer account; any ID not in your account works)
5. Open DevTools (F12) → Network and look at the automation-trigger-subscriptions calls

## Expected Results
A clear "not found / no access" message or a redirect back to the Zapier page; no empty Details layout.

## Actual Results
The API correctly returns 404 (no data leaked), but the page still renders the Details layout: empty breadcrumb "Zapier /", a stray "57" avatar, Total/Active/Disable Zaps all 0 and an empty Connected Zaps table. No error message is shown.

## Attachments
- `bugs/screenshots/connected-181428-4299-c6-tj-opens-other-account-details.png`
- `bugs/screenshots/connected-181428-4299-connected-console.log`

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page / area:** /settings/integrations/zapier/{userId}
- **User role:** Account Owner of another customer account (tj@softxpertdev.com, account 377)
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_18-14-28
- **Story:** PSM-12352
