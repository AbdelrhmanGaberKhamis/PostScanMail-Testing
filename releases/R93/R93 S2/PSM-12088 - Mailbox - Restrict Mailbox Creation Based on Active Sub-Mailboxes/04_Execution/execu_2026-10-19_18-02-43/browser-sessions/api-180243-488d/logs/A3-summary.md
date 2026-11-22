# A3 suspended not-eligible owner (guyst.victor@ -> 596879) — PASS (with note)
Start 2026-10-19T15:04:40Z / End 2026-10-19T15:04:44Z
| Step | Entry | Status | Key fields | Log |
|---|---|---|---|---|
| 1 | psm-suspended.create-user(596879, qa.psm12088.a3@) | 403 | code 15 "Unauthorized access" — neither the not-eligible nor a suspension message | A3-1-create-user.log |
| 2 | psm-suspended.list-users(596879) | 200 | total=1 (owner 574270 only), nothing created | A3-2-list-users.log |
