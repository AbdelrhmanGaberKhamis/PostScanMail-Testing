# A1 not-eligible owner rejected (abdelrhman@ -> 600811) — FAIL
Start 2026-10-19T15:04:06Z / End 2026-10-19T15:04:11Z
| Step | Entry | Status | Key fields | Log |
|---|---|---|---|---|
| 1 | psm-notelig.list-users(600811) | 200 | data.total=1 (owner 577211 only) | A1-1-list-users.log |
| 2 | psm-notelig.create-user(600811, qa.psm12088.a1@) | 403 | errors[0] code 15 "Unauthorized access" — expected message "Sorry, the account is not eligible to add a new mailbox at this time." NOT returned | A1-2-create-user.log |
| 3 | psm-notelig.list-users(600811) | 200 | total=1 unchanged | A1-3-list-users.log |
Verdict: status 403 correct, nothing created, message wrong -> D1.
