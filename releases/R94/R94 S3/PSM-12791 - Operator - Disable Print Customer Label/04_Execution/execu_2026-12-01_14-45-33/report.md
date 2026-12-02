# PSM-12791 execution – execu_2026-12-01_14-45-33

- **Story:** [PSM-12791](https://softxpert.atlassian.net/browse/PSM-12791) Operator - Disable Print Customer Label (Ready for Testing)
- **Environment:** beta — Operator https://operatorbeta.postscanmail.com/ (build main.c071721f3f5694fe.js), API https://ml-api-beta.maillabs.com/api/v2
- **Mode:** parallel, 5 qa-executor sessions (header, statuses, responsive, uploadmail, auth) + API checks + re-run session (rerun) · login mode fresh
- **Zephyr:** cycle PSM-R10 — 22 Pass recorded 2026-12-01 · Jira comment 61135 (cleanup note to Nada) · **Online report:** https://claude.ai/artifact/GuaDcP43Vbf38rraN4iua8
- **Result:** 22/22 Pass · 0 Fail · 0 Blocked · 0 defects

| TC | Zephyr | Result | Evidence / note |
|---|---|---|---|
| TC-01 | PSM-T38914 | Pass | anaheim-admin@ → Customers → search 25533 → /customers/236217 (QA Single12734). img.printer / img[src*="printing.png"] = 0; the h1 "QA Single12734" is the only child of its header (0 images). |
| TC-02 | PSM-T38915 | Pass | Clicked the name and the area right of it; Tab through the tabs and fields; Enter on each tab. No modal (dialog count 0) and page text has no "Print Customer Label". |
| TC-03 | PSM-T38916 | Pass | Profile, Billing, Users, Notes, Subscription and back to Profile: 0 header images, no dialog text on every tab. |
| TC-04 | PSM-T38917 | Pass | No icon for Active QA Single12734 (236217), Closed QA Close12734 (159797) and QA A6PSM12534 (160892, also Closed — test data said Invited), Onboarding Mark Smith (248348), Suspended Sikandar Kumar (272144) and — re-run with the tester's OK, read-only — Invited Noha A (24414 → /customers/223540, Status Invited). Payment Issue filter returned no rows; a Transferred row did not open a details page. |
| TC-05 | PSM-T38918 | Pass | Individual QA Single12734 and Business Abdelrhman Is1 Testing1 (900386, business "aa", Closed): Type shown correctly, 0 icons, no dialog. |
| TC-06 | PSM-T38919 | Pass | h1 28px / 700 / Helvetica Neue, left-aligned at x=135 directly under "< Customers" (x=135); the h1 is the only child (no placeholder/gap). Tabs in order; Add Recipient / Remote Login / Close Account on one row, not shifted. |
| TC-07 | PSM-T38920 | Pass | Account card complete (236217, Active, Startup Mailroom, Monthly, Individual). Add Recipient opens and cancels. Remote Login reaches https://appbeta.postscanmail.com/mail/inbox (slow chain /remote-login → /notfound → /login → inbox — existing behaviour, not this story). Mailbox field shows 25533, ✓ disabled while unchanged. No 4xx/5xx, no console errors besides noise. |
| TC-08 | PSM-T38921 | Pass | Direct URL, F5, Billing → Back → Forward: no icon, no dialog. /customers/236217/print → /notfound; /customers/236217?print=1 → normal details page, no dialog. |
| TC-09 | PSM-T38922 | Pass | No "Print Customer Label" and no printer image on Mail → Requests, Upload New Mail (/mail/upload-mail), Settings, Reports and the Customers list rows (row of 25533: expand arrow + status dot only). |
| TC-10 | PSM-T38923 | Pass | No store switcher exists (the user menu has only "Log out"; ShipDesk is a separate link). Second store checked with its own admin: albuquerque-admin@ → /customers/161469 (Abdelrhman Storage) → 0 printer icons, same build main.c071721f3f5694fe.js. |
| TC-11 | PSM-T38924 | Pass | Pre-deploy cache not reproducible. Main bundle main.c071721f3f5694fe.js (new hash); after reload still 0 icons. |
| TC-12 | PSM-T38925 | Pass | PASS with note (tester decision 2026-12-01): the dialog cannot be opened from the UI. Note: of the 17 loaded JS files only chunk 723.25b1612d9f36445a.js still contains the unused dialog — "Print Customer Label" 1, printCustomerFolderLabel 2, openCustomerFolderLabelPreview 1 (definition only, no caller); "assets/img/printing.png" 0. Cleanup comment sent to the developer on PSM-12791. |
| TC-13 | PSM-T38926 | Pass | Re-run after the tester turned on barcode labels for service site 101 (is_barcode_enabled 0 → 1; the first run found the section hidden because it was 0 — by design, not a regression). Bulk Upload tab: "1. Label Mail Items" (Barcode labels field, placeholder 1-100, Print), "2. Choose Mail Type", "3. Upload Photo". |
| TC-14 | PSM-T38927 | Pass | Barcode 1 → Print enabled → toast "Please install a compatible DYMO printer." (no printer on the test PC); Print stays usable. Only the expected refused calls to the local DYMO service (127.0.0.1/localhost:41951 StatusConnected); no TypeError. |
| TC-15 | PSM-T38928 | Pass | Print disabled: empty = true, "5" = false, cleared = true. |
| TC-16 | PSM-T38929 | Pass | 768×1024 and 1024×768: 0 icons; scrollWidth = innerWidth (768/768, 1024/1024). |
| TC-17 | PSM-T38930 | Pass | 375×667: 0 icons; scrollWidth 375 = innerWidth; h1 at y=186 h=33.6, tabs start at y=240 — no overlap, no empty icon space. |
| TC-18 | PSM-T38931 | Pass | Non-admin operator qa.psm12419.op@ (Operator role) opens /customers/236217: no printer icon, no "Print Customer Label". |
| TC-19 | PSM-T38932 | Pass | After logout, /customers/236217 redirects to the Operator login page; no customer data and no API call while logged out. Re-login → /mail/requests/all, no icon. |
| TC-20 | PSM-T38933 | Pass | anaheim-admin@ → /customers/161469 (Albuquerque-only customer) redirects to /customers?filter=keep; GET /service-sites/101/accounts?filter_account_number=161469 → 200 with data []; no customer data shown. |
| TC-21 | PSM-T38934 | Pass | API (operator token): GET /service-sites/101/accounts?filter_account_number=236217&page=1&with_latest_account_store_subscription=1&with_plan=1 → 200, 1 account, name "QA Single12734", mailbox_number 25533, no errors; ~0.65 s. |
| TC-22 | PSM-T38935 | Pass | No token → 401 code 32 "User not authenticated" (uuid 2a870690-ed85-11f1-9ac0-e5a0d0376b52); customer token (abdelrhman@) → 403 code 15 "Unauthorized access" (uuid 2b88e240-ed85-11f1-8f9a-bf63b4b22c4e). Invalid token → 404 code 12 "Invalid token" (uuid 2ad5e920-ed85-11f1-92ae-8dd116231d6c) — known platform behaviour, accepted out of scope on PSM-12088. |

## Notes
- **Unused dialog code (TC-12):** Chunk 723.25b1612d9f36445a.js still contains the Print Customer Label component and printCustomerFolderLabel (no caller). Not a bug — the dialog is unreachable; cleanup comment on PSM-12791 for the developer.
- **Barcode labels (TC-13–15):** "1. Label Mail Items" only shows for service sites with is_barcode_enabled = 1. Anaheim (101) had 0; the tester turned it on 2026-12-01 for the re-run.
- **Remote Login chain (TC-07):** Remote Login lands on the inbox after /remote-login → /notfound → /login (~25 s). Existing behaviour, outside PSM-12791.
- **Invalid token → 404 (TC-22):** Known platform behaviour, accepted out of scope on PSM-12088.
- **Test data:** QA A6PSM12534 (160892) is Closed, not Invited; Invited was covered with Noha A (read-only, tester OK).

Run record: [run-summary.json](run-summary.json) · Bugs: [bugs/bug-list.md](bugs/bug-list.md)
