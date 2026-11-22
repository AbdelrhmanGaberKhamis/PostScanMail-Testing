# Bug list — PSM-12352 (beta)

**Bugs found or confirmed in run `execu_2026-10-14_16-22-04`** (2). Updated 2026-10-14 15:36 UTC. Complete list for all runs: [../../execu_2026-10-14_15-17-21/bugs/bug-list.md](../../execu_2026-10-14_15-17-21/bugs/bug-list.md)

| # | Severity | Title | Jira | Status | Assignee | Report |
|---|---|---|---|---|---|---|
| D1 | High | Remote Login (Manager and Operator) falls back to the Mailbox login page and can stay stuck there | Not filed | Draft | — | [D1-remote-login-manager-and-operator-falls-back-to-the-mailbox-.md](./reports/D1-remote-login-manager-and-operator-falls-back-to-the-mailbox-.md) |
| D12 | Low | Integrations menu shows "Developer API", which the Figma design does not include | Not filed | Draft | — | [D12-integrations-menu-shows-developer-api-which-the-figma-design.md](./reports/D12-integrations-menu-shows-developer-api-which-the-figma-design.md) |

Passwords are not written in the reports; see environments/beta.json.

---

# D1 · [PSM-12352][Remote Login] Remote Login (Manager and Operator) falls back to the Mailbox login page and can stay stuck there

### Description
When an Operator or Manager uses "Remote Login" to open a customer's Mailbox, the new tab first shows "Please Wait..." and then falls back to the Mailbox login page. From the Operator portal it usually recovers and reaches the Inbox after about 5 seconds, but in 1 of 3 attempts it stayed on the login form for more than 30 seconds, even though the login token had already been stored. From the Manager portal it stayed on the login page (1 of 1). The Manager code sends the token to the new tab once, through postMessage, after a fixed 3-second delay, so the Mailbox tab can miss it if it is not ready yet. Support staff then cannot reliably open customer accounts.

Severity: High

### Steps To Reproduce
1. Open https://operatorbeta.postscanmail.com/ and log in with anaheim-admin@softxpertdev.com and the Operator password
2. Click "Customers" in the top navigation
3. In the "Mailbox, Name or Email" search box type tj@softxpertdev.com and press Enter
4. On the result row (Mailbox 22850, Thomas Ferguson) click the "Remote Login" icon in the last column
5. Watch the new browser tab that opens: it shows "Please Wait..." at /remote-login, then the Mailbox login page
6. Wait 30 seconds and note whether the tab moves on to the Inbox or stays on the login form
7. Repeat steps 4-6 three to five times (the failure is intermittent)
8. Manager variant: open https://managerbeta.postscanmail.com/, log in as helmy, Customers → search tj@softxpertdev.com → click "Thomas Ferguson" → click the green "Remote Login" button (top right of the Profile tab) and watch the new tab

### Expected Results
The new tab ends authenticated in the customer's Mailbox inbox

### Actual Results
Manager: the remote tab /remote-login redirected to /login with no session (1/1). Operator (re-run): the tab routes to /login about 2 s after the click and reaches /mail/inbox at about 5 s in 2 of 3 attempts; in 1 of 3 it stayed on the login form for over 30 s with auth_token stored and is_switched=1. The token is sent once by postMessage after a fixed 3 s, so a race is suspected.

### Attachments
- [manager-151721-0342-s3-customer-profile.png](./screenshots/manager-151721-0342-s3-customer-profile.png)
- [manager-151721-0342-s3-remote-login-tab.png](./screenshots/manager-151721-0342-s3-remote-login-tab.png)
- [manager-151721-0342-s3-mailbox-remote-tab-state.log](./screenshots/manager-151721-0342-s3-mailbox-remote-tab-state.log)
- [operator-162204-01a3-remote-login-timeline.log](./screenshots/operator-162204-01a3-remote-login-timeline.log)
- [operator-162204-01a3-supp-remote-login-stuck-on-login.png](./screenshots/operator-162204-01a3-supp-remote-login-stuck-on-login.png)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com); Operator portal https://operatorbeta.postscanmail.com; Manager portal https://managerbeta.postscanmail.com
- **Page / area:** Operator → Customers → Remote Login; Manager → Customers → customer Profile → Remote Login; Mailbox /remote-login
- **User role:** Operator (anaheim-admin@softxpertdev.com) and Manager Super Admin (helmy), remote login into customer tj@softxpertdev.com
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_15-17-21
- **Story:** PSM-12352

---

# D12 · [PSM-12352][UI / Design] Integrations menu shows "Developer API", which the Figma design does not include

### Description
In the Figma design for this story (frame "Zapier", node 9034:112265), the Integrations menu group contains only "Zapier". The app shows two items, "Developer API" and "Zapier". Developer API may be an existing feature that the frame does not include, so design should confirm which source is correct before this is fixed.

Severity: Low

### Steps To Reproduce
1. Open the Figma design: https://www.figma.com/design/u3jJviqKhCntT2uNoNXRJg/PostScan-Mail---Mailbox-Web?node-id=9034-112265
2. Look at the "Integrations" group in the left side menu of the frame
3. Open https://appbeta.postscanmail.com/login
4. Enter Email: tj@softxpertdev.com and the Account Owner password, then click "Log in"
5. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
6. Click "SETTINGS" at the bottom of the left side menu
7. In the settings side menu scroll down to the "Integrations" group
8. Click "Zapier" (page opens at https://appbeta.postscanmail.com/settings/integrations/zapier)
9. Compare the "Integrations" group items in the app with the Figma frame

### Expected Results
Design: Integrations has a single sub-item, Zapier (active)

### Actual Results
Live: Developer API and Zapier. The Figma frame may be outdated; confirm with design before filing.

### Attachments
- [figma-162204-01a3-F2-ui-check-baseline.png](./screenshots/figma-162204-01a3-F2-ui-check-baseline.png)
- [figma-162204-01a3-F2-ui-check-actual.png](./screenshots/figma-162204-01a3-F2-ui-check-actual.png)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page / area:** /settings/integrations/zapier (settings side menu)
- **User role:** Account Owner (tj@softxpertdev.com)
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_15-17-21
- **Story:** PSM-12352
