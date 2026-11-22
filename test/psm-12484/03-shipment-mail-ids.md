Target: https://appbeta.postscanmail.com/login
Type: Exploratory charters — PSM-12484 Zapier updates: 05 Shipment trigger data — Mail IDs as an array
env: beta

> STORY PSM-12484 05: Shipment Mail IDs are returned/exposed as an ARRAY of IDs, not a comma-separated string; each Mail ID accessible as a separate element when mapping Zapier fields; shipments with one, multiple, or no Mail IDs return the appropriate array structure (expected: [id], [id1, id2, …], []).
> Where to read the payload: developer dashboard https://ml-api-beta.maillabs.com/developer-dashboard (users.dev_dashboard in environments/beta.json) → Logs → Automation triggers (https://ml-api-beta.maillabs.com/developer-dashboard/logs/automation-triggers): each webhook delivery with its JSON payload. Also capture any shipment sample / polling endpoint the Zapier app uses (look in the dev dashboard and test/psm-12361/05-devdash.md).
> Beta detail: test/psm-12361/05-devdash.md, 02-details-abdelrhman.md. Zapier-connected mailboxes: abdelrhman@softxpertdev.com (account 600811), testingmore@ / testingmore1@ (account 377). Identify which mailbox has an active Zap on a SHIPMENT trigger (dev dashboard subscriptions) — use that one.
> WRITES ALLOWED (user, 2026-10-22): ship test items from that mailbox to fire the trigger: ONE single-item shipment and ONE consolidated multi-item shipment (Mailbox → select items → Forward / consolidate; saved address; cheapest carrier; saved card CC 1111 or 4111 1111 1111 1111, 12/30, 123). Record mail IDs, shipment id, amount. Never print passwords. Do not log into Zapier.
> Note: on beta, "Canada, 21320" (store 24181) is NOT Canadian (Brunei); Anaheim items are fine.

## M1: Existing payloads
1. In the trigger logs, open the latest shipment-type deliveries: record the field name(s) carrying mail IDs and their JSON type (array vs string), with exact snippets. Note any older string-format payloads for comparison (date of change).
## M2: Single-item shipment
1. Ship one item → find its delivery in the logs → expected mail_ids = [<id>] (array with one element, numbers or strings — record which).
## M3: Multi-item shipment
1. Ship 2–3 items together (consolidation / multi-select Forward) → expected [id1, id2, id3] with each ID a separate element, same IDs as shipped, no duplicates, no joined string.
## M4: No Mail IDs
1. Find (logs) or describe a shipment event without mail items (e.g. a shipment-level event) → expected [] (empty array), not "", null or missing. If no such event can be produced, record QUESTION with what the logs show.
## M5: API
1. If a shipment sample/perform-list endpoint is used by the Zapier app (seen in logs / dev dashboard), call/observe it: same array structure.
