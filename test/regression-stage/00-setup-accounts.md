Target: https://managerstage.postscanmail.com/dashboard/customers
Type: Setup — prepare stage test accounts for the 5-story regression (PSM-12352, 12361, 12485, 12088, 12097)
env: stage

> USER RULE (2026-10-21): use abdelrhman@softxpertdev.com; when another account is needed, find an OLD account in Manager (Customers → search by first name or full name) or create one; then set its password to 12345678 and change its email to the SAME local part ending with @softxpertdev.com (e.g. thomas.ferguson@xyz.com → thomas.ferguson@softxpertdev.com). Writes allowed on stage.
> Manager login: environments/stage.json users.manager_super_admin (same as beta: username helmy). Never print passwords. Never Close/Reopen accounts.
> On beta these roles were: tj@ "Thomas middle name Ferguson" (business "Freedom Insurance Svcs, Inc.", account number 22850) — owner with ACTIVE sub-mailboxes (Molly Greene, support "Freedom Insurance Services, Inc.", "testing zapier" Admin, "connect no zaps" Admin); "Guy …" Victor (guyst.victor@) — SUSPENDED owner with no sub-mailbox. Stage is a copy of other data: these may exist under their ORIGINAL emails.

## Step 1: Eligible owner with active sub-mailboxes (+ Admin and regular sub-users)
1. In Manager → Customers search "Ferguson", then "Freedom Insurance", then "22850". If found, open the customer and its users. Otherwise pick any ACTIVE customer that has ≥1 ACTIVE non-owner mailbox, including ≥1 Admin sub-user and ≥1 regular sub-user (search common names e.g. "Smith", "Johnson" and check the users tab).
2. For the OWNER, one ADMIN sub-user and one REGULAR sub-user: change email to <local part>@softxpertdev.com and password to 12345678 (Manager customer/user edit). Record old → new emails (old emails are fine to record; they are stage test data).
3. Verify each can log in at https://appstage.postscanmail.com/login (just reach /mail/inbox, then log out).

## Step 2: Suspended owner without sub-mailbox (optional)
1. Search "Victor" / "Guy". If a suspended owner-only account exists, apply the same email/password change and verify login. If none, record "not found" (do not suspend anyone).

## Step 3: Record
1. Write $SESSION_DIR/logs/stage-accounts.md: role → email (new), account id/number, store/address, sub-users with Admin/Active flags.
2. Update environments/stage.json "users": account_owner / admin_user / sub_user / suspended_owner → new emails (keep "password" field as-is), note "verified on stage 2026-10-21". Do NOT write passwords anywhere else.

> STAGE NOTES: the Operator account anaheim-admin@softxpertdev.com already logs in on stage — do NOT change it. Prestage stored customer emails as bare local parts (e.g. "tj", "support", "guyst.victor") — expect the same. The only Admin sub-user of account 22850 may be INACTIVE (testing1@): log in as it and complete /activate-user (accept Terms & Conditions → Submit) — user-authorised account prep — then mark it verified. Prepare Molly Greene too (mollylgreene → mollylgreene@softxpertdev.com) as a second regular sub-user. Update environments/stage.json after EACH verified account (owner first) so other sessions can start.
