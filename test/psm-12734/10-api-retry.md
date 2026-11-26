Target: https://appbeta.postscanmail.com/login
Type: PSM-12734 — retry of the API spec's blocked parts (browser died) + Operator remote login through the Albuquerque operator
env: beta

Customer qa12734_multi. Already done in the first API session (do NOT repeat): TC-65 PASS, TC-66 / TC-69 / TC-67 (recycle, shred) FAIL K1, TC-72 PASS.
Facts learned by other executors (use them, do not rediscover):
- Favorite = `PATCH /items/actions/mark {"ids":[…]}` (unmark: capture from the UI, probably PATCH /items/actions/unmark); Move to folder = `POST /items/actions/move {"ids":[…],"user_folder_id":<id>}`; folder "QA12734" exists (id 625663); Inbox folder id 625627. On covered item 6185728 (860340) both mark and move returned 200 (defect D62 — already recorded, do not re-report; just reuse for TC-68 as FAIL D62 if the same happens on 6182926).
- In the UI the covered-item Open & Scan / Shred show the story dialog client-side, no API call.
- Do NOT use playwright-cli run-code to attach listeners — it killed the previous browser. Use `network` / `console` commands of playwright-cli to read requests.
Covered item for all replays: 6182926 (859336). Eligible item to capture payloads: 116485 (6182450) — undo every change after (unstar, move back to 625627, restore from trash, cancel requests).

## TC-68 (PSM-T38476) — move to folder, favorite, trash on a covered item via API
Capture the trash payload (Move To → Trash or the trash action) on 116485, then restore it. Replay mark / move (to 625663) / trash on 6182926. Expected 422; 2xx = FAIL D62 (undo: unmark, move back to 625627, restore). 403 code 123 = FAIL K1.

## TC-67 (PSM-T38475) — remaining operations: Forward (ship), Pickup (local pick-up), Return to sender, Transfer, Consolidate
Capture each payload on 116485 from the UI up to the request (cancel the final confirm where the request would be irreversible: for Forward stop at the last wizard step and read the shape from the methods call; Pickup / Return / Consolidate requests can be cancelled afterwards via Cancel Operations). Replay on 6182926. Expected 422; 403 code 123 = K1.

## TC-70 (PSM-T38478) — Account API-key request on a covered item
Settings → Integrations → Developer API: generate a key if possible; call POST /items/actions/open {"ids":[6182926]} with that key auth (see the page for the header format). No Developer API for this account → BLOCKED.

## TC-64 (PSM-T38472) — session expiry before an operation on a covered item (UI)
Log in, then set localStorage auth_token to an invalid value, select 859336 → Open & Scan / Discard → expected: redirect to login or 401 handling, no request created. Note: the covered-item dialog is client-side, so also try Favorite (star) which calls the API.

## TC-61 (PSM-T38469) — Operator remote login (retry through the Albuquerque operator)
The Anaheim operator cannot remote-login (row Closed, icon "Unavailable" — recorded). Log in to the Operator app as operator_albuquerque: web login may hang → get the token with `MSYS_NO_PATHCONV=1 node tools/psm_op.js albuquerque-admin@softxpertdev.com GET /operators/actions/me` (caches it in %TEMP%/psm_tok_albuquerque-admin_softxpertdev.com — read it from that file without printing it) and set localStorage `auth_token` + `auth_token_date` (Date.now()) on https://operatorbeta.postscanmail.com, reload. Customers → search 15 / "QA Multi12734" → Remote Login → customer Inbox: covered Anaheim items listed → select 859270 → Discard, then Forward → story dialog each time, no request created. Record if Albuquerque's remote login is also unavailable.
