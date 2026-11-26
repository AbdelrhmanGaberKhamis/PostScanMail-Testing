Target: https://operatorbeta.postscanmail.com/
Type: PSM-12734 — single-address account closed by the Operator, item assigned while Closed, Manager "Reopen Account" restores operations; 1583 after reopen
env: beta

Stateful — in order. Account owned by this spec: qa12734_single (account 814091, user 806712, alias 837572, Anaheim mbx 25533, sub 467218). Destructive actions approved for this account only. Reserved pending op at site 101: **20818661** (barcode 859974).

## TC-47 (PSM-T38455) — regain operations after a Manager reopens a closed single-address account
1. Operator app (operator_admin) → Customers → search 25533 → profile → "Close Account" → confirm. Record UTC time. The customer can no longer log in (record the login error).
2. Assign the item while Closed: `MSYS_NO_PATHCONV=1 node tools/psm12734_data.js assign anaheim-admin@softxpertdev.com 20818661 806712 837572` (if it fails with 403/404 record the response + uuid — that is a PSM-12698 issue, then the TC is BLOCKED).
3. Manager (manager_super_admin) → Customers → search 814091 / qa.psm12734.single → "Reopen Account" (if the reopen fails with 422 "email without domain", append @softxpertdev.com to the owner email and retry — known, not a blocker).
4. Log in as qa12734_single → the item 859974 is in the inbox → Open & Scan → request accepted as normal (or the normal 1583 rule: "Consent form is required" because no 1583 was ever submitted on this account is the CURRENT behaviour for an active US address — record and mark PASS-with-note if the item otherwise behaves like any other item of an active address; compare with what the UI shows for a normal item).

## TC-56 (PSM-T38464) — steps 10–11 only (1583 after reopen)
After step 3: Settings → USPS Form 1583 tab shown; wizard opens at Recipients (one address); inbox card "USPS Form 1583 required". Do not submit the form.
