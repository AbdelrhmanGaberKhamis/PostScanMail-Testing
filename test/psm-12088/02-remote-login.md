Target: https://managerbeta.postscanmail.com/
Type: Exploratory charters — PSM-12088 remote login (Manager / Operator follow the same mailbox-creation rule)
env: beta

> Rule: an account may add a mailbox only if it has ≥1 ACTIVE SUB-MAILBOX (non-owner mailbox with Active = Yes in Manage Mailboxes — user definition 2026-10-19). Not eligible → "Add Mailbox" unavailable / message "Sorry, the account is not eligible to add a new mailbox at this time."
> Customers: tj@softxpertdev.com (account 377) ELIGIBLE; abdelrhman@softxpertdev.com (account 600811) NOT eligible (owner only).
> Manager: https://managerbeta.postscanmail.com/ (manager_super_admin, username helmy) → Customers → search → click name → green "Remote Login" (new tab). Operator: https://operatorbeta.postscanmail.com/ (operator_admin) → Customers → Search → "Remote Login" icon in the row. Remote login may stall on /login — wait 30 s, retry once.
> In the remote tab: SETTINGS → Account Settings → Manage Mailboxes (https://appbeta.postscanmail.com/settings/manage-mailboxes).
> WRITES ALLOWED (user): you may submit test mailboxes with emails qa.psm12088.r<n>@softxpertdev.com, names "QA PSM12088 R<n>"; deactivate every one you create afterwards (Active → No); never delete or change existing mailboxes. Remote sessions may be read-only — record it. Capture network for every add attempt (status code + body).
> Never click Close Account / Reopen Account / destructive controls in Manager/Operator. Keep traffic light.

## Charter R1: Manager remote → not-eligible customer (abdelrhman@)
1. Remote-login as Manager into abdelrhman@softxpertdev.com. Open Manage Mailboxes; record the Add Mailbox state.
2. If available, try adding qa.psm12088.r1@softxpertdev.com; expected rejected with the not-eligible message; record request/response. Deactivate if created (defect).

## Charter R2: Manager remote → eligible customer (tj@)
1. Remote-login as Manager into tj@softxpertdev.com. Record the Add Mailbox state; add qa.psm12088.r2@softxpertdev.com; expected allowed; then deactivate it.

## Charter R3: Operator remote → not-eligible customer (abdelrhman@)
1. Same as R1 from the Operator portal with qa.psm12088.r3@softxpertdev.com.

## Charter R4: Operator remote → eligible customer (tj@)
1. Same as R2 from the Operator portal with qa.psm12088.r4@softxpertdev.com; deactivate after.

## Charter R5: staff "add mailbox / user" outside remote login
1. In the Manager customer profile (customer 377 and customer 600811) and in Operator customer details, look for any "add mailbox / add user / add recipient" control. Record whether one exists and whether it enforces the same rule (try on 600811 only if present, with qa.psm12088.r5@softxpertdev.com; deactivate if created).
