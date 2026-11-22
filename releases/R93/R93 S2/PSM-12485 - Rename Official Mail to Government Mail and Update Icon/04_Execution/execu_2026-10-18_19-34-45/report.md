# Run report — execu_2026-10-18_19-34-45

**PSM-12485 Rename "Official Mail" to "Government Mail"** · beta · parallel (3 executors) · Mailbox account abdelrhman@softxpertdev.com · Operator anaheim-admin@

**Full execution report (online):** https://claude.ai/artifact/4B9kFdJ2EfNrKYLprn53P7
- Bug list: [bugs/bug-list.md](./bugs/bug-list.md) · Bug reports: [bugs/reports/](./bugs/reports/) · Dashboard: [extent-report.html](./extent-report.html) · JSON: [run-summary.json](./run-summary.json)

## Tally
**19 pass / 4 fail / 7 blocked**, 1 flaky (of 31) — updated 2026-10-18 after bug triage.

## All cases (latest status)
| # | Result | Case | Note |
|---|---|---|---|
| 1 | PASS | check that user should see "Government Mail" instead of "Official Mail" for government mail items in the Inbox | Tooltip title="Government Mail" on the list icon (abdelrhman@) |
| 2 | FAIL | check that the system should display the new government building icon for Government Mail items in the Inbox | ui-check vs Jira attachment: different drawing (3 classical columns + stepped base vs 4 plain bars + rounded base; blue vs black) — D27 |
| 3 | PASS | check that the system should display the opened state of the government building icon after a Government Mail item is opened | government-mail-opened.svg shown once scanned (opened state follows scan status, not read state) |
| 4 | PASS | check that user should see "Government Mail" in the mail item details | Details: "You received a new Government Mail", tab "Government Mail", Info "Sender: Government Mail" |
| 5 | PASS | check that the system should display existing Official Mail items as Government Mail without losing their classification | All 27 pre-release items keep weighted_envelope_type=2 and show Government Mail |
| 6 | PASS | check that the system should not display "Official Mail" anywhere in the Mailbox application | "official" sweep: 0 hits across 20+ Mailbox pages, menus and tooltips |
| 7 | PASS | check that the system should display the Government Mail name and icon consistently in all mail lists | Shipped / picked-up Government Mail items show a generic document icon (D29) |
| 8 | BLOCKED | check that user should filter or search mail items by the Government Mail classification | No classification filter exists in the Mailbox UI; search matches sender/barcode only |
| 9 | PASS | check that user should perform existing mail operations on a Government Mail item and keep its classification | Favorite/unfavorite and move/move-back keep Government Mail (all reverted); dialogs open without errors |
| 10 | PASS | check that the system should not change Standard Mail items after the rename | Large Envelope / Envelope unchanged (no "Standard Mail" label exists) |
| 11 | PASS | check that the system should not change Service of Process items after the rename | Service of Process unchanged |
| 12 | PASS | check that the system should show "Government Mail" as the tooltip and alternative text of the new icon | List icons title="Government Mail" (div background; no alt/aria). Details-header icon has no title |
| 13 | PASS | check that the system should keep Government Mail displayed correctly after refreshing the page | Unchanged after reload; 0 "official" hits |
| 14 | PASS | check that operator should see "Government Mail" instead of "Official Mail" in the Operator mail lists | Quality Control list "Item Type" = Government Mail |
| 15 | FAIL | check that operator should see the government building icon for Government Mail in the Operator app | Icon drawing differs from the Jira attachment (D27); colour matches Operator Figma (D32 closed) |
| 16 | PASS | check that operator should see "Government Mail" in the Operator mail item details | Search Mail details: icon + "Government Mail"; edit dropdown has no "Official" |
| 17 | PASS | check that operator should select "Government Mail" as the classification when processing a new mail item | Created test item 858248 as Government Mail for abdelrhman@; shows correctly in Operator and Mailbox |
| 18 | PASS | check that the system should display existing Official Mail items as Government Mail in the Operator app | Pre-release items (08/25–09/28) show Government Mail |
| 19 | FAIL | check that the system should not display "Official Mail" anywhere in the Operator application | Upload help tooltip still says "an official mail" (D28); debug log "here we goo official mail" (D31) |
| 20 | FLAKY | check that operator should filter mail items by the Government Mail classification | Attempt 1: beta API unresponsive (operators/actions/me ERR_ABORTED, splash > 3 min); retry: Item Type filter "Government Mail" returns only government items |
| 21 | PASS | check that the system should keep Standard Mail and Service of Process unchanged in the Operator app | Envelope, Large Envelope, Service of Process unchanged |
| 22 | PASS | check that operator should see Government Mail in the customer Mailbox during remote login | Remote login (after the known 30 s stall + retry): Government Mail in customer Mailbox |
| 23 | BLOCKED | check that the system should display the Government Mail icon and label matching the Mailbox Figma design | Figma API rate-limited (HTTP 429, Retry-After ≈ 10.9 h at 16:40 UTC) |
| 24 | BLOCKED | check that the system should display the Government Mail icon and label matching the Operator Figma design | Figma API rate-limited (HTTP 429, Retry-After ≈ 10.9 h at 16:40 UTC) |
| 25 | PASS | check that the system should display the Government Mail icon and label correctly at desktop resolutions | 24×24 icon centred, not clipped at 1920 / 1366 / 1280 |
| 26 | PASS | check that the system should display Government Mail correctly in the Mailbox mobile web view | Mobile 390×844 list and details render correctly |
| 27 | FAIL | check that the system should display Government Mail correctly in the Operator web at tablet width | QC list shows "Government …" truncated at 1024 px, no tooltip (D30) |
| 28 | BLOCKED | check that user should see Government Mail and the new icon in the Mailbox iOS app without errors or crashes | Native app: no Mailbox iOS build/device configured for the Appium runner |
| 29 | BLOCKED | check that user should see Government Mail and the new icon in the Mailbox Android app without errors or crashes | Native app: no Mailbox Android build/device configured |
| 30 | BLOCKED | check that operator should see Government Mail and the new icon in the Operator iOS app without errors or crashes | Native app: no Operator iOS build/device configured |
| 31 | BLOCKED | check that operator should see Government Mail and the new icon in the Operator Android app without errors or crashes | Native app: no Operator Android build/device configured |

## Unstable results
- Case 20: attempt 1 hit a beta API outage (operators/actions/me ERR_ABORTED, splash loader > 3 min, curl 000); passed on retry. Re-run to confirm.

## Bugs (status 2026-10-18)
- **D27** (Medium) Government Mail icon is not the attached government building icon (different drawing and colour) — **Accepted**
- **D28** (Low) Operator upload help tooltip still says "an official mail" — **Filed** (PSM-12499)
- **D29** (Low) Shipped or picked-up Government Mail items show a generic document icon while labelled "Government Mail" — **Not a bug**
- **D30** (Low) "Government Mail" is cut to "Government …" in the Operator Quality Control list at 1024 px, with no tooltip — **Accepted**
- **D32** (Low) Government Mail icon colour differs between Mailbox and Operator — **Not a bug**

## Gap analysis answers found during the run
- Only the display label changed: API value weighted_envelope_type = 2, code enum still OfficialMail → Developer API / Zapier / saved rules unaffected.
- Classification appears in: Mailbox list icon tooltip, list sender fallback, details header, details tab, Info "Sender"; Operator Quality Control list, Assigned Mail filter, Search Mail details, upload / edit dropdowns.
- Mailbox has no classification filter; Operator Assigned Mail does.
- Item-type dropdowns show no icons; there is no "Standard Mail" label (standard = "Envelope" / "Large Envelope").

## Test data created
- Mail ID 858248 (Government Mail, USPS, 2.08 oz) for abdelrhman@softxpertdev.com, filed to folder "TEST" — created by the Operator executor with the user's permission.

## Observations (not counted)
- Open & Scan in the Mailbox list sends the scan immediately (no confirmation); opening Forward already calls mark-for-consolidation.
- Details-header icon has no title; list icons are divs with title only (no alt/aria).
- Carrier logo in item Info tab is a broken image (item-carriers/{id}/image 404) — outside this story.
- Beta API rate limits (429 on thumbnails) and an outage 17:02–17:06 UTC.
