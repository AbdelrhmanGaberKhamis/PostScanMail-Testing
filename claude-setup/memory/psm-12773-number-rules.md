---
name: psm-12773-number-rules
description: PSM-12773 next-mailbox-number endpoint and the observed backend number-assignment rules (released first, ~6-month closed reuse, Manager release only status 0)
metadata:
  type: project
---

PSM-12773 (Operator Mailbox Settings, Your Address) uses GET /api/v2/stores/{id}/next-mailbox-number → {"status":1,"data":{"mailbox_number":N}} (called on load, Random→Sequential toggle, after Save; error 9500 = no ranges). Display = actual assignment (verified 2026-12-01 by adding customers in store 920).

Backend rules (2026-12-01) — all ACCEPTED by the tester as existing behaviour (Q1 directly; Q2/Q3 because prestage, which runs live code without PSM-12773, behaves the same):
- Released + unassigned numbers are used FIRST, even outside the ranges and even when the store is on Random (customer got 17 in Random mode).
- Numbers whose only holders were closed/deactivated > ~6 months ago are reused without a Manager release; closed < 6 months stay taken.
- Manager → Stores → store → Edit → "Release Mailbox #" lists status 0 and 6 subscriptions, not status 4 (search matches numbers CONTAINING the digits, many pages — scan the API fully) (GET /account-store-subscriptions/available-for-release-mailbox?store_id=&mailbox_number=); API POST /stores/{id}/actions/released-mailbox-numbers {"mailbox_numbers":[n]} (admin token, admins/actions/auth helmy).
- The gap-analysis rule was updated accordingly (section "Rule update after execution").
- Tester rule for such doubts: "check the live behaviour on prestage; if it is the same, it is OK" (prestage store 920 editable via Manager admin token POST /stores/{id}; Manager Add Customer works there with MGR_URL=https://manager-prestage.postscanmail.com).

**Why:** these explain the 4 "Question" verdicts of the PSM-12773 run.
**How to apply:** when re-testing PSM-12773 or any mailbox-number story, use the API as oracle and see the resolved Q1–Q3 in releases/R94/R94 S3/PSM-12773 …/05_Bugs/bug-list.md before calling a mismatch a bug. Related: [[after-every-execution]].
