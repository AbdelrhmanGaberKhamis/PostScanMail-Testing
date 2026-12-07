Target: https://operatorbeta.postscanmail.com/
env: beta
Read test/psm12821-triggers/_rules.md first.
Purpose: re-verify bug PSM-12865 (double divider lines). Make beta SEND these 4 emails to qa12821.owner@softxpertdev.com. You only trigger; do not judge the email.
DATA: qa12821.owner@softxpertdev.com — "QA R12821Owner", account 833672 (#169456), user 830997, Anaheim (store/service site 6) mbx 57. Operator anaheim-admin@softxpertdev.com. Mailbox login qa12821.owner@ / 12345678. The account has NO mail items yet.
Setup:
0. Create 4 mail items for QA R12821Owner in the Anaheim store (Operator → Incoming mail / bulk upload, or tools/psm_bulk_upload.js + tools/psm_assign.js <operatorEmail> 6 "R12821Owner" <opIds>). Image: C:/Users/Lenovo/Desktop/PostScanMail-Testing/test/psm-12419/envelope-sample.png. Confirm they show in the customer Mailbox inbox.
Triggers (record UTC time of each success):
1. MailOperationCancellationMail — Mailbox: request SCAN on item A. Operator → Requests → Scan → that request → Cancel with reason "QA PSM-12865 re-verify". Email "Your scan request has been cancelled" / "Request cancelled".
2. ConsolidationCancellationMail — Mailbox: select items B + C → Consolidate. Operator → Requests → Consolidation → Cancel with reason "QA PSM-12865 re-verify". Email "Your Consolidation Request is Cancelled".
3. TransferItemsMail — transfer item D to another recipient/mailbox of the same account with comment "QA PSM-12865 re-verify" (Mailbox item menu → Transfer, or Operator if that is where it lives). If no target exists, first add a recipient "QA R12821Rcpt2" to this account (Mailbox Settings → Recipients). If transfer is impossible, BLOCKED with the exact reason. Email "Item Transferred".
4. ConsentFormStatusEmail — Operator → Customers → QA R12821Owner → Form 1583 → Accept (the form submitted 2026-12-03). If it is already accepted or none is pending, try the same on qa12821.addr@softxpertdev.com (account 833673); else BLOCKED with the reason. Email "Your USPS Form 1583 has been accepted!".
