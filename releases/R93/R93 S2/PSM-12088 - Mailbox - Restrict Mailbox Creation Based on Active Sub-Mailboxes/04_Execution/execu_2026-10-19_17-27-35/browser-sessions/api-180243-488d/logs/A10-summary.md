# A10 authentication — FAIL
Start 2026-10-19T15:05:40Z / End 2026-10-19T15:05:45Z
| 1 | psm-noauth.create-user(600811, qa.psm12088.a10@) | 401 | code 32 "User not authenticated" | A10-1-noauth-create-600811.log |
| 2 | psm-invalid.create-user(377, qa.psm12088.a10b@) | 404 (expected 401) | code 12 "Invalid token"; nothing created | A10-2-invalid-create-377.log |
| 3 | psm-noauth.list-users(377) | 401 | code 32 "User not authenticated" | A10-3-noauth-list-377.log |
Verdict: step 2 -> D2.
