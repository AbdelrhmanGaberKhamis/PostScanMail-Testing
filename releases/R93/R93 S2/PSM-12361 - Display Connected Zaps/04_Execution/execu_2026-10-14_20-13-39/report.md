# Run report — execu_2026-10-14_20-13-39

**PSM-12361 Display Connected Zaps** · Environment: beta · Login: fresh

**Full execution report (online) — all 53 cases, latest status:** https://claude.ai/artifact/QZKvGCvLjwPgeWQST5Eyyr
- Retry after the beta API outage (17:14–17:27 UTC), light traffic.
- Bug list: [bugs/bug-list.md](./bugs/bug-list.md) · Full run: ../execu_2026-10-14_19-24-37/report.md


## Cases re-run
| # | Result | Case | Note |
|---|---|---|---|
| 15 | BLOCKED | check that the system should keep the deleted mailbox Zap and usage history in the developer dashboard | Deleted mailbox 776685 (subscription 1231) never delivered a webhook — nothing to verify; creation request logs are retained |
| 44 | FAIL | check that the system should show the Zapier connection as "Revoked" for a closed account | Closed account shows green "Connected", Details no badge (D18) |

## Bug evidence gathered
- D20 (Details loses name/email on URL load): reproduced 3 of 3.
- D19 (Usage column cut off): 1280 hidden, 1366 cut 57 px, 1440 OK.
