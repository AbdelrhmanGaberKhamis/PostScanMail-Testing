# R94 S2 + S3 Regression — Beta — Summary

2026-12-02 · environment beta · parallel executors · online report: (online report link)

**128 pass / 0 fail / 28 blocked / 49 not run yet** of 213

| Story | Pass | Fail | Blocked | Not run |
|---|---|---|---|---|
| PSM-12534 | 36 | 0 | 16 | 2 |
| PSM-12552 | 5 | 0 | 9 | 1 |
| PSM-12707 | 21 | 0 | 2 | 12 |
| PSM-12725 | 7 | 0 | 0 | 17 |
| PSM-12734 | 29 | 0 | 1 | 20 |
| PSM-12561 | 6 | 0 | 0 | 0 |
| PSM-12773 | 19 | 0 | 0 | 0 |
| PSM-12791 | 5 | 0 | 0 | 0 |
| PSM-12698 | 0 | 0 | 0 | 2 |
| undefined | 0 | 0 | 0 | 3 |

## Blockers
- B1 (PSM-12552): AI summary generation fails on beta: every summary since 2026-11-18 16:07 UTC fails with "Invalid Claude API key" (107 failed rows). Blocks the PSM-12552 summary cases on beta (environment configuration, not the story). Developer dashboard Logs → AI: Claude Gateway 401 authentication_error "invalid x-api-key"; last successful summary 2026-11-18 16:09:59.
- B2 (PSM-12534): No store on beta works in close-REQUEST mode: setting 70 (operator_can_close_account_store_subscription) exists only for instores 6, 920, 1269 (=1) and stores without the row (Atlanta 1146, DEMO 8) close directly. Same as the PSM-12534 story run on 2026-11-12. The fresh test accounts t1 (820505) and t2 (820506) are now Closed.
- B3 (PSM-12707): No Suspended account on beta for PSM-12707 TC-28: Manager has no Suspend action; suspension needs a payment failure or the developer-dashboard Renew Subscriptions command (not approved for this run). The story run used pre-suspended account 583943.

## Notes
- PSM-12561: store 6 support email is now me814@softxpertdev.com (was me84@ on 12-01); UI and API follow the DB.
- PSM-12773: r16 released mailbox 5 at store 6 in Manager for TC-06 (deactivated sub 467298, test account of 2026-11-30); it was then taken by qa.r94reg.n1 (TC-13). Store 6 / 1146 settings restored to baseline. Invalid token → 404 code 12 (platform-wide, known).
- PSM-12552 r13 left on abdelrhman@: 860671 discarded, 860672 shredded, 860673 "Queued for Shipping" (Forward dialog opened, not shipped), 860674 untouched; a Developer API key was created and revoked.
- UNINTENDED CHANGE: r02 closed the old QA account qa.psm12534.a1@ (ta1, 814095, Anaheim 33885) — it was meant to be read-only, but its automated shipment had been cancelled on 2026-11-18, so the closure went through. Reopen in Manager only if the tester wants it.

Bugs: bugs/bug-list.md · run-summary.json