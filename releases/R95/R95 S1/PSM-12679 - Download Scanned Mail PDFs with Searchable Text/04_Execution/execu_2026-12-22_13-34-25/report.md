# PSM-12679 execution – execu_2026-12-22_13-34-25 (re-run)

- **Story:** [PSM-12679](https://softxpert.atlassian.net/browse/PSM-12679) Download Scanned Mail PDFs with Searchable Text (Ready for Testing; dev mostafa ahmed, PSM-12681)
- **Environment:** beta — Mailbox https://appbeta.postscanmail.com (main-2XHDIUES.js), API https://ml-api-beta.maillabs.com/api/v2
- **Mode:** parallel qa-executors (dialog-ui, content, availability-rescan, roles-regression, authz-api) → beta rate-limit block 12:54–13:45 UTC → leftovers + remembered-switch run one at a time · login mode fresh · specs test/psm-12679/
- **Previous run:** execu_2026-12-16_15-13-07 · **Zephyr:** cycle PSM-R14 · **Online report:** https://claude.ai/artifact/NJE2LWF14kuw3ZRaWFGUVy
- **Result:** 54 Pass · 3 Fail · 1 Question · 2 Blocked · 3 Not run by the user (of 63) · open defects D81, D82 (retests); D80, D84, D85 closed, D83 fixed

| TC | Zephyr | Result | Evidence / note |
|---|---|---|---|
| TC-01 | PSM-T39388 | Pass | Order OK ("1 PDF version" above "2 Cover image", Use Suggested Filename, preview, Download PDF / Cancel; Cancel sends nothing). Labels "Searchable PDF (OCR)" / "Original PDF (not scanned)" and "Include mail item image" / "Scanned contents only" — built design accepted by the user 22-Dec (D84 closed). |
| TC-02 | PSM-T39389 | Pass | Figma API returned 429, so no automated comparison; the user accepted the built dialog design on 22-Dec (D84/D85 closed) → Pass by decision. |
| TC-03 | PSM-T39390 | Pass | qa.psm12679.fresh2@ (never used the dialog): "Original PDF (not scanned)" preselected and Download PDF enabled; download saved Envelope-876757.pdf. Original preselected accepted by the user 22-Dec. |
| TC-04 | PSM-T39391 | Pass | Original + Include → Searchable: the "2 Cover image" section is hidden (not greyed) — built design accepted by the user 22-Dec (D85 closed). |
| TC-05 | PSM-T39392 | Pass | With Original the two cover options are enabled and mutually exclusive; Cancel downloads nothing. |
| TC-06 | PSM-T39393 | Pass | Original + Include → Searchable → Original: cover section returns with Include selected. |
| TC-07 | PSM-T39394 | Pass | NX 876504 (has_searchable_pdf false): no version section; download body without searchable_pdf → Envelope-876504.pdf, 3 pages, no text layer. |
| TC-08 | PSM-T39395 | Pass | S1 searchable: 3 pages, text layer, ORCHIDVALE only on p2, saved as Envelope-876637-searchable.pdf (hyphen suffix accepted by the user 12-22 → D80 closed). Page redraw tracked in D81 (TC-10). |
| TC-09 | PSM-T39396 | Pass | Text layer verified by extraction (PyMuPDF: ORCHIDVALE on p2, text in reading order). Viewer Ctrl+F/copy not done by hand (headless, no Acrobat) — same as 12-16. |
| TC-10 | PSM-T39397 | Fail | PH 8 p: page count/sizes match, but every searchable page is redrawn: visible FoxitSansOTF text (131 Tj, no invisible render mode) over an image with the text erased; ~21,000 px differ per page at 100 dpi. JPG item page also rescaled 955×1236 → 600×845. D81 (same as 12-16). |
| TC-11 | PSM-T39398 | Pass | Original + Include → 4 pages (cover first); next searchable download → 3 pages, no cover. |
| TC-12 | PSM-T39399 | Pass | Original: 3 pages, no text; SHA256 de3a6bc3…7547 identical for UI, 2 API downloads and the uploaded S1_orchidvale_3p.pdf. |
| TC-13 | PSM-T39400 | Pass | Original + cover: 4 pages, p1 = envelope image 595×842, no text, Envelope-876637.pdf. |
| TC-14 | PSM-T39401 | Pass | Original preview/saved name Envelope-876637.pdf; Searchable preview, saved name and API Content-Disposition Envelope-876637-searchable.pdf (hyphen accepted, D80 closed). |
| TC-15 | PSM-T39402 | Blocked | "Use Suggested Filename" cannot be turned on for QA items: download-file-name?use_ai_generated_filename=1 → is_ai_generated_file_name_failed true. The tester runs this case manually (user 22-Dec). |
| TC-16 | PSM-T39403 | Pass | GET /items/6519566 byte-identical before/after extra searchable + original downloads. |
| TC-17 | PSM-T39404 | Fail | AR searchable: the Arabic line on p2 is erased from the page image and drawn as visible garbage "jjphll <'tyll jUlkl tVhoA"; search for "اختبار" finds 0. D82 (same as 12-16; OCR garbling itself = known PSM-12833). |
| TC-18 | PSM-T39405 | Pass | IMG (JPG): searchable offered; 1 page, GREENLANTERN in the text layer, looks like the JPG (page rescaled — see D81). |
| TC-19 | PSM-T39406 | Pass | settings-general 0→1 after S1 searchable; PH preselects Searchable; 1→0 after PH original; after relogin S1 preselects Original. |
| TC-20 | PSM-T39407 | Pass | Remembered Original: pick Searchable, Cancel → no POST, settings stay 0, reopen preselects Original. |
| TC-21 | PSM-T39408 | Pass | Existing account tj@ (no. 22850) + regular sub-user mollylgreene@ (found in the DB). KP3 876760 (tj) / MR3 876761 (molly) prepared + scanned. tj chose Searchable, molly Original; after logout/login tj → Searchable preselected (download_searchable_pdf 1), molly → Original (0). First attempt 16:42 was cut by a beta nginx 500 outage (~16:46–16:50) — per-user result was the same before it. |
| TC-22 | PSM-T39409 | Pass | Remembered Searchable: NX dialog has no version choice; only request = download POST without searchable_pdf; settings stay 0/1 and S1 still preselects Searchable. (The 12:52Z flip seen by spec 01 did not reproduce.) |
| TC-23 | PSM-T39410 | Pass | Second isolated browser, same user: S1 preselects Searchable → stored on the server. |
| TC-24 | PSM-T39411 | Pass | Same browser storage, user B qa.psm12661.multi@: AN preselection = multi's own settings value (1). Weaker than 12-16 (both users had 1). |
| TC-25 | PSM-T39412 | Pass | MX (4 p COPPERFIELD + blank 2 p): one 6-page searchable file Envelope-876681-searchable.pdf, p1–4 searchable (COPPERFIELD p3), p5–6 original. |
| TC-26 | PSM-T39413 | Pass | NF (blank 2 p, OCR 0 text pages): has_searchable_pdf now false, dialog shows no version section; forced API searchable → 400 code 221 (uuid b54ad5e0-fe05-11f1-ab7c-4bfc81b64a4f). D83 FIXED. |
| TC-27 | PSM-T39414 | Pass | PN2 scanned 12:47:59; has_searchable_pdf false until 12:48:00, true at 12:48:03 (OCR ≈4 s) — verified by API (UI window too short). |
| TC-28 | PSM-T39415 | Pass | "Content OCR — New scans & rescans" OFF 14:32:55 UTC: S1 still offers Searchable; downloaded file has the text layer (ORCHIDVALE p2). |
| TC-29 | PSM-T39416 | Pass | OFF2 scanned with the switch Off (14:33:40): has_searchable_pdf false after 3+ min, dialog only original (Envelope-876751.pdf). Switch back ON 14:37:22 UTC (verified). |
| TC-30 | PSM-T39418 | Pass | item_content_ocr COUNT/MAX(updated_at) for S1 and NF unchanged after downloads; no AI summary request. |
| TC-31 | PSM-T39419 | Fail | LG (100 pages) OCR'd: searchable offered and preselected (100 p, 8 MB, text layer); original 100 p unchanged. Known PSM-12832 (not re-filed). |
| TC-32 | PSM-T39420 | Pass | M2 (3 p + 5 p): one 8-page searchable file in viewer order, SILVERMAPLE on p7, no foreign pages. |
| TC-33 | PSM-T39421 | Pass | RSB content Rescan (POST /items/actions/rescan 200 13:47; complete-rescan 200 13:49:52): old OCR row removed, new 4-page row; original = new 4 pages; OCR ready in ~5 s. |
| TC-34 | PSM-T39422 | Pass | RSB searchable after OCR: 4 pages, WILLOWBROOK p4, no OLDWILLOW. |
| TC-35 | PSM-T39423 | Pass | Rescan replaces all content (user rule 12-22): R2B rescanned with RS2_rescan_1p.pdf → searchable and original 1 page, KESTRELPOINT/MOSSRIDGE gone from both. |
| TC-36 | PSM-T39424 | Question | Per user 12-22 ("bulk" = large PDF or PDF+images in one Open & Scan): BK original = zip of the 3 uploaded files unchanged (PDFs byte-identical, no text; JPEG re-encoded), LG original 100 p unchanged. But "Searchable PDF (OCR)" is offered for both (BK → one 9-page searchable file) — question vs AC-4.7 "bulk or combined download keeps using original PDFs". |
| TC-37 | PSM-T39425 | Not run (user) | Not run — historical items out of scope for PSM-12679 (user decision 2026-12-16). |
| TC-38 | PSM-T39426 | Not run (user) | Not run — historical items out of scope for PSM-12679 (user decision 2026-12-16). |
| TC-39 | PSM-T39427 | Not run (user) | Not run — historical items out of scope for PSM-12679 (user decision 2026-12-16). |
| TC-40 | PSM-T39428 | Pass | Same dialog from Inbox, All Mail Items, Scan Archive, My Folders, the inline viewer and Trash: TR2 (discarded, copy kept) opened in Trash → viewer Download → searchable Envelope-876754-searchable.pdf (FROSTLINE p4). Note: the Trash row toolbar itself has no Download. |
| TC-41 | PSM-T39429 | Pass | 1366 / 1024 / 768 px: no overlap, cut text or horizontal scroll. |
| TC-42 | PSM-T39430 | Pass | 390×844: usable, no horizontal scroll; searchable saved Envelope-876637-searchable.pdf (3 p, ORCHIDVALE p2). |
| TC-43 | PSM-T39431 | Blocked | BrowserStack session could not start: the BrowserStack keys are not in .env on this PC (hub 401 "Invalid username or password"); 0 minutes used. User asked to run it 22-Dec — re-run once the keys are added. |
| TC-44 | PSM-T39432 | Pass | Manager has no per-item download and no searchable option: Download Account Mail Items → 329201_Images.zip (292 JPEGs, no PDFs). |
| TC-45 | PSM-T39433 | Pass | "Scan Complete" emails of 22-Dec (876752–876756) have no attachments, only the inline cover preview — nothing searchable sent. |
| TC-46 | PSM-T39434 | Pass | "Email Scanned Document" of S1 (POST /items/6519566/actions/email 200): attachment Envelope-876637.pdf, 4 pages, no text layer (original). |
| TC-47 | PSM-T39435 | Pass | Viewer and Envelope Rescan request + cancel unchanged. Add Automation has no "Automation Operation" section on beta AND prestage → existing behaviour (prestage rule), not a PSM-12679 regression. |
| TC-48 | PSM-T39436 | Pass | Support (non-admin) Manager remote login on the HIPAA customer: download-file-name has_searchable_pdf false, searchable POST 403 code 15 (uuid 49ead520-fe06-11f1-b655-9b85e0484aa7); UI shows no Content tab/Download. (HIPAA Privacy had to be re-enabled by helmy.) |
| TC-49 | PSM-T39437 | Pass | helmy (admin) remote token on HP: has_searchable_pdf true; searchable 200 Envelope-876694-searchable.pdf; original 200. |
| TC-50 | PSM-T39438 | Pass | Operator anaheim-admin@ remote login on qa.psm12661.multi@: AN offers searchable, saved Envelope-876695-searchable.pdf (ANAHEIMOAK p2). Albuquerque half not possible on beta. |
| TC-51 | PSM-T39439 | Pass | Support (non-admin) remote token on non-HIPAA main: has_searchable_pdf true; searchable 200, original 200 (API). |
| TC-52 | PSM-T39440 | Pass | Regular sub-user mollylgreene@: KP3 876760 (owner tj@) not listed, search "No results"; with molly's token download searchable 403 (uuid 85006a60-fe27-11f1-883f-033d6c080f24), original 403 (8812ee90-fe27-11f1-b617-2f762d09c8e0), download-file-name 403, GET item 403. Control MR3: searchable 200 (text), original 200. |
| TC-53 | PSM-T39441 | Pass | POST /items/6519566/actions/download searchable → 200 with text layer; original → 200 without text; GET → 405. |
| TC-54 | PSM-T39442 | Pass | main token on other accounts' items 6519632 / 6519633 → 403 code 15 for both versions (uuid 9e896e30-fe05-11f1-88e6-6f89e8262dd0 …); download-file-name 403 too. |
| TC-55 | PSM-T39443 | Pass | NX searchable → 400 code 221 "Content not found." (uuid a0f09420-fe05-11f1-8840-39b106d46ac3); searchable_pdf "abc"/null/2 → 422 code 19; never 500. |
| TC-56 | PSM-T39444 | Pass | searchable + cover requested → 3 pages (cover ignored); original + cover → 4 pages. |
| TC-57 | PSM-T39445 | Pass | Replaying the pre-rescan searchable request returns only the new 4-page RSB content (OLDWILLOW absent). |
| TC-58 | PSM-T39446 | Pass | DD2: Discard + "Delete Scanned Content(s)" completed → item in Trash → "Deleted Scans" (Restore / Delete Permanently), still downloadable there (allowed per user 12-22); after "Delete Permanently" both versions 404 "Item not found" (uuids 24e1cd00-fe11-11f1-b886-2bab9b023dd9, 26d93aa0-…). CL2 account closed (no data-deletion option): old token 403 (uuid 737d6370-fe11-11f1-b678-0b790a1376b8), new login 404. |
| TC-59 | PSM-T39447 | Pass | Non-admin (Support) remote token on HIPAA HP: searchable 403 and original 403 too (uuids 49ead520-fe06-11f1-b655-9b85e0484aa7, 4a073040-fe06-11f1-b6fc-8b88c3d72b34); admin searchable 200. User 12-22: a non-admin Manager must not see any content of a HIPAA mailbox (no Content tab, no download of either version) → expected. |
| TC-60 | PSM-T39448 | Pass | Separate per-user settings records (587860 main 0/1, 587862 multi 1/1); settings endpoint PUT/POST 405; main → multi item 403 (uuid 6aa434b0-fe14-11f1-87f3-8fbace579f3a). Same-account half blocked with TC-21. |
| TC-61 | PSM-T39449 | Pass | No token → 401 code 32; bad / logged-out token → 404 code 12 "Invalid token" (accepted platform behaviour). |
| TC-62 | PSM-T39450 | Pass | Logout in a second tab, then Download PDF → no file, redirected to /login (toast "An error occurred while generating the PDF…" — generic message, minor). |
| TC-63 | PSM-T39451 | Pass | Download is a Bearer-token POST; GET → 405 (no shareable link); no token → 401. |

## Questions
- **Q1 — Searchable offered for "bulk" items (TC-36):** For a 100-page PDF (LG, Mail ID 876690) and for PDF + images uploaded in one Open & Scan (BK, Mail ID 876756), both on qa.psm12661.main@, the original download is unchanged (correct), but "Searchable PDF (OCR)" is also offered and builds one combined searchable file. AC-4.7 says bulk/combined downloads keep using originals — the tester is checking these items.

## Notes
- **Re-run:** Re-run of execu_2026-12-16_15-13-07 on the redeployed build (main-2XHDIUES.js). Fresh items for the consumed ones (PN2, OFF2, RSB, R2B, TR2, DD2, BK) and new accounts qa.psm12679.fresh2@ / .close2@ — 02_Test-Cases/PSM-12679_test-data.md "Re-run data 2026-12-22".
- **User decisions 22-Dec:** Hyphen "-searchable" accepted (D80 closed); Trash download expected for scanned items (works through the viewer); "bulk" = large PDF or PDF+images in one Open & Scan; rescan replaces all content; content is gone only after "Delete Permanently" (Deleted Scans may still download); TC-21/52 run on the existing account tj@ + sub-user mollylgreene@ (qa.psm12679.sub@ cannot log in); dialog design as built accepted (D84/D85 closed, TC-02 Pass), Original preselected accepted (TC-03); TC-15 run by the tester; TC-43 requested on BrowserStack; HIPAA non-admin Manager must not see any content (no Content tab, no original or searchable download).
- **Rate-limit block:** ml-api-beta answered 429 at 12:54 UTC and then timed out for this IP until ~13:45 UTC (user changed the IP). Blocked cases were re-run afterwards with one executor, ≥3 s between calls — no further 429.
- **Developer Dashboard:** "Content OCR — New scans & rescans" OFF 14:32:55 UTC, back ON 14:37:22 UTC (verified), approved by the user for this run.
- **HIPAA setting:** qa.psm12661.hipaa@ had lost "HIPAA Privacy Required" since 12-16; re-enabled by helmy for TC-48/59 and left on.
- **Not run:** TC-37..39 historical (out of scope, user).
- **Accounts fixed 22-Dec:** tj@ and mollylgreene@ had emails stored without a domain (login 404); emails set back to @softxpertdev.com and passwords reset to the default in Manager (customer 377). support@ still has no domain. Beta Mailbox web app returned nginx 500 ~16:46–16:50 UTC (outage, not filed).
- **Known bugs referenced:** PSM-12832 (100-page limit not applied, TC-31), PSM-12833 (Arabic OCR garbled).
- **Observations (not filed):** Opening the dialog always calls download-file-name?use_ai_generated_filename=1 and shows "We couldn't generate the suggested filename…" for QA items; logout-then-download shows a generic "An error occurred while generating the PDF" toast; Trash row toolbar has no Download (viewer has); reset / invite emails on beta link to reset-password-stage / -alpha hosts and land in Junk.
- **State left on beta:** RSB 4 p / R2B 1 p (rescanned); TR2 discard pending (copy kept); DD2 deleted permanently; qa.psm12679.close2@ closed; main remembered choice = Searchable; KP3 876760 / 6555555 (tj@) and MR3 876761 / 6555556 (mollylgreene@) scanned — tj@ remembered Searchable, molly Original.

Run record: [run-summary.json](run-summary.json) · Bugs: [bugs/bug-list.md](bugs/bug-list.md)
