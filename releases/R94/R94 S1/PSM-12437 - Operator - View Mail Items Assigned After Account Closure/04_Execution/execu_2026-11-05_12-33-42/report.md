# PSM-12437 — re-check 2026-11-05 (beta)

**Online report:** https://claude.ai/artifact/PgQS4QyyXDiYpXvBHUSe63
**Run summary (JSON):** [run-summary.json](./run-summary.json)
**Bugs:** [bugs/bug-list.md](./bugs/bug-list.md)

| TC | Zephyr | Result |
|---|---|---|
| TC-14 | PSM-T38217 | PASS — Re-check 2026-11-05 (one attempt): 20666 Closing Date 2024-06-18 08:30:23, Total 16 / New 11; API items_count − new = 5 (items before closing not counted). (First run: FLAKY — API aborted once.) |
| TC-44 | PSM-T38247 | PASS — PSM-12630 verified fixed 2026-11-05: the 0 is #C5C5C5 at opacity 1 (system neutral grey, close to Figma) on desktop 1440 and mobile 375; blue 11 not clickable. (First run: FAIL, #9B9D9F.) |
| TC-51 | PSM-T38254 | PASS — Valid Mailbox owner, suspended owner, Operator-remote and (re-check 2026-11-05) Manager-remote tokens → 403 "Unauthorized access"; recycle with a Mailbox / Manager-remote token → 403; no data returned. |
| TC-32 | PSM-T38235 | PASS — Multi-store account 178: store-101 report shows only mailbox 13973 with 1 / 1. Re-check 2026-11-05: with 1 more item at store 1022 (mailbox 91) the store-101 count stays 1 and the store-1022 report shows its own 1 / 1 — items of other stores are not counted. |
| TC-33 | PSM-T38236 | PASS — Re-check 2026-11-05: account 178 got 1 item at store 1022 (operator albuquerque-admin@, mailbox 91) and has 1 at store 101 (13973). Discard from the store-101 UI → recycle-account-items [178] 200; store 101: not listed (item status 12); store 1022: still 1 / 1 (item status 60). Only the logged-in store was discarded. |

- PSM-12630 (D53) verified fixed: the 0 is #C5C5C5 at opacity 1 on desktop 1440 and mobile 375 (logs/recheck.log, screenshots/psm12630-*.png).
- Manager remote-login token recaptured (logs/mgr-capture.log); report API and Discard → 403 Unauthorized access.
- D50 filed as live bug PSM-12636 (Low, Amr Ibrahim mohamed).
- TC-33 data: store-1022 operator albuquerque-admin@softxpertdev.com (beta default password already set — no change needed); item 3863403 (barcode 107074, op 20669622) assigned to account 178 / mailbox 91 (logs/tc33.log). The last UI screenshot was taken while the filtered search was still loading; the API confirms account 178 is no longer listed at store 101.
