# PSM-12679 execution – execu_2026-12-16_15-13-07

- **Story:** [PSM-12679](https://softxpert.atlassian.net/browse/PSM-12679) Download Scanned Mail PDFs with Searchable Text (In Progress; dev mostafa ahmed, PSM-12681 Done 15-Dec)
- **Environment:** beta — Mailbox https://appbeta.postscanmail.com (main.0d8c6f3e3f966271.js), API https://ml-api-beta.maillabs.com/api/v2
- **Mode:** parallel, 5 qa-executor sessions (dialog-ui, content, availability, roles, authz-api) + wave 2 (remembered) · login mode fresh · specs test/psm-12679/
- **Zephyr:** cycle PSM-R14 · **Online report:** https://claude.ai/artifact/NJE2LWF14kuw3ZRaWFGUVy
- **Result:** 38 Pass · 10 Fail · 3 Question · 12 Blocked / not run (of 63) · 6 defects drafted (D80–D85)

| TC | Zephyr | Result | Evidence / note |
|---|---|---|---|
| TC-01 | PSM-T39388 | Fail | Order OK ("1 PDF version" above "2 Cover image", Use Suggested Filename, preview, Download PDF / Cancel). Labels are Figma's "Searchable PDF (OCR)" / "Original PDF (not scanned)" and "Include mail item image" / "Scanned contents only" — PO (15-Dec) asked for the story labels "Download searchable PDF" / "Download original". D84. |
| TC-02 | PSM-T39389 | Fail | ui-check vs Figma "Pop up" 12864:117261 (parent of the linked button node): with Searchable selected the "2 Cover image" section is removed instead of greyed (≈40 %) with "Don't include" selected (D85); cover labels/descriptions and the note text differ; Figma's "Include AI Summary" is absent (asked in Jira 63015). |
| TC-03 | PSM-T39390 | Question | qa.psm12679.fresh@ (no saved choice, settings 0/1): "Original PDF (not scanned)" is preselected and Download PDF is enabled. Story note says no option selected at first; open PO question (Jira 63015) whether the button must stay disabled. |
| TC-04 | PSM-T39391 | Fail | Original + Include → Searchable: the whole cover section disappears (not in the DOM) instead of being shown disabled with "Don't include" selected. Include cannot be clicked only because it is hidden. D85. |
| TC-05 | PSM-T39392 | Pass | With Original, "Include mail item image" and "Scanned contents only" are both selectable and exclusive (labels differ from the story, see D84). |
| TC-06 | PSM-T39393 | Pass | Original + Include → Searchable → Original: cover section returns with Include selected (last choice kept). |
| TC-07 | PSM-T39394 | Pass | NX 876504 (scanned 15-Dec, has_searchable_pdf false): no PDF-version section, only cover options; download Envelope-876504.pdf, 3 pages, no text layer. |
| TC-08 | PSM-T39395 | Fail | S1 searchable: 3 pages with text layer, ORCHIDVALE on page 2 (correct content), but saved as Envelope-876637.pdf — no "_searchable" suffix (D80). |
| TC-09 | PSM-T39396 | Pass | Text layer verified by extraction (pdf_text.py, PyMuPDF search: ORCHIDVALE only on page 2). The browser PDF viewers cannot be driven headless and Acrobat is not installed: the select/copy-in-viewer part was not done by hand. |
| TC-10 | PSM-T39397 | Fail | PH 8 p: page count and sizes match, but the searchable file is Foxit "editable text" output: the text pixels are erased from the scan image and the words are drawn as VISIBLE text in FoxitSansOTF (131 Tj on S1 p2, no invisible render mode), so no page looks like the original. D81 (re-checked by the orchestrator). |
| TC-11 | PSM-T39398 | Pass | Original + Include → 4 pages (cover first); next searchable download → 3 pages, no cover; the POST sends no cover field for searchable. |
| TC-12 | PSM-T39399 | Pass | Original: 3 pages, no text; SHA256 de3a6bc3… identical for two downloads and equal to the uploaded S1_orchidvale_3p.pdf. |
| TC-13 | PSM-T39400 | Pass | Original + cover: 4 pages, page 1 = envelope image (595×842), no text, name Envelope-876637.pdf. |
| TC-14 | PSM-T39401 | Fail | Use Suggested Filename off: Original preview/saved name Envelope-876637.pdf (OK); Searchable preview and saved name also Envelope-876637.pdf, API Content-Disposition the same (13:31:45 UTC). Expected Envelope-876637_searchable.pdf. D80. |
| TC-15 | PSM-T39402 | Blocked | "Use Suggested Filename" cannot be turned on: greyed with the toast "We couldn't generate the suggested filename…"; download-file-name?use_ai_generated_filename=1 → is_ai_generated_file_name_failed=true for S1, PH, MX, M2 (no AI results for QA items). |
| TC-16 | PSM-T39403 | Pass | GET /items/6519566 identical before/after both downloads (read state, folder, marks, last operation); original still byte-identical to the source. |
| TC-17 | PSM-T39404 | Fail | AR searchable: the Arabic line "مستند اختبار البحث الضوئي" is erased from the page image and drawn as visible garbage "jjphll <'tyll jUlkl tVhoA" (OCR garbling = known PSM-12833, but here the PDF content itself is destroyed). D82. |
| TC-18 | PSM-T39405 | Pass | IMG (JPG): searchable offered; 1 page, GREENLANTERN in the text layer (name without suffix, D80). |
| TC-19 | PSM-T39406 | Pass | settings-general 0→1 after S1 searchable, PH dialog preselects Searchable; 1→0 after PH original; after logout/login S1 preselects Original. The choice is saved by the download POST itself (no separate call). |
| TC-20 | PSM-T39407 | Pass | Remembered Original: select Searchable, Cancel → no POST, settings stay 0, reopen preselects Original. |
| TC-21 | PSM-T39408 | Blocked | Needs a second user in the same account: access user qa.psm12679.sub@ was created (POST /accounts/663525/access-users 200) but stays inactive (invite pending; login 404 User not found). |
| TC-22 | PSM-T39409 | Pass | Remembered Searchable (1): NX dialog has no version choice, original downloaded (body without searchable_pdf), settings stay 1, S1 still preselects Searchable. |
| TC-23 | PSM-T39410 | Pass | Second isolated browser, same user: S1 preselects Searchable → the choice is stored on the server (settings-general), not in the browser. |
| TC-24 | PSM-T39411 | Pass | Same browser storage: qa.psm12679.fresh@ (own value 0) gets Original on FR1, not main's Searchable; multi gets its own value. |
| TC-25 | PSM-T39412 | Pass | MX (COPPERFIELD 4 p + blank 2 p): version choice offered; one file, 6 pages, pages 1–4 searchable (COPPERFIELD p3), pages 5–6 original. (Original of a multi-file item downloads as Envelope-876681.zip — existing behaviour.) |
| TC-26 | PSM-T39413 | Fail | NF (blank 2 p): OCR done with 0 text pages, yet has_searchable_pdf=true and the dialog offers Searchable; its "searchable" file has no text layer (118,795 B vs 551 B original). AC-2.2 says hide the option without extracted text. D83. A Foxit-failed file could not be made (encrypted PDFs rejected at upload: "Pdf info error"). |
| TC-27 | PSM-T39414 | Pass | PN scanned 13:16:57 → has_searchable_pdf false at 13:16:58, true at 13:17:02 (OCR ≈4 s); the pending window is too short for the UI, verified by API. |
| TC-28 | PSM-T39415 | Pass | Developer Dashboard "Toggle Content OCR" → "Content OCR — New scans & rescans" OFF at 14:25:44 UTC: S1 still offers Searchable, file has the text layer. |
| TC-29 | PSM-T39416 | Pass | OFF 876639 scanned with the switch Off (14:26:50): no OCR row, has_searchable_pdf false after 2+ min, dialog shows only original. Switch back ON 14:30:13 UTC (verified). |
| TC-30 | PSM-T39418 | Pass | item_content_ocr rows/updated_at for S1 and NF unchanged after downloads; no AI summary request. |
| TC-31 | PSM-T39419 | Fail | LG (100 pages, at the exclusion limit) was OCR'd and offers a searchable version (8 MB, text layer). Known bug PSM-12832 (limits not applied on the first Open & Scan) — not re-filed. |
| TC-32 | PSM-T39420 | Pass | M2 (3 p + 5 p): one 8-page searchable file in viewer order, SILVERMAPLE on page 7, no foreign pages. |
| TC-33 | PSM-T39421 | Pass | RS content Rescan (complete-rescan 13:31:02): the new file's OCR finished 13:31:14; the searchable download now has only the new 4 pages (OLDWILLOW gone). Before the operator upload the old searchable was still offered (rescan pending). The no-searchable pending window lasted <12 s. |
| TC-34 | PSM-T39422 | Pass | RS searchable after OCR: 4 pages, WILLOWBROOK p4, no OLDWILLOW. |
| TC-35 | PSM-T39423 | Blocked | Not supported: Rescan offers only Envelope / Content and replaces ALL content (R2 became the 1-page rescan file; KESTRELPOINT and MOSSRIDGE gone). Per-PDF replacement does not exist. |
| TC-36 | PSM-T39424 | Blocked | No bulk download in the Mailbox: 3 items → Download shows "Action Not Allowed: This action can only be performed on one mail item at a time." (Manager has an account-level images zip, see TC-44.) |
| TC-37 | PSM-T39425 | Blocked | Not run — historical items are out of scope for PSM-12679 (user decision 2026-12-16). |
| TC-38 | PSM-T39426 | Blocked | Not run — historical items are out of scope for PSM-12679 (user decision 2026-12-16). |
| TC-39 | PSM-T39427 | Blocked | Not run — historical items are out of scope for PSM-12679 (user decision 2026-12-16). |
| TC-40 | PSM-T39428 | Question | Same dialog from Inbox, All Mail Items, Scan Archive (SA), My Folders → QA-12661 (FD) and the preview download icon. Trash has no Download / Digital & Scan Settings at all (only Summarize Mail, Cancel Request) — question whether Trash is expected. TR was discarded (copy kept) to reach Trash. |
| TC-41 | PSM-T39429 | Pass | 1366, 1024, 768 px: dialog 577 px, no overlap or horizontal scroll. |
| TC-42 | PSM-T39430 | Fail | 390×844: dialog 374 px, usable; the searchable download is saved as Envelope-876637.pdf (D80). |
| TC-43 | PSM-T39431 | Blocked | Skipped by the user (BrowserStack minutes). |
| TC-44 | PSM-T39432 | Pass | Manager has no per-item download and no searchable option: Support → Download Account Mail Items returns 329201_Images.zip (page JPEGs, no PDFs, no text). TC wording (item PDF) to be updated. |
| TC-45 | PSM-T39433 | Pass | "Scan Complete" emails attach only the envelope JPEG (no PDF), so nothing searchable is sent. TC premise (PDF attachment) does not match beta — wording to be updated. |
| TC-46 | PSM-T39434 | Pass | "Email PDF Copy" of S1: attachment Envelope-876637.pdf, 4 pages, no text layer (original). |
| TC-47 | PSM-T39435 | Pass | Viewer unchanged; Envelope Rescan request + cancel OK; Specific Sender automation rule created and deleted. (Rule triggering on a new item not run.) |
| TC-48 | PSM-T39436 | Blocked | Manager user qa.psm12679.support (role Support, id 19742) created, but Add User has no password field and the reset mail never arrived → cannot log in. HIPAA state of 663526 recorded. |
| TC-49 | PSM-T39437 | Pass | helmy (admin) remote session on the HIPAA customer: HP offers Searchable; 2-page file with HELIOSTAT (name without suffix, D80). |
| TC-50 | PSM-T39438 | Pass | Operator anaheim-admin@ remote session on multi: AN offers Searchable and downloads (ANAHEIMOAK). Other-store (Albuquerque) half not possible on beta. |
| TC-51 | PSM-T39439 | Blocked | No non-admin Manager session (see TC-48). |
| TC-52 | PSM-T39440 | Blocked | Sub-user qa.psm12679.sub@ created but inactive (invite pending); no item to deny. |
| TC-53 | PSM-T39441 | Pass | POST /items/6519566/actions/download searchable → 200 PDF with text; original → 200 without text; GET → 405. |
| TC-54 | PSM-T39442 | Pass | main token on other accounts' items 6519632 / 6519633 → 403 code 15 "Unauthorized access" (uuid 9bba8770-f952-11f1-87a4-05177193f732 …), no PDF. |
| TC-55 | PSM-T39443 | Pass | NX searchable → 400 code 221 "Content not found." (uuid a02588f0-f952-11f1-b606-11271c05a230); searchable_pdf "abc"/null/2 → 422 "must be true or false"; no OCR row created. |
| TC-56 | PSM-T39444 | Pass | searchable + include_cover_image true → 3 pages, cover ignored; original + cover → 4 pages. |
| TC-57 | PSM-T39445 | Pass | Replaying the pre-rescan searchable request after the rescan returns only the new 4-page content (OLDWILLOW absent). No per-version URL exists. |
| TC-58 | PSM-T39446 | Question | Closed account (customer close, no data-deletion option exists anywhere): old token → 403, new login → 404 User not found — OK. But DD discarded WITH "Delete Scanned Content(s)" (complete-recycle 200, scans_trash_date set) still downloads both versions (200) 7+ min later; an item deleted the same way on 15-Dec (876514) also still downloads. Affects the original too → likely existing behaviour; to compare on prestage. |
| TC-59 | PSM-T39447 | Blocked | Admin part PASS (admin remote token: searchable 200, original 200). Non-admin part needs the non-admin Manager session (TC-48). |
| TC-60 | PSM-T39448 | Pass | Per-user settings records (587860/587862/587940) with different values; settings endpoint takes no user id (PUT/POST 405); main cannot download fresh's item (403). Same-account half blocked with TC-21. |
| TC-61 | PSM-T39449 | Pass | No token → 401 "User not authenticated". Malformed / logged-out token → 404 code 12 "Invalid token" — accepted platform behaviour (tester, PSM-12561/12088). No file returned. |
| TC-62 | PSM-T39450 | Pass | Logout in a second tab sends the dialog tab to /login at once; no download, no API call. |
| TC-63 | PSM-T39451 | Pass | Download is a Bearer-token POST returning the PDF; no GET/signed link (GET 405); without token 401. |

## Questions
- **Q1 — No version preselected at first (TC-03):** The app preselects Original with Download enabled for a user with no saved choice; the story note says nothing is selected at first. Asked in Jira 63015 (button disabled?).
- **Q2 — Download from Trash (TC-40):** Trash offers no Download / Digital & Scan Settings at all. Is Trash expected to offer the dialog, or drop it from TC-40?
- **Q3 — Bulk download (TC-36):** The Mailbox has no bulk download (single item only); Manager has an account-level images zip. Retarget or remove TC-36 / AC-4.7?
- **Q4 — Per-PDF content rescan (TC-35):** Rescan always replaces all content; replacing one PDF of several does not exist. Remove TC-35 / AC-4.6?
- **Q5 — Deleted digital copy still downloadable (TC-58):** After Discard with "Delete Scanned Content(s)" completed, both versions still download (200); an item deleted on 15-Dec too. It affects the original as well — compare on prestage before treating it as a PSM-12679 bug?
- **Q6 — Include AI Summary (Figma):** Figma's dialog has "Include AI Summary"; the app does not. Asked in Jira 63015.

## Notes
- **Data:** Beta DB was refreshed ~12-10: all data was rebuilt on 12-16 (21 new scans on qa.psm12661.main@, .hipaa@, .multi@ and new qa.psm12679.fresh@ / .close@). Items scanned before the deploy (15-Dec) have no searchable version. List: 02_Test-Cases/PSM-12679_test-data.md.
- **Remembered choice:** Stored on the server per user (GET /users/actions/settings-general → download_searchable_pdf, include_cover_image_in_pdf) and saved by the download POST itself; answers the open developer question.
- **Developer Dashboard:** "Toggle Content OCR" → "Content OCR — New scans & rescans" OFF 14:25:44 UTC, back ON 14:30:13 UTC (verified), approved by the user for this run.
- **Not run:** TC-37..39 historical (out of scope, user); TC-43 mobile app (skipped, user).
- **Leftovers on beta:** Manager user qa.psm12679.support (Support role, cannot log in); inactive access user qa.psm12679.sub@ on account 663525; account qa.psm12679.close@ (670075) closed; TR 876688 discard pending; DD 876689 discarded with delete.
- **Known bugs referenced:** PSM-12832 (100-page limit not applied on the first Open & Scan, TC-31), PSM-12833 (Arabic OCR garbled).
- **Suggested filename:** The AI suggested filename fails for every QA item ("We couldn't generate the suggested filename…"), so TC-15 is blocked.

Run record: [run-summary.json](run-summary.json) · Bugs: [bugs/bug-list.md](bugs/bug-list.md)
