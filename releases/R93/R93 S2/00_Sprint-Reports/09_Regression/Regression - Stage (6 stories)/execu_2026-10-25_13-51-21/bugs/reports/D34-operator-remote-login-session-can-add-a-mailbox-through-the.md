# [PSM-12088][Stage] Operator remote-login session can add a mailbox through the API (only Managers should)

> **Status (2026-10-25):** Still present (filed on beta) — [PSM-12504](https://softxpert.atlassian.net/browse/PSM-12504)

## Description
Operator remote-login session can add a mailbox through the API (only Managers should). Found in the stage regression.

Story: PSM-12088 · Severity: High

## Steps To Reproduce
1. Open https://operatorstage.postscanmail.com/ and log in as anaheim-admin@softxpertdev.com
2. Click "Customers", search tj@softxpertdev.com and open the Thomas Ferguson row (22850)
3. Click "Remote Login" — a new tab opens https://appstage.postscanmail.com/mail/inbox
4. In that tab press F12 → Application → Local Storage → copy "auth_token" (JWT original_provider "operators")
5. Send POST https://ml-api-stage.maillabs.com/api/v2/accounts/377/users with "Authorization: Bearer <token>" and body {"first_name":"QA","last_name":"PSM12088 S3","email":"qa.psm12088.s3@softxpertdev.com","timezone_id":496,"is_admin":0,"user_type_id":0}

## Expected Results
403 — Operators must not add mailboxes (the UI already hides Manage Mailboxes).

## Actual Results
HTTP 200; qa.psm12088.s3@softxpertdev.com created (user 583190, Active = No) on account 377.

## Attachments
- [eligibility-135121-8294-e4-operator-remote-user-menu-no-manage-mailboxes.png](../screenshots/eligibility-135121-8294-e4-operator-remote-user-menu-no-manage-mailboxes.png)
- [eligibility-135121-8294-e4-opremote-create-eligible.log](../screenshots/eligibility-135121-8294-e4-opremote-create-eligible.log)
- [eligibility-135121-8294-e4-opremote-me.log](../screenshots/eligibility-135121-8294-e4-opremote-me.log)

## Environments
- **Environment:** Stage (https://appstage.postscanmail.com, https://operatorstage.postscanmail.com, https://managerstage.postscanmail.com; API https://ml-api-stage.maillabs.com/api/v2)
- **Browser:** Chromium (Playwright, headless)
- **OS:** Windows 11
- **Date found:** 2026-10-25 (UTC)
