# [PSM-12352][Console / Stability] Console error "WebSocket is already in CLOSING or CLOSED state" on logout

## Description
Logging out of the Mailbox logs a JavaScript error, "WebSocket is already in CLOSING or CLOSED state" (bundle 672.ea7d918c0ddcb99f.js). The realtime socket appears to be used after it has been closed during logout. Logout itself still works.

Severity: Low

## Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email: tj@softxpertdev.com and the Account Owner password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" at the bottom of the left side menu
5. In the settings side menu scroll down to the "Integrations" group
6. Click "Zapier" (page opens at https://appbeta.postscanmail.com/settings/integrations/zapier)
7. Open DevTools (F12) → Console and clear it
8. Click the account name in the top-right header, then click "Logout"
9. Check the Console right after the logout

## Expected Results
No JS errors

## Actual Results
[ERROR] WebSocket is already in CLOSING or CLOSED state (672.ea7d918c0ddcb99f.js)

## Attachments
- `bugs/screenshots/auth-151721-0342-s20-console.log`

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page / area:** Any Mailbox page → Logout
- **User role:** Account Owner (tj@softxpertdev.com)
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_15-17-21
- **Story:** PSM-12352
