Target: https://managerbeta.postscanmail.com/
Type: Authorization / API / Authentication — PSM-12679
Drivers: browser, api

Accounts: manager_super_admin (helmy, admin), a new NON-admin Manager user (create it — see TC-48), operator_admin, qa12661_hipaa (HP 876694 / 6519632), qa12661_multi (AN 876695 / 6519633), qa12679_close (CL 876693 / 6519631, DISPOSABLE), qa12661_main (S1 6519566, NX 6515522, DD 876689 / 6519627 — DD is reserved for TC-58). Steps/expected: TC-48…56, 58, 59, 61, 62, 63 in PSM-12679_cases.json. Use the API helper `tools/psm12679_dl.js` and record request + status + Content-Disposition + errors[].uuid + UTC time for each call.
RE-RUN 2026-12-22: DD2 replaces DD and CL2 on qa.psm12679.close2@ replaces CL / qa12679_close (IDs in test-data "Re-run data 2026-12-22"); TC-58 rule per the 00-common override (deleted content must not download = FAIL if it does). Non-admin Manager = the existing user qa.psm12679.support (password 12345678) — do NOT create another. TC-52 sub-user = qa.psm12679.sub@softxpertdev.com (regular access user of account 663525).

## TC-48 Non-admin Manager, HIPAA mailbox
1. As helmy: Manager → Users → create a Manager user `qa.psm12679.support` (email qa.psm12679.support@softxpertdev.com, password 12345678) with a NON-admin role (e.g. Support / Customer Service). If creation is impossible, BLOCKED with the reason.
2. Log in to Manager as that user, find customer qa.psm12661.hipaa@ (account 663526), use "Login as customer" / remote login. Check the customer's HIPAA state in Manager (record it).
3. In the remote Mailbox: dialog for HP 876694 → expected NO searchable option. Capture the remote session's token-less evidence (network: download-file-name → has_searchable_pdf, and the download body).

## TC-49 Admin Manager, HIPAA mailbox
helmy → remote login to the HIPAA customer → HP dialog: searchable offered; download searchable → HELIOSTAT text layer.

## TC-59 (API) Non-admin remote session asks for searchable
Replay POST /items/6519632/actions/download {searchable_pdf:true} with the non-admin remote session (from the browser: copy the request as fetch in the page context) → expected 403; original 200; admin session searchable 200.

## TC-50 Operator remote login (multi)
Operator anaheim-admin@ → Customers → qa.psm12661.multi@ → remote login → AN 876695: searchable offered and downloads. The Albuquerque half (other store item AQ) cannot be prepared (Albuquerque operators fail since the DB refresh) → that half BLOCKED.

## TC-51 Non-admin Manager, non-HIPAA mailbox
Non-admin Manager → remote login to qa.psm12661.main@ → S1: searchable offered and downloads.

## TC-52 Sub-user without access
A regular sub-user could not be created on 12-15 (POST /accounts/663525/users → 403). Try once from Mailbox Settings → Users (qa12661_main); if impossible → BLOCKED. If created, follow TC-52.

## TC-53 / TC-54 / TC-55 / TC-56 API
- TC-53: `node tools/psm12679_dl.js qa.psm12661.main@softxpertdev.com 6519566 1 - out_search.pdf` and `… 0 0 out_orig.pdf` → 200, PDF; text layer only in the first.
- TC-54: other account's item: `node tools/psm12679_dl.js qa.psm12661.main@softxpertdev.com 6519632 1 - x.pdf` and `… 0 0` (HP of the hipaa account), also 6519633 (multi) → expected 403/404, no PDF. Also GET /items/6519632/actions/download-file-name with main's token.
- TC-55: item without searchable: `… 6515522 1 - x.pdf` → record (fallback original? 4xx?); never 500; no file named _searchable; db: no item_content_ocr row created for 6515522. Also send `searchable_pdf:"abc"` via psm_op.js → 422 expected, not 500.
- TC-56: `… 6519566 1 1 x.pdf` → no cover page (3 pages) or 422; `… 6519566 0 1 y.pdf` → 4 pages.

## TC-58 Deleted PDFs / closed account (stateful)
1. Download DD (6519627) searchable + original via the helper (baseline 200).
2. Mailbox (qa12661_main): Discard DD with "delete digital copy"; operator completes the discard (Operator → requests/329201 → Discard tab → tick DD → "Discard 1 item"). Replay both downloads → expected 403/404/410.
3. Download CL (6519631) searchable (baseline 200). Close account qa12679_close WITH data deletion (Manager → customer 670075 → close account, choose delete data; or the customer's own close flow). Replay the CL downloads with a token obtained before closing (save it in a variable inside one node script; never print it) and a fresh login → expected failure.

## TC-61 / TC-62 / TC-63 Authentication
- TC-61: helper with `none` and `bad` token modes on 6519566 → 401; also a token after logout (POST /users/actions/logout then replay in the same script) → 401.
- TC-62: browser: open the dialog for S1, log out in a second tab, click Download → no file; redirected to login or error. Record.
- TC-63: the download is a POST with a Bearer token (no shareable link): record the response and whether any GET URL / signed link exists; replay without a token → 401.
