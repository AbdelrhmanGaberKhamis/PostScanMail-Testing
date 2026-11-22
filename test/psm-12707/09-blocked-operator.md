Target: https://operatorbeta.postscanmail.com/
Type: PSM-12707 — blocked operator cannot discard (runs LAST: it blocks operator_role, then unblocks it)
env: beta

Stateful — run in order, in one session. Uses operator_admin and operator_role (qa.psm12419.op@, operator 107240). Any Closed Accounts row may be opened but NEVER confirmed by the blocked operator.

## TC-37 (PSM-T38850) — blocked operator cannot discard
1. As operator_admin: Settings → Operators → qa.psm12419.op@softxpertdev.com → Block. Record UTC time.
2. Log in as operator_role → expected: login refused, or the portal opens and Reports → Closed Accounts → Discard on any row → "Your operator account is blocked. You cannot discard mail items." and nothing is discarded. Record which.
3. As operator_admin: unblock qa.psm12419.op@ (always, even if a step failed) and confirm it can log in again.
