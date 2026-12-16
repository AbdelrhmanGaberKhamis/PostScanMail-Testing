# Gap Analysis: PSM-12643 – Operator - Extract Mail Content After Completing Open & Scan

| Item | Value |
|---|---|
| Sprint / Status | R95 S1 (12-10 → 12-31; carried over from R94 S2 and R94 S3) / **In Testing**; Story; parent PSM-12697 Foxit OCR |
| Readiness | **Ready with clarifications** (2026-12-13, after the tester's answers): the story text still has to be updated for PO-1/PO-2, and the existing test cases and PSM-12833 must follow the answers below |
| Assignee | Mona Emara (story assignee; reported PSM-12832 and PSM-12833) |
| Dev sub-tasks | PSM-12644 Technical Document, PSM-12645 + PSM-12754 Development, PSM-12646 Code Refine, PSM-12647 Code Review — all Done |
| QA sub-tasks | PSM-12649 Writing (Done), PSM-12650 Execution (On-Hold), PSM-12648 Bug Fixing (On-Hold), PSM-12651 Bug Closing (To Do) |
| Open bugs | PSM-12832 (High): page/size limits not applied on the first Open & Scan · PSM-12833 (Medium): non-English content not skipped, Arabic indexed as garbled text |

## Sources reviewed

| Source | Result |
|---|---|
| Story description + ACs | 6 AC sections; 3 ACs struck through (searchable text layer, first matching PDF, OCR files removed); 2 pending clarifications (Foxit validation; reactivation → "in another story") |
| Comments | Mona Emara 12-10: Google Sheet link (not readable here) |
| Linked bug PSM-12833 | Expected "OCR in English only, other languages skipped" (clarification of 17-Nov). DB tables used: `item_content_ocr`, `item_content_ocr_page` |
| PO clarifications (user, 2026-12-13) | PO-1 support all languages · PO-2 two switches: new scans & rescans / historical mail |
| Knowledge base | E.2: Rescan = "Redo cover image, contents, front or back"; E.1 step 8: Operators can undo completed scan and rescan; Discard can optionally delete the digital copy |

## PO clarifications applied

- **PO-1 Support all languages:** OCR must recognise every language, not only English. The expected result of PSM-12833 ("Arabic and French PDFs are skipped") is now wrong. Its actual result still shows a real defect: Arabic text was indexed as garbled Latin characters (`j+o^dJ ^/jyi^i …`). Suggest rewriting PSM-12833 as "Arabic content is indexed as garbled text" instead of closing it.
- **PO-2 Two switches:** this story is controlled by the **New scans & rescans** switch only. AC 5 ("enable or disable OCR processing") must name that switch; the Historical switch must not affect new or rescanned PDFs.

## Missing Acceptance Criteria

- **[High] Language recognition (PO-1):** No AC says what "correct" text is for non-English content. *Suggested AC:* Given content in any supported language (Arabic right-to-left, French with accents, mixed languages on one page or across PDFs of one item), when OCR succeeds, the indexed text has the same characters as the document, page by page, with no garbled or transliterated text.
- **[High] Searchable PDF no longer created here:** AC 2.1 (invisible text layer) is struck through, but PSM-12679 offers "Download searchable PDF" for new and rescanned items and PSM-12670 AC 3.1 still requires the text layer. *Suggested AC:* restore "each successfully processed PDF gets a searchable version with an invisible text layer and the original appearance", or name the story that creates it.
- **[High] New scans & rescans switch (PO-2):** *Suggested AC:* When the switch is Off, no new or rescanned PDF is submitted and pending retries of this lane stop; jobs already running finish [or are cancelled — define]; Open & Scan and Rescan complete normally. When it is turned On again, PDFs created while it was Off are [processed / not processed — Q-03].
- **[Medium] Failure categories:** this story defines Soft and Hard; PSM-12670 and PSM-12901 add a third type, **System**. *Suggested AC:* list the three types, which are retried, and the delay between attempts (only "3 total attempts" is defined).
- **[Medium] Limit boundaries:** "100 pages or more OR 40 MB or more" — define MB (40 × 1,048,576 bytes or 40,000,000 bytes) and whether size is measured on the stored PDFs after image conversion. *Suggested AC:* 99 pages / 39.99 MB → processed; 100 pages or 40.00 MB → excluded.
- **[Medium] HIPAA mailboxes:** no AC says whether OCR runs for mailboxes with a HIPAA subscription (only staff search is restricted, in PSM-12652/PSM-12688). *Suggested AC:* HIPAA mailboxes are processed like any other; only staff access to the OCR data is restricted.

## Uncovered Scenarios

- **[High] Undo of Open & Scan or Rescan:** the KB says Operators can undo a completed scan or rescan. What happens to that version's OCR text, index rows and searchable PDF (removed? previous version restored?) — Q-18.
- **[Medium] Cover-only / front / back Rescan:** a Rescan of the cover image only should neither remove the content's OCR text nor start OCR; not stated — Q-18.
- **[Medium] Crossing the limit and back:** item goes over the limit through a Rescan (e.g. 60 + 50 pages), then under it again through another Rescan — does it become eligible again?
- **[Medium] Mixed-language mail item:** one English and one Arabic PDF (Mail ID 137537 in PSM-12833) — both indexed correctly under PO-1.
- **[Medium] Unreadable content:** password-protected or corrupt uploaded PDF, blank pages, image-only pages without text, handwriting — Hard failure, or success with empty text?
- **[Medium] Item changes while queued:** Rescan while the old version's job is still running or retrying; Discard with "delete digital copy" or account closure while a job is queued.
- **[Low] Uploaded image formats:** every allowed upload format converted to PDF, then processed.

## Potential Risks

- **[High] Testing already started with old expectations:** test cases written before 13-Dec (PSM-12649 Done) and bug PSM-12833 assume English-only OCR. Update them first, or the run reports false failures and false passes.
- **[High] Shared switches on beta:** switching OCR Off/On on beta affects every tester and every account. Ask before each change, as with developer-dashboard commands.
- **[Medium] Verification relies on the DB:** customers never see OCR state, so checks rely on the read-only DB (`item_content_ocr`, `item_content_ocr_page`) and the PSM-12901 log, which is not built yet.
- **[Medium] Arabic quality:** the garbled output suggests a missing Arabic language resource or engine setting; "all languages" may need extra Foxit language packs (size, licence).
- **[Low] Performance wording:** "without negatively affecting PSM performance" has no measurable target; Performance tests only if requested.

## Questions for PO/BA

- **Q-03 Items scanned while "New scans & rescans" is Off (Blocking):** Are they processed later?
  - Yes, picked up later by the historical lane or the prompts (Recommended) / Yes, queued in the new lane when the switch is turned On / No, never unless rescanned / Ask the PO
- **Q-04 Searchable PDF for new scans (Blocking):** Who creates the searchable PDF that PSM-12679 downloads?
  - PSM-12643 creates it after OCR — restore the struck AC (Recommended) / Created on demand at download time / Ask the PO
- **Q-05 "All languages" scope (Blocking):** What does PO-1 cover?
  - Every language the OCR engine supports, auto-detected, incl. Arabic and mixed-language pages (Recommended) / A fixed list of languages / Ask the PO
- **Q-18 Undo and cover-only Rescan (Non-blocking):**
  - Cover-only Rescan: no OCR change; Undo of a scan/rescan removes that version's OCR text and searchable PDF (Recommended) / Undo restores the previous version's OCR data / Ask the PO

## Answers (tester, 2026-12-13)

- **Q-03:** PDFs scanned while "New scans & rescans" is Off become historical items; the historical lane or the prompts process them later.
- **Q-04:** The searchable PDF is created from this story's extraction result, but it is implemented and tested in PSM-12679. The struck AC 2.1 stays out of this story.
- **Q-05:** Every language the OCR engine supports, auto-detected, including Arabic (right-to-left) and mixed-language pages. PSM-12833 should be rewritten: processing non-English content is expected; the defect is that Arabic is indexed as garbled text.
- **Q-18:** A Rescan can redo the cover or the content. After a Rescan or an Undo, the old OCR data must not appear and the customer can no longer find that text.
- **Switches (from PSM-12670 / PSM-12901):** "New scans & rescans" is On by default and controls this story. "Historical items" is also On by default and only stops the historical migration.

## Jira

- Decisions and open questions posted as Jira comment 62631 on 2026-12-13 (with the user's OK).
