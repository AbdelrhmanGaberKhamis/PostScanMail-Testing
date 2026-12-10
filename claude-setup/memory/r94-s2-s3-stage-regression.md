---
name: r94-s2-s3-stage-regression
description: R94 S2+S3 regression on Stage (started 2026-12-08), SMOKE only (49 cases), same prep approach as prestage
metadata:
  type: project
---
Tester decisions 2026-12-08 for the R94 S2+S3 regression on **Stage**:
- **Scope:** SMOKE only (49 core cases) of the 8 own Done stories. No DR, no High.
- **Accounts:** same approach as prestage.
  - Reset the 5 store operators' passwords to 12345678 in stage Manager (Store → Edit → Operators).
  - Create fresh qa.r94stg.* customers via the Manager API.
  - Add the test card when payment is needed.
  - Uncheck the 1583 option for covered-item checks.
- **Renew Storage:** approved, per account, for the qa.r94stg.* accounts only.
- **Stage facts:** URLs appstage / operatorstage / managerstage, API ml-api-stage.maillabs.com. It has the R94 code (next-mailbox-number answers 401). On 12-08 every operator login gave 500 (masked passwords).

**Why:** the tester answered at the start. **How to apply:** keep these rules when resuming. Related: [[r94-s2-s3-prestage-regression]], [[stage-env]], [[add-test-card-when-payment-needed]], [[form-1583-option-off-for-covered-checks]].
- **12-08:** the tester skipped the PSM-12552 (AI summary) and PSM-12725 (storage) smoke cases on stage, and their executors were stopped. Stage TC-01 shows the same close-message data issue as prestage, so the tester was asked to fix store 6's instore_extra_settings on stage.
