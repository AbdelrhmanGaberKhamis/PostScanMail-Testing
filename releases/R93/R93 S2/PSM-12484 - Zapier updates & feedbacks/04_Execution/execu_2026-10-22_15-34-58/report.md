# Run report — execu_2026-10-22_15-34-58

**PSM-12484 Zapier updates & feedbacks** · beta · 3 parallel executors

**Full report (online):** @@ARTIFACT@@
- Bug list: [bugs/bug-list.md](./bugs/bug-list.md) · Dashboard: [extent-report.html](./extent-report.html)

## Tally
**6 pass / 1 fail / 4 blocked / 1 n/a** (of 12)

| Result | Check | Note |
|---|---|---|
| BLOCKED | 01/02 A1: check that operator should not see Zapier in a remote-login session (menu, direct URL, API) | Running — result will replace this |
| BLOCKED | 01/02 A2: check that operator permissions outside the remote session should be unchanged | Running — result will replace this |
| BLOCKED | 01/02 A3: check that a Manager remote session should still see Zapier (control) | Running — result will replace this |
| BLOCKED | 01/02 A4: check that Developer API should appear under Integrations next to Zapier and open its own screen | Running — result will replace this |
| PASS | 03 Z1: check that Connected Zaps should show the total of active + disabled Zaps, each counted once | tj@ 13 = 8 + 4 + 1 (5 active / 8 disabled); abdelrhman@ 29 = 5 + 24; UI = API summary = list rows, no duplicates. Deleted Zaps count as Disabled — correct (user) |
| PASS | 04 Z2: check that the Connected Zaps list should default to Active and filter Disabled / All | Default status=active on every Details page; Disabled/All match counters; 0-active mailbox shows the "change the filter" empty state |
| FAIL | 03/04 Z3: check that counters and filter should fit at 1440 / 1024 / 768 / 375 | D15 (PSM-12490) fixed ("Disabled Zaps"); D21 still present: "Zapier Connections" overflows its card at 1024 |
| PASS | 05 M1: check that existing shipment trigger payloads should carry mail_ids as an array | Array since 2026-10-13 ~14:00 UTC (string before); shape [{"mail_id":"…"}] accepted by the user |
| PASS | 05 M2: check that a single-item shipment should send a one-element mail_ids array | Shipment 353297 ($3.47): "mail_ids":[{"mail_id":"858089"}] |
| PASS | 05 M3: check that a multi-item shipment should send one element per mail ID | Shipment 353298 ($6.52): [{"mail_id":"857902"},{"mail_id":"857903"},{"mail_id":"858090"}] — same IDs, no duplicates |
| N/A | 05 M4: check that a shipment without mail IDs should send an empty array | Not applicable (user): no shipment can have zero items; non-shipment triggers omit the field |
| PASS | 05 M5: check that the Zapier sample (perform-list) endpoint should use the same array shape | GET /api/v2/webhooks/automation?event_type=ship_items.* returns the same [{"mail_id":…}] shape since 2026-10-13 |

## Bugs
- **D21** (Low) "Zapier Connections" counter label overflows its card at 1024 px — Still present (from PSM-12361, accepted, not filed)

## Decisions (user, 2026-10-22)
- Deleted Zaps count as Disabled; Usage "N/A" fine; no "Connected" badge for Molly correct (role changed admin → regular).
- mail_ids as [{"mail_id":"…"}] accepted; empty-array case not applicable.
- D12 is expected now (item 02).

## Test data
- Shipments on abdelrhman@ (600811): 353297 (858089, $3.47), 353298 (858090, 857903, 857902, $6.52) — Shipment Pending.

## Observations
- Developer dashboard request logs show full Zapier OAuth bearer tokens and the x-internal-broadcast-secret header in plain text (security, outside the story).
- ship_items.canceled has both canceled_* and cancelled_* fields; shipment id only inside the shipping_label URL for requested/shipped.
