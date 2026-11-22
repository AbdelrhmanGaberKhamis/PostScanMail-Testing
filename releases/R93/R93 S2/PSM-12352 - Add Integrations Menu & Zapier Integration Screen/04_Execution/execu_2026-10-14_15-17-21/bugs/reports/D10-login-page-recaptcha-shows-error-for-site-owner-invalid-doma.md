# [PSM-12352][Configuration] Login page reCAPTCHA shows "ERROR for site owner: Invalid domain for site key"

## Description
The reCAPTCHA badge on the Mailbox login page shows "ERROR for site owner: Invalid domain for site key". The site key is not configured for the appbeta domain. Login still works, but bot protection is not working on beta. This is outside the scope of PSM-12352.

Severity: Low

## Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Look at the reCAPTCHA badge in the bottom-right corner of the login page (hover over it if collapsed)

## Expected Results
reCAPTCHA valid for the appbeta domain

## Actual Results
Invalid domain for site key (login still works)

## Attachments
- `bugs/screenshots/manager-151721-0342-s3-remote-login-tab.png`

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page / area:** /login
- **User role:** Logged-out visitor
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_15-17-21
- **Story:** PSM-12352
