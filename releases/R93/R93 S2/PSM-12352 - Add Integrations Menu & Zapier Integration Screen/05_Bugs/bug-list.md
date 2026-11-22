# Bug list — PSM-12352 (beta)

**Bugs found or confirmed in run `execu_2026-10-14_18-35-03`** (1). Updated 2026-10-14 15:36 UTC. Complete list for all runs: [../../execu_2026-10-14_15-17-21/bugs/bug-list.md](../../execu_2026-10-14_15-17-21/bugs/bug-list.md)

| # | Severity | Title | Jira | Status | Assignee | Report |
|---|---|---|---|---|---|---|
| D15 | Low | Zapier connected state labels: "Disable Zaps" should be "Disabled Zaps" (and "4 Usage" reads incorrectly) | [PSM-12490](https://softxpert.atlassian.net/browse/PSM-12490) | To Do | mostafa ahmed | [D15-zapier-connected-state-labels-disable-zaps-should-be-disable.md](./reports/D15-zapier-connected-state-labels-disable-zaps-should-be-disable.md) |

Passwords are not written in the reports; see environments/beta.json.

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
