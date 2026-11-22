# Run report — PSM-12088 (consolidated in execu_2026-10-19_17-27-35)

**PSM-12088 Mailbox — Restrict mailbox creation based on active sub-mailboxes** · beta · 3 runs · exploratory UI + API charters (no Zephyr cases, per user)

**Full execution report (online):** https://claude.ai/artifact/FNKkyWmdLw2qMXVJxoGKQi
- Bug list: [bugs/bug-list.md](./bugs/bug-list.md) · Dashboard: [extent-report.html](./extent-report.html) · JSON: [run-summary.json](./run-summary.json)

## Tally (latest status)
**21 pass / 1 fail / 1 warning / 0 blocked / 3 descoped** (of 26)

## All charters (latest status)
| Result | Charter | Note | Last run |
|---|---|---|---|
| PASS | Charter 1: check that an eligible account (tj@, 4 active sub-mailboxes) can add a mailbox | Add Mailbox enabled; qa.psm12088.1@ created (200). New mailbox is created Active = No — intended (user, 2026-10-19) | execu_2026-10-19_17-27-35 |
| PASS | Charter 2: check that an account without an active sub-mailbox (abdelrhman@) cannot add a mailbox | Button greyed out; tooltip "Sorry, the account is not eligible to add a new mailbox at this time."; click/Enter/Space open nothing and send no request (styled-disabled only: D33) | execu_2026-10-19_17-27-35 |
| PASS | Charter 3: check that a suspended account without an active sub-mailbox (guyst.victor@) cannot add a mailbox | Same as Charter 2; no suspension-specific message | execu_2026-10-19_17-27-35 |
| PASS | Charter 4: check that an Admin sub-user of an eligible account can add a mailbox | Re-run as the real Admin testingmore@: Add Mailbox enabled, qa.psm12088.4@ created (200, user 801691), listed Active = No (intended); existing mailboxes unchanged | execu_2026-10-19_18-02-43 |
| DESCOPED | Charter 5: check that an account whose only sub-mailboxes are inactive cannot add a mailbox | Skipped (user, 2026-10-19): no account with only inactive sub-mailboxes | — |
| PASS | Charter 6: check that the server rejects mailbox creation for a not-eligible account (API / mobile "Un-authorised") | Covered by API charters A1–A3 (run 2): the server rejects with 403 and creates nothing. Message is the generic "Unauthorized access" — accepted by the user | execu_2026-10-19_18-02-43 |
| PASS | Charter R1: check that a Manager remote login into a not-eligible customer cannot add a mailbox | Greyed-out button + not-eligible tooltip; nothing sent | execu_2026-10-19_17-27-35 |
| PASS | Charter R2: check that a Manager remote login into an eligible customer can add a mailbox | qa.psm12088.r2@ created (200), Active = No — intended | execu_2026-10-19_17-27-35 |
| DESCOPED | Charter R3: check that an Operator remote login into a not-eligible customer cannot add a mailbox | By design (user, 2026-10-19): Operators have no Manage Mailboxes in remote sessions. Server-side check → R7 | execu_2026-10-19_17-27-35 |
| DESCOPED | Charter R4: check that an Operator remote login into an eligible customer can add a mailbox | By design (user, 2026-10-19): Operators have no Manage Mailboxes in remote sessions. Server-side check → R7 | execu_2026-10-19_17-27-35 |
| PASS | Charter R5: check that staff have no other way to add a mailbox outside remote login | No add mailbox/user control in Manager or Operator customer pages (Operator "Add Recipient" adds recipients, not mailboxes) | execu_2026-10-19_17-27-35 |
| PASS | Charter A1: check that the server should reject mailbox creation for a not-eligible owner (abdelrhman@ → 600811) | 403 "Unauthorized access" (generic message accepted by the user); list total stays 1 | execu_2026-10-19_18-02-43 |
| PASS | Charter A2: check that the server should reject Admin / extra-field / empty-body variants for a not-eligible owner | Admin + mass-assign variants → 403; empty body → 422 "Invalid inputs" (validation answers before eligibility — observation); nothing created | execu_2026-10-19_18-02-43 |
| PASS | Charter A3: check that the server should reject mailbox creation for a suspended not-eligible owner (guyst.victor@ → 596879) | 403 "Unauthorized access" — same as A1 (user: same message expected, generic accepted); nothing created | execu_2026-10-19_18-02-43 |
| PASS | Charter A4: check that the server should allow an eligible owner to create a mailbox (tj@ → 377) | 200, user 801686, active 0 (intended), is_admin 0 | execu_2026-10-19_18-02-43 |
| PASS | Charter A5: check that the server should ignore active / is_main_user sent in the create request | 200, user 801687 created with active 0 and is_main_user 0 — extra fields ignored | execu_2026-10-19_18-02-43 |
| PASS | Charter A6: check that the server should allow the Admin sub-user of an eligible account to create a mailbox | testingmore@ → 200, user 801688, active 0 | execu_2026-10-19_18-02-43 |
| PASS | Charter A7: check that the server should reject mailbox creation by a regular (non-admin) sub-user | support@ → 403; nothing created | execu_2026-10-19_18-02-43 |
| PASS | Charter A8: check that the server should reject creating a mailbox in another customer's account (IDOR) | notelig→377, owner→600811, admin→600811: all 403; nothing created | execu_2026-10-19_18-02-43 |
| PASS | Charter A9: check that the server should reject reading another customer's mailboxes or account | abdelrhman@ → GET 377 users / account: 403, no data | execu_2026-10-19_18-02-43 |
| PASS | Charter A10: check that the server should reject mailbox creation without a valid token | No token → 401. Invalid token → 404 "Invalid token" (platform behaviour, out of scope — user) | execu_2026-10-19_18-02-43 |
| WARNING | Charter A11: check that the server should validate the mailbox fields (duplicate, email format, required, HTML) | Bad email / empty → 422. Duplicate → 403 "Email already exists" (out of scope — user). <b>QA</b> stored and rendered bold in Manage Mailboxes — known issue, logged before (user); script / link payloads rejected 422 | execu_2026-10-19_18-02-43 |
| PASS | Charter A12: check that the system should create only one mailbox when the same request is sent twice at once | One 200 (user 801690) + one 403 "Email already exists"; no duplicate | execu_2026-10-19_18-02-43 |
| PASS | Charter R6: check that the server should reject mailbox creation from a Manager remote session into a not-eligible customer | 403 "Unauthorized access" (generic accepted); nothing created; remote Add Mailbox shows disabledButton | execu_2026-10-19_18-02-43 |
| FAIL | Charter R7: check that the server should reject mailbox creation from an Operator remote session | Not-eligible 600811 → 403. Eligible 377 → 200: Operator token (original_provider "operators") created qa.psm12088.r7b@ (801692) and, re-checked in run 3, qa.psm12088.r7c@ (801695) — D34 (PSM-12504) | execu_2026-10-19_18-30-36 |
| PASS | Charter R8: check that a Manager remote session into an eligible customer should be able to create a mailbox (API) | 200, qa.psm12088.r8@ (801693), active 0 — Managers can (user) | execu_2026-10-19_18-02-43 |

## Bugs
- **D34** (High) [live] Operator remote-login session can add a mailbox through the API (only Managers should) — filed as [PSM-12504](https://softxpert.atlassian.net/browse/PSM-12504), priority Highest, Amr Ibrahim mohamed
- **D33** (Low) "Add Mailbox" for a not-eligible account is only styled as disabled (no disabled / aria-disabled) — Open, not filed

## Decisions (user, 2026-10-19)
- New sub-users are created inactive — intended.
- Operators have no Manage Mailboxes in remote sessions — by design; Managers can add, Operators cannot.
- API rejection: generic 403 "Unauthorized access" accepted (not a bug); suspended accounts — same.
- Out of scope: invalid token → 404, duplicate email → 403. HTML in names: logged before.
- Charter 5 skipped. D33 not filed.

## Test data created
| Email | user id | Created by | Active |
|---|---|---|---|
| qa.psm12088.1@ | 801684 | tj@ UI (run 1) | No |
| qa.psm12088.r2@ | 801685 | Manager remote UI (run 1) | No |
| qa.psm12088.a4@ / a5@ / a6@ / a11@ / a12@ | 801686–801690 | API: owner / owner / Admin / owner / owner (run 2) | No |
| qa.psm12088.4@ | 801691 | testingmore@ UI (run 2) | No |
| qa.psm12088.r7b@ | 801692 | API, Operator remote token (run 2) — D34 (PSM-12504) | No |
| qa.psm12088.r8@ | 801693 | API, Manager remote token (run 2) | No |
| qa.psm12088.r7c@ | 801695 | API, Operator remote token (run 3) — D34 (PSM-12504) | No |

All in tj@'s account 377, kept inactive (user).
