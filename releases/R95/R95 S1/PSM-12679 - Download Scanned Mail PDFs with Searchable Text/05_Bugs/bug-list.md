# PSM-12679 – bug list (updated execu_2026-12-16_15-13-07)

| ID | Title | Severity | Jira | Status |
|---|---|---|---|---|
| D80 | [Mailbox][Download PDF] Searchable PDF is downloaded without the "_searchable" suffix — same file name as the original | Medium | — | Draft — not filed |
| D81 | [Mailbox][Download PDF] Searchable PDF does not keep the original appearance — scanned text is erased and redrawn as visible Foxit-font text | High | — | Draft — not filed |
| D82 | [Mailbox][Download PDF] Arabic text is wiped from the searchable PDF page and replaced by visible garbled text | High | — | Draft — not filed |
| D83 | [Mailbox][Download PDF] "Searchable PDF (OCR)" is offered for a mail item with no extracted text | Medium | — | Draft — not filed |
| D84 | [Mailbox][Download PDF] Dialog option labels follow Figma, not the story labels confirmed by the PO | Low | — | Draft — not filed |
| D85 | [Mailbox][Download PDF] Cover image section is hidden instead of disabled when "Searchable PDF (OCR)" is selected | Low | — | Draft — not filed |

## D80 – [Mailbox][Download PDF] Searchable PDF is downloaded without the "_searchable" suffix — same file name as the original

| Field | Value |
|---|---|
| Story | PSM-12679 (dev: mostafa ahmed — Development PSM-12681) |
| Jira | Draft — not filed |

**Title:** [Mailbox][Download PDF] Searchable PDF is downloaded without the "_searchable" suffix — same file name as the original

**Description:** PO answer (Jira comment 63007): the searchable file gets a "_searchable" suffix and the existing naming is kept otherwise. On beta the searchable download, the dialog's Filename preview and the API Content-Disposition all use the original name (Envelope-<Mail ID>.pdf), so the two versions cannot be told apart and the second download overwrites / duplicates the first in the browser's folder.

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login in Chrome.
2. Log in as qa.psm12661.main@softxpertdev.com; close the 2FA recommendation (Cancel) and the "Share Your Feedback" popup (X) if shown.
3. In Inbox tick the checkbox of the mail item with Mail ID 876637, then click "Digital & Scan Settings ▾" → "Download".
4. In the "Download PDF" dialog leave "Use Suggested Filename" unchecked and select "Searchable PDF (OCR)".
5. Read the "Filename preview".
6. Click "Download PDF" and check the saved file name.

**Expected Results:** Filename preview and saved file: Envelope-876637_searchable.pdf (the original stays Envelope-876637.pdf).

**Actual Results:** Filename preview "Envelope-876637.pdf"; the browser saves Envelope-876637.pdf; the file is the searchable one (text layer, ORCHIDVALE on page 2). Same for Mail IDs 876678, 876679, 876680, 876681, 876683, 876684, 876694 and via the API.

**Attachments:** `../04_Execution/execu_2026-12-16_15-13-07/browser-sessions/content-151307-f2a2/screenshots/tc08-s1-searchable-selected.png`, `../04_Execution/execu_2026-12-16_15-13-07/browser-sessions/content-151307-f2a2/screenshots/tc08-s1-searchable-after.png`, `../04_Execution/execu_2026-12-16_15-13-07/browser-sessions/content-151307-f2a2/logs/tc14-api-cd.log`

**Environments:** Beta — Mailbox https://appbeta.postscanmail.com (main.0d8c6f3e3f966271.js), API https://ml-api-beta.maillabs.com/api/v2, Edge (Playwright msedge channel), 2026-12-16

**Reproducibility:** Always (9/9 items, UI + API) · **Severity:** Medium · **Priority:** High

**Related Test Case(s) / Requirement(s):** TC-08 (PSM-T39395), TC-14 (PSM-T39401), TC-42 (PSM-T39429), TC-49 (PSM-T39436) — AC-1.6, AC-G06

**Technical Details:** POST https://ml-api-beta.maillabs.com/api/v2/items/6519566/actions/download body {"use_ai_generated_filename":false,"searchable_pdf":true} → 200, Content-Disposition: attachment; filename=Envelope-876637.pdf, 558112 B, 2026-12-16T13:31:45Z. No error uuid (200 response). GET /items/6519566/actions/download-file-name returns only with_cover_image / without_cover_image (no searchable name).

**Suggested Assignee / Caused By:** mostafa ahmed (assignee of PSM-12681 Development on the story) — to be confirmed by the tester.

## D81 – [Mailbox][Download PDF] Searchable PDF does not keep the original appearance — scanned text is erased and redrawn as visible Foxit-font text

| Field | Value |
|---|---|
| Story | PSM-12679 (dev: mostafa ahmed — Development PSM-12681) |
| Jira | Draft — not filed |

**Title:** [Mailbox][Download PDF] Searchable PDF does not keep the original appearance — scanned text is erased and redrawn as visible Foxit-font text

**Description:** AC-1.4: the searchable PDF must preserve the original document's appearance, images, page order and quality (an invisible text layer over the scan). The downloaded searchable file is Foxit "editable text" output: on each page the text pixels are removed from the scan image and the recognised words are drawn as visible text in FoxitSansOTF / FoxitSansOTF-Bold with per-word scaling and offsets, so lines look different from the scan and every OCR mistake becomes visible on the page.

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login in Chrome.
2. Log in as qa.psm12661.main@softxpertdev.com; close the 2FA recommendation (Cancel) and the "Share Your Feedback" popup (X) if shown.
3. In Inbox tick the checkbox of the mail item with Mail ID 876637, then click "Digital & Scan Settings ▾" → "Download".
4. Select "Original PDF (not scanned)" and click "Download PDF" (save it).
5. Open the dialog again for 876637, select "Searchable PDF (OCR)" and click "Download PDF".
6. Open both files side by side at 200 % zoom on page 2 and compare the text lines.

**Expected Results:** Page 2 of the searchable file looks exactly like page 2 of the original (same image); the recognised text is an invisible layer used only for search/select/copy.

**Actual Results:** The searchable page shows re-typeset text in another font (jittery line spacing, different letter shapes); the underlying page image has white blocks where the text was. Page 2 contains 131 visible text-show operators in FoxitSansOTF and no invisible render mode (checked by the orchestrator on its own download). Same on item 876678 (8/8 pages differ).

**Attachments:** `../04_Execution/execu_2026-12-16_15-13-07/browser-sessions/content-151307-f2a2/screenshots/s1-zoom-orig-p2.png`, `../04_Execution/execu_2026-12-16_15-13-07/browser-sessions/content-151307-f2a2/screenshots/s1-zoom-srch-p2.png`, `../04_Execution/execu_2026-12-16_15-13-07/browser-sessions/content-151307-f2a2/screenshots/s1-srch-p2-image-xref20.png`, `../04_Execution/execu_2026-12-16_15-13-07/browser-sessions/content-151307-f2a2/logs/files/s1_srch.pdf`, `../04_Execution/execu_2026-12-16_15-13-07/browser-sessions/content-151307-f2a2/logs/files/s1_orig_a.pdf`

**Environments:** Beta — Mailbox https://appbeta.postscanmail.com (main.0d8c6f3e3f966271.js), API https://ml-api-beta.maillabs.com/api/v2, Edge (Playwright msedge channel), 2026-12-16

**Reproducibility:** Always (S1 3/3 pages, PH 8/8 pages) · **Severity:** High · **Priority:** High

**Related Test Case(s) / Requirement(s):** TC-10 (PSM-T39397), TC-08 — AC-1.4, AC-G01

**Technical Details:** POST /api/v2/items/6519566/actions/download {"use_ai_generated_filename":false,"searchable_pdf":true} → 200 (no error uuid; content defect), 2026-12-16 ~13:20 UTC. Searchable p2: fonts /FoxitSansOTF, /FoxitSansOTF-Bold, 131 Tj, no "3 Tr"; replaced image xref 20 vs original xref 8. Foxit should be asked for "searchable image" (invisible text) output instead of editable text.

**Suggested Assignee / Caused By:** mostafa ahmed (assignee of PSM-12681 Development on the story) — to be confirmed by the tester.

## D82 – [Mailbox][Download PDF] Arabic text is wiped from the searchable PDF page and replaced by visible garbled text

| Field | Value |
|---|---|
| Story | PSM-12679 (dev: mostafa ahmed — Development PSM-12681) |
| Jira | Draft — not filed |

**Title:** [Mailbox][Download PDF] Arabic text is wiped from the searchable PDF page and replaced by visible garbled text

**Description:** Consequence of D81 on non-Latin content: for Arabic pages the original Arabic text is erased from the page image and the garbled OCR result is drawn in its place, so the customer's document content is lost in the searchable version (PSM-12833 covers only the garbled search text, not the PDF content).

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login in Chrome.
2. Log in as qa.psm12661.main@softxpertdev.com; close the 2FA recommendation (Cancel) and the "Share Your Feedback" popup (X) if shown.
3. In Inbox tick the checkbox of the mail item with Mail ID 876679, then click "Digital & Scan Settings ▾" → "Download".
4. Select "Searchable PDF (OCR)" and click "Download PDF".
5. Open the file and look at the Arabic line on page 2; compare with the "Original PDF (not scanned)" download of the same item.

**Expected Results:** Page 2 still shows the Arabic line "مستند اختبار البحث الضوئي" exactly as scanned.

**Actual Results:** The Arabic line is gone from the page and the visible text reads "jjphll <'tyll jUlkl tVhoA"; the text layer holds the same garbage.

**Attachments:** `../04_Execution/execu_2026-12-16_15-13-07/browser-sessions/content-151307-f2a2/screenshots/ar-src-p2.png`, `../04_Execution/execu_2026-12-16_15-13-07/browser-sessions/content-151307-f2a2/screenshots/ar-srch-p2.png`, `../04_Execution/execu_2026-12-16_15-13-07/browser-sessions/content-151307-f2a2/logs/files/ar_srch.pdf`

**Environments:** Beta — Mailbox https://appbeta.postscanmail.com (main.0d8c6f3e3f966271.js), API https://ml-api-beta.maillabs.com/api/v2, Edge (Playwright msedge channel), 2026-12-16

**Reproducibility:** Always · **Severity:** High · **Priority:** High

**Related Test Case(s) / Requirement(s):** TC-17 (PSM-T39404) — AC-1.3, AC-1.4; related PSM-12833

**Technical Details:** POST /api/v2/items/6519617/actions/download {"use_ai_generated_filename":false,"searchable_pdf":true} → 200 (no error uuid), 2026-12-16 ~13:33 UTC. Same root cause as D81 — may be merged with it.

**Suggested Assignee / Caused By:** mostafa ahmed (assignee of PSM-12681 Development on the story) — to be confirmed by the tester.

## D83 – [Mailbox][Download PDF] "Searchable PDF (OCR)" is offered for a mail item with no extracted text

| Field | Value |
|---|---|
| Story | PSM-12679 (dev: mostafa ahmed — Development PSM-12681) |
| Jira | Draft — not filed |

**Title:** [Mailbox][Download PDF] "Searchable PDF (OCR)" is offered for a mail item with no extracted text

**Description:** AC-2.2: the searchable option must be hidden when the mail item has no extracted text. An item whose content OCR finished with no text (blank pages) still reports has_searchable_pdf = true; the dialog offers "Searchable PDF (OCR)" and its download is an image-only file with no text layer.

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login in Chrome.
2. Log in as qa.psm12661.main@softxpertdev.com; close the 2FA recommendation (Cancel) and the "Share Your Feedback" popup (X) if shown.
3. In Inbox tick the checkbox of the mail item with Mail ID 876682, then click "Digital & Scan Settings ▾" → "Download".
4. Look at the "1 PDF version" section.
5. Select "Searchable PDF (OCR)" and click "Download PDF"; try Ctrl+F in the file.

**Expected Results:** No "1 PDF version" choice (only the original download), because the item has no extracted text.

**Actual Results:** "Searchable PDF (OCR)" is offered (and was preselected); the downloaded file has 2 pages and no text at all (118,795 B vs 551 B original).

**Attachments:** `../04_Execution/execu_2026-12-16_15-13-07/browser-sessions/availability-151307-f2a2/screenshots/tc26-dialog-NF.png`, `../04_Execution/execu_2026-12-16_15-13-07/browser-sessions/availability-151307-f2a2/logs/files/nf_s.pdf`

**Environments:** Beta — Mailbox https://appbeta.postscanmail.com (main.0d8c6f3e3f966271.js), API https://ml-api-beta.maillabs.com/api/v2, Edge (Playwright msedge channel), 2026-12-16

**Reproducibility:** Always · **Severity:** Medium · **Priority:** Medium

**Related Test Case(s) / Requirement(s):** TC-26 (PSM-T39413) — AC-2.2, AC-2.5

**Technical Details:** GET /api/v2/items/6519620/actions/download-file-name?use_ai_generated_filename=0 → 200 {"has_searchable_pdf":true}; DB item_content_ocr id 45 processing_status_id 2 with 0 item_content_ocr_page rows. No error uuid (200), 2026-12-16 ~13:18 UTC.

**Suggested Assignee / Caused By:** mostafa ahmed (assignee of PSM-12681 Development on the story) — to be confirmed by the tester.

## D84 – [Mailbox][Download PDF] Dialog option labels follow Figma, not the story labels confirmed by the PO

| Field | Value |
|---|---|
| Story | PSM-12679 (dev: mostafa ahmed — Development PSM-12681) |
| Jira | Draft — not filed |

**Title:** [Mailbox][Download PDF] Dialog option labels follow Figma, not the story labels confirmed by the PO

**Description:** PO answer (Jira comment 63007, 2026-12-15): keep the story labels "Download searchable PDF" and "Download original". The deployed dialog shows Figma's "Searchable PDF (OCR)" / "Original PDF (not scanned)" ("(not scanned)" is misleading — the original IS the scanned file), and the cover options read "Include mail item image" / "Scanned contents only".

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login in Chrome.
2. Log in as qa.psm12661.main@softxpertdev.com; close the 2FA recommendation (Cancel) and the "Share Your Feedback" popup (X) if shown.
3. In Inbox tick the checkbox of the mail item with Mail ID 876637, then click "Digital & Scan Settings ▾" → "Download".
4. Read the option labels under "1 PDF version" and "2 Cover image".

**Expected Results:** "Download searchable PDF" / "Download original" (and the cover texts per Figma: "Include mail item cover image" / "Don't include mail item cover image").

**Actual Results:** "Searchable PDF (OCR)" / "Original PDF (not scanned)"; "Include mail item image" / "Scanned contents only".

**Attachments:** `../04_Execution/execu_2026-12-16_15-13-07/browser-sessions/dialog-ui-151307-f2a2/screenshots/tc01-dialog-s1.png`

**Environments:** Beta — Mailbox https://appbeta.postscanmail.com (main.0d8c6f3e3f966271.js), API https://ml-api-beta.maillabs.com/api/v2, Edge (Playwright msedge channel), 2026-12-16

**Reproducibility:** Always · **Severity:** Low · **Priority:** Medium

**Related Test Case(s) / Requirement(s):** TC-01 (PSM-T39388), TC-05 — AC-G07

**Technical Details:** UI text only, no failing request.

**Suggested Assignee / Caused By:** mostafa ahmed (assignee of PSM-12681 Development on the story) — to be confirmed by the tester.

## D85 – [Mailbox][Download PDF] Cover image section is hidden instead of disabled when "Searchable PDF (OCR)" is selected

| Field | Value |
|---|---|
| Story | PSM-12679 (dev: mostafa ahmed — Development PSM-12681) |
| Jira | Draft — not filed |

**Title:** [Mailbox][Download PDF] Cover image section is hidden instead of disabled when "Searchable PDF (OCR)" is selected

**Description:** Figma (node 12864-117373, dialog frame 12864:117261) keeps "2 Cover image" visible but greyed out (≈40 % opacity) with "Don't include" selected while Searchable is chosen, so the customer sees that the cover is not included. The app removes the whole section (and its step badge "2").

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login in Chrome.
2. Log in as qa.psm12661.main@softxpertdev.com; close the 2FA recommendation (Cancel) and the "Share Your Feedback" popup (X) if shown.
3. In Inbox tick the checkbox of the mail item with Mail ID 876637, then click "Digital & Scan Settings ▾" → "Download".
4. Select "Original PDF (not scanned)" and then "Include mail item image".
5. Select "Searchable PDF (OCR)".

**Expected Results:** "2 Cover image" stays visible, disabled and greyed, with "Don't include mail item cover image" selected.

**Actual Results:** The "2 Cover image" section disappears completely.

**Attachments:** `../04_Execution/execu_2026-12-16_15-13-07/browser-sessions/dialog-ui-151307-f2a2/screenshots/tc04-searchable-after-include.png`, `../04_Execution/execu_2026-12-16_15-13-07/browser-sessions/dialog-ui-151307-f2a2/screenshots/tc02-ui-check-baseline-117261.png`

**Environments:** Beta — Mailbox https://appbeta.postscanmail.com (main.0d8c6f3e3f966271.js), API https://ml-api-beta.maillabs.com/api/v2, Edge (Playwright msedge channel), 2026-12-16

**Reproducibility:** Always · **Severity:** Low · **Priority:** Low

**Related Test Case(s) / Requirement(s):** TC-02 (PSM-T39389), TC-04 (PSM-T39391) — AC-G02, AC-G08

**Technical Details:** UI only; the section is rendered with *ngIf when isSearchableSelected is false.

**Suggested Assignee / Caused By:** mostafa ahmed (assignee of PSM-12681 Development on the story) — to be confirmed by the tester.

## Questions for the PO / tester (not bugs)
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
