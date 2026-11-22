# Bug list — PSM-12361 Display Connected Zaps (beta)

**Bugs re-tested in this run (fix verification, 2026-10-15).** Updated 2026-10-15 13:55 UTC. Full report (online): https://claude.ai/artifact/QZKvGCvLjwPgeWQST5Eyyr

| # | Severity | Title | Status | Jira | Report |
|---|---|---|---|---|---|
| D19 | Medium | Zap Details list is cut off at 1280 and 1366 px: the Usage column is hidden and cannot be scrolled to | **Fixed** | Not filed | [D19-zap-details-list-is-cut-off-at-1280-and-1366-px-the-usage-co.md](./reports/D19-zap-details-list-is-cut-off-at-1280-and-1366-px-the-usage-co.md) |
| D20 | Medium | Zap Details page opened by URL loses the mailbox name, email and avatar | **Fixed** | Not filed | [D20-zap-details-page-opened-by-url-loses-the-mailbox-name-email-.md](./reports/D20-zap-details-page-opened-by-url-loses-the-mailbox-name-email-.md) |
| D22 | Low | Zap Details subtitle always says "Active Zaps" whatever the Status filter | **Fixed** | Not filed | [D22-zap-details-subtitle-always-says-active-zaps-whatever-the-st.md](./reports/D22-zap-details-subtitle-always-says-active-zaps-whatever-the-st.md) |
| D23 | Low | Inconsistent capitalisation: "Created on" vs "Last Connected On" / "Last Triggered" | **Fixed** | Not filed | [D23-inconsistent-capitalisation-created-on-vs-last-connected-on-.md](./reports/D23-inconsistent-capitalisation-created-on-vs-last-connected-on-.md) |

Already-filed: **PSM-12489** still reproduces (cases 21, 22); **PSM-12490** looks fixed (re-test 2026-10-15: "Disabled Zaps", plain usage numbers).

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
