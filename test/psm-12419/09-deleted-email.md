Target: https://operatorbeta.postscanmail.com/
Type: PSM-12419 completion run — Closed & Deleted race + New Mail email (beta; read-only checks)
env: beta

# 09 — TC-40 (PSM-T38015) and TC-31 (PSM-T38006)
Facts: Operator handle operator_admin; Manager handle manager_super_admin (helmy). Developer dashboard https://ml-api-beta.maillabs.com/developer-dashboard (handle dev_dashboard; username admin, password 1234). No pending operation is used.

## TC-40 — NOT in this run (deleting account info needs the user's explicit approval). Do not delete anything.

## TC-31 New Mail Delivered email for mail assigned to a Closed account
1. Item 6181304 (barcode 858271) was assigned to Closed account 2670 (owner sammydean.2670@softxpertdev.com, user 2976) at 2026-11-02 16:37:42 UTC, before the account was reopened.
2. Look for an email log: developer dashboard (logs pages), Manager (customer 2670 → notifications/emails/activity log). Find whether a "New Mail Delivered" email for that item was sent/queued to the owner's address, and record exactly what you find (or that no email log exists anywhere).
3. Verdict: PASS if a New Mail email for item 6181304 was sent; FAIL if logs show none was sent; BLOCKED if no log exists to check.
