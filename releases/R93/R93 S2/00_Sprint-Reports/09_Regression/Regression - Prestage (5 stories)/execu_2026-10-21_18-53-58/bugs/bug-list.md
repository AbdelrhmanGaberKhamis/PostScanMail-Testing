# Bug list — Prestage regression (5 stories)

Updated 2026-10-21. Full report (online): https://claude.ai/artifact/6ph3zzTRWtXkGMpXCRv3cp

| # | Story | Severity | Title | Status | Jira | Report |
|---|---|---|---|---|---|---|
| D34 | PSM-12088 | High | Operator remote-login session can add a mailbox through the API (only Managers should) | Still present (filed on beta) | [PSM-12504](https://softxpert.atlassian.net/browse/PSM-12504) | [D34-operator-remote-login-session-can-add-a-mailbox-through-the.md](./reports/D34-operator-remote-login-session-can-add-a-mailbox-through-the.md) |
| D35 | PSM-12097 | Medium | Receipt and billing-statement PDFs for a Canadian store show totals without "USD" | Still present (not filed) | Not filed | [D35-receipt-and-billing-statement-pdfs-for-a-canadian-store-show.md](./reports/D35-receipt-and-billing-statement-pdfs-for-a-canadian-store-show.md) |
| D2 | PSM-12352 | Medium | "Connect with Zapier" opens the generic zapier.com home page instead of starting the PostScan Mail connection | Still present (not filed) | Not filed | [D2--connect-with-zapier-opens-the-generic-zapier-com-home-page.md](./reports/D2--connect-with-zapier-opens-the-generic-zapier-com-home-page.md) |
| D27 | PSM-12485 | Medium | Government Mail icon is not the attached government building icon (different drawing) | Still present (accepted on beta, design to confirm) | Not filed | [D27-government-mail-icon-is-not-the-attached-government-building.md](./reports/D27-government-mail-icon-is-not-the-attached-government-building.md) |
| D3 | PSM-12352 | Low | Double-clicking "Connect with Zapier" opens several Zapier tabs | Still present (not filed) | Not filed | [D3-double-clicking-connect-with-zapier-opens-several-zapier-tab.md](./reports/D3-double-clicking-connect-with-zapier-opens-several-zapier-tab.md) |
| D6 | PSM-12352 | Low | Zapier tab is opened without noopener (window.opener exposed to zapier.com) | Still present (not filed) | Not filed | [D6-zapier-tab-is-opened-without-noopener-window-opener-exposed.md](./reports/D6-zapier-tab-is-opened-without-noopener-window-opener-exposed.md) |
| D12 | PSM-12352 | Low | Integrations menu shows "Developer API", which the Figma design does not include | Still present (not filed) | Not filed | [D12-integrations-menu-shows-developer-api-which-the-figma-design.md](./reports/D12-integrations-menu-shows-developer-api-which-the-figma-design.md) |
| D37 | PSM-12088 | Low | Disabled "Add Mailbox" button has aria-hidden="true", hiding it and the not-eligible message from screen readers | New on prestage (not filed) | Not filed | [D37-disabled-add-mailbox-button-has-aria-hidden-true-hiding-it-a.md](./reports/D37-disabled-add-mailbox-button-has-aria-hidden-true-hiding-it-a.md) |
| D30 | PSM-12485 | Low | "Government Mail" is cut to "Government …" in the Operator Quality Control list at 1024 px, with no tooltip | Still present (accepted on beta, not filed) | Not filed | [D30--government-mail-is-cut-to-government-in-the-operator-qualit.md](./reports/D30--government-mail-is-cut-to-government-in-the-operator-qualit.md) |
| D8 | PSM-12352 | Low | Console error "WebSocket is already in CLOSING or CLOSED state" after logging out and in again | Still present (not filed) | Not filed | [D8-console-error-websocket-is-already-in-closing-or-closed-stat.md](./reports/D8-console-error-websocket-is-already-in-closing-or-closed-stat.md) |

---

# D34 · [PSM-12088][Prestage] Operator remote-login session can add a mailbox through the API (only Managers should)

> **Status (2026-10-21):** Still present (filed on beta) — [PSM-12504](https://softxpert.atlassian.net/browse/PSM-12504)

### Description
Operator remote-login session can add a mailbox through the API (only Managers should). Found in the prestage regression of PSM-12088.

Story: PSM-12088 · Severity: High

### Steps To Reproduce
1. Open https://operator-prestage.postscanmail.com/ and log in as anaheim-admin@softxpertdev.com
2. Click "Customers", search tj@softxpertdev.com and press Enter
3. Click the Remote Login icon in row 22850 (Thomas Ferguson) — a new tab opens https://app-prestage.postscanmail.com/mail/inbox
4. In that tab press F12 → Application → Local Storage → copy "auth_token" (JWT "original_provider": "operators")
5. Send POST https://ml-api-prestage.maillabs.com/api/v2/accounts/377/users with "Authorization: Bearer <token>" and body {"first_name":"QA","last_name":"PSM12088 P7","email":"qa.psm12088.p7@softxpertdev.com","timezone_id":496,"is_admin":0,"user_type_id":0}

### Expected Results
403 — Operators must not add mailboxes (the Operator remote UI already hides Manage Mailboxes).

### Actual Results
HTTP 200; mailbox qa.psm12088.p7@softxpertdev.com created (Active = No) in tj@'s account. Same as beta (PSM-12504).

### Attachments
- [eligibility-185358-8242-E4-2-opremote-settings-menu.png](./screenshots/eligibility-185358-8242-E4-2-opremote-settings-menu.png)
- [eligibility-185358-8242-E4-2-operator-customers-tj.png](./screenshots/eligibility-185358-8242-E4-2-operator-customers-tj.png)
- [eligibility-185358-8242-E4-2-opremote-create-user-377.log](./screenshots/eligibility-185358-8242-E4-2-opremote-create-user-377.log)
- [eligibility-185358-8242-E4-2-opremote-me.log](./screenshots/eligibility-185358-8242-E4-2-opremote-me.log)

### Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)

---

# D35 · [PSM-12097][Prestage] Receipt and billing-statement PDFs for a Canadian store show totals without "USD"

> **Status (2026-10-21):** Still present (not filed)

### Description
Receipt and billing-statement PDFs for a Canadian store show totals without "USD". Found in the prestage regression of PSM-12097.

Story: PSM-12097 · Severity: Medium

### Steps To Reproduce
1. Open https://app-prestage.postscanmail.com/login and log in as qa.psm12097.pre1@softxpertdev.com (Toronto store — Manager Country = Canada)
2. Click SETTINGS → "Billing & Subscription" (https://app-prestage.postscanmail.com/settings/billing-statements)
3. On the row "10/21/2026 Monthly Subscription $10.00" click "Receipt" and then "PDF"
4. Open both PDFs

### Expected Results
Totals read "$10.00 USD" (AC: downloaded statements and receipts show the identifier of the associated store).

### Actual Results
Receipt: "Amount Paid $10.00", "Amount Charged $10.00"; Invoice # 160248734: "Total Paid | Card $10.00" — no USD, though the invoice prints "Toronto, ON M5H 2L3".

> **Re-confirmed 2026-10-22** on a Toronto shipment (statement 3187938): Forward dialog "Shipping Cost: $14.14 USD"; Receipt # 160248769 and the statement PDF show "$14.14" without USD.

### Attachments
- [usd-185358-8242-u2-pre1-billing-statements.png](./screenshots/usd-185358-8242-u2-pre1-billing-statements.png)
- [usd-185358-8242-u2-pre1-plan-overview.png](./screenshots/usd-185358-8242-u2-pre1-plan-overview.png)
- [usd-185358-8242-u2-pre1-signup-Receipt.pdf](./screenshots/usd-185358-8242-u2-pre1-signup-Receipt.pdf)
- [usd-185358-8242-u2-pre1-signup-PDF.pdf](./screenshots/usd-185358-8242-u2-pre1-signup-PDF.pdf)
- [usd-185358-8242-u2-pre1-signup-Receipt.txt](./screenshots/usd-185358-8242-u2-pre1-signup-Receipt.txt)
- [usd-185358-8242-u2-pre1-signup-PDF.txt](./screenshots/usd-185358-8242-u2-pre1-signup-PDF.txt)

### Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)

---

# D2 · [PSM-12352][Prestage] "Connect with Zapier" opens the generic zapier.com home page instead of starting the PostScan Mail connection

> **Status (2026-10-21):** Still present (not filed)

### Description
"Connect with Zapier" opens the generic zapier.com home page instead of starting the PostScan Mail connection. Found in the prestage regression of PSM-12352.

Story: PSM-12352 · Severity: Medium

### Steps To Reproduce
1. Open https://app-prestage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS → Integrations → "Zapier" (https://app-prestage.postscanmail.com/settings/integrations/zapier)
3. Click "Connect with Zapier"

### Expected Results
A new tab opens the PostScan Mail app / invite page on Zapier so the connection can start.

### Actual Results
The new tab opens https://zapier.com/ ("Zapier: Automate AI Workflows, Agents, and Apps").

### Attachments
- [zapier-185358-8242-r1-connect-popup-zapier-home.png](./screenshots/zapier-185358-8242-r1-connect-popup-zapier-home.png)
- [zapier-185358-8242-r1-connect-single-click.log](./screenshots/zapier-185358-8242-r1-connect-single-click.log)

### Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)

---

# D27 · [PSM-12485][Prestage] Government Mail icon is not the attached government building icon (different drawing)

> **Status (2026-10-21):** Still present (accepted on beta, design to confirm)

### Description
Government Mail icon is not the attached government building icon (different drawing). Found in the prestage regression of PSM-12485.

Story: PSM-12485 · Severity: Medium

### Steps To Reproduce
1. Open https://app-prestage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Open Inbox and look at the icon of mail 867049 (Government Mail)
3. Compare with the icon attached to PSM-12485

### Expected Results
The attached government building icon (thin columns, single rounded base).

### Actual Results
Live icon: 3 classical columns with capitals and a two-step base (identical files to beta, Mailbox and Operator).

### Attachments
- [govmail-185358-8242-g3-ui-check-actual.png](./screenshots/govmail-185358-8242-g3-ui-check-actual.png)
- [govmail-185358-8242-g1-inbox-icon-crop.png](./screenshots/govmail-185358-8242-g1-inbox-icon-crop.png)
- [govmail-185358-8242-g3-icon-asset-hashes.log](./screenshots/govmail-185358-8242-g3-icon-asset-hashes.log)

### Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)

---

# D3 · [PSM-12352][Prestage] Double-clicking "Connect with Zapier" opens several Zapier tabs

> **Status (2026-10-21):** Still present (not filed)

### Description
Double-clicking "Connect with Zapier" opens several Zapier tabs. Found in the prestage regression of PSM-12352.

Story: PSM-12352 · Severity: Low

### Steps To Reproduce
1. Open https://app-prestage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS → Integrations → "Zapier" (https://app-prestage.postscanmail.com/settings/integrations/zapier)
3. Double-click "Connect with Zapier"

### Expected Results
One tab opens (button debounced/disabled while opening).

### Actual Results
Two new https://zapier.com/ tabs open.

### Attachments
- [zapier-185358-8242-r1-after-double-click.png](./screenshots/zapier-185358-8242-r1-after-double-click.png)
- [zapier-185358-8242-r1-connect-double-click.log](./screenshots/zapier-185358-8242-r1-connect-double-click.log)

### Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)

---

# D6 · [PSM-12352][Prestage] Zapier tab is opened without noopener (window.opener exposed to zapier.com)

> **Status (2026-10-21):** Still present (not filed)

### Description
Zapier tab is opened without noopener (window.opener exposed to zapier.com). Found in the prestage regression of PSM-12352.

Story: PSM-12352 · Severity: Low

### Steps To Reproduce
1. Open https://app-prestage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS → Integrations → "Zapier" (https://app-prestage.postscanmail.com/settings/integrations/zapier)
3. Click "Connect with Zapier"
4. In the new tab open DevTools (F12) → Console and type window.opener

### Expected Results
window.opener is null (opened with noopener/noreferrer).

### Actual Results
window.opener is present (button uses JS window.open without noopener).

### Attachments
- [zapier-185358-8242-r1-connect-popup-zapier-home.png](./screenshots/zapier-185358-8242-r1-connect-popup-zapier-home.png)
- [zapier-185358-8242-r1-connect-single-click.log](./screenshots/zapier-185358-8242-r1-connect-single-click.log)

### Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)

---

# D12 · [PSM-12352][Prestage] Integrations menu shows "Developer API", which the Figma design does not include

> **Status (2026-10-21):** Still present (not filed)

### Description
Integrations menu shows "Developer API", which the Figma design does not include. Found in the prestage regression of PSM-12352.

Story: PSM-12352 · Severity: Low

### Steps To Reproduce
1. Open https://app-prestage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS and scroll the left menu to "Integrations"

### Expected Results
Integrations contains Zapier only (Figma).

### Actual Results
Integrations shows "Developer API" and "Zapier" (also in Manager and Operator remote sessions).

### Attachments
- [zapier-185358-8242-r1-settings-integrations-menu.png](./screenshots/zapier-185358-8242-r1-settings-integrations-menu.png)
- [zapier-185358-8242-r3-operator-remote-settings-menu.png](./screenshots/zapier-185358-8242-r3-operator-remote-settings-menu.png)

### Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)

---

# D37 · [PSM-12088][Prestage] Disabled "Add Mailbox" button has aria-hidden="true", hiding it and the not-eligible message from screen readers

> **Status (2026-10-21):** New on prestage (not filed)

### Description
Disabled "Add Mailbox" button has aria-hidden="true", hiding it and the not-eligible message from screen readers. Found in the prestage regression of PSM-12088.

Story: PSM-12088 · Severity: Low

### Steps To Reproduce
1. Open https://app-prestage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS → Account Settings → "Manage Mailboxes" (https://app-prestage.postscanmail.com/settings/manage-mailboxes)
3. Inspect the "Add Mailbox" button (F12 → Elements)

### Expected Results
A disabled button that assistive technology still exposes, with the not-eligible reason available.

### Actual Results
<button class="… disabledButton" disabled aria-hidden="true"> — removed from the accessibility tree; screen-reader users never hear "Sorry, the account is not eligible to add a new mailbox at this time."

### Attachments
- [eligibility-185358-8242-E1-notelig-add-mailbox-hover-tooltip.png](./screenshots/eligibility-185358-8242-E1-notelig-add-mailbox-hover-tooltip.png)
- [eligibility-185358-8242-E1-notelig-add-mailbox-dom.log](./screenshots/eligibility-185358-8242-E1-notelig-add-mailbox-dom.log)

### Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)

---

# D30 · [PSM-12485][Prestage] "Government Mail" is cut to "Government …" in the Operator Quality Control list at 1024 px, with no tooltip

> **Status (2026-10-21):** Still present (accepted on beta, not filed)

### Description
"Government Mail" is cut to "Government …" in the Operator Quality Control list at 1024 px, with no tooltip. Found in the prestage regression of PSM-12485.

Story: PSM-12485 · Severity: Low

### Steps To Reproduce
1. Open https://operator-prestage.postscanmail.com/ and log in as anaheim-admin@softxpertdev.com
2. Resize the browser window to 1024 × 768
3. Click "Quality Control" in the left menu (/mail/quality-control)
4. Look at the Item Type column for Mail ID 867049

### Expected Results
"Government Mail" is shown in full, or the full text appears on hover.

### Actual Results
"Government …" (text needs 106 px, column 99 px, ellipsis, no tooltip). "Service of Process" is cut to "Service of Pr…" too. Full label at 1440.

### Attachments


### Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)

---

# D8 · [PSM-12352][Prestage] Console error "WebSocket is already in CLOSING or CLOSED state" after logging out and in again

> **Status (2026-10-21):** Still present (not filed)

### Description
Console error "WebSocket is already in CLOSING or CLOSED state" after logging out and in again. Found in the prestage regression of PSM-12352.

Story: PSM-12352 · Severity: Low

### Steps To Reproduce
1. Open https://app-prestage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com, then log out
2. In the same tab log in as tj@softxpertdev.com
3. Click SETTINGS → Integrations → "Zapier" and open DevTools (F12) → Console

### Expected Results
No console errors beyond the known store logo/favicon 404s.

### Actual Results
[ERROR] WebSocket is already in CLOSING or CLOSED state. (672.ea7d918c0ddcb99f.js). Not seen on fresh logins.

### Attachments


### Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)
