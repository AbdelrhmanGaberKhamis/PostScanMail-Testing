# Bug list — PSM-12352 (beta)

**Bugs found or confirmed in run `execu_2026-10-14_18-14-28`** (2). Updated 2026-10-14 15:36 UTC. Complete list for all runs: [../../execu_2026-10-14_15-17-21/bugs/bug-list.md](../../execu_2026-10-14_15-17-21/bugs/bug-list.md)

| # | Severity | Title | Jira | Status | Assignee | Report |
|---|---|---|---|---|---|---|
| D14 | Low | Zapier Details page for a user outside the account renders a broken empty page instead of a not-found message | [PSM-12489](https://softxpert.atlassian.net/browse/PSM-12489) | To Do | nader.hany | [D14-zapier-details-page-for-a-user-outside-the-account-renders-a.md](./reports/D14-zapier-details-page-for-a-user-outside-the-account-renders-a.md) |
| D15 | Low | Zapier connected state labels: "Disable Zaps" should be "Disabled Zaps" (and "4 Usage" reads incorrectly) | [PSM-12490](https://softxpert.atlassian.net/browse/PSM-12490) | To Do | mostafa ahmed | [D15-zapier-connected-state-labels-disable-zaps-should-be-disable.md](./reports/D15-zapier-connected-state-labels-disable-zaps-should-be-disable.md) |

Passwords are not written in the reports; see environments/beta.json.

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
