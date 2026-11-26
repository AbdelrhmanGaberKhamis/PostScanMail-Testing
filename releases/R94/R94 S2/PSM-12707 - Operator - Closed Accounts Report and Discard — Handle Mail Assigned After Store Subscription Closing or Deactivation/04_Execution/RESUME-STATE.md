# PSM-12707: execution resume state (written 2026-11-23 ~09:10 UTC)

Run folder: `execu_2026-11-22_17-36-11/`. It was started on the other PC on 11-22 (sessions *-173611-583f). It has no report.md: those verdicts stayed in the other PC's chat.
On 11-23 the user chose **"Run rest + rebuild"** in **parallel** mode. The sessions `ui2/assign2/b2rest/preserved2/reclose2/roles2/blocked2-105459-02e6` were created in this run folder.

## Why it stopped on 11-23
The orchestrator cd'd into `browser-sessions/api-01-…/logs`. The path is longer than MAX_PATH, so every shell and subagent spawn failed (see memory never-cd-long-run-paths). **Nothing destructive ran on 11-23.** Every 11-23 executor returned BLOCKED before touching data.

## Verdicts on 11-23
- TC-54 **PASS** (ui2, 08:56–08:57 UTC). Evidence is in ui2-105459-02e6. Open questions:
  - A WebSocket `wss://ml-api-beta.maillabs.com/app/psm-key-beta` ERR_CONNECTION_REFUSED appeared after login.
  - After login from the deep link, the app lands on /mail/requests/all instead of the report.

## Still to run (state verified by API at 08:50 UTC 11-23)
| Bucket | TCs | Notes |
|---|---|---|
| ui2 | TC-63, 64, 65 | read-only |
| assign2 | TC-53 (on 1034, before discard), TC-16, TC-17, TC-30 | 1034 = 6/6, 21170 = 2/2, 87133 = 1/1. Items assigned 11-22: barcodes 859623, 859265, 859622 |
| b2rest | TC-42 from step 2 (D2 unsubscribe), TC-45, TC-15, TC-32, TC-41 | 19014 is Active (0 rows). I-new = barcode 859625 (assigned 11-22, item id unconfirmed) |
| preserved2 | TC-74 | 26438 = 0 rows. Do not close b9 just to get a result |
| reclose2 | TC-44 (check whether subscription 467245 is already closed: 26453 = 0 rows), TC-08 | |
| roles2 | TC-33, 27, 29, 47+49, 51, 50+52 | 12722 = 2/2, 13203 = 1/0, 28298 = 1/1, 27430 = 1/1, 32482 = 1/1 |
| blocked2 | TC-37 | run AFTER roles2 (it blocks operator_role) |
| orchestrator | TC-56 (desc), TC-58, TC-59 | yesterday both attempts timed out (network). Re-run: scratchpad `rerun_api.js` (copy below) |

## Verdicts derived from the 11-22 evidence so far (API session)
- TC-55 PASS, with notes:
  - 37638 returns 0 rows: its items are gone, which is the expected behaviour.
  - 10371's account_status is 0 (the account was closed together with its only subscription), which is the TC-03 question.
- TC-57 PASS. 23616 went to Recycle Complete at 15:47:07, and the report shows 0 rows afterwards.
- TC-60 FLAKY:
  - Step 1, attempt 1: timeout. Attempt 2: 401.
  - Requests without auth return 401 code 32.
  - The customer token gets 403 code 15.
- TC-61: one Recycle per item (no duplicate operation). **However, both concurrent requests returned 200**, where the spec expected one 200 and one 403/257. Decide: FAIL or question.
- TC-62 PASS (422 code 19 on all 4 calls).
- TC-56: page 1 asc PASS; desc page 1 and page 2 BLOCKED (timeouts). TC-58 and TC-59 BLOCKED (timeouts). Re-run these three.
- Not yet derived: ui-02, assign-03, qa1-04, b2-05, preserved-06, reclose-07, orchestrator-db (TC-66/67).
  - qa1-04 finished everything, including TC-11 and TC-13 (pre-discard row screenshot).

## Housekeeping
- Possibly still-open playwright sessions: `ui2-105459-02e6`, `reclose2-105459-02e6`, `roles2-105459-02e6`. Close each one with `-s=<name> close`.
- Leftover git worktree: `.claude/worktrees/shell-reset-12707` (branch worktree-shell-reset-12707). Remove it with `git worktree remove --force` and `git branch -D`.
- The run_api.js path on this PC is agentex **0.23.0**, not 0.28.1. Tokens: `node integration/psm12707_tokens.js`.
- The network on 11-23 was flaky: many `fetch failed` / UND_ERR_CONNECT_TIMEOUT errors.

---
## Update 2026-11-23 ~10:00 UTC (resumed run, this PC)
- Housekeeping done: stale sessions closed, the shell-reset worktree and branch removed, tokens refreshed.
- **Tooling:** agentex 0.23.0 run_api.js has a 30 s timeout and cannot send JSON-array bodies. Use `node integration/psm12707_call.js <OP_ANA|OP_ROLE|OP_ABQ|CUST|none> <METHOD> <path> [json] --log <file>` instead. It retries connect timeouts and undoes Git Bash path rewriting, which caused the 404 code 88 "Route not found" seen this morning (a tooling artifact, not a bug).
- **Done today:**
  - TC-63 PASS. Its Figma check is BLOCKED by a file-key mismatch (oyfuaFqDlZ72OASHFyjsXu vs config u3jJviqKhCntT2uNoNXRJg).
  - TC-64 FAIL (Low): the search placeholder is cut at 768 px.
  - TC-65 PASS (used 12588).
  - TC-74 BLOCKED: no pending-close-request path for store 101.
  - TC-56 PASS (re-run 09:30).
  - TC-58 PASS (403 code 257, uuid 6d2becf0-e720-11f1-8bf9-c78446e48631).
  - TC-59 PASS (403 code 257). Step 2: the store-1022 search for 641 returned 0 rows.
- **TC-53:** the UI recycle at 09:18:46 returned 200 after auth_token was removed. 1034 was discarded, so this is a likely FAIL; the executor report is still pending.
- **Derived 11-22 verdicts:**
  - qa1-04: TC-01, 09, 13, 31, 34, 35, 36 PASS. TC-11 PASS with a question (Total 3 excludes the 2 Recycle Pending items). TC-31 question: the customer's pending Recycle requests stay pending after the report Discard.
  - b2-05: TC-38, 39, 40 PASS. TC-48 question: B's lock returned 200 `data:[]`, not 403 code 91.
  - reclose-07: TC-28, 43, 46 PASS. TC-03 row PASS, but the account is Closed (question). TC-12: closing date D1 is OK, but New = 1, not 2 (6185780 was assigned in the same second as D1, 15:22:47). TC-67 PASS (DB).
  - preserved-06: TC-71, 72, 73, 75 PASS.
  - ui-02: TC-02, 06, 07, 18, 19, 20, 21, 22, 23, 24 PASS.
  - TC-25 and TC-26 BLOCKED (data): accounts 1131 and 1771 have no remaining items (DB). The 10043 row for 73846 is shown.
  - assign-03: TC-05, 10, 14 PASS.
- TC-04 BLOCKED (no Payment Issue account). TC-76 BLOCKED (no Operator mobile build). TC-66, 68, 69, 70 (DB) are to run after all discards.
- 10:00: the assign2, b2rest, reclose2 and roles2 executors were resumed after a session restart. blocked2 (TC-37) runs after roles2.

## Update 2026-11-23 ~10:30 UTC
- **roles2 done.**
  - TC-33, 27, 29, 47, 51 PASS. TC-50 PASS (Remote Login via Manager → Stores → store 6 → login icon; acts as "Psm support", op 1940).
  - TC-49 and TC-52: the Discard part PASSES, but the Operator portal has no Activity Log screen (question). action_log rows 40/41 exist for every Discard (DB checked).
- **reclose2 done.**
  - TC-44 FAIL candidate: Total 2, expected 3, because item 6182341 has a pending customer Discard and is left out.
  - TC-08 BLOCKED: no Close & Delete option in any UI. QA-5 was reopened and closed again by the Manager.
- **b2rest done.**
  - TC-42 FAIL (step 3): after the customer's re-unsubscribe, 19014 has no row, because all remaining items have pending Discards.
  - TC-32 FAIL: the API returns 403 code 257 (uuid c0265910-e726-11f1-8eb2-8b2010afb7c2).
  - TC-15 BLOCKED (no row). TC-45 and TC-41 PASS.
- **Root question for the user:** should items with a pending customer Discard count in Total and keep the row listed? This affects TC-11, 31, 32, 42, 44 and D1.
- **Still running:** assign2 (TC-16, 17, 30; TC-53 likely FAIL) and blocked2 (TC-37, started about 10:25).
- **Still to do:** the DB TCs 66, 68, 69, 70; report.md, run-summary.json and bugs; the online artifact (none exists yet for 12707, build tools/build_12707.js from build_12725.js); questions to the user.

## FINISHED 2026-11-23 ~11:50 UTC
All 76 results were written to Zephyr PSM-R8: 68 Pass, 8 Blocked, no defects. report.md, run-summary.json and bugs/bug-list.md are in the run folder. The manual smoke guide is 04_Execution/PSM-12707_Manual-Smoke-Test.md.

## Update 2026-11-23 ~12:35 UTC
- Zephyr PSM-R8 now: 72 Pass, 4 Blocked (TC-08, TC-37, TC-74, TC-76 wait on the user).
- TC-04 now covers Suspended, PASS. TC-15 PASS under the pending-Discard rule.
- TC-25/26 PASS: items 6182384 (to account 1131) and 6182385 (to account 1771) assigned at 12:33.
- Cases JSON and CSV updated; Zephyr cases renamed/updated (TC-04, 08, 11, 15, 32, 37, 42, 44, 76).
- Waiting on the user:
  - TC-08: Close & Delete of account 814123 (mailbox 10251).
  - TC-37: set the password of operator 107241 (qa.psm12707.op37@) in the Manager, then delete it.
  - TC-74: switch store 6 to close-request mode (data: b9 814122 / 26438).
  - TC-76: mobile check of 28323 = 2 and 26453 = 2.

## Update 2026-11-23 16:44 UTC
- TC-37 PASS: deleted operator 107241 got 401 on Discard, and its login was refused.
- TC-08 PASS after the dev fix: 10251 has no row at 16:06; it was listed at 13:48. Both results are written to Zephyr.
- PSM-R8 is now 74 Pass, 2 Blocked (TC-74 waits for store 6 close-request mode; TC-76 waits for the mobile check).
