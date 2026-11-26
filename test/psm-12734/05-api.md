Target: https://appbeta.postscanmail.com/login
Type: PSM-12734 — API: mail list fields, rejection codes for every blocked operation, bulk eligible-only, API key, no token, session expiry (UI)
env: beta

Customer = qa12734_multi (qa.psm12734.multi@softxpertdev.com). Helper: `MSYS_NO_PATHCONV=1 node tools/psm_op.js user:qa.psm12734.multi@softxpertdev.com <METHOD> <path> '<json>' > <SESSION_DIR>/logs/<name>.log`. Covered: 6182926 (859336), 6185729 (860341). Eligible: 6182451 (116486).
To learn the payload of operations without a known endpoint (forward/ship, pickup, return, transfer, consolidate, move to folder, favorite, trash, email PDF, download, AI summary): log in in the browser, perform the operation on ELIGIBLE item 116486 only up to the request (cancel before any irreversible confirm where possible — Open & Scan / favorite / folder / trash on 116486 is fine), capture the request from the network log, then replay it with the covered id 6182926. Undo changes on 116486 afterwards (unstar, move back, restore from trash, cancel requests).
Expected for every covered-item call: HTTP 422 + "This mail item cannot be processed because it belongs to a closed or deactivated store subscription." and no request created. 403 code 123 "Consent form is required" → FAIL — K1. 2xx → FAIL new defect (P1) — record + undo.

## TC-65 (PSM-T38473) — GET /items list returns covered items with status and closed-address fields
GET /items?page=1&is_trashed=0 → 6182926/6185729 present; record fields identifying the store/address (item_mail.pickup_address_id, is_user_subscribed_on_store, last status). Also GET a single item detail.

## TC-66 (PSM-T38474) — Open & Scan on covered → 422
POST /items/actions/open {"ids":[6182926]}.

## TC-67 (PSM-T38475) — Forward, Pickup, Discard, Shred, Return, Transfer, Consolidate → 422
recycle / shred {"ids":[6182926],"ddc":0}; local pick-up POST /items/actions/local-pick-up (capture payload); ship (needs destination + method — capture from UI on 116486, cancel before final confirm if possible, else use the captured shape with dummy ids); return/transfer/consolidate from captured payloads.

## TC-68 (PSM-T38476) — move to folder, favorite, trash → 422

## TC-69 (PSM-T38477) — bulk with covered + eligible → only eligible processed
POST /items/actions/open {"ids":[6185729,6182451]} → expected 2xx with only 6182451 processed (or a documented partial response). 403 code 123 rejecting both → FAIL K1.

## TC-70 (PSM-T38478) — Account API-key request on a covered item → 422
Settings → Integrations → Developer API: if an API key can be generated for this account, call the same open/recycle endpoint with the API key auth on 6182926. If no Developer API exists for this account/plan → BLOCKED (record).

## TC-72 (PSM-T38480) — no token → 401
POST https://ml-api-beta.maillabs.com/api/v2/items/actions/open {"ids":[6182926]} with no Authorization (use curl -s -w "%{http_code}"). Expect 401.

## TC-64 (PSM-T38472) — session expired before an operation on a covered item (UI)
Log in, remove localStorage auth_token (or set an invalid one), select 859336 → Open & Scan → expect redirect to login / 401 handling, no request created.
