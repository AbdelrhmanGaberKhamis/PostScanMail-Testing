---
name: reopen-fail-add-domain
description: "When Manager \"Reopen Account\" fails (422, owner email has no domain), append @softxpertdev.com to the email and retry"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 772580ab-04c1-46a6-83eb-b97b388d47a1
  modified: 2026-11-08T12:35:57.849Z
---

When reopening a Closed account fails because the owner email has no domain (422), edit the owner email by appending "@softxpertdev.com" (keep the local part), then retry the reopen. Don't mark the case Blocked for this reason.

**Why:** User instruction 2026-11-08 during the R94 S1 stage regression (TC-42, 12437 TC-65/66/67 were blocked by legacy emails such as "farooq").
**How to apply:** Any env (beta/prestage/stage). Record the old and new email under data changes. Related: [[stage-env]], [[prestage-env]].

**Method (verified on stage 2026-11-08):** Manager has no Email edit on a Closed account and PUT users/{id} returns 404 (user deleted=1). Instead either (1) click Reopen in the Manager Reopen dialog once: after the 422 the dialog unlocks Email, so type the fixed email and Reopen again (200); or (2) operator POST /service-sites/101/accounts/{id}/actions/reopen-account {username, email}. A reopened account comes back Suspended (not Active). An operator or Manager close recycles the remaining items.
