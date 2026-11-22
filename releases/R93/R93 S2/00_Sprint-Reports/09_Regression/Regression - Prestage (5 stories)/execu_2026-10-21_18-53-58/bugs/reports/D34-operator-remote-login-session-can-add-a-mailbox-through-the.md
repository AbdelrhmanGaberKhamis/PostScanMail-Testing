# [PSM-12088][Prestage] Operator remote-login session can add a mailbox through the API (only Managers should)

> **Status (2026-10-21):** Still present (filed on beta) — [PSM-12504](https://softxpert.atlassian.net/browse/PSM-12504)

## Description
Operator remote-login session can add a mailbox through the API (only Managers should). Found in the prestage regression of PSM-12088.

Story: PSM-12088 · Severity: High

## Steps To Reproduce
1. Open https://operator-prestage.postscanmail.com/ and log in as anaheim-admin@softxpertdev.com
2. Click "Customers", search tj@softxpertdev.com and press Enter
3. Click the Remote Login icon in row 22850 (Thomas Ferguson) — a new tab opens https://app-prestage.postscanmail.com/mail/inbox
4. In that tab press F12 → Application → Local Storage → copy "auth_token" (JWT "original_provider": "operators")
5. Send POST https://ml-api-prestage.maillabs.com/api/v2/accounts/377/users with "Authorization: Bearer <token>" and body {"first_name":"QA","last_name":"PSM12088 P7","email":"qa.psm12088.p7@softxpertdev.com","timezone_id":496,"is_admin":0,"user_type_id":0}

## Expected Results
403 — Operators must not add mailboxes (the Operator remote UI already hides Manage Mailboxes).

## Actual Results
HTTP 200; mailbox qa.psm12088.p7@softxpertdev.com created (Active = No) in tj@'s account. Same as beta (PSM-12504).

## Attachments
- [eligibility-185358-8242-E4-2-opremote-settings-menu.png](../screenshots/eligibility-185358-8242-E4-2-opremote-settings-menu.png)
- [eligibility-185358-8242-E4-2-operator-customers-tj.png](../screenshots/eligibility-185358-8242-E4-2-operator-customers-tj.png)
- [eligibility-185358-8242-E4-2-opremote-create-user-377.log](../screenshots/eligibility-185358-8242-E4-2-opremote-create-user-377.log)
- [eligibility-185358-8242-E4-2-opremote-me.log](../screenshots/eligibility-185358-8242-E4-2-opremote-me.log)

## Environments
- **Environment:** Prestage (https://app-prestage.postscanmail.com, https://operator-prestage.postscanmail.com, https://manager-prestage.postscanmail.com; API https://ml-api-prestage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-21 (UTC)
