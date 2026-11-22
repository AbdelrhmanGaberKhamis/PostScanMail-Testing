# Bug list — PSM-12088 Restrict mailbox creation (beta)

**All bugs from the PSM-12088 runs, with their latest status.** Updated 2026-10-19. Full report (online): https://claude.ai/artifact/FNKkyWmdLw2qMXVJxoGKQi

| # | Severity | Title | Status | Jira | Report |
|---|---|---|---|---|---|
| D34 | High | [live] Operator remote-login session can add a mailbox through the API (only Managers should) | **Filed** | [PSM-12504](https://softxpert.atlassian.net/browse/PSM-12504) | [D34-operator-remote-session-can-add-a-mailbox-through-the-api.md](./reports/D34-operator-remote-session-can-add-a-mailbox-through-the-api.md) |
| D33 | Low | "Add Mailbox" for a not-eligible account is only styled as disabled (no disabled / aria-disabled) | **Open** | Not filed | [D33-add-mailbox-only-styled-as-disabled-no-disabled-aria-disabled.md](./reports/D33-add-mailbox-only-styled-as-disabled-no-disabled-aria-disabled.md) |

**Not bugs / out of scope (user, 2026-10-19):** generic API message "Unauthorized access" for not-eligible accounts; invalid token → 404; duplicate email → 403; HTML in mailbox names (already logged); Operator remote has no Manage Mailboxes (by design); new sub-users created inactive (intended).

---

# D34 · [live] [PSM-12088][API/Operator] Operator remote-login session can add a mailbox through the API (only Managers should)

> **Status (2026-10-19):** Filed — [PSM-12504](https://softxpert.atlassian.net/browse/PSM-12504) — live bug, severity High, priority Highest, assignee and Caused By Amr Ibrahim mohamed, relates to PSM-12088

### Description
Operators are not allowed to add mailboxes for a customer: the Operator remote-login session has no Manage Mailboxes page (by design), while Managers can add mailboxes in their remote sessions. The restriction exists only in the UI. The token issued for an Operator remote session (JWT claim "original_provider": "operators") is accepted by POST /api/v2/accounts/{id}/users, so an Operator can still create a mailbox for an eligible customer.

Story: PSM-12088 · Severity: High

### Steps To Reproduce
1. Open https://operatorbeta.postscanmail.com/ and log in as anaheim-admin@softxpertdev.com
2. Click "Customers" in the left menu, type tj@softxpertdev.com in Search and press Enter
3. Click the "Remote Login" icon in the tj@softxpertdev.com row — a new tab opens https://appbeta.postscanmail.com/mail/inbox as tj@softxpertdev.com (account 377, eligible)
4. In that tab press F12 → Application → Local Storage → https://appbeta.postscanmail.com and copy the value of "auth_token" (its JWT payload has "original_provider": "operators")
5. Send POST https://ml-api-beta.maillabs.com/api/v2/accounts/377/users with header "Authorization: Bearer <that token>" and body {"first_name":"QA","last_name":"PSM12088 R7c","email":"qa.psm12088.r7c@softxpertdev.com","timezone_id":496,"is_admin":0,"user_type_id":0}
6. Log in at https://appbeta.postscanmail.com/login as tj@softxpertdev.com and open SETTINGS → Account Settings → Manage Mailboxes

### Expected Results
The request is refused (403) because Operators are not allowed to add mailboxes in a remote session — the Operator remote UI has no Manage Mailboxes by design. No mailbox is created.

### Actual Results
HTTP 200 "status":1 — mailbox qa.psm12088.r7c@softxpertdev.com (user 801695, Active = No) is created in tj@'s account and appears in Manage Mailboxes. Reproduced twice (qa.psm12088.r7b@, user 801692, in run 2). The same call with a Manager remote token ("original_provider": "admins") is correctly allowed. The restriction exists only in the UI.

### Attachments
- [xcheck-183036-821c-x-op-created-mailboxes-r7b-r7c.png](./screenshots/xcheck-183036-821c-x-op-created-mailboxes-r7b-r7c.png)
- [adminremote-180243-488d-r7-op-remote-tab-tj.png](./screenshots/adminremote-180243-488d-r7-op-remote-tab-tj.png)
- [xcheck-183036-821c-x-token-claims.log](./screenshots/xcheck-183036-821c-x-token-claims.log)
- [xcheck-183036-821c-x-op-2-create-user-377.log](./screenshots/xcheck-183036-821c-x-op-2-create-user-377.log)
- [adminremote-180243-488d-r7-5-create-user-377.log](./screenshots/adminremote-180243-488d-r7-5-create-user-377.log)
- [adminremote-180243-488d-r7-4-me-tj.log](./screenshots/adminremote-180243-488d-r7-4-me-tj.log)

### Environments
- **Environment:** Beta — Operator (https://operatorbeta.postscanmail.com) → Mailbox remote session (https://appbeta.postscanmail.com), API https://ml-api-beta.maillabs.com/api/v2
- **User role:** Operator (anaheim-admin@softxpertdev.com) remote-logged into customer tj@softxpertdev.com (account 377)
- **Browser / client:** Chromium (Playwright, headless) 1440 × 900; API calls with Node fetch
- **OS:** Windows 11
- **Date found:** 2026-10-19 (UTC), run execu_2026-10-19_18-02-43

---

# D33 · [PSM-12088][Mailbox][Accessibility] "Add Mailbox" for a not-eligible account is only styled as disabled (no disabled / aria-disabled)

> **Status (2026-10-19):** Open — Not filed in Jira (user, 2026-10-19)

### Description
For an account that is not eligible to add a mailbox, "Add Mailbox" on Manage Mailboxes is greyed out and blocks the action correctly, but it is disabled only visually (CSS class disabledButton). It has no disabled attribute and no aria-disabled, so it still takes keyboard focus and is announced as an enabled button; the reason is only in a hover tooltip.

Story: PSM-12088 · Severity: Low

### Steps To Reproduce
1. Open https://appbeta.postscanmail.com/login
2. Enter Email abdelrhman@softxpertdev.com and the Mailbox password, then click "Log in"
3. Click "SETTINGS" → "Account Settings" → "Manage Mailboxes" (https://appbeta.postscanmail.com/settings/manage-mailboxes)
4. Press Tab until the "Add Mailbox" button is focused, or inspect it with DevTools (F12 → Elements)

### Expected Results
The unavailable button exposes a disabled state (disabled attribute or aria-disabled="true") so keyboard / screen-reader users and automation know it is unavailable; the reason is available to them too.

### Actual Results
<button class="... btn-blue disabledButton"> with disabled=false and no aria-disabled; greyed out only by CSS (opacity 0.4, cursor not-allowed). It still takes focus and is announced as enabled; the reason is only in a hover tooltip. Click / Enter / Space correctly do nothing. Same on guyst.victor@softxpertdev.com.

### Attachments
- [mailbox-172735-70f1-c2-abdelrhman-manage-mailboxes.png](./screenshots/mailbox-172735-70f1-c2-abdelrhman-manage-mailboxes.png)
- [mailbox-172735-70f1-c2-abdelrhman-keyboard-enter.png](./screenshots/mailbox-172735-70f1-c2-abdelrhman-keyboard-enter.png)
- [mailbox-172735-70f1-c2-abdelrhman-add-button-state.log](./screenshots/mailbox-172735-70f1-c2-abdelrhman-add-button-state.log)
- [mailbox-172735-70f1-c3-guyst-add-button-state.log](./screenshots/mailbox-172735-70f1-c3-guyst-add-button-state.log)

### Environments
- **Environment:** Beta — Mailbox web app (https://appbeta.postscanmail.com)
- **User role:** Account Owner of a not-eligible account (abdelrhman@softxpertdev.com; also guyst.victor@softxpertdev.com)
- **Browser / client:** Chromium (Playwright, headless) 1440 × 900
- **OS:** Windows 11
- **Date found:** 2026-10-19 (UTC), run execu_2026-10-19_17-27-35
