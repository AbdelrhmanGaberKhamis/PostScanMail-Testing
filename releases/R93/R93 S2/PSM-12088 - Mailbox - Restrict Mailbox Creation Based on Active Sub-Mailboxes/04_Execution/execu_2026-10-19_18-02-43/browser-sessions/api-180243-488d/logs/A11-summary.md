# A11 validation on eligible account — FAIL
Start 2026-10-19T15:05:51Z / End 2026-10-19T15:06:02Z
| 1 | psm-owner.create-user(377, email=support@softxpertdev.com) | 403 (expected 422) | code 37 "Email already exists"; no duplicate created | A11-1-create-dup-email.log |
| 2 | psm-owner.create-user(377, email=not-an-email) | 422 | code 19; validation.email "The email must be a valid email address." | A11-2-create-bad-email.log |
| 3 | psm-owner.create-user-empty(377) | 422 | validation: email, first_name, last_name, timezone_id, is_admin required | A11-3-create-empty.log |
| 4 | psm-owner.create-user(377, first_name=<b>QA</b>, qa.psm12088.a11@) | 200 | HTML NOT rejected; stored first_name exactly "<b>QA</b>"; user_code_num 801689, account.id 377, active 0, is_admin 0, is_main_user 0 | A11-4-create-html-name.log |
Verdict: step 1 -> D3; step 4 reported for UI escaping check.
