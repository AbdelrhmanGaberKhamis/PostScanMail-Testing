# [PSM-12352][Functional] "Connect with Zapier" opens the generic zapier.com home page instead of starting the connection process

## Description
The acceptance criteria say that "Connect with Zapier" redirects the user to the Zapier website to initiate the connection process. The button opens the generic Zapier marketing home page (https://zapier.com/) in a new tab. There is no PostScan Mail app page, invite link or authorization step, so the user gets no guidance to connect PostScan Mail and the connection flow does not start. Product should confirm the intended target URL (for example the PostScan Mail app page or invite link on Zapier).

Severity: Medium

## Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email: tj@softxpertdev.com and the Account Owner password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" at the bottom of the left side menu
5. In the settings side menu scroll down to the "Integrations" group
6. Click "Zapier" (page opens at https://appbeta.postscanmail.com/settings/integrations/zapier)
7. Click the "Connect with Zapier" button in the "Ready to connect?" panel
8. Look at the new tab that opens and its URL

## Expected Results
Per AC: redirect to Zapier "to initiate the connection process" (PostScan Mail app / invite / auth page)

## Actual Results
New tab opens https://zapier.com/ marketing home page; no PostScan Mail app or connect flow. Needs product confirmation of the intended URL.

## Attachments
- `bugs/screenshots/initial-151721-0342-s13-zapier-website.png`
- `bugs/screenshots/initial-151721-0342-s13-network.log`

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page / area:** /settings/integrations/zapier
- **User role:** Account Owner (tj@softxpertdev.com)
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_15-17-21
- **Story:** PSM-12352
