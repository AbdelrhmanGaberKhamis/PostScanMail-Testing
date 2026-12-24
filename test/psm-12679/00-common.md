Common facts for every PSM-12679 spec (data prepared and checked 2026-12-16 on beta) — included in each executor prompt; not a spec on its own.

- Story: PSM-12679 "Download Scanned Mail PDFs with Searchable Text" (In Progress; development PSM-12681 Done 2026-12-15, developer mostafa ahmed). Zephyr: TC-n = PSM-T(39387+n) (TC-01 = PSM-T39388 … TC-63 = PSM-T39450… see `zephyr/zephyr-log.json` if unsure); story cycle PSM-R14.
- Source of steps / expected results: `releases/R95/R95 S1/PSM-12679 - Download Scanned Mail PDFs with Searchable Text/02_Test-Cases/PSM-12679_cases.json` — read every TC you run there. Replace the item handles in the JSON with the real items below (the JSON was written before the data existed). Business rules: `01_Gap-Analysis/PSM-12679_Gap-Analysis.md` ("PO answers" section).
- Business rules (story + PO answers 15-Dec):
  - Dialog "Download PDF": section "1 PDF version" with **"Download searchable PDF"** / **"Download original"** (PO: keep the STORY labels, not Figma's "Searchable PDF (OCR)" / "Original PDF (not scanned)"), then "2 Cover image" (Include / Don't include). Figma: node 12864-117373 (cover options greyed out + "Don't include" selected while Searchable is chosen). Searchable download never has a cover page.
  - Version option shown only when the item has a searchable version (API `has_searchable_pdf`). Mixed item → one download: searchable versions of processed PDFs + originals of the rest.
  - Remembered choice per user (server: GET /users/actions/settings-general → `download_searchable_pdf`, `include_cover_image_in_pdf`). Remembered Searchable + item without one → Original for that item, saved choice unchanged.
  - Searchable file name = existing name + **"_searchable"** suffix (e.g. `Envelope-876637_searchable.pdf`). Original keeps `Envelope-<Mail ID>.pdf`.
  - Story note: no version selected at first (open PO question: Download button disabled until a choice — QA expects disabled).
  - HIPAA: only non-admin Managers (remote login) lose the searchable download; admin Managers keep it; Operators (remote login) only for items of their own store.
  - Manager downloads, bulk download, Open & Scan email attachments and "Email as PDF" stay ORIGINAL.
  - Historical items are OUT OF SCOPE (user, 2026-12-16).
- What the deployed web app does (read from the beta JS bundle 2026-12-16 — VERIFY in the UI, do not assume): the option texts in the code are "Searchable PDF (OCR)" / "Original PDF" with descriptions; default `downloadSearchable=false` when no saved setting; the cover section seems to be hidden (ngIf) when Searchable is selected; a note "Your selection will be remembered for future downloads." Endpoints the app calls:
  - `GET /items/{id}/actions/download-file-name?use_ai_generated_filename=0|1` → `{with_cover_image, without_cover_image, has_searchable_pdf}`
  - `POST /items/{id}/actions/download` body `{include_cover_image, use_ai_generated_filename, searchable_pdf}` → PDF blob (Content-Disposition file name)
  - `GET /users/actions/settings-general` (remembered values); the save call is sent when a download completes — capture it.
- Pre-check done by the orchestrator (API, item S1 876637): searchable_pdf=true → 3 pages WITH text layer (ORCHIDVALE p2); searchable_pdf=false cover=0 → 3 pages no text; cover=1 → 4 pages (cover first); searchable_pdf=true + include_cover_image=true → identical to searchable (cover ignored). **Content-Disposition for the searchable file = `Envelope-876637.pdf` (no `_searchable`)** — confirm what file name the browser actually saves.
- Accounts (password = defaults.password; handles in environments/beta.json; never print passwords):
  - `qa12661_main` = qa.psm12661.main@softxpertdev.com — account 663525, acct no 329201, user 652265, alias 799100, mbx 25307 (Anaheim). Operator requests page: https://operatorbeta.postscanmail.com/mail/requests/329201
  - `qa12679_fresh` = qa.psm12679.fresh@softxpertdev.com — account 670074, acct no 341300, user 660359 (never opened the new dialog; ONLY the remembered-choice spec uses it).
  - `qa12679_close` = qa.psm12679.close@softxpertdev.com — account 670075, acct no 316585 (DISPOSABLE: closed with data deletion in TC-58 only).
  - `qa12661_hipaa` = qa.psm12661.hipaa@softxpertdev.com — account 663526, acct no 340714, mbx 26035 (HIPAA enabled by the user today; store 6 enable_hipaa_subscription = 1).
  - `qa12661_multi` = qa.psm12661.multi@softxpertdev.com — account 663527, acct no 291841, Anaheim 90371 + Albuquerque 66 (Albuquerque operators broken since the DB refresh → no Albuquerque item).
  - Operator `operator_admin` = anaheim-admin@ (store Anaheim, site 101). Manager `manager_super_admin` = helmy (admin). Developer Dashboard: only the spec that says so may touch it.
- Items (all scanned 2026-12-16 by anaheim-admin@, OCR status 2, `has_searchable_pdf = true` unless noted). Account qa12661_main:

| Handle | Mail ID | item id | Content (viewer order) | Notes |
|---|---|---|---|---|
| S1 | 876637 | 6519566 | envelope image (cover) + PDF 3 p | ORCHIDVALE p2 |
| PH | 876678 | 6519616 | PDF 8 p | REDCOMET p1–p7 |
| AR | 876679 | 6519617 | PDF 3 p Arabic | Arabic OCR garbled = known PSM-12833 |
| IMG | 876680 | 6519618 | JPG | GREENLANTERN |
| MX | 876681 | 6519619 | PDF 4 p (COPPERFIELD) + blank PDF 2 p | blank file: OCR done, 0 text pages |
| NF | 876682 | 6519620 | blank PDF 2 p only | OCR done, NO text — but `has_searchable_pdf = true` (check vs AC-2.2) |
| M2 | 876683 | 6519621 | PDF 3 p (plain) + PDF 5 p (SILVERMAPLE) | |
| RS | 876684 | 6519622 | PDF 3 p (OLDWILLOW p1, WILLOWBROOK p2) | rescan file RS_new_4p.pdf |
| R2 | 876685 | 6519623 | PDF 3 p KESTRELPOINT + PDF 3 p MOSSRIDGE | rescan file RS2_rescan_1p.pdf replaces PDF 2 |
| SA | 876686 | 6519624 | PDF 5 p LIMESTONE | Scan Archive (discarded, copy kept) |
| FD | 876687 | 6519625 | PDF 6 p PINECREST | My Folders → QA-12661 |
| TR | 876688 | 6519626 | PDF 4 p FROSTLINE | Inbox; move to Trash in TC-40 |
| DD | 876689 | 6519627 | PDF 2 p STONEBRIDGE | Discard + delete digital copy in TC-58 |
| LG | 876690 | 6519628 | PDF 100 p | at the 100-page OCR limit, but OCR'd (100 pages) — known PSM-12832? |
| S2 | 876691 | 6519629 | PDF 2 p Tidewater | spare / bulk |
| PN | 876638 | 6519567 | Open & Scan requested, NOT scanned | scan during TC-27 |
| OFF | 876639 | 6519568 | Open & Scan requested, NOT scanned | scan during TC-29 (switch Off) |
| NX | 876504 (+876505…876525) | 6515522… | scanned 15-Dec before the deploy | `has_searchable_pdf = false` → "item without a searchable version" |

  Other accounts: FR1 876692 / 6519630 (qa12679_fresh, IRONWOOD 2 p); CL 876693 / 6519631 (qa12679_close, AMBERGATE 3 p); HP 876694 / 6519632 (qa12661_hipaa, HELIOSTAT 2 p); AN 876695 / 6519633 (qa12661_multi Anaheim, ANAHEIMOAK 2 p).
- Test files: `releases/R95/R95 S1/PSM-12661 - Mailbox - Open Mail Content on the Matching Page/02_Test-Cases/test-files/` (original sources, image-only PDFs) and `releases/R95/R95 S1/PSM-12679 - Download Scanned Mail PDFs with Searchable Text/02_Test-Cases/test-files/`.
- Helpers (run from WORKING_DIR, absolute paths; never print tokens):
  - API download: `node tools/psm12679_dl.js <email> <itemId> <searchable 1|0|-> <cover 1|0|-> <outFile> [none|bad]` (prints status, Content-Disposition, bytes; uuid in the body on errors).
  - PDF check: `PYPDF_PATH=C:/Users/abdel/AppData/Local/Temp/claude/s/403192428315/scratchpad/py python -I tools/pdf_text.py <file.pdf>` (pages, sizes, text per page; "<no text>" = no text layer).
  - Generic API: `MSYS_NO_PATHCONV=1 node tools/psm_op.js user:<email> <METHOD> <path> '<json>'` (customer) or `node tools/psm_op.js <operatorEmail> …`.
  - Operator scan: `PW_CHANNEL=msedge node tools/psm_scan.js <acctNo> <MailID> <file1>[,<file2>] <shotDir>` (completes an Open & Scan request; prints `complete-scan … 200`).
  - Read-only DB: `MSYS_NO_PATHCONV=1 node tools/pma.js "SELECT …"` — SELECT only (tables item_content_ocr: item_id, processing_status_id 2 = done; item_content_ocr_page: item_content_ocr_id, page_number, ocr_text).
  - Browser downloads: record the file name the browser saves (playwright download event) — the file name is an expected result.
- URLs: Mailbox https://appbeta.postscanmail.com/login → /mail/inbox; Operator https://operatorbeta.postscanmail.com/; Manager https://managerbeta.postscanmail.com/. After login close the 2FA recommendation (Cancel) and "Share Your Feedback" (X) popups. Beta is slow (pages up to 60 s): wait, retry once = infra. Mailbox: tick the row checkbox → "Digital & Scan Settings ▾" → "Download" opens the dialog (clicking the barcode opens the inline preview).
- Every console error / failed network call is a defect, except known noise: 404 on item images, store logo/favicon, Zoho, HelpScout Beacon, WebSocket on logout. Screenshot every scenario (pass and fail). Record request/response + `errors[].uuid` + UTC time for every failure.
- Destructive actions are approved only for the items/accounts your spec names. Never touch other accounts, team accounts (mona/nada/Rafik), or another spec's items.
- Verdict per TC: PASS / FAIL (defect, with evidence) / BLOCKED (reason). When an observation conflicts with a PO answer but might be intended, mark QUESTION with what you observed. Known bugs: PSM-12832 (page/size limit not applied on the first Open & Scan), PSM-12833 (Arabic OCR garbled) — reference them, don't re-file.

## RE-RUN 2026-12-22 — overrides (these WIN over everything above)
- This is a re-run of execu_2026-12-16_15-13-07 (report: `releases/R95/R95 S1/PSM-12679 - Download Scanned Mail PDFs with Searchable Text/04_Execution/execu_2026-12-16_15-13-07/report.md`). For each TC also state "same as 12-16 / changed" in one phrase. Draft defects from 12-16 (not filed): D80 no "_searchable" suffix, D81 searchable page redrawn (visible Foxit text), D82 Arabic wiped/garbled on the page, D83 searchable offered for item without text, D84 labels follow Figma not story, D85 cover section hidden instead of disabled. If one still reproduces, report it under the SAME D-number (retest result), with fresh evidence; if it no longer reproduces, say "D8x fixed".
- Consumed 12-16 items are NOT reused. Fresh items (IDs in `02_Test-Cases/PSM-12679_test-data.md`, section "Re-run data 2026-12-22"): PN2 (replaces PN), OFF2 (replaces OFF), RSB (replaces RS), R2B (replaces R2), TR2 (replaces TR), DD2 (replaces DD), BK (PDF + JPG + PDF in ONE Open & Scan), FR2 on new user qa.psm12679.fresh2@ (never used the dialog), CL2 on new disposable account qa.psm12679.close2@. Sub-user qa.psm12679.sub@softxpertdev.com (regular access user of account 663525) and Manager non-admin user qa.psm12679.support (role Support) are loginable with password 12345678 unless the data section says otherwise.
- User decisions 2026-12-22:
  - **Trash (TC-40):** an item that was opened & scanned and has content CAN be downloaded from Trash — the Download dialog is expected there (FAIL if missing).
  - **"Bulk / combined download" (AC-4.7, TC-36)** = a LARGE content PDF (LG) or PDF + images uploaded together in one Open & Scan (BK) — NOT a multi-item selection. "Download original" of these must be the unchanged original content (same files/pages as uploaded, no text layer, no "_searchable"). Record whether the searchable option is offered and what it contains; if offered, mark QUESTION vs AC-4.7 (not FAIL) with the evidence.
  - **Rescan (TC-35):** a content Rescan replaces all content — rescan R2B and check the NEW content: searchable version appears after OCR with the new text, old text (KESTRELPOINT/MOSSRIDGE) gone from both versions. PASS/FAIL on that (no per-PDF replace needed).
  - **Deleted digital copy (TC-58):** after Discard with "Delete Scanned Content(s)" is completed, the content must be PERMANENTLY deleted: both versions must fail to download (UI and API). Still downloadable = FAIL (defect), not a question.
- Scope: 59 cases. NOT run: TC-37, 38, 39 (historical, user decision) and TC-43 (mobile app, user decision) → report as "Not run (user)".
