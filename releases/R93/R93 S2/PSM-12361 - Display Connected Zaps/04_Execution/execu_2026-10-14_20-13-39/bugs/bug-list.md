# Bug list — PSM-12361 Display Connected Zaps (beta)

**Bugs re-confirmed in the retry run.** Updated 2026-10-15 13:55 UTC. Full report (online): https://claude.ai/artifact/QZKvGCvLjwPgeWQST5Eyyr

| # | Severity | Title | Status | Jira | Report |
|---|---|---|---|---|---|
| D18 | Medium | Closed account shows the Zapier connection as "Connected" instead of "Revoked" | **Accepted** | Not filed | [D18-closed-account-shows-the-zapier-connection-as-connected-inst.md](./reports/D18-closed-account-shows-the-zapier-connection-as-connected-inst.md) |
| D19 | Medium | Zap Details list is cut off at 1280 and 1366 px: the Usage column is hidden and cannot be scrolled to | **Fixed** | Not filed | [D19-zap-details-list-is-cut-off-at-1280-and-1366-px-the-usage-co.md](./reports/D19-zap-details-list-is-cut-off-at-1280-and-1366-px-the-usage-co.md) |
| D20 | Medium | Zap Details page opened by URL loses the mailbox name, email and avatar | **Fixed** | Not filed | [D20-zap-details-page-opened-by-url-loses-the-mailbox-name-email-.md](./reports/D20-zap-details-page-opened-by-url-loses-the-mailbox-name-email-.md) |

Already-filed: **PSM-12489** still reproduces (cases 21, 22); **PSM-12490** looks fixed (re-test 2026-10-15: "Disabled Zaps", plain usage numbers).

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
