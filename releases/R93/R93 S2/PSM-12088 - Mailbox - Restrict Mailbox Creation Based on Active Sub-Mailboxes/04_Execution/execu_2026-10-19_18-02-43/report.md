# Run report — execu_2026-10-19_18-02-43

**PSM-12088 run 2** · beta · parallel (2 executors: api, adminremote) · 15:03–15:17 UTC

**Full execution report (online, all charters):** https://claude.ai/artifact/FNKkyWmdLw2qMXVJxoGKQi
- Bug list: [bugs/bug-list.md](./bugs/bug-list.md) · Dashboard: [extent-report.html](./extent-report.html)

## Charters in this run
| Result | Charter | Note |
|---|---|---|
| PASS | Charter 4: check that an Admin sub-user of an eligible account can add a mailbox | Re-run as the real Admin testingmore@: Add Mailbox enabled, qa.psm12088.4@ created (200, user 801691), listed Active = No (intended); existing mailboxes unchanged |
| PASS | Charter 6: check that the server rejects mailbox creation for a not-eligible account (API / mobile "Un-authorised") | Covered by API charters A1–A3 (run 2): the server rejects with 403 and creates nothing. Message is the generic "Unauthorized access" — accepted by the user |
| PASS | Charter A1: check that the server should reject mailbox creation for a not-eligible owner (abdelrhman@ → 600811) | 403 "Unauthorized access" (generic message accepted by the user); list total stays 1 |
| PASS | Charter A2: check that the server should reject Admin / extra-field / empty-body variants for a not-eligible owner | Admin + mass-assign variants → 403; empty body → 422 "Invalid inputs" (validation answers before eligibility — observation); nothing created |
| PASS | Charter A3: check that the server should reject mailbox creation for a suspended not-eligible owner (guyst.victor@ → 596879) | 403 "Unauthorized access" — same as A1 (user: same message expected, generic accepted); nothing created |
| PASS | Charter A4: check that the server should allow an eligible owner to create a mailbox (tj@ → 377) | 200, user 801686, active 0 (intended), is_admin 0 |
| PASS | Charter A5: check that the server should ignore active / is_main_user sent in the create request | 200, user 801687 created with active 0 and is_main_user 0 — extra fields ignored |
| PASS | Charter A6: check that the server should allow the Admin sub-user of an eligible account to create a mailbox | testingmore@ → 200, user 801688, active 0 |
| PASS | Charter A7: check that the server should reject mailbox creation by a regular (non-admin) sub-user | support@ → 403; nothing created |
| PASS | Charter A8: check that the server should reject creating a mailbox in another customer's account (IDOR) | notelig→377, owner→600811, admin→600811: all 403; nothing created |
| PASS | Charter A9: check that the server should reject reading another customer's mailboxes or account | abdelrhman@ → GET 377 users / account: 403, no data |
| PASS | Charter A10: check that the server should reject mailbox creation without a valid token | No token → 401. Invalid token → 404 "Invalid token" (platform behaviour, out of scope — user) |
| WARNING | Charter A11: check that the server should validate the mailbox fields (duplicate, email format, required, HTML) | Bad email / empty → 422. Duplicate → 403 "Email already exists" (out of scope — user). <b>QA</b> stored and rendered bold in Manage Mailboxes — known issue, logged before (user); script / link payloads rejected 422 |
| PASS | Charter A12: check that the system should create only one mailbox when the same request is sent twice at once | One 200 (user 801690) + one 403 "Email already exists"; no duplicate |
| PASS | Charter R6: check that the server should reject mailbox creation from a Manager remote session into a not-eligible customer | 403 "Unauthorized access" (generic accepted); nothing created; remote Add Mailbox shows disabledButton |
| PASS | Charter R8: check that a Manager remote session into an eligible customer should be able to create a mailbox (API) | 200, qa.psm12088.r8@ (801693), active 0 — Managers can (user) |

## Bugs
- **D34** (High) [live] Operator remote-login session can add a mailbox through the API (only Managers should) — filed as [PSM-12504](https://softxpert.atlassian.net/browse/PSM-12504), priority Highest, Amr Ibrahim mohamed (found here, R7 step 5)

Executor findings D1–D3 (generic message, invalid-token 404, duplicate 403) were closed by the user as not a bug / out of scope.
