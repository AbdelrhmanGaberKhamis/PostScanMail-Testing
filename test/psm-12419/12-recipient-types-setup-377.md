Target: https://appbeta.postscanmail.com/
Type: PSM-12419 recipient-types run — DATA SETUP on account 377 (beta test server; writes approved by the user)
env: beta

# 12 — Add 8 sub-user recipients to account 377, then close it

Facts (beta DB, read-only):
- Account 377, owner tj@softxpertdev.com (handle account_owner), mailbox **22850** at Anaheim (service site 101). Currently Active.
- Regular sub-user: support@softxpertdev.com (handle sub_user, user 18026, is_admin 0). Admin sub-user: testingmore@softxpertdev.com (handle admin_user, user 776684, is_admin 1).
- Manager: handle manager_super_admin (helmy). Customer page: search 377 / tj@softxpertdev.com in Manager > Customers.
- Never choose "Delete account info". Do not reopen the account. Touch no other customer.

## Step A — recipients (Mailbox app https://appbeta.postscanmail.com/ logged in as the owner tj@softxpertdev.com)
Manage Recipients → Add Recipient. In the form's "Mailbox" (owner) selector pick the sub-user named below. Accept any extra-recipient fee prompt.
| Owner sub-user | Type | First / Last (or Business name) | Extra |
|---|---|---|---|
| support@ (regular) | Business Name | "QA12419 Biz SubReg LLC" | — |
| support@ (regular) | Individual — Individual | QA12419 / IndivSubReg | relation Individual |
| support@ (regular) | Individual — Employee | QA12419 / EmpSubReg | relation Employee |
| support@ (regular) | Individual — Child under 18 | QA12419 / ChildSubReg | DOB 05/05/2015 |
| testingmore@ (admin) | Business Name | "QA12419 Biz SubAdm LLC" | — |
| testingmore@ (admin) | Individual — Individual | QA12419 / IndivSubAdm | relation Individual |
| testingmore@ (admin) | Individual — Employee | QA12419 / EmpSubAdm | relation Employee |
| testingmore@ (admin) | Individual — Child under 18 | QA12419 / ChildSubAdm | DOB 05/05/2015 |
If the owner's form cannot target a sub-user, log in as that sub-user (handle sub_user / admin_user) and add the recipients there. Screenshot the recipients list showing each recipient with its Mailbox/owner.

## Step B — close account 377 (Manager)
1. Log in to Manager as helmy, open customer 377 (tj@softxpertdev.com).
2. Click "Close Account" and confirm (close only; if a delete-account-info option appears, do NOT pick it). Record the confirmation text; screenshot the status "Closed" afterwards.

## Output
List the 8 recipients exactly as displayed (name, type, relation, owner user) and the account status after step B. PASS if all 8 were added and the account is Closed; otherwise BLOCKED with what is missing.
