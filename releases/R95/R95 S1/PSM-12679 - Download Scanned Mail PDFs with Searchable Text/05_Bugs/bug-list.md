# PSM-12679 – bug list (updated execu_2026-12-22_13-34-25)

| ID | Title | Severity | Jira | Status |
|---|---|---|---|---|
| D81 | [Mailbox][Download PDF] Searchable PDF does not keep the original appearance — scanned text is erased and redrawn as visible Foxit-font text | High | — | Draft — not filed (still reproduces 22-Dec) |
| D82 | [Mailbox][Download PDF] Arabic text is wiped from the searchable PDF page and replaced by visible garbled text | High | — | Draft — not filed (still reproduces 22-Dec) |
| D80 | Searchable file without the "_searchable" suffix | — | — | Closed 2026-12-22: the build now saves "Envelope-<Mail ID>-searchable.pdf" (hyphen); the user accepted the hyphen. |
| D84 | Dialog option labels follow Figma, not the story labels | — | — | Closed 2026-12-22: the user accepted the built dialog design (labels as built). |
| D85 | Cover image section hidden instead of disabled when Searchable is selected | — | — | Closed 2026-12-22: the user accepted the built dialog design. |
| D83 | "Searchable PDF (OCR)" offered for an item with no extracted text | — | — | Fixed 2026-12-22: NF now has has_searchable_pdf false and shows no version choice (TC-26 Pass). |

## D81 – [Mailbox][Download PDF] Searchable PDF does not keep the original appearance — scanned text is erased and redrawn as visible Foxit-font text

| Field | Value |
|---|---|
| Story | PSM-12679 (dev: mostafa ahmed — Development PSM-12681) |
| Jira | Draft — not filed |

**Title:** [Mailbox][Download PDF] Searchable PDF does not keep the original appearance — scanned text is erased and redrawn as visible Foxit-font text

**Description:** AC-1.4: the searchable PDF must preserve the original document's appearance, images, page order and quality (an invisible text layer over the scan). The downloaded searchable file is Foxit "editable text" output: on each page the text pixels are removed from the scan image and the recognised words are drawn as visible text in FoxitSansOTF, so lines look different from the scan and every OCR mistake becomes visible. For image (JPG) content the page is also rescaled (955×1236 → 600×845). Retested 2026-12-22 on the new build: still reproduces.

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login in Chrome.
2. Log in as qa.psm12661.main@softxpertdev.com; close the 2FA recommendation (Cancel) and the "Share Your Feedback" popup (X) if shown.
3. In Inbox tick the checkbox of the mail item with Mail ID 876678, then click "Digital & Scan Settings ▾" → "Download".
4. Select "Original PDF (not scanned)" and click "Download PDF" (save the file).
5. Open the dialog again for 876678, select "Searchable PDF (OCR)" and click "Download PDF".
6. Open both files side by side at 200 % zoom on page 5 and compare the text lines.

**Expected Results:** Every page of the searchable file looks exactly like the same page of the original (same image); the recognised text is an invisible layer used only for search/select/copy.

**Actual Results:** Every searchable page shows re-typeset text in another font (different letter shapes, line spacing, slight misalignment); the page image has the text erased. About 21,000 pixels per page differ at 100 dpi (PH p1 and p5; S1 p2). No invisible text render mode is used (FoxitSansOTF, 131 Tj on S1 p2).

**Attachments:** `../04_Execution/execu_2026-12-22_13-34-25/browser-sessions/content-133425-75b0/logs/files/phcmp_orig_p5.png`, `../04_Execution/execu_2026-12-22_13-34-25/browser-sessions/content-133425-75b0/logs/files/phcmp_srch_p5.png`, `../04_Execution/execu_2026-12-22_13-34-25/browser-sessions/content-133425-75b0/logs/files/s1cmp_orig_p2.png`, `../04_Execution/execu_2026-12-22_13-34-25/browser-sessions/content-133425-75b0/logs/files/s1cmp_srch_p2.png`, `../04_Execution/execu_2026-12-22_13-34-25/browser-sessions/content-133425-75b0/logs/files/ui_ph_searchable.pdf`, `../04_Execution/execu_2026-12-22_13-34-25/browser-sessions/content-133425-75b0/logs/files/ui_ph_original.pdf`

**Environments:** Beta — Mailbox https://appbeta.postscanmail.com (main-2XHDIUES.js), API https://ml-api-beta.maillabs.com/api/v2, Edge/Chromium (Playwright), 2026-12-22

**Reproducibility:** Always (PH 8/8 pages, S1 3/3 pages; 12-16 and 12-22) · **Severity:** High · **Priority:** High

**Related Test Case(s) / Requirement(s):** TC-10 (PSM-T39397), TC-08, TC-18 — AC-1.4, AC-G01

**Technical Details:** POST https://ml-api-beta.maillabs.com/api/v2/items/6519616/actions/download {"use_ai_generated_filename":false,"searchable_pdf":true} → 200 (no error uuid; content defect), 2026-12-22 ~11:39 UTC. Searchable pages: fonts /FoxitSansOTF(-Bold), visible Tj, no "3 Tr"; one extra image object per page. Foxit should be asked for "searchable image" (invisible text) output.

**Suggested Assignee / Caused By:** mostafa ahmed (assignee of PSM-12681 Development on the story) — to be confirmed by the tester.

## D82 – [Mailbox][Download PDF] Arabic text is wiped from the searchable PDF page and replaced by visible garbled text

| Field | Value |
|---|---|
| Story | PSM-12679 (dev: mostafa ahmed — Development PSM-12681) |
| Jira | Draft — not filed |

**Title:** [Mailbox][Download PDF] Arabic text is wiped from the searchable PDF page and replaced by visible garbled text

**Description:** Consequence of D81 on Arabic content: the Arabic text is erased from the page image and the garbled OCR result is drawn in its place, so the customer's document content is lost in the searchable version (OCR garbling itself = known PSM-12833). Retested 2026-12-22: still reproduces.

**Steps To Reproduce:**
1. Open https://appbeta.postscanmail.com/login in Chrome.
2. Log in as qa.psm12661.main@softxpertdev.com; close the 2FA recommendation (Cancel) and the "Share Your Feedback" popup (X) if shown.
3. In Inbox tick the checkbox of the mail item with Mail ID 876679, then click "Digital & Scan Settings ▾" → "Download".
4. Select "Searchable PDF (OCR)" and click "Download PDF".
5. Open the file and look at the Arabic line on page 2; compare with the "Original PDF (not scanned)" download of the same item.

**Expected Results:** Page 2 still shows the Arabic line "مستند اختبار البحث الضوئي" exactly as scanned.

**Actual Results:** The Arabic line is gone from the page; the visible text reads "jjphll <'tyll jUlkl tVhoA"; searching "اختبار" finds 0 matches.

**Attachments:** `../04_Execution/execu_2026-12-22_13-34-25/browser-sessions/content-133425-75b0/logs/files/arcmp_orig_p2.png`, `../04_Execution/execu_2026-12-22_13-34-25/browser-sessions/content-133425-75b0/logs/files/arcmp_srch_p2.png`, `../04_Execution/execu_2026-12-22_13-34-25/browser-sessions/content-133425-75b0/logs/files/ui_ar_searchable.pdf`

**Environments:** Beta — Mailbox https://appbeta.postscanmail.com (main-2XHDIUES.js), API https://ml-api-beta.maillabs.com/api/v2, Edge/Chromium (Playwright), 2026-12-22

**Reproducibility:** Always (12-16 and 12-22) · **Severity:** High · **Priority:** High

**Related Test Case(s) / Requirement(s):** TC-17 (PSM-T39404) — AC-1.3, AC-1.4; related PSM-12833

**Technical Details:** POST /api/v2/items/6519617/actions/download {"use_ai_generated_filename":false,"searchable_pdf":true} → 200 (no error uuid), 2026-12-22 ~11:42 UTC. Same root cause as D81 — may be merged with it.

**Suggested Assignee / Caused By:** mostafa ahmed (assignee of PSM-12681 Development on the story) — to be confirmed by the tester.

## Questions for the PO / tester (not bugs)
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
