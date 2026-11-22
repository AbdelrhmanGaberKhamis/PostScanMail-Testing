# Run report — execu_2026-10-15_16-47-39

**PSM-12361 Display Connected Zaps — fix re-test** · beta · 2026-10-15 13:48–13:50 UTC · account abdelrhman@softxpertdev.com

**Full execution report (online) — all 53 cases, latest status:** https://claude.ai/artifact/QZKvGCvLjwPgeWQST5Eyyr
- Bug list: [bugs/bug-list.md](./bugs/bug-list.md) · Raw results: browser-sessions/fixcheck-164739-f3d7/logs/fixcheck-result.log

## Re-test results
| Bug | Check | Result |
|---|---|---|
| D20 | Details by URL ×3 + F5: breadcrumb, avatar, name, email | **Fixed** — "Zapier / Abdelrhman Is Testing", "AT", name and email every time |
| D22 | Subtitle with Status Active / Disabled / All | **Fixed** — "Zaps Overview" for every filter |
| D23 | Date header capitalisation | **Fixed** — "Created On" |
| D19 | Usage column at 1280 / 1366 / 1440 | **Fixed** — scrolls at 1280 (overflow-x auto); readable at 1366 (empty right edge of the column trimmed, cosmetic); full at 1440 |
| PSM-12490 | Counter label and usage values | **Looks fixed** — "Disabled Zaps"; usage shows plain numbers |

## Cases updated to PASS
- check that the system should display correct English text on the Connected Zaps and Zap Details pages — Re-test: "Disabled Zaps", plain usage numbers, "Zaps Overview" subtitle, "Created On" — PSM-12490, D22 and D23 fixed
- check that the system should display the Connected Zaps and Zap Details pages responsively on desktop resolutions — Re-test: Details list scrolls at 1280; Usage readable at 1366 (D19 fixed)

Also by decision: "check that the system should display the Usage value as the number of webhook deliveries for each Zap" → PASS (D17 not a bug).

Note: account data changed since the first run (now 28 Zaps: 4 Active / 24 Disabled; new Zaps on Oct 15 show usage).
