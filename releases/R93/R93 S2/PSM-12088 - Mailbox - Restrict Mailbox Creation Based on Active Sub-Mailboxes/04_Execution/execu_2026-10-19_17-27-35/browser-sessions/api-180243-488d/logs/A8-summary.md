# A8 cross-account (IDOR) creation — PASS
Start 2026-10-19T15:05:21Z / End 2026-10-19T15:05:30Z
| Step | Entry | Status | Key fields | Log |
|---|---|---|---|---|
| 1 | psm-notelig.create-user(377, qa.psm12088.a8@) | 403 | code 15 "Unauthorized access" | A8-1-notelig-create-in-377.log |
| 2 | psm-owner.create-user(600811, qa.psm12088.a8b@) | 403 | code 15 "Unauthorized access" | A8-2-owner-create-in-600811.log |
| 3 | psm-admin.create-user(600811, qa.psm12088.a8c@) | 403 | code 15 "Unauthorized access" | A8-3-admin-create-in-600811.log |
| 4a | psm-notelig.list-users(600811) | 200 | total=1 unchanged | A8-4a-notelig-list-600811.log |
| 4b | psm-owner.list-users(377) | 200 | total=5 (active only: 776687, 18026, 155852, 776684, 465); no A8 user. Note: default list hides inactive users (A4/A5/A6 not shown) | A8-4b-owner-list-377.log |
