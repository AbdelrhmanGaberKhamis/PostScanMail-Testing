---
name: add-test-card-when-payment-needed
description: "When a test step needs payment (resubscribe, add address, paid plan), ALWAYS add the test card to the QA account instead of marking the case Blocked"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 1d32686e-07c2-4f97-8589-a98f0a0f4afe
  modified: 2026-12-07T13:27:30.453Z
---

If a step needs a payment method, ALWAYS add the test card to the test account first, then continue. Examples are a customer resubscribing or re-adding an address, choosing a paid plan, or a Forward that needs a card.

- **Card:** 4111 1111 1111 1111, CVV 123, expiry 12/2030. Billing address 1950 W Corporate Way, Anaheim, CA 92801.
- **Where:** Mailbox → Settings → Billing / Payment Methods (or the payment step of the wizard).
- **Which accounts:** QA test accounts only (qa.*@softxpertdev.com). Never team accounts.
- **Any environment:** beta, prestage, stage.

**Why:** PSM-12734 TC-45 was marked Blocked on prestage on 2026-12-07 ("resubscribe needs payment, no card"). The tester said "here ALWAYS update payment method with test card".

**How to apply:**
- Add this to every executor spec whose cases may hit a payment step.
- "No card on the account" is never a Blocked reason.
- Still never buy shipping labels or real services beyond what the case needs, and record any charge in the report.

Related: [[r94-s2-s3-prestage-regression]], [[no-team-accounts]].
