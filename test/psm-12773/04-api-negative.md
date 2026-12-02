Target: (API only)
Type: PSM-12773 — next-mailbox-number + store settings API: auth, authorization, validation
env: beta

API only (no browser). Use tools/psm_op.js (operator or `user:<email>` tokens) and node fetch scripts you write in SESSION_DIR (never echo tokens). Log every request/response to SESSION_DIR/logs. Do NOT change any store's settings (no POST that could succeed on your own store) — POSTs only where they must be rejected. Base https://ml-api-beta.maillabs.com/api/v2.

## TC-34 (PSM-T38970) — 401 without / with invalid token
GET /stores/6/next-mailbox-number with no Authorization → expect 401; `Bearer invalid` → 401; GET /stores/6?with_extra_details=1 no token → 401; POST /stores/6 (form-data `_method=PUT`, mailbox_ranges_from[]=21, mailbox_ranges_to[]=28) no token → 401 and store 6 ranges unchanged (verify with operator_admin GET). Record status, body, errors[].uuid, UTC time.

## TC-35 (PSM-T38971) — 403 for another store
operator_admin (store 6) token: GET /stores/920/next-mailbox-number → 403; GET /stores/1146/next-mailbox-number → 403; GET /stores/920?with_extra_details=1 → 403; POST /stores/920 (_method=PUT, mailbox_ranges_from[]=1, mailbox_ranges_to[]=5) → 403, and store 920 ranges unchanged (verify as operator_albuquerque GET /stores/920?with_extra_details=1 → 10–99, 103–999).

## Extra API charters (report each as a finding: PASS/FAIL/QUESTION)
- Customer token (`user:abdelrhman@softxpertdev.com`) → GET /stores/6/next-mailbox-number → expect 401/403, never a number.
- Non-admin operator (qa.psm12419.op@softxpertdev.com, store 6) → GET /stores/6/next-mailbox-number → record (200 with same number as admin = acceptable read).
- Non-existent store id 99999999 and non-numeric id "abc" → 404/403/422, no 500.
- Wrong methods: POST/PUT/DELETE /stores/6/next-mailbox-number (operator_admin) → 404/405, nothing changes; no 500.
- Consistency: 3 quick calls for store 6 return the same value; response time of each (ms) — flag > 3 s.
- Response shape: exactly {"status":1,"data":{"mailbox_number":<int>}}; mailbox_number is an integer (not a string), never null while ranges exist.
