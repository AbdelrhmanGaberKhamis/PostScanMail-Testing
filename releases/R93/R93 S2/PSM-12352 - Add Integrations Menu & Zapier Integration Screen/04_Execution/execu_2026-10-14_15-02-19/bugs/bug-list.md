# Bug list — PSM-12352 (beta)

**Bugs found or confirmed in run `execu_2026-10-14_15-02-19`** (1). Updated 2026-10-14 15:36 UTC. Complete list for all runs: [../../execu_2026-10-14_15-17-21/bugs/bug-list.md](../../execu_2026-10-14_15-17-21/bugs/bug-list.md)

| # | Severity | Title | Jira | Status | Assignee | Report |
|---|---|---|---|---|---|---|
| D9 | Low | Run-wide console errors: 404s on store logo/favicon, mail item images, Zoho, and HelpScout Beacon init | Not filed | Draft | — | [D9-run-wide-console-errors-404s-on-store-logo-favicon-mail-item.md](./reports/D9-run-wide-console-errors-404s-on-store-logo-favicon-mail-item.md) |

Passwords are not written in the reports; see environments/beta.json.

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
