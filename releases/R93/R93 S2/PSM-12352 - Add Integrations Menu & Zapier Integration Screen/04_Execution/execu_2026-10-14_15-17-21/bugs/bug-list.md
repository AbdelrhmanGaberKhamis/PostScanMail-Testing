# Bug list — PSM-12352 (beta)

**All open bugs from every PSM-12352 run** (13). Updated 2026-10-14 15:36 UTC.

| # | Severity | Title | Jira | Status | Assignee | Report |
|---|---|---|---|---|---|---|
| D1 | High | Remote Login (Manager and Operator) falls back to the Mailbox login page and can stay stuck there | Not filed | Draft | — | [D1-remote-login-manager-and-operator-falls-back-to-the-mailbox-.md](./reports/D1-remote-login-manager-and-operator-falls-back-to-the-mailbox-.md) |
| D13 | High | Operator can open the Zapier page via direct URL in a remote session (Operators must not access Zapier) | Not filed | Draft | — | [D13-operator-can-open-the-zapier-page-via-direct-url-in-a-remote.md](./reports/D13-operator-can-open-the-zapier-page-via-direct-url-in-a-remote.md) |
| D2 | Medium | "Connect with Zapier" opens the generic zapier.com home page instead of starting the connection process | Not filed | Draft | — | [D2-connect-with-zapier-opens-the-generic-zapier-com-home-page-i.md](./reports/D2-connect-with-zapier-opens-the-generic-zapier-com-home-page-i.md) |
| D3 | Medium | Clicking "Connect with Zapier" repeatedly opens multiple Zapier tabs | Not filed | Draft | — | [D3-clicking-connect-with-zapier-repeatedly-opens-multiple-zapie.md](./reports/D3-clicking-connect-with-zapier-repeatedly-opens-multiple-zapie.md) |
| D4 | Low | Zapier page bullet is a run-on sentence: "No custom development connect in minutes, no code required." | [PSM-12488](https://softxpert.atlassian.net/browse/PSM-12488) | To Do | nader.hany | [D4-zapier-page-bullet-is-a-run-on-sentence-no-custom-developmen.md](./reports/D4-zapier-page-bullet-is-a-run-on-sentence-no-custom-developmen.md) |
| D6 | Low | Zapier tab is opened without noopener (window.opener exposed to zapier.com) | Not filed | Draft | — | [D6-zapier-tab-opened-without-noopener.md](./reports/D6-zapier-tab-opened-without-noopener.md) |
| D7 | Low | Hard-coded <br> in the Zapier description leaves an orphan "about" line on tablet/mobile | Not filed | Draft | — | [D7-hard-coded-br-in-the-zapier-description-leaves-an-orphan-abo.md](./reports/D7-hard-coded-br-in-the-zapier-description-leaves-an-orphan-abo.md) |
| D8 | Low | Console error "WebSocket is already in CLOSING or CLOSED state" on logout | Not filed | Draft | — | [D8-console-error-websocket-is-already-in-closing-or-closed-stat.md](./reports/D8-console-error-websocket-is-already-in-closing-or-closed-stat.md) |
| D9 | Low | Run-wide console errors: 404s on store logo/favicon, mail item images, Zoho, and HelpScout Beacon init | Not filed | Draft | — | [D9-run-wide-console-errors-404s-on-store-logo-favicon-mail-item.md](./reports/D9-run-wide-console-errors-404s-on-store-logo-favicon-mail-item.md) |
| D10 | Low | Login page reCAPTCHA shows "ERROR for site owner: Invalid domain for site key" | Not filed | Draft | — | [D10-login-page-recaptcha-shows-error-for-site-owner-invalid-doma.md](./reports/D10-login-page-recaptcha-shows-error-for-site-owner-invalid-doma.md) |
| D12 | Low | Integrations menu shows "Developer API", which the Figma design does not include | Not filed | Draft | — | [D12-integrations-menu-shows-developer-api-which-the-figma-design.md](./reports/D12-integrations-menu-shows-developer-api-which-the-figma-design.md) |
| D14 | Low | Zapier Details page for a user outside the account renders a broken empty page instead of a not-found message | [PSM-12489](https://softxpert.atlassian.net/browse/PSM-12489) | To Do | nader.hany | [D14-zapier-details-page-for-a-user-outside-the-account-renders-a.md](./reports/D14-zapier-details-page-for-a-user-outside-the-account-renders-a.md) |
| D15 | Low | Zapier connected state labels: "Disable Zaps" should be "Disabled Zaps" (and "4 Usage" reads incorrectly) | [PSM-12490](https://softxpert.atlassian.net/browse/PSM-12490) | To Do | mostafa ahmed | [D15-zapier-connected-state-labels-disable-zaps-should-be-disable.md](./reports/D15-zapier-connected-state-labels-disable-zaps-should-be-disable.md) |

Withdrawn after re-verification: **D5** (Regular Sub-user direct URL — visible behaviour is correct; /settings/integrations is Not Found for every role) and **D11** (Operator menu hides Zapier — now expected under the 2026-10-14 rule "Operators must not access the Zapier page"; replaced by D13).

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

# D13 · [PSM-12352][Authorization] Operator can open the Zapier page via direct URL in a remote session (Operators must not access Zapier)

### Description
Updated requirement for PSM-12352 (2026-10-14): Operator roles must not access the Zapier page. The Operator's settings menu correctly hides Zapier under Integrations, but the page itself is not protected. Pasting the Zapier URL in the remote-session tab opens the full Zapier page with an enabled "Connect with Zapier" button, and the Zapier data endpoints (automation-trigger-subscriptions) answer 200 for the Operator session. The restriction is only cosmetic, so an Operator can reach and use the Zapier connection flow for a customer account.

Severity: High

### Steps To Reproduce
1. Open https://operatorbeta.postscanmail.com/ and log in with anaheim-admin@softxpertdev.com and the Operator password
2. Click "Customers" in the top navigation
3. In the "Search" box type tj@softxpertdev.com and press Enter
4. On the result row (Mailbox 22850, Thomas Ferguson) click the "Remote Login" icon in the last column
5. In the new tab wait until the customer Inbox loads (it may pass through the login page for ~2 s)
6. Click "SETTINGS" and scroll to "Integrations": note that only "Developer API" is listed
7. In the same tab paste https://appbeta.postscanmail.com/settings/integrations/zapier in the address bar and press Enter
8. Optional: open DevTools (F12) → Network and filter by automation-trigger-subscriptions

### Expected Results
Operators must not access the Zapier page: the direct URL is blocked (401 / redirect to the default page), no Zapier content or "Connect with Zapier" button is shown, and the Zapier data endpoints reject the operator session.

### Actual Results
The full Zapier page opens (title "Zapier Integration - PostScan Mail") with an enabled "Connect with Zapier" button. GET /accounts/377/automation-trigger-subscriptions and /summary return 200 for the operator session. Only the menu item is hidden.

### Attachments
- [opzapier-170250-5fab-op1-remote-settings-integrations-menu.png](./screenshots/opzapier-170250-5fab-op1-remote-settings-integrations-menu.png)
- [opzapier-170250-5fab-op2-remote-direct-zapier-url.png](./screenshots/opzapier-170250-5fab-op2-remote-direct-zapier-url.png)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com); Operator portal https://operatorbeta.postscanmail.com; Manager portal https://managerbeta.postscanmail.com
- **Page / area:** /settings/integrations/zapier
- **User role:** Operator (anaheim-admin@softxpertdev.com) in a remote session for customer tj@softxpertdev.com
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_15-17-21
- **Story:** PSM-12352

---

# D2 · [PSM-12352][Functional] "Connect with Zapier" opens the generic zapier.com home page instead of starting the connection process

### Description
The acceptance criteria say that "Connect with Zapier" redirects the user to the Zapier website to initiate the connection process. The button opens the generic Zapier marketing home page (https://zapier.com/) in a new tab. There is no PostScan Mail app page, invite link or authorization step, so the user gets no guidance to connect PostScan Mail and the connection flow does not start. Product should confirm the intended target URL (for example the PostScan Mail app page or invite link on Zapier).

Severity: Medium

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email: tj@softxpertdev.com and the Account Owner password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" at the bottom of the left side menu
5. In the settings side menu scroll down to the "Integrations" group
6. Click "Zapier" (page opens at https://appbeta.postscanmail.com/settings/integrations/zapier)
7. Click the "Connect with Zapier" button in the "Ready to connect?" panel
8. Look at the new tab that opens and its URL

### Expected Results
Per AC: redirect to Zapier "to initiate the connection process" (PostScan Mail app / invite / auth page)

### Actual Results
New tab opens https://zapier.com/ marketing home page; no PostScan Mail app or connect flow. Needs product confirmation of the intended URL.

### Attachments
- [initial-151721-0342-s13-zapier-website.png](./screenshots/initial-151721-0342-s13-zapier-website.png)
- [initial-151721-0342-s13-network.log](./screenshots/initial-151721-0342-s13-network.log)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page / area:** /settings/integrations/zapier
- **User role:** Account Owner (tj@softxpertdev.com)
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_15-17-21
- **Story:** PSM-12352

---

# D3 · [PSM-12352][Functional / UX] Clicking "Connect with Zapier" repeatedly opens multiple Zapier tabs

### Description
The "Connect with Zapier" button stays enabled after the first click and has no loading or debounce state. Every additional click opens another zapier.com tab, so one connection attempt can open several Zapier sessions.

Severity: Medium

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email: tj@softxpertdev.com and the Account Owner password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" at the bottom of the left side menu
5. In the settings side menu scroll down to the "Integrations" group
6. Click "Zapier" (page opens at https://appbeta.postscanmail.com/settings/integrations/zapier)
7. Click the "Connect with Zapier" button three times quickly
8. Count the browser tabs that opened

### Expected Results
One Zapier tab; button disabled / debounced while redirecting

### Actual Results
3 new zapier.com tabs open; button stays enabled

### Attachments
- [initial-151721-0342-s16-app-after-3-clicks.png](./screenshots/initial-151721-0342-s16-app-after-3-clicks.png)
- [initial-151721-0342-s16-third-zapier-tab.png](./screenshots/initial-151721-0342-s16-third-zapier-tab.png)
- [initial-151721-0342-s16-tab-list.log](./screenshots/initial-151721-0342-s16-tab-list.log)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page / area:** /settings/integrations/zapier
- **User role:** Account Owner (tj@softxpertdev.com)
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_15-17-21
- **Story:** PSM-12352

---

# D4 · [PSM-12352][UI / Content] Zapier page bullet is a run-on sentence: "No custom development connect in minutes, no code required."

> **Jira:** [PSM-12488](https://softxpert.atlassian.net/browse/PSM-12488) · Assignee: nader.hany · Priority: Low · Relates to PSM-12352 · Filed 2026-10-14 (issue first created for D6, then switched to D4 at the user's request)

### Description
The fifth benefit bullet on the Zapier page is a run-on sentence: "No custom development connect in minutes, no code required." Punctuation is missing between "development" and "connect".

Severity: Low

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email: tj@softxpertdev.com and the Account Owner password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" at the bottom of the left side menu
5. In the settings side menu scroll down to the "Integrations" group
6. Click "Zapier" (page opens at https://appbeta.postscanmail.com/settings/integrations/zapier)
7. Read the fifth bullet in the benefits list under the page description

### Expected Results
"No custom development — connect in minutes, no code required." (punctuated)

### Actual Results
"No custom development connect in minutes, no code required."

### Attachments
- [d4verify-173118-ca83-D4-bullet-highlighted.png](./screenshots/d4verify-173118-ca83-D4-bullet-highlighted.png) (fifth bullet outlined in red, re-checked 14:31 UTC)
- [d4verify-173118-ca83-D4-zapier-page-full.png](./screenshots/d4verify-173118-ca83-D4-zapier-page-full.png) (full Zapier page)
- [uifigma-151721-0342-s27-zapier-text.png](./screenshots/uifigma-151721-0342-s27-zapier-text.png) (first run)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page / area:** /settings/integrations/zapier
- **User role:** Account Owner (tj@softxpertdev.com)
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_15-17-21
- **Story:** PSM-12352

---

# D6 · [PSM-12352][Mailbox][Zapier] "Connect with Zapier" opens zapier.com without noopener — window.opener is exposed to the Zapier tab

### Description
On the Zapier integration page (Settings → Integrations → Zapier), the "Connect with Zapier" button opens zapier.com in a new tab without the `noopener` protection. The new tab therefore keeps a reference to the PostScan Mail tab in `window.opener`.

With that reference, the opened site (or anything it redirects to) can call `window.opener.location = "<another URL>"` and silently replace the PostScan Mail tab in the background, for example with a fake PostScan Mail login page. This is known as reverse tabnabbing. Today the target is the trusted zapier.com, but the PostScan Mail tab's security should not depend on how a third-party site behaves.

The fix is small: open the tab with `noopener` (and `noreferrer` if the referrer is not needed). For example, use `window.open(url, '_blank', 'noopener,noreferrer')`, or `rel="noopener noreferrer"` on an `<a target="_blank">` link.

Story: PSM-12352 · Severity: Low (security hardening)

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login in Google Chrome.
2. Log in with Email `tj@softxpertdev.com` and the Account Owner password, then click **Log in**.
3. If the "Account Security" (2FA) popup appears, click **Cancel**. If "Share Your Feedback" appears, close it with **X**.
4. Click **SETTINGS** at the bottom of the left side menu.
5. Scroll the settings side menu down to the **Integrations** group and click **Zapier**. The page opens at https://appbeta.postscanmail.com/settings/integrations/zapier.
6. Click the **Connect with Zapier** button in the "Ready to connect?" panel. A new tab opens at https://zapier.com/.
7. In the new zapier.com tab, press **F12** and open the **Console** tab.
8. Type `window.opener === null` and press **Enter**.

### Expected Results
- The console prints `true`, because `window.opener` is `null`.
- The zapier.com tab has no reference back to the PostScan Mail tab, since the tab was opened with `noopener` (and `noreferrer`).

### Actual Results
- The console prints `false`, because `window.opener` is set and refers to the PostScan Mail tab.
- The zapier.com tab can change the location of the PostScan Mail tab through `window.opener.location`.
- `document.referrer` in the Zapier tab is `https://appbeta.postscanmail.com/`.

### Attachments
- [initial-151721-0342-s13-zapier-website.png](./screenshots/initial-151721-0342-s13-zapier-website.png): the zapier.com tab opened by "Connect with Zapier"
- [initial-151721-0342-s13-network.log](./screenshots/initial-151721-0342-s13-network.log): click capture showing the new tab, the zapier.com URL, `window.opener` present and the referrer
- Run report: `executions/execu_2026-10-14_15-17-21/report.md`, scenario "check that user should be redirected to the Zapier website when clicking "Connect with Zapier""

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page:** /settings/integrations/zapier, initial (not connected) state
- **User role:** Account Owner (tj@softxpertdev.com)
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900. Reproducible in any Chromium-based browser when the tab is opened through `window.open` without `noopener`.
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run `execu_2026-10-14_15-17-21`, session `initial-151721-0342`

---

# D7 · [PSM-12352][UI / Responsive] Hard-coded <br> in the Zapier description leaves an orphan "about" line on tablet/mobile

### Description
The Zapier page description has a hard-coded line break (<br>) after the word "about". On tablet and mobile widths the text wraps as "...get notified / about / events in your account.", leaving "about" alone on its own line. It only looks right at desktop widths of 1280px and above.

Severity: Low

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email: tj@softxpertdev.com and the Account Owner password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" at the bottom of the left side menu
5. In the settings side menu scroll down to the "Integrations" group
6. Click "Zapier" (page opens at https://appbeta.postscanmail.com/settings/integrations/zapier)
7. Open DevTools (F12) → toggle device toolbar (Ctrl+Shift+M)
8. Choose a 375 x 667 (iPhone SE) or 768 x 1024 (iPad) viewport
9. Read the page description under the "Zapier" heading

### Expected Results
Description wraps naturally

### Actual Results
"...get notified / about / events in your account."

### Attachments
- [responsive-151721-0342-s29-zapier-768x1024.png](./screenshots/responsive-151721-0342-s29-zapier-768x1024.png)
- [responsive-151721-0342-s32-zapier-375x667.png](./screenshots/responsive-151721-0342-s32-zapier-375x667.png)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page / area:** /settings/integrations/zapier
- **User role:** Account Owner (tj@softxpertdev.com)
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_15-17-21
- **Story:** PSM-12352

---

# D8 · [PSM-12352][Console / Stability] Console error "WebSocket is already in CLOSING or CLOSED state" on logout

### Description
Logging out of the Mailbox logs a JavaScript error, "WebSocket is already in CLOSING or CLOSED state" (bundle 672.ea7d918c0ddcb99f.js). The realtime socket appears to be used after it has been closed during logout. Logout itself still works.

Severity: Low

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email: tj@softxpertdev.com and the Account Owner password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" at the bottom of the left side menu
5. In the settings side menu scroll down to the "Integrations" group
6. Click "Zapier" (page opens at https://appbeta.postscanmail.com/settings/integrations/zapier)
7. Open DevTools (F12) → Console and clear it
8. Click the account name in the top-right header, then click "Logout"
9. Check the Console right after the logout

### Expected Results
No JS errors

### Actual Results
[ERROR] WebSocket is already in CLOSING or CLOSED state (672.ea7d918c0ddcb99f.js)

### Attachments
- [auth-151721-0342-s20-console.log](./screenshots/auth-151721-0342-s20-console.log)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page / area:** Any Mailbox page → Logout
- **User role:** Account Owner (tj@softxpertdev.com)
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_15-17-21
- **Story:** PSM-12352

---

# D9 · [PSM-12352][Console / Network] Run-wide console errors: 404s on store logo/favicon, mail item images, Zoho, and HelpScout Beacon init

### Description
Every Mailbox page logs console errors and 404 responses: the store logo and favicon (ml-api-beta …/stores/6/actions/logo and favicon), several mail item images (…/items/<id>/images/…), cloudfront …/v1/Zoho, and the HelpScout Beacon failing to start (AxiosError 404). These hide real errors during debugging and may mean missing assets on beta.

Severity: Low

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Open DevTools (F12) → Console and Network
3. Log in with tj@softxpertdev.com and the Account Owner password
4. Wait for the Inbox to load and check the Console for red errors and the Network tab for 404 responses

### Expected Results
No console errors

### Actual Results
404: ml-api-beta …/stores/6/actions/logo & favicon, …/items/<id>/images/…, cloudfront …/v1/Zoho; HelpScout "Unable to Load Beacon" (AxiosError 404)

### Attachments
- [run-150219-d658-s01-console.log](./screenshots/run-150219-d658-s01-console.log)
- [run-150219-d658-s01-owner-integrations-section.png](./screenshots/run-150219-d658-s01-owner-integrations-section.png)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page / area:** All Mailbox pages
- **User role:** Any Mailbox user (tested as tj@softxpertdev.com)
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_15-17-21
- **Story:** PSM-12352

---

# D10 · [PSM-12352][Configuration] Login page reCAPTCHA shows "ERROR for site owner: Invalid domain for site key"

### Description
The reCAPTCHA badge on the Mailbox login page shows "ERROR for site owner: Invalid domain for site key". The site key is not configured for the appbeta domain. Login still works, but bot protection is not working on beta. This is outside the scope of PSM-12352.

Severity: Low

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Look at the reCAPTCHA badge in the bottom-right corner of the login page (hover over it if collapsed)

### Expected Results
reCAPTCHA valid for the appbeta domain

### Actual Results
Invalid domain for site key (login still works)

### Attachments
- [manager-151721-0342-s3-remote-login-tab.png](./screenshots/manager-151721-0342-s3-remote-login-tab.png)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page / area:** /login
- **User role:** Logged-out visitor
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

---

# D14 · [PSM-12352][Error handling] Zapier Details page for a user outside the account renders a broken empty page instead of a not-found message

> **Jira:** [PSM-12489](https://softxpert.atlassian.net/browse/PSM-12489) · Assignee: nader.hany · Priority: Low · Relates to PSM-12352 · Filed 2026-10-14 with screenshot + console log attached

### Description
The Zapier Details page (/settings/integrations/zapier/{userId}) does not handle a user ID that is not in the logged-in account. The backend correctly answers 404 for both data calls, so no data from the other account is exposed. But the page still renders the Details layout: an empty breadcrumb ("Zapier /"), a stray "57" avatar, all counters at 0 and an empty Connected Zaps table. There is no not-found message and no redirect. Users who follow a stale or shared link see a broken page.

Severity: Low

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email tj@softxpertdev.com and the Account Owner password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"
4. Paste https://appbeta.postscanmail.com/settings/integrations/zapier/577211 in the address bar and press Enter (577211 is a user of another customer account; any ID not in your account works)
5. Open DevTools (F12) → Network and look at the automation-trigger-subscriptions calls

### Expected Results
A clear "not found / no access" message or a redirect back to the Zapier page; no empty Details layout.

### Actual Results
The API correctly returns 404 (no data leaked), but the page still renders the Details layout: empty breadcrumb "Zapier /", a stray "57" avatar, Total/Active/Disable Zaps all 0 and an empty Connected Zaps table. No error message is shown.

### Attachments
- [connected-181428-4299-c6-tj-opens-other-account-details.png](./screenshots/connected-181428-4299-c6-tj-opens-other-account-details.png)
- [connected-181428-4299-connected-console.log](./screenshots/connected-181428-4299-connected-console.log)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page / area:** /settings/integrations/zapier/{userId}
- **User role:** Account Owner of another customer account (tj@softxpertdev.com, account 377)
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_18-14-28
- **Story:** PSM-12352

---

# D15 · [PSM-12352][UI / Content] Zapier connected state labels: "Disable Zaps" should be "Disabled Zaps" (and "4 Usage" reads incorrectly)

> **Jira:** [PSM-12490](https://softxpert.atlassian.net/browse/PSM-12490) · Assignee: mostafa ahmed · Caused By: Amr Ibrahim mohamed · Priority: Low · Relates to **PSM-12361** (Display Connected Zaps) · Filed 2026-10-14 with 2 highlighted screenshots attached

### Description
In the connected state, the counter card for turned-off Zaps is labelled "Disable Zaps" (a verb) instead of "Disabled Zaps", on both the Zapier page and the Details page. The status filter on the same page already uses "Disabled", so the wording is inconsistent too. The Usage column on the Details page shows values like "4 Usage" and "17 Usage", which read incorrectly (for example "4 uses", or just the number under a "Usage" header).

Severity: Low

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email abdelrhman@softxpertdev.com and the password, then click "Log in"
3. Click "SETTINGS" → scroll to "Integrations" → click "Zapier" (account already connected to Zapier)
4. Read the fourth counter card
5. Click "Details" on the Zapier Connections row and read the counter cards and the "Usage" column

### Expected Results
Counter label reads "Disabled Zaps"; usage reads naturally, e.g. "4 uses" (or a "Usage" column with just the number).

### Actual Results
Counter label reads "Disable Zaps" on both the Zapier page and the Details page; Usage column shows values like "4 Usage", "17 Usage".

### Attachments
- [d15verify-183503-cb17-D15-zapier-page-disable-zaps.png](./screenshots/d15verify-183503-cb17-D15-zapier-page-disable-zaps.png) (counter outlined, re-checked 15:35 UTC)
- [d15verify-183503-cb17-D15-details-labels.png](./screenshots/d15verify-183503-cb17-D15-details-labels.png) (Details page, labels outlined)
- [connected-181428-4299-c1-zapier-connected-page.png](./screenshots/connected-181428-4299-c1-zapier-connected-page.png)
- [connected-181428-4299-c2-zapier-details.png](./screenshots/connected-181428-4299-c2-zapier-details.png)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Page / area:** /settings/integrations/zapier and /settings/integrations/zapier/{userId} (Details)
- **User role:** Account Owner with a Zapier connection (abdelrhman@softxpertdev.com, account 600811)
- **Browser:** Chromium (Playwright 1.64, headless), desktop 1440×900
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_18-14-28
- **Story:** PSM-12352
