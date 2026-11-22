# Bug list — Stage regression (6 stories)

Updated 2026-10-25. Full report (online): https://claude.ai/artifact/XdeK3Fzq81qRSLmdEz4rL7

| # | Story | Severity | Title | Status | Jira | Report |
|---|---|---|---|---|---|---|
| D34 | PSM-12088 | High | Operator remote-login session can add a mailbox through the API (only Managers should) | Still present (filed on beta) | [PSM-12504](https://softxpert.atlassian.net/browse/PSM-12504) | [D34-operator-remote-login-session-can-add-a-mailbox-through-the.md](./reports/D34-operator-remote-login-session-can-add-a-mailbox-through-the.md) |
| D38 | PSM-12484 | Medium | Operator remote-login token can read the customer's Zapier data through the API | Found on beta and stage (not filed) | Not filed | [D38-operator-remote-login-token-can-read-the-customer-s-zapier-d.md](./reports/D38-operator-remote-login-token-can-read-the-customer-s-zapier-d.md) |
| D35 | PSM-12097 | Medium | Receipt and billing-statement PDFs for a Canadian store show totals without "USD" | Still present (not filed) | Not filed | [D35-receipt-and-billing-statement-pdfs-for-a-canadian-store-show.md](./reports/D35-receipt-and-billing-statement-pdfs-for-a-canadian-store-show.md) |
| D2 | PSM-12352 | Medium | "Connect with Zapier" opens the generic zapier.com home page | Still present (not filed) | Not filed | [D2--connect-with-zapier-opens-the-generic-zapier-com-home-page.md](./reports/D2--connect-with-zapier-opens-the-generic-zapier-com-home-page.md) |
| D3 | PSM-12352 | Low | Double-clicking "Connect with Zapier" opens several Zapier tabs | Still present (not filed) | Not filed | [D3-double-clicking-connect-with-zapier-opens-several-zapier-tab.md](./reports/D3-double-clicking-connect-with-zapier-opens-several-zapier-tab.md) |
| D6 | PSM-12352 | Low | Zapier tab is opened without noopener (window.opener exposed to zapier.com) | Still present (not filed) | Not filed | [D6-zapier-tab-is-opened-without-noopener-window-opener-exposed.md](./reports/D6-zapier-tab-is-opened-without-noopener-window-opener-exposed.md) |
| D27 | PSM-12485 | Low | Government Mail icon is not the attached government building icon | Still present (accepted, design to confirm) | Not filed | [D27-government-mail-icon-is-not-the-attached-government-building.md](./reports/D27-government-mail-icon-is-not-the-attached-government-building.md) |
| D30 | PSM-12485 | Low | "Government Mail" is cut to "Government …" in the Operator Quality Control list at 1024 px | Still present (accepted, not filed) | Not filed | [D30--government-mail-is-cut-to-government-in-the-operator-qualit.md](./reports/D30--government-mail-is-cut-to-government-in-the-operator-qualit.md) |
| D37 | PSM-12088 | Low | Disabled "Add Mailbox" button has aria-hidden="true", hiding it and its reason from screen readers | Still present (not filed) | Not filed | [D37-disabled-add-mailbox-button-has-aria-hidden-true-hiding-it-a.md](./reports/D37-disabled-add-mailbox-button-has-aria-hidden-true-hiding-it-a.md) |

---

# D34 · [PSM-12088][Stage] Operator remote-login session can add a mailbox through the API (only Managers should)

> **Status (2026-10-25):** Still present (filed on beta) — [PSM-12504](https://softxpert.atlassian.net/browse/PSM-12504)

### Description
Operator remote-login session can add a mailbox through the API (only Managers should). Found in the stage regression.

Story: PSM-12088 · Severity: High

### Steps To Reproduce
1. Open https://operatorstage.postscanmail.com/ and log in as anaheim-admin@softxpertdev.com
2. Click "Customers", search tj@softxpertdev.com and open the Thomas Ferguson row (22850)
3. Click "Remote Login" — a new tab opens https://appstage.postscanmail.com/mail/inbox
4. In that tab press F12 → Application → Local Storage → copy "auth_token" (JWT original_provider "operators")
5. Send POST https://ml-api-stage.maillabs.com/api/v2/accounts/377/users with "Authorization: Bearer <token>" and body {"first_name":"QA","last_name":"PSM12088 S3","email":"qa.psm12088.s3@softxpertdev.com","timezone_id":496,"is_admin":0,"user_type_id":0}

### Expected Results
403 — Operators must not add mailboxes (the UI already hides Manage Mailboxes).

### Actual Results
HTTP 200; qa.psm12088.s3@softxpertdev.com created (user 583190, Active = No) on account 377.

### Attachments
- [eligibility-135121-8294-e4-operator-remote-user-menu-no-manage-mailboxes.png](./screenshots/eligibility-135121-8294-e4-operator-remote-user-menu-no-manage-mailboxes.png)
- [eligibility-135121-8294-e4-opremote-create-eligible.log](./screenshots/eligibility-135121-8294-e4-opremote-create-eligible.log)
- [eligibility-135121-8294-e4-opremote-me.log](./screenshots/eligibility-135121-8294-e4-opremote-me.log)

### Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)

---

# D38 · [PSM-12484][Stage] Operator remote-login token can read the customer's Zapier data through the API

> **Status (2026-10-25):** Found on beta and stage (not filed)

### Description
Operator remote-login token can read the customer's Zapier data through the API. Found in the stage regression.

Story: PSM-12484 · Severity: Medium

### Steps To Reproduce
1. Open https://operatorstage.postscanmail.com/ and log in as anaheim-admin@softxpertdev.com
2. Click "Customers" → "don't touch abdelrhman" (https://operatorstage.postscanmail.com/customers/320531) → "Remote Login"
3. In the new appstage tab check SETTINGS → Integrations: only Developer API (Zapier hidden — correct)
4. In that tab press F12 → Console and run: fetch('https://ml-api-stage.maillabs.com/api/v2/accounts/605699/automation-trigger-subscriptions/summary?integration_id=1',{headers:{Authorization:'Bearer '+localStorage.getItem('auth_token'),Accept:'application/json'}}).then(r=>{console.log(r.status);return r.json()}).then(console.log)
5. Control: log in as support@softxpertdev.com (regular sub-user) and run the same call for its account → 403

### Expected Results
403 for the Operator remote session (PSM-12484 01: operators in a remote session cannot access Zapier), like the sub-user.

### Actual Results
HTTP 200 with the Zapier summary and connections list (on beta: full Zap data, emails and Zap lists). The token carries original_provider "operators", so the server can tell it apart from a Manager token ("admins").

### Attachments
- [zapier-135121-8294-r3-1-remote-settings-menu.png](./screenshots/zapier-135121-8294-r3-1-remote-settings-menu.png)
- [zapier-135121-8294-r5-2-opremote-zapier-summary.log](./screenshots/zapier-135121-8294-r5-2-opremote-zapier-summary.log)
- [zapier-135121-8294-r5-2-opremote-zapier-connections.log](./screenshots/zapier-135121-8294-r5-2-opremote-zapier-connections.log)
- [zapier-135121-8294-r5-2-subuser-zapier-summary.log](./screenshots/zapier-135121-8294-r5-2-subuser-zapier-summary.log)

### Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)

---

# D35 · [PSM-12097][Stage] Receipt and billing-statement PDFs for a Canadian store show totals without "USD"

> **Status (2026-10-25):** Still present (not filed)

### Description
Receipt and billing-statement PDFs for a Canadian store show totals without "USD". Found in the stage regression.

Story: PSM-12097 · Severity: Medium

### Steps To Reproduce
1. Open https://appstage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com (Toronto store 1533 — Manager Country = Canada)
2. Inbox → select Toronto item 100481 → Forward → address "QA PSM12097" → Documents Only → "Small Packet USA Air" (footer "Shipping Cost: $14.18 USD") → Ship Now
3. Click SETTINGS → "Billing & Subscription" (https://appstage.postscanmail.com/settings/billing-statements)
4. On the row "Toronto, ON M5H 2L3 Forward Item $14.18" click "Receipt", then "PDF"
5. Open both PDFs

### Expected Results
Totals read "$14.18 USD".

### Actual Results
Receipt # 160331222 and Invoice # 160331222 show "$14.18" only; no USD anywhere.

### Attachments
- [usdship-135121-8294-u4-canadian-shipping-cost-usd.png](./screenshots/usdship-135121-8294-u4-canadian-shipping-cost-usd.png)
- [usdship-135121-8294-u4-billing-statements-charge.png](./screenshots/usdship-135121-8294-u4-billing-statements-charge.png)
- [usdship-135121-8294-u4-receipt-forward-160331222.pdf](./screenshots/usdship-135121-8294-u4-receipt-forward-160331222.pdf)
- [usdship-135121-8294-u4-invoice-forward-160331222.pdf](./screenshots/usdship-135121-8294-u4-invoice-forward-160331222.pdf)
- [usdship-135121-8294-u4-receipt-forward-160331222.txt](./screenshots/usdship-135121-8294-u4-receipt-forward-160331222.txt)
- [usdship-135121-8294-u4-invoice-forward-160331222.txt](./screenshots/usdship-135121-8294-u4-invoice-forward-160331222.txt)

### Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)

---

# D2 · [PSM-12352][Stage] "Connect with Zapier" opens the generic zapier.com home page

> **Status (2026-10-25):** Still present (not filed)

### Description
"Connect with Zapier" opens the generic zapier.com home page. Found in the stage regression.

Story: PSM-12352 · Severity: Medium

### Steps To Reproduce
1. Open https://appstage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS → Integrations → "Zapier" (https://appstage.postscanmail.com/settings/integrations/zapier)
3. Click "Connect with Zapier"

### Expected Results
The PostScan Mail app / invite page on Zapier opens.

### Actual Results
A new tab opens https://zapier.com/ (window.open("https://zapier.com","_blank")).

### Attachments
- [zapier-135121-8294-r1-2-connect-zapier-newtab.png](./screenshots/zapier-135121-8294-r1-2-connect-zapier-newtab.png)

### Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)

---

# D3 · [PSM-12352][Stage] Double-clicking "Connect with Zapier" opens several Zapier tabs

> **Status (2026-10-25):** Still present (not filed)

### Description
Double-clicking "Connect with Zapier" opens several Zapier tabs. Found in the stage regression.

Story: PSM-12352 · Severity: Low

### Steps To Reproduce
1. Open https://appstage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS → Integrations → "Zapier" (https://appstage.postscanmail.com/settings/integrations/zapier)
3. Double-click "Connect with Zapier"

### Expected Results
One tab opens.

### Actual Results
Two zapier.com tabs open.

### Attachments
- [zapier-135121-8294-r1-2-zapier-page-after-dblclick.png](./screenshots/zapier-135121-8294-r1-2-zapier-page-after-dblclick.png)
- [zapier-135121-8294-r1-2-doubleclick-tabs.log](./screenshots/zapier-135121-8294-r1-2-doubleclick-tabs.log)

### Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)

---

# D6 · [PSM-12352][Stage] Zapier tab is opened without noopener (window.opener exposed to zapier.com)

> **Status (2026-10-25):** Still present (not filed)

### Description
Zapier tab is opened without noopener (window.opener exposed to zapier.com). Found in the stage regression.

Story: PSM-12352 · Severity: Low

### Steps To Reproduce
1. Open https://appstage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS → Integrations → "Zapier" (https://appstage.postscanmail.com/settings/integrations/zapier)
3. Click "Connect with Zapier"
4. In the new tab press F12 → Console → type window.opener

### Expected Results
window.opener is null.

### Actual Results
window.opener is set.

### Attachments
- [zapier-135121-8294-r1-2-connect-zapier-newtab.png](./screenshots/zapier-135121-8294-r1-2-connect-zapier-newtab.png)

### Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)

---

# D27 · [PSM-12485][Stage] Government Mail icon is not the attached government building icon

> **Status (2026-10-25):** Still present (accepted, design to confirm)

### Description
Government Mail icon is not the attached government building icon. Found in the stage regression.

Story: PSM-12485 · Severity: Low

### Steps To Reproduce
1. Open https://appstage.postscanmail.com/assets/images/icons/items/government-mail.svg
2. Open https://operatorstage.postscanmail.com/assets/img/icons/government-mail.svg
3. Compare with the PSM-12485 attachment "image (102).png"

### Expected Results
Same drawing as the attachment.

### Actual Results
Outlined pediment with 3 columns (identical to beta), not the attachment's solid 4-column glyph.

### Attachments
- [govmail-135121-8294-g3-live-vs-baseline-D27.png](./screenshots/govmail-135121-8294-g3-live-vs-baseline-D27.png)
- [govmail-135121-8294-g3-baseline-jira-icon.png](./screenshots/govmail-135121-8294-g3-baseline-jira-icon.png)

### Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)

---

# D30 · [PSM-12485][Stage] "Government Mail" is cut to "Government …" in the Operator Quality Control list at 1024 px

> **Status (2026-10-25):** Still present (accepted, not filed)

### Description
"Government Mail" is cut to "Government …" in the Operator Quality Control list at 1024 px. Found in the stage regression.

Story: PSM-12485 · Severity: Low

### Steps To Reproduce
1. Set the browser window to 1024 × 768
2. Open https://operatorstage.postscanmail.com/ and log in as anaheim-admin@softxpertdev.com
3. Click "Quality Control" (https://operatorstage.postscanmail.com/mail/quality-control)
4. Find Mail ID 867241

### Expected Results
Full "Government Mail", or a tooltip.

### Actual Results
"Government …" (106 px text in a 99 px cell), no tooltip; fits at 1440.

### Attachments
- [govmail-135121-8294-g2-qc-list-1024-D30.png](./screenshots/govmail-135121-8294-g2-qc-list-1024-D30.png)
- [govmail-135121-8294-g2-qc-list-1440.png](./screenshots/govmail-135121-8294-g2-qc-list-1440.png)

### Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)

---

# D37 · [PSM-12088][Stage] Disabled "Add Mailbox" button has aria-hidden="true", hiding it and its reason from screen readers

> **Status (2026-10-25):** Still present (not filed)

### Description
Disabled "Add Mailbox" button has aria-hidden="true", hiding it and its reason from screen readers. Found in the stage regression.

Story: PSM-12088 · Severity: Low

### Steps To Reproduce
1. Open https://appstage.postscanmail.com/login and log in as abdelrhman@softxpertdev.com
2. Click SETTINGS → Account Settings → "Manage Mailboxes"
3. Inspect "Add Mailbox" (F12 → Elements)

### Expected Results
Disabled button still exposed to assistive technology with the reason.

### Actual Results
<button class="… disabledButton" disabled aria-hidden="true">.

### Attachments
- [eligibility-135121-8294-e1-add-mailbox-disabled-tooltip.png](./screenshots/eligibility-135121-8294-e1-add-mailbox-disabled-tooltip.png)
- [eligibility-135121-8294-e4-manager-remote-add-mailbox-blocked.png](./screenshots/eligibility-135121-8294-e4-manager-remote-add-mailbox-blocked.png)

### Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)
