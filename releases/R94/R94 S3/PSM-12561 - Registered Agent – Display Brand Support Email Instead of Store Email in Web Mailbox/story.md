# PSM-12561 - Registered Agent – Display Brand Support Email Instead of Store Email in Web Mailbox

- Jira: https://softxpert.atlassian.net/browse/PSM-12561
- Type: Customer FeedBack
- Status (2026-11-30): In Progress
- Sprint: R94 S3 (active, id 11180)
- Assignee: me (QA)
- QA sub-tasks: PSM-12567 Writing (To Do), PSM-12568 Execution (To Do), PSM-12569 Bug Closing (To Do)

## Phase progress
- [x] 01 Gap analysis (2026-11-30)
- [x] 02 Test cases — 22 TCs, Zephyr PSM-T38892..T38913, cycle PSM-R9
- [x] 03 RTM — 14/14 requirements covered
- [x] 04 Execution — 2026-12-01 beta parallel run execu_2026-12-01_15-54-42: 19/19 executed pass, 0 bugs, TC-15–17 mobile not run; online report https://claude.ai/artifact/33NuPtMKnvUqBeLpTXJcDM; specs test/psm-12561/; builder tools/build_12561.js
- [x] 05 Bugs — none found (no 05_Bugs folder)

## High re-run 2026-12-03 (stopped by tester ~11:35 UTC)
- Run executions/execu_2026-12-03_13-26-46 (not moved, no report yet). Brand 6 email now me814@.
- PASS: TC-01, 02, 05, 09 (web), TC-18, 19 (API). h2 (TC-03, 04, 06, 12) stopped mid-run, no verdicts; evidence for TC-04/TC-12 in its session folder.
- uas 483766 (abdelrhman@, store 1174) RA switched OFF by an executor at 11:29:06 UTC — tester chose to leave it off.
