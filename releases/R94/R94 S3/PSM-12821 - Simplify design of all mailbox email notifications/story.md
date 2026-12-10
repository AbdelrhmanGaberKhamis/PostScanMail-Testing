# PSM-12821 - Simplify design of all mailbox email notifications

- Jira: https://softxpert.atlassian.net/browse/PSM-12821
- Type: Story
- Status (2026-11-30): To Do
- Sprint: R94 S3 (active, id 11180)
- Assignee: me (QA)

## Phase progress
- [x] 01 Gap analysis (2026-11-30, answered by tester — see Decisions)
- [x] 02 Test cases (63 TCs, 02_Test-Cases/PSM-12821_Email-Notifications_Zephyr.csv — final, confirmed by tester)
- [x] 03 RTM (03_RTM/PSM-12821_RTM.xlsx: 17/19 covered, 2 partial)
- [ ] 04 Execution
- [ ] 05 Bugs

## Zephyr (2026-11-30)
- Folder: R94 S3 Team C/PSM-12821 - Simplify design of all mailbox email notifications
- Pushed 63/63, linked to PSM-12821: TC-01..TC-37 = PSM-T38975..PSM-T39011, TC-38..TC-63 = PSM-T39028..PSM-T39053 (first attempts hit Zephyr 500, retry OK).
- Cycle PSM-R12 "PSM-12821 - Simplify design of all mailbox email notifications" holds all 63 (Not Executed).
- Execution: waiting for deploy (story To Do) — run /execute-test when the redesign is on beta.

## Execution 2026-12-03 (execu_20261203_153430) — email comparison
- Story status: In Testing (dev, code refine, code review Done). New design first seen on beta 2026-12-02 17:20 UTC.
- Previous = story attachment email.html; current = latest beta email of the same type in the catch-all (IMAP, Junk folder; env identified by sending server 98.93.164.254 = beta).
- Scope 37 emails (ShipDesk/guest shipment excluded): 18 compared, all automatic checks pass; 19 not yet received in the new design.
- Footer sign-off / "PostScan Mail Team" removal = PSM-12822 (expected), not a PSM-12821 defect. Forward Complete missing Mail Sender = pre-existing (KB).
- Google Drive folder 1qMe3ISypuUqhLYAF0Dq3U7FPHwp9P_xV not read (needs Google sign-in).
- Drive folder downloaded to C:\Users\Lenovo\Desktop\EMAILS-20261203T153906Z-1-001 (37 "[PSM-12821 PREVIEW]" Gmail screenshots = old layout incl. PSM-12822 footer); added as 2nd "Previous" tab in the report.
- Remaining 19: tester approved UI triggers (parallel) + Dev Dashboard commands (each run needs OK). Dashboard commands found: Follow Up Registration Mail, Notify Suspended Accounts Before Automatic Closing, Remind Users to Complete their 1583 Process, Send Trustpilot Invitations. No command for Recurly alert; grace period disabled in code; AI Summary blocked (B1 Claude key).
- BLOCKED 2026-12-03 16:31 UTC: beta API returns 500 on everything (account create, Manager search, user + operator login). Exception: flock() LockableFile.php (server cache/disk). UUIDs 0410d8d0-ef37-11f1-8c5e-7ba3c9104b7f (cause 04107190-ef37-11f1-9734-37619a19a487, request 83e1130e3f9b769c6934ff5ffff5073914405000), 6c01e5c0…, 8a3026d0-ef37-11f1-ae65-e7d60f36d13a (operator login). Planned accounts (data/prep-plan.json): qa12821.owner/addr/xfer/bill@ — not created yet; rerun r94reg_prep.js accounts when beta is back.
- 2026-12-03 17:03 UTC beta recovered (user + operator login 200). 17:05 accounts created via Manager: owner 833672 (#169456), addr 833673 (#286984), xfer 833674 (#962650), bill 833675 (#142162) — data/accounts.json. Manager-created accounts send no welcome email.
- 17:10 four trigger executors started (specs test/psm12821-triggers/e1..e4, evidence in scratchpad t1..t4). Dev Dashboard commands still waiting for the tester's OK.
- 17:25 tester: no Dev Dashboard commands — check old mails, else block. Whole catch-all (INBOX+Junk, old+new) searched: no copy of CompleteRegistration, FinalNotice x2, NotifyToComplete1583, Trustpilot, GracePeriod, Recurly alert, AI Summary. → TC-04/13/14/17/19/26/37/39/50 Blocked (report rebuilt; Zephyr plan data/zephyr-blocked.json, dry run OK, --execute waits for OK).
- 17:32 UTC report rebuilt with subject/title/content/UI checks vs the last real old-design email (scratchpad cmp.js). Findings: double divider lines in Consolidation Cancelled, Request cancelled, Item Transferred, Form 1583 accepted; title wording differs in Password change ("Password Changed") and Email as PDF ("Item Content"); Account closed title repeats the first sentence. Wording otherwise unchanged. Beta mail queue had sent nothing since 17:06, so the 17:11–17:25 trigger emails had not arrived.
- 17:4x UTC D1 double divider lines filed as PSM-12865 (Low/Low, nader.hany, Relates PSM-12821, 4 renders attached). PO title question posted on PSM-12821 (comment 61518). Executors E5 (account transfer via Manager Support tab) and E6 (paid plan with sandbox card + force reset) started.
- 17:5x UTC tester: trigger all 40 catalog emails incl. ShipDesk (E7 on appbeta.shipdesk.com). Account Transferred arrived (UID 549420). Receipt: plan changed to Business Mailroom + sandbox card (E6); tester OK to set Next Billing Date = today. Force Reset Password BLOCKED (no action in Manager/Operator/Mailbox). Dev Dashboard emails (TC-04/13/14/37/39) stay BLOCKED (tester 2026-12-03). Beta mail queue ~25 min behind.
- 17:5x tester: ShipDesk emails (RetailAccountCreated, RetailUserForgotPassword, SubmitGuestShipment) are OUT of scope -> expected result = still the OLD design (unchanged). Check they did not get the new layout.
- 18:03 UTC ShipDesk: Welcome (UID 549422) UNCHANGED vs gamma old 539006 (pass). Guest shipment 18316 (payer Store, 18:01) and Forgot password (18:03, 200) triggered, emails pending. Candidates (out of story, ask tester at end): (a) beta ShipDesk activation link points to reset-password-stage.postscanmail.com -> "Invalid Link"; beta host ml-api-beta.maillabs.com/shipper/users/activate works. (b) guest shipment payer Customer + sandbox card -> POST /guest-shipment/submit-shipment 500 uuid f7149190-ef42-11f1-a744-1be6cd7f1c7a (17:57:20Z). Account 833674 now on store 68; shipment 18316 not voided.
- 18:00 UTC 833675 Next Billing Date = 2026-12-04 (set via Manager API 200; UI sends typed date -1 day: typed 12/04 -> body 2026-12-03 422 uuid 4cfca120-ef43-11f1-b70a-8313d9b5f141; typed 12/03 -> 2026-12-02 uuid 994e8c70-ef42-11f1-b50e-cb6898c144a6; browser TZ Africa/Cairo UTC+2). Prestage baseline check NOT done: the prestage write was denied by the permission check (nothing changed on prestage).
- 18:1x UTC prestage test account created (tester OK): qa12821.pre@softxpertdev.com, account 609629 (#215053), user 587153, store 6, plan 9716, pw 12345678. Used for the Manager billing-date shift baseline.
- 18:2x UTC beta DB check (read-only; no email log/jobs table on beta). action_log proves the triggers ran: createAccessUser 17:11:41, deleteAccessUser 17:13:58, createUserAlias 17:14:48, subscribeToStore 920 17:14:59, manualUploadConsentForms 17:16:36, deactivate sub 484725 17:17:16, subscribeToStore 1146 17:23:12 (re-add = new subscription, not a Restore; Edit address type has no action_log row). Same-second store/operator copies of the 1583 submission arrived (549397.., 549413), so mail sending worked; the customer emails (UserCreated, DeleteUser, NewRecipient, SubscribeToAddress, DeactivateAddress, ReceivedConsentForm) were NOT sent. These subjects never appear in the catch-all for any env. user_emails has no rows for qa12821 users. Prestage date-shift: same as beta (typed 02/03/2027 -> 2027-02-02, 200) -> pre-existing; prestage 609629 billing date now 03/02/2027.
- 18:3x tester: date shift = note only. Developer question posted on PSM-12821 (comment 61519, @nader.hany) about the 6 unsent customer emails + which actions send Edit/Restore address emails.
- 18:4x UTC Zephyr PSM-R12 results written (tester OK, data/zephyr-results-compared.json): Pass 18 (TC-01,02,05,06,07,12,15,16,18,24,25,27,28,31,33,35,41,42), Fail 4 with PSM-12865 (TC-29,30,32,34), Blocked TC-08. Earlier Blocked 9 unchanged. Not executed yet: TC-03,09,11,20-23,36,38 (emails not sent / receipt 12-04), TC-10,40 (ShipDesk pending), TC-43..63.
- 2026-12-03 20:02 UTC: ShipDesk Password Reset (triggered 18:03, 200) and Guest Shipment Confirmation (shipment 18316, 18:01) NOT received in catch-all after 2 h — marked NOT RECEIVED in the report; out-of-scope, Welcome to ShipDesk confirmed unchanged.
- 2026-12-03 20:10 UTC: Asked nader about the 2 unsent ShipDesk emails (PSM-12821 comment 61520). Out-of-scope candidates (ShipDesk activation link to stage host; guest card-payment 500 uuid f7149190-ef42-11f1-a744-1be6cd7f1c7a): user chose note only, not filed.
- 2026-12-07 00:55 UTC: PSM-12865 re-verify — 3/4 pass (scan cancel, 1583 accepted, Item Transferred); consolidation pending (beta API down). Synced to GitHub.
