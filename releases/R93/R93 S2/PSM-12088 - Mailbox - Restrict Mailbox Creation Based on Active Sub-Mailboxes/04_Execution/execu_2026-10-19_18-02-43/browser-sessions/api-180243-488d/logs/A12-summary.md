# A12 double submit / race — PASS (with note)
Start 2026-10-19T15:06:14Z / End 2026-10-19T15:06:22Z
| 1a | psm-owner.create-user(377, qa.psm12088.a12@) [parallel] | 200 | user_code_num 801690, account.id 377, active 0, is_admin 0, is_main_user 0 (server date 15:06:07) | A12-1a-parallel-create.log |
| 1b | same, started together | 403 (spec expected 422) | code 37 "Email already exists" (server date 15:06:06) | A12-1b-parallel-create.log |
| 2 | psm-owner.list-users(377) | 200 | total=5, active users only; qa.psm12088.a12@ appears 0 times (inactive users hidden from default list) | A12-2-owner-list-377.log |
Verdict: exactly one created (no double 2xx). Duplicate status 403 instead of 422 = same as D3.
