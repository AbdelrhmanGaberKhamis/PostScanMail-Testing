Target: https://managerbeta.postscanmail.com/
Type: PSM-12561 — Different brands, self-brand fallback, single-address path, admin sub-user (via Manager Remote Login)
env: beta

Manager = `manager_super_admin` (helmy). Remote Login opens the customer's Mailbox in a new tab (can stick on /login — retry once = infra).

## TC-03 (PSM-T38894) — each store shows its own brand's support email
A) Log in to the Mailbox as abdelrhman@softxpertdev.com (direct) → Settings → Registered Agent → store 1174 details → Email = **me84@softxpertdev.com** (brand 6).
B) Manager → Customers → account **546789** → Remote Login → Settings → Registered Agent → store 8 (DEMO, mbx 29641) details → Email = **me@softxpertdev.com** (brand 8 = itself).
The two brands give two different emails; neither shows a wrong brand's email.

## TC-04 (PSM-T38895) — fallback checked on a self-brand store (tester decision: no store without a brand exists on beta)
In the 546789 remote session (store 8, brand_instore_id 8): Email = store 8 support email **me@softxpertdev.com**, not empty, no error. Also confirm in the DB: `SELECT id, brand_instore_id, support_email FROM instore WHERE id IN (8,102)`.

## TC-06 (PSM-T38897) — single-address and multi-address paths show the brand email
A) Single-address: Manager → Customers → account **116963** (one address, store 574 mbx 45, store email me@) → Remote Login → Settings → Registered Agent → details → Email = **me84@softxpertdev.com** (brand 6), NOT me@. Record the request the page sends (single-address details request — with_brand_store=1?).
B) Multi-address: abdelrhman@ (two RA addresses) store 1174 details → me84@ (already seen in TC-03 A; record the list request).
If account 116963 turns out to have more than one active address in the UI, record it and use account 546789 as the single-address case instead.

## TC-12 (PSM-T38903) — admin sub-user sees the brand support email
Account 546789 has admin sub-user **abdelrhman1** (user 523841). In Manager open account 546789 → find the users / sub-users list → Remote Login as **abdelrhman1** if Manager offers a per-user remote login. Then Settings → Registered Agent → store 8 details → Email = me@softxpertdev.com (same as the owner sees). If Manager offers no way to sign in as the sub-user (only as the owner), mark BLOCKED "no way to sign in as the admin sub-user" — do NOT change any password.
