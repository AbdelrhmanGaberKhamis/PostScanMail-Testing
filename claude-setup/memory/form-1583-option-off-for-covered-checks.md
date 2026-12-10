---
name: form-1583-option-off-for-covered-checks
description: "When checking PSM-12734 covered-item operations (UI/API), the store option \"Require USPS Form 1583 for Mail Operations\" must be UNCHECKED first"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 1d32686e-07c2-4f97-8589-a98f0a0f4afe
  modified: 2026-12-07T13:04:56.279Z
---

Before testing operations on covered items (mail of a closed, deactivated or unsubscribed store subscription), make sure the store's "Require USPS Form 1583 for Mail Operations" option is **unchecked**. It is at Operator → Settings → Advanced Settings (POST /stores/{id} is_consent_form_required). Then retest. Any environment counts: beta, prestage, stage.

**Why:** on 2026-12-07 prestage returned 403 code 123 "Consent form is required" (D77). The tester said: "retest again, always when check make the require usps form is not marked at advanced settings operator platform". With the option on, the consent check fires before the subscription check.

**How to apply:**
- Put this step in every covered-item spec, before the operation checks.
- Record the option's original state and say in the report whether it was changed.
- Never report a 403 code 123 on a covered item as a bug unless the option was off.

Related: [[psm-12734-update-rule]], [[r94-s2-s3-prestage-regression]].
