# [PSM-12352][Remote Login] Remote Login (Manager and Operator) falls back to the Mailbox login page and can stay stuck there

## Description
When an Operator or Manager uses "Remote Login" to open a customer's Mailbox, the new tab first shows "Please Wait..." and then falls back to the Mailbox login page. From the Operator portal it usually recovers and reaches the Inbox after about 5 seconds, but in 1 of 3 attempts it stayed on the login form for more than 30 seconds, even though the login token had already been stored. From the Manager portal it stayed on the login page (1 of 1). The Manager code sends the token to the new tab once, through postMessage, after a fixed 3-second delay, so the Mailbox tab can miss it if it is not ready yet. Support staff then cannot reliably open customer accounts.

Severity: High

## Steps To Reproduce
1. Open https://operatorbeta.postscanmail.com/ and log in with anaheim-admin@softxpertdev.com and the Operator password
2. Click "Customers" in the top navigation
3. In the "Mailbox, Name or Email" search box type tj@softxpertdev.com and press Enter
4. On the result row (Mailbox 22850, Thomas Ferguson) click the "Remote Login" icon in the last column
5. Watch the new browser tab that opens: it shows "Please Wait..." at /remote-login, then the Mailbox login page
6. Wait 30 seconds and note whether the tab moves on to the Inbox or stays on the login form
7. Repeat steps 4-6 three to five times (the failure is intermittent)
8. Manager variant: open https://managerbeta.postscanmail.com/, log in as helmy, Customers → search tj@softxpertdev.com → click "Thomas Ferguson" → click the green "Remote Login" button (top right of the Profile tab) and watch the new tab

## Expected Results
The new tab ends authenticated in the customer's Mailbox inbox

## Actual Results
Manager: the remote tab /remote-login redirected to /login with no session (1/1). Operator (re-run): the tab routes to /login about 2 s after the click and reaches /mail/inbox at about 5 s in 2 of 3 attempts; in 1 of 3 it stayed on the login form for over 30 s with auth_token stored and is_switched=1. The token is sent once by postMessage after a fixed 3 s, so a race is suspected.

## Attachments
- `bugs/screenshots/manager-151721-0342-s3-customer-profile.png`
- `bugs/screenshots/manager-151721-0342-s3-remote-login-tab.png`
- `bugs/screenshots/manager-151721-0342-s3-mailbox-remote-tab-state.log`
- `bugs/screenshots/operator-162204-01a3-remote-login-timeline.log`
- `bugs/screenshots/operator-162204-01a3-supp-remote-login-stuck-on-login.png`

## Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com); Operator portal https://operatorbeta.postscanmail.com; Manager portal https://managerbeta.postscanmail.com
- **Page / area:** Operator → Customers → Remote Login; Manager → Customers → customer Profile → Remote Login; Mailbox /remote-login
- **User role:** Operator (anaheim-admin@softxpertdev.com) and Manager Super Admin (helmy), remote login into customer tj@softxpertdev.com
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_15-17-21
- **Story:** PSM-12352
