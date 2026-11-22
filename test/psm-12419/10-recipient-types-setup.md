Target: https://managerbeta.postscanmail.com/
Type: PSM-12419 recipient-types run — DATA SETUP (beta test server; writes approved by the user)
env: beta

# 10 — Prepare account 809453 for the recipient-type checks

Facts (from the beta DB, read-only):
- Manager customer page: https://managerbeta.postscanmail.com/dashboard/customers/809453 (account 809453, account_number 146834, Personal, Active).
- Store subscription: mailbox **16** at service site **1634** (Toronto, instore 1533, https://app-alpha.postscanmail.com/). Only user: main user **QA PSM12097**, qa.psm12097.reg1@softxpertdev.com (user 801697), no sub-users, no added recipients.
- Manager handle: manager_super_admin (helmy). Mailbox app for this store: https://app-alpha.postscanmail.com/ — if that host does not load, use https://appbeta.postscanmail.com/ with the same login.
- Toronto operators: toronto-admin@softxpertdev.com (operator 6034).
- Test password for everything set in this run: **12345678**. All new emails must end with **@softxpertdev.com**.
- Never use "Delete account info" anywhere. Never print passwords in logs beyond the fixed test password above.

## Step A — passwords (Manager)
1. Log in to Manager as helmy.
2. Open Customers, search account 809453 / qa.psm12097.reg1@softxpertdev.com, open it and change the main user's password to 12345678. Screenshot the success message.
3. Find operator toronto-admin@softxpertdev.com in Manager (Operators / Users / Customers search — the user said operator passwords are changed by searching in Manager > Customers) and set its password to 12345678. Screenshot. If no place to set an operator password exists, record exactly where you looked and continue.

## Step B — sub-users (Mailbox app, logged in as qa.psm12097.reg1@softxpertdev.com / 12345678)
4. Add a **regular** sub-user: First "QA12419", Last "SubReg", email qa.psm12419.subreg@softxpertdev.com, admin = No, password 12345678 if the form asks (otherwise note how the password is set; if by invite email only, set it from Manager > Customers like step 2).
5. Add an **admin** sub-user: First "QA12419", Last "SubAdm", email qa.psm12419.subadm@softxpertdev.com, admin = Yes, same password rule.
   Accept any extra-user fee prompt (beta). Screenshot each user in the Users list.

## Step C — recipients (12 total): for EACH owner user Main / SubReg / SubAdm add these 4 recipients
| Type | Name (replace <U> with Main, SubReg, SubAdm) | Extra |
|---|---|---|
| Business recipient | Business name "QA12419 Biz <U> LLC" | — |
| Individual recipient — Individual | "QA12419 Indiv <U>" (first "QA12419", last "Indiv<U>") | relation Individual |
| Individual recipient — Employee | "QA12419 Emp <U>" | relation Employee |
| Individual recipient — Child under 18 | "QA12419 Child <U>" | relation Child under 18, date of birth 2015-05-05 |
6. Add each recipient so it is **assigned to that user** (use the "assign to user"/owner selector in the add-recipient form if it exists; otherwise log in as that sub-user and add it there). Use any required address/ID fields with obvious test values; Form 1583 may stay pending.
7. Screenshot the recipients list per user. Record each recipient's exact displayed name and which user it belongs to.

## Step D — close the account (Manager)
8. Manager → customer 809453 → Close account. Choose **close only — do NOT delete account info**. Record the confirmation text and the status shown afterwards (should be Closed). Screenshot.
9. Do NOT reopen the account (the orchestrator reopens it after the tests).

## Output
In the report list: passwords set (yes/no per account), the 2 sub-users (email, admin flag), the 12 recipients (displayed name, type, relation, owner user), the account status after step 8, and any step that could not be done with the exact reason. Verdict PASS if everything was prepared, otherwise BLOCKED with the missing items.
