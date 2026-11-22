# Bug list — PSM-12352 (beta)

**Bugs found or confirmed in run `execu_2026-10-14_17-31-18`** (1). Updated 2026-10-14 15:36 UTC. Complete list for all runs: [../../execu_2026-10-14_15-17-21/bugs/bug-list.md](../../execu_2026-10-14_15-17-21/bugs/bug-list.md)

| # | Severity | Title | Jira | Status | Assignee | Report |
|---|---|---|---|---|---|---|
| D4 | Low | Zapier page bullet is a run-on sentence: "No custom development connect in minutes, no code required." | [PSM-12488](https://softxpert.atlassian.net/browse/PSM-12488) | To Do | nader.hany | [D4-zapier-page-bullet-is-a-run-on-sentence-no-custom-developmen.md](./reports/D4-zapier-page-bullet-is-a-run-on-sentence-no-custom-developmen.md) |

Passwords are not written in the reports; see environments/beta.json.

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
