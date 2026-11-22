# [PSM-12352][UI / Responsive] Hard-coded <br> in the Zapier description leaves an orphan "about" line on tablet/mobile

## Description
The Zapier page description has a hard-coded line break (<br>) after the word "about". On tablet and mobile widths the text wraps as "...get notified / about / events in your account.", leaving "about" alone on its own line. It only looks right at desktop widths of 1280px and above.

Severity: Low

## Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email: tj@softxpertdev.com and the Account Owner password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" at the bottom of the left side menu
5. In the settings side menu scroll down to the "Integrations" group
6. Click "Zapier" (page opens at https://appbeta.postscanmail.com/settings/integrations/zapier)
7. Open DevTools (F12) → toggle device toolbar (Ctrl+Shift+M)
8. Choose a 375 x 667 (iPhone SE) or 768 x 1024 (iPad) viewport
9. Read the page description under the "Zapier" heading

## Expected Results
Description wraps naturally

## Actual Results
"...get notified / about / events in your account."

## Attachments
- `bugs/screenshots/responsive-151721-0342-s29-zapier-768x1024.png`
- `bugs/screenshots/responsive-151721-0342-s32-zapier-375x667.png`

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page / area:** /settings/integrations/zapier
- **User role:** Account Owner (tj@softxpertdev.com)
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_15-17-21
- **Story:** PSM-12352
