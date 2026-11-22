# Bug list — PSM-12352 (beta)

**Bugs found or confirmed in run `execu_2026-10-14_17-02-50`** (1). Updated 2026-10-14 15:36 UTC. Complete list for all runs: [../../execu_2026-10-14_15-17-21/bugs/bug-list.md](../../execu_2026-10-14_15-17-21/bugs/bug-list.md)

| # | Severity | Title | Jira | Status | Assignee | Report |
|---|---|---|---|---|---|---|
| D13 | High | Operator can open the Zapier page via direct URL in a remote session (Operators must not access Zapier) | Not filed | Draft | — | [D13-operator-can-open-the-zapier-page-via-direct-url-in-a-remote.md](./reports/D13-operator-can-open-the-zapier-page-via-direct-url-in-a-remote.md) |

Passwords are not written in the reports; see environments/beta.json.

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
