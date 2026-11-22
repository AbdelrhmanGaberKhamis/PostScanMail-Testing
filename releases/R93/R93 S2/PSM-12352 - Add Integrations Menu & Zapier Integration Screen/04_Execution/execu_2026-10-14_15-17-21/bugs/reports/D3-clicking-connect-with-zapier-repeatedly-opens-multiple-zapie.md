# [PSM-12352][Functional / UX] Clicking "Connect with Zapier" repeatedly opens multiple Zapier tabs

## Description
The "Connect with Zapier" button stays enabled after the first click and has no loading or debounce state. Every additional click opens another zapier.com tab, so one connection attempt can open several Zapier sessions.

Severity: Medium

## Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email: tj@softxpertdev.com and the Account Owner password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" at the bottom of the left side menu
5. In the settings side menu scroll down to the "Integrations" group
6. Click "Zapier" (page opens at https://appbeta.postscanmail.com/settings/integrations/zapier)
7. Click the "Connect with Zapier" button three times quickly
8. Count the browser tabs that opened

## Expected Results
One Zapier tab; button disabled / debounced while redirecting

## Actual Results
3 new zapier.com tabs open; button stays enabled

## Attachments
- `bugs/screenshots/initial-151721-0342-s16-app-after-3-clicks.png`
- `bugs/screenshots/initial-151721-0342-s16-third-zapier-tab.png`
- `bugs/screenshots/initial-151721-0342-s16-tab-list.log`

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page / area:** /settings/integrations/zapier
- **User role:** Account Owner (tj@softxpertdev.com)
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_15-17-21
- **Story:** PSM-12352
