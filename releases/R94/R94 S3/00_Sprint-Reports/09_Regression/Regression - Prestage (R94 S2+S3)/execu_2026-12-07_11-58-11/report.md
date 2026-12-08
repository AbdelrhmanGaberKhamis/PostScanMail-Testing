# R94 S2 + S3 Regression — Prestage — Summary

2026-12-02 · environment prestage · parallel executors · online report: (online report link)

**60 pass / 0 fail / 6 blocked / 0 not run yet** of 66

| Story | Pass | Fail | Blocked | Not run |
|---|---|---|---|---|
| PSM-12534 | 5 | 0 | 2 | 0 |
| PSM-12552 | 2 | 0 | 3 | 0 |
| PSM-12707 | 8 | 0 | 0 | 0 |
| PSM-12725 | 6 | 0 | 0 | 0 |
| PSM-12734 | 21 | 0 | 0 | 0 |
| PSM-12561 | 4 | 0 | 0 | 0 |
| PSM-12773 | 6 | 0 | 0 | 0 |
| PSM-12791 | 4 | 0 | 0 | 0 |
| PSM-12698 | 1 | 0 | 1 | 0 |
| undefined | 3 | 0 | 0 | 0 |

## Blockers
- B2 (PSM-12534): No store works in close-REQUEST mode on prestage either: Anaheim closes directly (checked on t1 and a4; no account_instore_subscription_close_request rows).
- B1 (PSM-12552): AI summary generation fails on prestage with "Invalid Claude API key" (item_content_ai_summary rows 18625, 18627, 18628 on 2026-12-07), same as beta. Earlier prestage summaries (up to 12-05) worked.
- B4 (PSM-12762): AI recipient matching on prestage fails for every uploaded item since about 12:11 UTC on 2026-12-07 ("Claude Gateway" failure, ai_process_status 3); likely the same invalid Claude key as B1.

## Notes
- Prestage p7: store 6 Mailbox Settings baseline (Random, length 5, PMB, show, range 1000–1500) restored and verified at 10:05Z. Lazy chunk 723 still contains the unused Print Customer Label component (dead code, not reachable).
- D77 withdrawn: the 403 code 123 came from the store option "Require USPS Form 1583 for Mail Operations"; with it unchecked every restricted operation returns 422 9501 (tester rule: always test covered items with the option unchecked). PSM-12534 TC-01 toast fixed after the tester corrected store 6 instore_extra_settings (prestage data).

Bugs: bugs/bug-list.md · run-summary.json