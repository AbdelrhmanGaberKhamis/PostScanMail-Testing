Target: https://operatorbeta.postscanmail.com/
Type: R94 regression — PSM-12791 printer icon removed (smoke TC-01/02/13/14)
env: beta

# Regression run rules (R94 S2 + R94 S3 regression on BETA, 2026-12-02)
- This is a REGRESSION re-run of already-tested stories. Run ONLY the R-lines listed under "Cases to run", in the listed order. Every other TC in the reference files below is OUT OF SCOPE — skip it.
- For each R-line, the procedure is the matching TC section in the story spec files (reference below) and the full steps / expected results in the story's cases JSON. When a section names accounts, items, barcodes or mailbox numbers from the original run, REPLACE them with the DATA block of this file. Original data (qa.psm12534.* etc.) is used only where the DATA block says so.
- Business rules that CHANGED after the story runs (they override the reference files):
  - PSM-12734 (tester 2026-11-26): on a closed/deactivated/unsubscribed store subscription, Move to folder, Star (favorite), Download and Email as PDF are ALLOWED (UI + API) on items assigned before AND after the deactivation; every other operation is restricted for both. The old K1 (403 code 123 consent) is FIXED: the API now rejects a restricted operation with **422 code 9499** (PSM-12810, 12813–12819, 12834 retested fixed 2026-12-01/02). Transfer of a covered item shows the subscription restriction, not "no active mailboxes".
  - PSM-12707: an operator-closed or Manager-closed subscription keeps its items with NO Discard requests (PSM-12534); a customer unsubscribe/close creates automatic Discard - Pending requests.
- Data you may change: ONLY the accounts in your DATA block (destructive steps approved by the tester for them). Never touch other accounts, team accounts (mona/nada/Rafik/Amr/Mostafa or containing "team"), or another executor's accounts. Never create accounts, never pay.
- Developer dashboard: logs only (Queued Events, Email, Automation Triggers). NEVER run any command (Renew Storage etc.) unless your DATA block explicitly allows a specific command for a specific accountId.
- Beta is slow (page loads up to 60–150 s, occasional 500 on /login): wait; ONE retry = infra. Close the 2FA recommendation (Cancel) and "Share Your Feedback" (X) popups.
- Every console error / failed network call is a defect except known noise (404 on item images / store logo / favicon, Zoho, HelpScout Beacon, WebSocket on logout, "Route not found" on /operators/actions/me). Screenshot every case (pass and fail). For every failure record the request, the HTTP status + body, errors[].uuid and the UTC time.
- Verdict per R-line: PASS / FAIL (defect, with evidence) / BLOCKED (reason) / QUESTION (expected looks wrong vs the rules — give what you observed). Return a table: R-id | Zephyr key | verdict | one-line evidence (ids, values, times).
- API helper (never prints tokens): `MSYS_NO_PATHCONV=1 node tools/psm_op.js <operatorEmail | user:<customerEmail>> <METHOD> "<path>" ['<json>'] > "<SESSION_DIR>/logs/<name>.log"` (base https://ml-api-beta.maillabs.com/api/v2). Read-only DB: `MSYS_NO_PATHCONV=1 node tools/pma.js "SELECT …"` (SELECT only). Passwords: environments/beta.json defaults.password (all qa.r94reg.* accounts use it).

## Cases to run (5)
- R-TC-01 (PSM-T38914) — [Operator][UI] check that operator should not see the printer icon beside the customer name on the customer details page
- R-TC-02 (PSM-T38915) — [Operator][Functional] check that operator should not be able to open the Print Customer Label dialog from the customer details page
- R-TC-04 (PSM-T38917) — [Operator][Functional] check that operator should not see the printer icon for Active, Invited and Closed customers
- R-TC-13 (PSM-T38926) — [Operator][Functional] check that operator should still see the "1. Label Mail Items" section on the Upload Mail page
- R-TC-14 (PSM-T38927) — [Operator][Functional] check that operator should still be able to start barcode label printing from "1. Label Mail Items" (printer connection check)

## DATA
Same read-only customers as the reference common facts (QA Single12734 236217, QA Close12734 159797 Closed, QA A6PSM12534 160892 Invited). Read-only.


# Reference — story common facts (original run; data superseded by DATA above)
Common facts for every PSM-12791 spec (prepared/verified 2026-12-01 on beta) — included in each executor prompt; not a spec on its own.

- Story: PSM-12791 "Operator - Disable Print Customer Label" (Ready for Testing; dev Nada Rabea). Zephyr keys: TC-n = PSM-T(38913+n) (TC-01 = PSM-T38914 … TC-22 = PSM-T38935). Story cycle PSM-R10.
- Source of steps/expected: `releases/R94/R94 S3/PSM-12791 - Operator - Disable Print Customer Label/02_Test-Cases/PSM-12791_cases.json` — read every TC you run there (steps + expected). Gap analysis (answers): `01_Gap-Analysis/PSM-12791_Gap-Analysis.md`.
- Rules (story + tester answers 2026-11-30): the printer icon right of the customer name on Operator → Customers → customer details is removed, and the "Print Customer Label" dialog (customer name + mailbox, Print/Cancel) and its DYMO print are no longer reachable — permanently, every store, every Operator role. Mail → Upload Mail "1. Label Mail Items" (barcode label + Print, same DYMO service) is OUT of scope and must keep working unchanged. Operator web only.
- BEFORE the change (baseline 2026-11-30): header `<img class="printer" src="assets/img/printing.png">` next to the name; click → modal "Print Customer Label". After deploy (2026-12-01) main bundle = main.c071721f3f5694fe.js; printing.png no longer referenced.
- Operator URL https://operatorbeta.postscanmail.com/ (Customers list /customers, details /customers/<account_number>, Upload Mail /upload-mail). After login close the 2FA recommendation (Cancel) and "Share Your Feedback" (X) popups. Beta is slow (page loads up to 60 s): wait; one retry = infra.
- Accounts (password = defaults.password; handles in environments/beta.json):
  - `operator_admin` = anaheim-admin@softxpertdev.com (Anaheim store, service site 101).
  - `operator_role` = qa.psm12419.op@softxpertdev.com — Anaheim (site 101) operator with the Operator (non-admin) role.
  - `operator_albuquerque` = albuquerque-admin@softxpertdev.com (site 1022; web login may hang → put the API token in localStorage `auth_token` + `auth_token_date`).
- Customers (Anaheim, QA-owned — READ-ONLY, change nothing):
  - Active Individual: QA Single12734 — account # 236217, mailbox 25533 → /customers/236217
  - Closed: QA Close12734 — 159797, mailbox 41922 → /customers/159797
  - Invited: QA A6PSM12534 — 160892, mailbox 14913 → /customers/160892 (record the Status shown)
  - Business: Abdelrhman Is1 Testing1 (business "aa") — 900386, mailbox 19172 → /customers/900386
  - Albuquerque-only customer (NOT in Anaheim): Abdelrhman Storage — 161469 (GET /service-sites/101/accounts?filter_account_number=161469 as Anaheim returns empty data).
  - NEVER open/use accounts named Nada / Mona / Rafik / Amr / Mostafa or containing "team".
- API helper (never prints tokens): `MSYS_NO_PATHCONV=1 node tools/psm_op.js <operatorEmail> GET "<path>" > <SESSION_DIR>/logs/<name>.log`; base https://ml-api-beta.maillabs.com/api/v2. Customer details request used by the page: GET /service-sites/101/accounts?filter_account_number=<n>&page=1&with_latest_account_store_subscription=1&with_plan=1
- Every console error / failed network call is a defect, except known noise: 404 on item images, store logo/favicon, Zoho, HelpScout Beacon, WebSocket on logout, "Route not found" on /operators/actions/me. Screenshot every TC (pass and fail). Record request/response + errors[].uuid + UTC time for every failure.
- Do NOT click Close Account, do NOT change the mailbox number, do NOT add a recipient (open the dialog and cancel only). No DYMO printer on this PC.
- Verdict per TC: PASS / FAIL (defect) / BLOCKED (reason). A TC whose expected result looks wrong vs the rules → QUESTION, with what you observed.


# Reference — test/psm-12791/01-header-tabs-actions.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12791 — printer icon gone, dialog not reachable, all tabs, header layout, other actions
env: beta

Login as operator_admin. Customer: QA Single12734 (/customers/236217). Read-only. Read each TC's steps/expected in PSM-12791_cases.json.

## TC-01 (PSM-T38914) — no printer icon beside the customer name
Open via Customers → search 25533 → row. Header shows only the name. In page JS: `document.querySelectorAll('img.printer, img[src*="printing.png"]').length` must be 0 (record the value). Screenshot the header.

## TC-02 (PSM-T38915) — dialog cannot be opened
Click the name and the area right of it; Tab through the header (back link → tabs) pressing Enter on each focused header element; record `document.body.innerText.includes('Print Customer Label')` (expected false). No modal opens.

## TC-03 (PSM-T38916) — no icon on any tab
Profile, Billing, Users, Notes, Subscription → header without icon on each (screenshot each tab).

## TC-06 (PSM-T38919) — header layout
Name keeps font/size/left alignment under "< Customers"; no empty placeholder/gap/broken image right of the name; tabs + Add Recipient / Remote Login / Close Account buttons not shifted. Record the name element's computed font-size/weight and bounding box. Screenshot.

## TC-07 (PSM-T38920) — other actions still work
Account card values (Account # 236217, Name, Status, Plan…); Add Recipient → dialog opens → Cancel/close; Remote Login → new tab opens the appbeta mailbox (record URL, close the tab); Mailbox ✓ without change → stays 25533, no error; each tab loads without console/API errors. Do NOT click Close Account.


# Reference — test/psm-12791/02-statuses-urls-pages.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/
Type: PSM-12791 — all customer statuses/types, direct URLs/refresh/back, no print action on other pages
env: beta

Login as operator_admin. Read-only. Read each TC's steps/expected in PSM-12791_cases.json.

## TC-04 (PSM-T38917) — Active, Invited, Closed customers
Use the Status filter + search: Active QA Single12734 (25533), Invited QA A6PSM12534 (14913), Closed QA Close12734 (41922). On each details page record the Status and the icon count (`img.printer, img[src*="printing.png"]`) = 0. Then list the other Status filter values and open one customer per remaining status that has a QA-owned / generic account (skip Nada/Mona/Rafik/Amr/Mostafa names); if none, note it.

## TC-05 (PSM-T38918) — Individual and Business
QA Single12734 (Type Individual) and Abdelrhman Is1 Testing1 (/customers/900386, business "aa"): record Type, no icon.

## TC-08 (PSM-T38921) — refresh / back-forward / direct URL
Direct URL /customers/236217; F5; Billing → Back → Forward; then /customers/236217/print and /customers/236217?print=1 → record what each shows (Not Found / details) and that no dialog appears.

## TC-09 (PSM-T38922) — no print label action elsewhere
Customers list row actions + expanded row; Mail → Requests; Mail → Upload Mail (/upload-mail — only the "1. Label Mail Items" barcode section expected); Settings; Reports: page text contains no "Print Customer Label" on each. Record the icons present in a customer row.


# Reference — test/psm-12791/04-upload-mail-regression.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/mail/upload-mail
Type: PSM-12791 — regression: Upload Mail "1. Label Mail Items" stays unchanged
env: beta

Login as operator_admin. Do NOT upload any mail (no image upload, no submit of sections 2+). Read each TC's steps/expected in PSM-12791_cases.json.

## TC-13 (PSM-T38926) — section still visible
Mail → Upload New Mail (/mail/upload-mail; section only shows when service_site.is_barcode_enabled = 1 — the user turned it on for site 101 on 2026-12-01): heading "1. Label Mail Items", barcode field, Print button; record the other section headings verbatim (numbering).

## TC-14 (PSM-T38927) — Print still starts the DYMO check
Enter barcode 1 → Print enabled → click Print → record the exact message/toast (no DYMO printer here → printer-not-connected type message expected), console messages (failed connections to the local DYMO web service on localhost/127.0.0.1 are expected noise — list them separately; a JS TypeError / undefined service error IS a defect), and that the button returns to a usable state.

## TC-15 (PSM-T38928) — Print disabled while empty
Empty → disabled; type 5 → enabled; clear → disabled (record the `disabled` property each time).


# Reference — test/psm-12791/06-rerun-label-invited.md (procedure only; data superseded by DATA above)
Target: https://operatorbeta.postscanmail.com/mail/upload-mail
Type: PSM-12791 — re-run after the user's data changes: Upload Mail "1. Label Mail Items" (barcode labels now ON for site 101) + Invited customer (TC-04 part)
env: beta

Login as operator_admin. Read-only except typing into the barcode field and clicking its Print button. Do NOT upload any mail. Read each TC's steps/expected in PSM-12791_cases.json.
Context: the first run found the section hidden because service_site 101 had is_barcode_enabled = 0. The user turned it on (verified is_barcode_enabled = 1 at 2026-12-01 ~13:05Z). Log out/in fresh so the operator profile (userData.Me.service_site) is reloaded.

## TC-13 (PSM-T38926) — section visible
Mail → Upload New Mail (/mail/upload-mail): heading "1. Label Mail Items", barcode field, Print button. Record ALL section headings verbatim (expected: "1. Label Mail Items", then "2. Choose Mail Type"…). Check the Bulk Upload and Upload By Customer tabs too and record where the section appears.

## TC-15 (PSM-T38928) — Print disabled while empty
Empty → disabled; type 5 → enabled; clear → disabled (record the `disabled` property each time).

## TC-14 (PSM-T38927) — Print still starts the DYMO check
Enter barcode 1 → Print enabled → click Print → record the exact message/toast (no DYMO printer on this PC → printer-not-connected / install-DYMO type message expected, e.g. "Please install a compatible DYMO printer."), console messages (failed connections to the local DYMO web service on localhost/127.0.0.1 are expected noise — list them separately; a JS TypeError / undefined dymoPrinterService error IS a defect), any API call made (e.g. barcode generation) with status, and that the button returns to a usable state.

## TC-04 (PSM-T38917) — Invited status (read-only)
The user approved viewing (read-only, change nothing, no resend invite) the existing Invited customer "Noha A", mailbox 24414. Customers → Status filter Invited → search 24414 → click the row (if the row opens no details page, record that and what the row shows). On the details page record Status and printer icon count (`img.printer, img[src*="printing.png"]`) = 0, page text has no "Print Customer Label". Screenshot.
