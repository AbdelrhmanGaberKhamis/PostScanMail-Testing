# Bug list — PSM-12361 Display Connected Zaps (beta)

**All bugs from the PSM-12361 runs, with their latest status.** Updated 2026-10-15 13:55 UTC. Full report (online): https://claude.ai/artifact/QZKvGCvLjwPgeWQST5Eyyr

| # | Severity | Title | Status | Jira | Report |
|---|---|---|---|---|---|
| D16 | Medium | Created On and Last Triggered dates are not in MM/DD/YYYY HH:MM AM/PM format | **Accepted** | Not filed | [D16-created-on-and-last-triggered-dates-are-not-in-mm-dd-yyyy-hh.md](./reports/D16-created-on-and-last-triggered-dates-are-not-in-mm-dd-yyyy-hh.md) |
| D17 | Medium | Usage and Last Triggered do not count webhook deliveries made before about Oct 5, 2026 | **Not a bug** | Not filed | [D17-usage-and-last-triggered-do-not-count-webhook-deliveries-mad.md](./reports/D17-usage-and-last-triggered-do-not-count-webhook-deliveries-mad.md) |
| D18 | Medium | Closed account shows the Zapier connection as "Connected" instead of "Revoked" | **Accepted** | Not filed | [D18-closed-account-shows-the-zapier-connection-as-connected-inst.md](./reports/D18-closed-account-shows-the-zapier-connection-as-connected-inst.md) |
| D19 | Medium | Zap Details list is cut off at 1280 and 1366 px: the Usage column is hidden and cannot be scrolled to | **Fixed** | Not filed | [D19-zap-details-list-is-cut-off-at-1280-and-1366-px-the-usage-co.md](./reports/D19-zap-details-list-is-cut-off-at-1280-and-1366-px-the-usage-co.md) |
| D20 | Medium | Zap Details page opened by URL loses the mailbox name, email and avatar | **Fixed** | Not filed | [D20-zap-details-page-opened-by-url-loses-the-mailbox-name-email-.md](./reports/D20-zap-details-page-opened-by-url-loses-the-mailbox-name-email-.md) |
| D21 | Low | "Zapier Connections" counter label overflows its card at 1024 px | **Accepted** | Not filed | [D21-zapier-connections-counter-label-overflows-its-card-at-1024-.md](./reports/D21-zapier-connections-counter-label-overflows-its-card-at-1024-.md) |
| D22 | Low | Zap Details subtitle always says "Active Zaps" whatever the Status filter | **Fixed** | Not filed | [D22-zap-details-subtitle-always-says-active-zaps-whatever-the-st.md](./reports/D22-zap-details-subtitle-always-says-active-zaps-whatever-the-st.md) |
| D23 | Low | Inconsistent capitalisation: "Created on" vs "Last Connected On" / "Last Triggered" | **Fixed** | Not filed | [D23-inconsistent-capitalisation-created-on-vs-last-connected-on-.md](./reports/D23-inconsistent-capitalisation-created-on-vs-last-connected-on-.md) |
| D24 | Low | Developer dashboard "Old Mongo" toggle returns HTTP 500 on every log page | **Out of scope** | Not filed | [D24-developer-dashboard-old-mongo-toggle-returns-http-500-on-eve.md](./reports/D24-developer-dashboard-old-mongo-toggle-returns-http-500-on-eve.md) |

Already-filed: **PSM-12489** still reproduces (cases 21, 22); **PSM-12490** looks fixed (re-test 2026-10-15: "Disabled Zaps", plain usage numbers).

---

# D16 · [PSM-12361][Mailbox][Zapier] Created On and Last Triggered dates are not in MM/DD/YYYY HH:MM AM/PM format

> **Status (2026-10-15):** Accepted — Open

### Description
PSM-12361 requires Created On and Last Triggered in MM/DD/YYYY HH:MM AM/PM. The Zap Details list shows the month name, the day without zero padding and the time on a second line, e.g. "Oct 13, 2026" / "4:40 PM". None of the 26 Created On values and none of the 6 Last Triggered values match.

Story: PSM-12361 (Display Connected Zaps) · Severity: Medium

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" in the left side menu
5. Scroll the settings side menu to the "Integrations" group and click "Zapier"
6. In the "Zapier Connections" table click "Details" on the "Abdelrhman Is Testing" row
7. Set the "Status" dropdown to "All"
8. Read the "Created on" and "Last Triggered" cells of the first row ("Item Picked Up")

### Expected Results
Created on "10/13/2026 04:40 PM", Last Triggered "10/13/2026 05:20 PM" (MM/DD/YYYY HH:MM AM/PM).

### Actual Results
Created on "Oct 13, 2026" over "4:40 PM"; Last Triggered "Oct 13, 2026" over "5:20 PM". Format is MMM D, YYYY + h:mm AM/PM on two lines, no zero padding.

### Attachments
- [details-192437-774c-s24-created-on-format-dates-visible.png](../screenshots/details-192437-774c-s24-created-on-format-dates-visible.png)
- [details-192437-774c-s25-last-triggered-format-page1.png](../screenshots/details-192437-774c-s25-last-triggered-format-page1.png)
- [details-192437-774c-s24-created-on-format.log](../screenshots/details-192437-774c-s24-created-on-format.log)
- [details-192437-774c-s25-last-triggered-format.log](../screenshots/details-192437-774c-s25-last-triggered-format.log)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Account Owner abdelrhman@softxpertdev.com (account 600811); /settings/integrations/zapier/577211
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37

---

# D17 · [PSM-12361][Mailbox][Zapier] Usage and Last Triggered do not count webhook deliveries made before about Oct 5, 2026

> **Status (2026-10-15):** Not a bug — Usage counting was deployed after those deliveries; new Zaps are counted correctly (confirmed 2026-10-15: Oct 15 Zaps show usage 2)

### Description
Usage should equal the webhook deliveries of each Zap. For 5 of 26 Zaps the developer dashboard shows successful deliveries that PostScan Mail does not count: deliveries up to Oct 4, 2026 12:17 UTC are missing, deliveries from Oct 5, 2026 14:53 UTC on are counted. The API itself returns usage_count 0/1 and last_dispatched_at null for these Zaps, so the data is short, not just the display.

Story: PSM-12361 (Display Connected Zaps) · Severity: Medium

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" in the left side menu
5. Scroll the settings side menu to the "Integrations" group and click "Zapier"
6. In the "Zapier Connections" table click "Details" on the "Abdelrhman Is Testing" row
7. Set "Status" to "All" and go to page 3: "Shred Mail Requested" (Created Sep 30, 2026 4:08 PM) shows Usage "N/A" and Last Triggered "N/A"
8. Open https://ml-api-beta.maillabs.com/developer-dashboard and log in (developer dashboard admin account)
9. Hover the left sidebar → Logs → "Automation Trigger" (https://ml-api-beta.maillabs.com/developer-dashboard/logs/automation-triggers)
10. Type 449 in "Subscription Id" and click "Get"; count the rows across pages
11. Repeat with Subscription Id 451, 450, 446 and 443

### Expected Results
Usage equals the delivery count: 449 → 28, 451 → 21, 450 → 6, 446 → 5, 443 → 4; Last Triggered equals the latest delivery.

### Actual Results
PostScan Mail shows N/A, N/A, N/A, N/A and "1 Usage"; Last Triggered is N/A for the first four. All dashboard rows are HTTP 200 "success".

### Attachments
- [devdash-192437-774c-s27-mailbox-details-all-p3.png](../screenshots/devdash-192437-774c-s27-mailbox-details-all-p3.png)
- [devdash-192437-774c-s27-devdash-sub-449.png](../screenshots/devdash-192437-774c-s27-devdash-sub-449.png)
- [devdash-192437-774c-s27-devdash-sub-451.png](../screenshots/devdash-192437-774c-s27-devdash-sub-451.png)
- [devdash-192437-774c-s27-devdash-deliveries-per-sub.log](../screenshots/devdash-192437-774c-s27-devdash-deliveries-per-sub.log)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Account Owner abdelrhman@softxpertdev.com (account 600811); developer dashboard Automation Trigger logs
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37

---

# D18 · [PSM-12361][Mailbox][Zapier] Closed account shows the Zapier connection as "Connected" instead of "Revoked"

> **Status (2026-10-15):** Accepted — Open

### Description
For a closed customer account the connection must show "Revoked". In a Manager remote session into a closed account, the Zapier page shows a green "Connected" badge and "Your PostScan Mail account is connected to Zapier." while all Zaps are Disabled, and the Details pages show no connection badge at all.

Story: PSM-12361 (Display Connected Zaps) · Severity: Medium

### Steps To Reproduce
1. Open https://managerbeta.postscanmail.com/ and log in as the Super Admin "helmy"
2. Click "Customers" (https://managerbeta.postscanmail.com/dashboard/customers)
3. In "Mailbox, Name or Email" type sp_ashworth@softxpert.com and press Enter
4. Click the name "stephen ashworth" (customer 178, status Closed); do not click "Reopen Account"
5. Click the green "Remote Login" button; a new tab opens the Mailbox with the banner "Closed Customer Account | Read-Only Access" (if it stalls on the login page, wait 30 s and click Remote Login again)
6. Click "SETTINGS" in the left side menu
7. Scroll the settings side menu to the "Integrations" group and click "Zapier"
8. Look at the badge next to the "Zapier" title
9. Click "Details" for "stephen ashworth" (/settings/integrations/zapier/228) and look at the header

### Expected Results
The connection status shows "Revoked" on the Zapier page and on the Details header.

### Actual Results
The Zapier page shows a green "Connected" badge (Active 0 / Disabled 3); Details 228 and 229 show no badge. "Revoked" appears nowhere.

### Attachments
- [retry-201339-5bac-s44-closed-account-zapier-page-connected-badge.png](../screenshots/retry-201339-5bac-s44-closed-account-zapier-page-connected-badge.png)
- [retry-201339-5bac-s44-closed-account-details-228-header.png](../screenshots/retry-201339-5bac-s44-closed-account-details-228-header.png)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Manager Super Admin (helmy) remote session into closed account sp_ashworth@softxpert.com (customer 178)
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37 (re-checked in execu_2026-10-14_20-13-39)

---

# D19 · [PSM-12361][Mailbox][Zapier] Zap Details list is cut off at 1280 and 1366 px: the Usage column is hidden and cannot be scrolled to

> **Status (2026-10-15):** Fixed — Verified 2026-10-15 13:49 UTC: list scrolls at 1280 px; Usage readable at 1366 px

### Description
The Connected Zaps list on the Details page is clipped at common laptop widths. ".connections-table" has overflow-x: hidden with 1033 px of content in an 890 px (1280) or 976 px (1366) container, so the Usage column is fully hidden at 1280 and partly cut at 1366, with no scrollbar. It is fine at 1440 and wider, and at 1024 the same table scrolls inside its container.

Story: PSM-12361 (Display Connected Zaps) · Severity: Medium

### Steps To Reproduce
1. Set the browser window to 1280 × 720
2. Open https://appbeta.postscanmail.com/login
3. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
4. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
5. Click "SETTINGS" in the left side menu
6. Scroll the settings side menu to the "Integrations" group and click "Zapier"
7. In the "Zapier Connections" table click "Details" on the "Abdelrhman Is Testing" row
8. Set "Status" to "All"
9. Look at the right edge of the Connected Zaps list
10. Resize the window to 1366 × 768 and look again

### Expected Results
All five columns (Connected Zaps / Created on / Last Triggered / Status / Usage) are visible, or the list scrolls horizontally.

### Actual Results
1280 × 720: the Usage column is completely hidden ("2 Usage", "4 Usage" cannot be seen). 1366 × 768: Usage is cut by 57 of 140 px. No horizontal scrollbar.

### Attachments
- [retry-201339-5bac-sC-details-577211-all-1280x720.png](../screenshots/retry-201339-5bac-sC-details-577211-all-1280x720.png)
- [retry-201339-5bac-sC-details-577211-all-1366x768.png](../screenshots/retry-201339-5bac-sC-details-577211-all-1366x768.png)
- [retry-201339-5bac-sC-usage-column-measurements.log](../screenshots/retry-201339-5bac-sC-usage-column-measurements.log)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Account Owner abdelrhman@softxpertdev.com; desktop 1280 × 720 and 1366 × 768
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37 (re-checked in execu_2026-10-14_20-13-39)

---

# D20 · [PSM-12361][Mailbox][Zapier] Zap Details page opened by URL loses the mailbox name, email and avatar

> **Status (2026-10-15):** Fixed — Verified 2026-10-15: name, email and avatar shown on 3/3 direct loads and after F5

### Description
When the Details page is loaded by its URL (address bar), the header loses the mailbox identity: the breadcrumb reads "Zapier /", the avatar shows "57" (the first digits of the user id) and no name or email is shown. Counters and the Zap list load normally. Opening the same page with the "Details" button shows the name correctly. The summary and users/{id} API responses contain no name or email, so the header seems to depend on state passed from the list page.

Story: PSM-12361 (Display Connected Zaps) · Severity: Medium

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" in the left side menu
5. Scroll the settings side menu to the "Integrations" group and click "Zapier"
6. Wait until the "Zapier Connections" table is shown
7. In the address bar enter https://appbeta.postscanmail.com/settings/integrations/zapier/577211 and press Enter
8. Wait about 8 seconds and look at the breadcrumb and the header card

### Expected Results
Breadcrumb "Zapier / Abdelrhman Is Testing", avatar "AT", name "Abdelrhman Is Testing" and email abdelrhman@softxpertdev.com — the same as when opened with the "Details" button.

### Actual Results
Breadcrumb "Zapier /", avatar "57", empty name and email (3 of 3 attempts). Counters 26 / 5 / 21 and the list load normally.

### Attachments
- [retry-201339-5bac-sB-attempt1-details-577211-direct-load.png](../screenshots/retry-201339-5bac-sB-attempt1-details-577211-direct-load.png)
- [retry-201339-5bac-sB-contrast-details-577211-via-details-click.png](../screenshots/retry-201339-5bac-sB-contrast-details-577211-via-details-click.png)
- [retry-201339-5bac-sB-details-direct-load.log](../screenshots/retry-201339-5bac-sB-details-direct-load.log)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Account Owner abdelrhman@softxpertdev.com; /settings/integrations/zapier/577211 loaded by URL
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37 (re-checked in execu_2026-10-14_20-13-39)

---

# D21 · [PSM-12361][Mailbox][Zapier] "Zapier Connections" counter label overflows its card at 1024 px

> **Status (2026-10-15):** Accepted — Open

### Description
At a 1024 × 768 viewport the second counter card on the Zapier page shows the label "Zapier Connections" running 11 px past the card border.

Story: PSM-12361 (Display Connected Zaps) · Severity: Low

### Steps To Reproduce
1. Set the browser window to 1024 × 768
2. Open https://appbeta.postscanmail.com/login
3. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
4. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
5. Click "SETTINGS" in the left side menu
6. Scroll the settings side menu to the "Integrations" group and click "Zapier"
7. Look at the second counter card ("Zapier Connections")

### Expected Results
The label stays inside the card (wraps or truncates).

### Actual Results
"Connections" crosses the card border (text right edge 652 px vs card right edge 641 px).

### Attachments
- [ui-192437-774c-s51-rerun-1024-zapier-connections-card-overflow.png](../screenshots/ui-192437-774c-s51-rerun-1024-zapier-connections-card-overflow.png)
- [ui-192437-774c-s51-rerun-1024-statcard-overflow.log](../screenshots/ui-192437-774c-s51-rerun-1024-statcard-overflow.log)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Account Owner abdelrhman@softxpertdev.com; tablet landscape 1024 × 768
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37

---

# D22 · [PSM-12361][Mailbox][Zapier] Zap Details subtitle always says "Active Zaps" whatever the Status filter

> **Status (2026-10-15):** Fixed — Verified 2026-10-15: subtitle is now "Zaps Overview" for every filter

### Description
Above the Connected Zaps list the subtitle reads "Active Zaps — Your PostScan Mail events are powering these automations." even when the Status filter is "Disabled" or "All" and disabled Zaps are listed.

Story: PSM-12361 (Display Connected Zaps) · Severity: Low

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" in the left side menu
5. Scroll the settings side menu to the "Integrations" group and click "Zapier"
6. In the "Zapier Connections" table click "Details" on the "Abdelrhman Is Testing" row
7. Change "Status" to "Disabled", then to "All", and read the subtitle above the list

### Expected Results
The subtitle matches the filter (e.g. "Disabled Zaps", "All Zaps") or is neutral.

### Actual Results
It always reads "Active Zaps — Your PostScan Mail events are powering these automations."

### Attachments
- [ui-192437-774c-s47-details-all-text.png](../screenshots/ui-192437-774c-s47-details-all-text.png)
- [ui-192437-774c-s53-mobile-status-disabled.png](../screenshots/ui-192437-774c-s53-mobile-status-disabled.png)
- [ui-192437-774c-s47-details-all-text.log](../screenshots/ui-192437-774c-s47-details-all-text.log)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Account Owner abdelrhman@softxpertdev.com; /settings/integrations/zapier/577211
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37

---

# D23 · [PSM-12361][Mailbox][Zapier] Inconsistent capitalisation: "Created on" vs "Last Connected On" / "Last Triggered"

> **Status (2026-10-15):** Fixed — Verified 2026-10-15: header reads "Created On"

### Description
The Details list header (and mobile card label) reads "Created on" with a lowercase "on", while the other date headers use Title Case ("Last Connected On", "Last Triggered").

Story: PSM-12361 (Display Connected Zaps) · Severity: Low

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
3. If the "Account Security" (2FA) popup appears click "Cancel"; if "Share Your Feedback" appears close it with X
4. Click "SETTINGS" in the left side menu
5. Scroll the settings side menu to the "Integrations" group and click "Zapier"
6. Read the table headers ("Last Connected On")
7. Click "Details" on the "Abdelrhman Is Testing" row and read the list headers

### Expected Results
Consistent Title Case: "Created On", "Last Connected On", "Last Triggered".

### Actual Results
"Created on" next to "Last Connected On" and "Last Triggered".

### Attachments
- [ui-192437-774c-s47-details-all-text.png](../screenshots/ui-192437-774c-s47-details-all-text.png)
- [ui-192437-774c-s47-connected-zaps-text.png](../screenshots/ui-192437-774c-s47-connected-zaps-text.png)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Account Owner abdelrhman@softxpertdev.com
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37

---

# D24 · [PSM-12361][Mailbox][Zapier] Developer dashboard "Old Mongo" toggle returns HTTP 500 on every log page

> **Status (2026-10-15):** Out of scope — Developer dashboard is outside PSM-12361 (user decision)

### Description
In the internal developer dashboard, switching a log page to "Old Mongo" (?source=old) returns "500 Server Error", so deliveries older than Sep 30, 2026 cannot be checked. Seen on automation-triggers, webhooks and exception logs.

Story: PSM-12361 (Display Connected Zaps) · Severity: Low

### Steps To Reproduce
1. Open https://ml-api-beta.maillabs.com/developer-dashboard and log in (developer dashboard admin account)
2. Hover the left sidebar → Logs → "Automation Trigger"
3. Click "Old Mongo" at the top right

### Expected Results
Logs from the old cluster are listed.

### Actual Results
500 Server Error (also on /logs/webhooks?source=old and /logs/exception?source=old).

### Attachments
- [devdash-192437-774c-s27-devdash-old-mongo.png](../screenshots/devdash-192437-774c-s27-devdash-old-mongo.png)
- [devdash-192437-774c-s27-devdash-old-mongo-status.log](../screenshots/devdash-192437-774c-s27-devdash-old-mongo-status.log)

### Environments
- **Environment:** Beta, Mailbox web app (https://appbeta.postscanmail.com)
- **Context:** Developer dashboard (internal tool), beta
- **Browser:** Chromium (Playwright, headless), desktop 1440 × 900 unless stated in the steps
- **OS:** Windows 11
- **Date found:** 2026-10-14 (UTC), run execu_2026-10-14_19-24-37
