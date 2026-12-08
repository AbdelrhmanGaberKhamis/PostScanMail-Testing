---
name: verify-covered-state-before-bug
description: Before reporting that a restricted operation is ALLOWED on a covered item, re-check the item/subscription state at the moment of the call (it may have been reactivated by another case)
metadata:
  type: feedback
---
Never report "operation allowed on a covered item" (e.g. Pickup 200) without first checking the item's subscription state at the time of the call, and re-running it on an item that is still covered.

**Why:** on 2026-12-08 I drafted D78 on stage ("Pickup API accepts a covered item"). The 200 came 2 minutes after the same executor had resubscribed that address for TC-45, so the item was eligible again. The tester proved Pickup works correctly and was rightly annoyed ("why you said the pickup is allowed on API!!").

**How to apply:**
- In covered-item specs, run reactivation cases (TC-45 / resubscribe) LAST, on a different item or account from the API negative checks.
- Before calling any bypass a defect:
  - read the subscription status, and confirm the item is covered (`GET /items` shows `is_user_subscribed_on_store` = 0);
  - retry on another covered item.
- Use the result only if it still reproduces.

Related: [[form-1583-option-off-for-covered-checks]], [[psm-12734-update-rule]].
