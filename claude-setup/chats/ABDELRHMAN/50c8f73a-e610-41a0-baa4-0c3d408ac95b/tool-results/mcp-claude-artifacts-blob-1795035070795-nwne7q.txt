---
name: psm-test-account-rules
description: "Which beta accounts may be used or created as PSM test data (skip mona/nada and \"team\" accounts; create in Manager without billing when none fit)"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 95f069d6-95fb-426f-b052-923bd4b36c61
  modified: 2026-11-18T10:00:22.583Z
---

When picking PSM beta test accounts:
- Use only `@softxpertdev.com` test accounts.
- Never use accounts named after **mona** or **nada**, or accounts with **"team"** in the business or user name.
- If no suitable account exists for a status (e.g. Invited), **create one in Manager** (Customers → Add Customer) and **leave the credit card / billing info off**.
- Set passwords to the shared test password (`OPERATOR_BETA_PASSWORD` in `.env`) from the customer's Manager profile (Password → Edit).

**Why:** On 2026-11-18 the user rejected my picks of mona/nada accounts for the suspended and notelig roles (they belong to colleagues) and asked for a new Manager-created account with no billing instead.

**How to apply:** Filter these out in every account query, and prefer accounts named "qa.*". When creating an account, check the email isn't taken, and record it in environments/<env>.json.

Related: [[psm-qa-cycle-rebuild]]
