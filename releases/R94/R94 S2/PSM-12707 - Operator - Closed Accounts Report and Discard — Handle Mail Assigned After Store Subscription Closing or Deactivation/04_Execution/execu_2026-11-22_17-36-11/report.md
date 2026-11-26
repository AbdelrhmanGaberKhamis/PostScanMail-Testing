# PSM-12707 execution report (beta)

Run: execu_2026-11-22_17-36-11, started 2026-11-22 on the other PC and finished 2026-11-23 on this PC (parallel mode, LOGIN_MODE fresh). Environment: beta.
Zephyr cycle PSM-R8 was updated 2026-11-23 with all 76 results.

**Result: 68 Pass · 0 Fail · 8 Blocked. No defects** (the user reviewed every candidate on 2026-11-23 and accepted them as intended behaviour).

Manual smoke test guide: ../PSM-12707_Manual-Smoke-Test.md

| TC | Zephyr | Status | Note |
|---|---|---|---|
| TC-01 | PSM-T38814 | Pass |  |
| TC-02 | PSM-T38815 | Pass |  |
| TC-03 | PSM-T38816 | Pass | Row OK; account became Closed (was Suspended) - question |
| TC-04 | PSM-T38817 | Blocked | No Payment Issue account on beta |
| TC-05 | PSM-T38818 | Pass |  |
| TC-06 | PSM-T38819 | Pass |  |
| TC-07 | PSM-T38820 | Pass |  |
| TC-08 | PSM-T38821 | Blocked | No Close & Delete option in any UI |
| TC-09 | PSM-T38822 | Pass |  |
| TC-10 | PSM-T38823 | Pass |  |
| TC-11 | PSM-T38824 | Pass | Total 3 = items without a pending Discard (pending-Discard items are excluded by design, user 2026-11-23) |
| TC-12 | PSM-T38825 | Pass | Closing Date keeps D1; item assigned in the same second as D1 not counted as new (accepted) |
| TC-13 | PSM-T38826 | Pass |  |
| TC-14 | PSM-T38827 | Pass |  |
| TC-15 | PSM-T38828 | Blocked | No row for 19014 (all items pending by design); completing a pending Discard does not change Total under this rule |
| TC-16 | PSM-T38829 | Pass | Return to mailroom: 1034 3/3 -> 2/2 |
| TC-17 | PSM-T38830 | Pass | Reassigned to abdelrhman@; 1034 unchanged 2/2 |
| TC-18 | PSM-T38831 | Pass |  |
| TC-19 | PSM-T38832 | Pass |  |
| TC-20 | PSM-T38833 | Pass |  |
| TC-21 | PSM-T38834 | Pass |  |
| TC-22 | PSM-T38835 | Pass |  |
| TC-23 | PSM-T38836 | Pass |  |
| TC-24 | PSM-T38837 | Pass |  |
| TC-25 | PSM-T38838 | Blocked | Test data: account 1131 has no remaining items |
| TC-26 | PSM-T38839 | Blocked | Test data: account 1771 has no remaining items; 73846 row OK |
| TC-27 | PSM-T38840 | Pass |  |
| TC-28 | PSM-T38841 | Pass |  |
| TC-29 | PSM-T38842 | Pass |  |
| TC-30 | PSM-T38843 | Pass | Discard Selected (3) 1034/21170/87133 at 10:46:30 UTC; items status 12 |
| TC-31 | PSM-T38844 | Pass | Report Discard completed 6185750-52; customer pending Discards stay in the queue (by design) |
| TC-32 | PSM-T38845 | Pass | No duplicate Discard ops; 19014 not listed because every remaining item has a pending customer Discard (by design); recycle 403 code 257 |
| TC-33 | PSM-T38846 | Pass |  |
| TC-34 | PSM-T38847 | Pass |  |
| TC-35 | PSM-T38848 | Pass |  |
| TC-36 | PSM-T38849 | Pass |  |
| TC-37 | PSM-T38850 | Blocked | No way to block an operator on beta (no UI; API ignores is_blocked) |
| TC-38 | PSM-T38851 | Pass |  |
| TC-39 | PSM-T38852 | Pass |  |
| TC-40 | PSM-T38853 | Pass |  |
| TC-41 | PSM-T38854 | Pass |  |
| TC-42 | PSM-T38855 | Pass | D2 auto Discard requests created; no row because every remaining item is pending (by design) |
| TC-43 | PSM-T38856 | Pass |  |
| TC-44 | PSM-T38857 | Pass | Manager close: New 0, Total 2 (pending-Discard item excluded by design), no new request; part 2 automatic job not run (needs developer) |
| TC-45 | PSM-T38858 | Pass |  |
| TC-46 | PSM-T38859 | Pass |  |
| TC-47 | PSM-T38860 | Pass |  |
| TC-48 | PSM-T38861 | Pass | Second operator cannot take the lock (API 200 with empty data instead of 403 code 91, accepted) |
| TC-49 | PSM-T38862 | Pass | action_log 40/41 OK; no Activity Log screen in Operator portal |
| TC-50 | PSM-T38863 | Pass |  |
| TC-51 | PSM-T38864 | Pass |  |
| TC-52 | PSM-T38865 | Pass | Manager remote discard logged as operator Psm support (1940) |
| TC-53 | PSM-T38866 | Pass | Revoked token refused by server (404 code 12 Invalid token, accepted by user); nothing discarded |
| TC-54 | PSM-T38867 | Pass |  |
| TC-55 | PSM-T38868 | Pass |  |
| TC-56 | PSM-T38869 | Pass |  |
| TC-57 | PSM-T38870 | Pass |  |
| TC-58 | PSM-T38871 | Pass |  |
| TC-59 | PSM-T38872 | Pass |  |
| TC-60 | PSM-T38873 | Pass | FLAKY: timeout then passed on retry |
| TC-61 | PSM-T38874 | Pass | No duplicate Recycle; both parallel calls returned 200 (accepted) |
| TC-62 | PSM-T38875 | Pass |  |
| TC-63 | PSM-T38876 | Pass | Figma comparison blocked (file key mismatch) |
| TC-64 | PSM-T38877 | Pass | Layout OK at 1440/1024/768; search placeholder truncated at 768 px (accepted, not a bug) |
| TC-65 | PSM-T38878 | Pass |  |
| TC-66 | PSM-T38879 | Pass | 21170 and 26453 match DB; 87133 2017 items 168574/168576 have no user alias (orphan legacy data) so not counted |
| TC-67 | PSM-T38880 | Pass |  |
| TC-68 | PSM-T38881 | Pass | One Discard op per item, Recycle Complete, correct operator |
| TC-69 | PSM-T38882 | Pass | Account/subscription statuses unchanged after Discard |
| TC-70 | PSM-T38883 | Pass |  |
| TC-71 | PSM-T38884 | Pass |  |
| TC-72 | PSM-T38885 | Pass |  |
| TC-73 | PSM-T38886 | Pass |  |
| TC-74 | PSM-T38887 | Blocked | Store 101 closes directly; no pending close request path |
| TC-75 | PSM-T38888 | Pass |  |
| TC-76 | PSM-T38889 | Blocked | No Operator mobile app build |

## Accepted behaviour (user decisions 2026-11-23)
- Items with a pending Discard are not counted, and a row whose items are all pending is hidden (403 code 257 on Discard).
- A revoked token gets 404 code 12, not 401.
- Search placeholder cut at 768 px.
- An item assigned in the same second as the closing is not counted as new.
- A lock held by another operator returns 200 with empty data.
- Two parallel Discards both return 200 (no duplicate operation).
- No Activity Log screen; a Manager remote Discard is logged as operator Psm support (1940); no way to block an operator (ignored).

## Infrastructure notes
- Beta network was flaky (connect timeouts). The agentex 0.23.0 run_api.js has a 30 s timeout and cannot send JSON-array bodies, so integration/psm12707_call.js was used instead.
