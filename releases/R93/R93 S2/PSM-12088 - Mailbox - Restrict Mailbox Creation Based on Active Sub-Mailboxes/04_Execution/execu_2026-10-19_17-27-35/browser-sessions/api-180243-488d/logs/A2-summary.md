# A2 not-eligible owner request variants — FAIL
Start 2026-10-19T15:04:29Z / End 2026-10-19T15:04:36Z
| Step | Entry | Status | Key fields | Log |
|---|---|---|---|---|
| 1 | psm-notelig.create-admin-user(600811, qa.psm12088.a2@) | 403 | code 15 "Unauthorized access" (expected not-eligible msg) | A2-1-create-admin-user.log |
| 2 | psm-notelig.create-user-mass-assign(600811, qa.psm12088.a2b@) | 403 | code 15 "Unauthorized access" (expected not-eligible msg) | A2-2-create-user-mass-assign.log |
| 3 | psm-notelig.create-user-empty(600811) | 422 | code 19 "Invalid inputs"; validation: email, first_name, last_name, timezone_id, is_admin required -> validation answers BEFORE eligibility (observation) | A2-3-create-user-empty.log |
| 4 | psm-notelig.list-users(600811) | 200 | total=1 unchanged | A2-4-list-users.log |
Verdict: nothing created; message wrong on steps 1-2 -> D1.
