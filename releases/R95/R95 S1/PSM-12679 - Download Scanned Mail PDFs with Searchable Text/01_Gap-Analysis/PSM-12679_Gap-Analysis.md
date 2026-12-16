# Gap Analysis: PSM-12679 – Download Scanned Mail PDFs with Searchable Text

| Item | Value |
|---|---|
| Sprint / Status | R95 S1 (12-10 → 12-31) / To Do; Story; parent PSM-12697 Foxit OCR |
| Readiness | **Partly ready** (2026-12-13, after the tester's answers): download rules answered (Q-04, Q-06, Q-17); the dialog design and how the disabled cover option looks are open (Q-09, Q-10) |
| Developer | Not assigned yet (all sub-tasks To Do) |
| QA sub-tasks | PSM-12685 Writing, PSM-12686 Execution, PSM-12687 Bug Closing |

## Sources reviewed

| Source | Result |
|---|---|
| Story description + ACs | 7 AC sections; Figma link node 11138-70211 |
| Comments | Amr 12-10: "Should we include the option of the cover?" → answered by PO-3 |
| Figma (read through the API, visible layers only) | 4 frames: "Download PDF – cover image + OCR selected", "Download PDF – cover image + Original selected", "Proposal B – OCR selected", "Proposal B – Original selected" |
| PO clarifications (user, 2026-12-13) | PO-3 when downloading the processed content, the cover option is disabled |
| Knowledge base | E.2 "Email as PDF / download"; HIPAA blocks email-as-PDF |

**Figma content:** title "Download PDF"; "Choose whether to include the mail item cover image in your PDF" with "Include mail item cover image" (Adds the exterior/front image as the first page, followed by scanned content.) and "Don't include mail item cover image" (Downloads only the existing scanned content PDF.); "PDF version" with "Searchable PDF (OCR)" (Text is recognized, so you can search, select and copy it.) and "Original PDF (not scanned)" (Downloads the document exactly as uploaded, without text recognition.); checkbox "Use Suggested Filename"; note "Your selection will be remembered for future downloads."; buttons Download PDF / Cancel. Proposal B numbers the sections: "1 Cover image", "2 PDF version — Choose which file you download."

## PO clarifications applied

- **PO-3 Cover option disabled for the searchable PDF:** answers Amr's comment. The Figma frame "cover image + OCR selected" shows both selected at once, so the design must be updated, and the story needs an AC (below).

## Missing Acceptance Criteria

- **[High] Cover option with Searchable PDF (PO-3):** *Suggested AC:* When "Searchable PDF (OCR)" is selected, the cover options are disabled and "Don't include mail item cover image" applies; the downloaded searchable PDF has no cover page. When "Original PDF" is selected again, the cover options are enabled with the last chosen value. An API request for a searchable PDF with the cover is rejected or ignored — Q-09.
- **[High] Final design:** Proposal A (two plain sections) or Proposal B (numbered steps); both still show cover + searchable together — Q-10.
- **[High] Source of the searchable PDF:** PSM-12643 struck its "searchable text layer" AC; without it nothing exists to download for new and rescanned items — Q-04.
- **[Medium] Option labels:** the story says "Download searchable PDF" / "Download original"; Figma says "Searchable PDF (OCR)" / "Original PDF (not scanned)". "(not scanned)" is wrong: the original is the scanned file; it is just not text-recognised. Which text is final?
- **[Medium] Default and memory:** default version on first use; "remembered for that user" — kept on the server (same on every browser and device) or in the browser? When the remembered choice is Searchable but this item has none, is only Original shown, and is the remembered choice kept? Is the cover choice remembered separately?
- **[Medium] Mixed items:** AC 2.2.1 shows the option when only some files succeeded. What does the download contain for the files without a searchable version? AC 4.1 is an incomplete sentence ("…the available searchable version the content PDF") — Q-17.
- **[Medium] HIPAA:** AC 7.7 restricts only a "non admin manager" in remote login; PSM-12652 and PSM-12688 restrict Operators and all Manager paths — Q-06.
- **[Medium] File name:** "existing naming unchanged" means the searchable and original files get the same name, also with "Use Suggested Filename". Intended?
- **[Low] Email as PDF:** the customer's own "Email as PDF" share is not mentioned (only Open & Scan emails). *Suggested AC:* it keeps sending the original PDF.

## Uncovered Scenarios

- **[Medium] Every entry point:** download from Inbox, All Mail Items, Scan Archive, My Folders, the PDF viewer and the item action menu shows the same dialog.
- **[Medium] Bulk download:** if the dialog is shared, bulk download must still use originals only.
- **[Medium] After Rescan:** the old searchable file's link returns 403/404 (not only hidden in the UI); the new original is downloadable while OCR is pending.
- **[Medium] Both OCR switches Off:** existing searchable PDFs still offered (AC 2.3).
- **[Medium] Mobile app:** download unchanged (original only).
- **[Low] Text check in readers:** select and copy text in Acrobat, Chrome and Edge viewers; Arabic copies in the right order (PO-1).
- **[Low] Large searchable file:** size and download time compared with the original.
- **[Low] Two users on one browser:** the remembered choice of user A must not apply to user B.
- **[Low] Responsiveness and mobile web view of the dialog.**

## Potential Risks

- **[High] Depends on PSM-12643 / PSM-12670:** searchable versions must exist for new, rescanned and historical items before this can be tested.
- **[Medium] Page shifts:** a cover page in a searchable PDF would shift page numbers against PSM-12661; PO-3 avoids it, so the rule must also hold in the API.
- **[Medium] Remembered choice stored in the browser:** leaks between users on shared computers and differs between devices.

## Questions for PO/BA

- **Q-09 Cover option with Searchable PDF (Blocking, PO-3):**
  - Shown but disabled and set to "Don't include"; the last choice returns when Original is selected (Recommended) / Hidden while Searchable PDF is selected / Ask the PO / designers
- **Q-10 Final Figma proposal (Blocking):**
  - Ask the designers (Recommended) / Proposal B — numbered steps / Proposal A — two plain sections
- **Q-04 Searchable PDF for new scans (Blocking):** shared with PSM-12643.
  - PSM-12643 creates it after OCR — restore the struck AC (Recommended) / Created on demand at download time / Ask the PO
- **Q-06 HIPAA staff access (Blocking):** shared with PSM-12652, PSM-12661, PSM-12688.
- **Q-17 Mixed mail item download (Non-blocking):**
  - One download: searchable versions of processed files + originals of the rest (Recommended) / Only the processed files / Ask the PO

## Answers (tester, 2026-12-13)

- **Q-04:** the searchable PDF is created after the PSM-12643 extraction, but it is implemented and tested in this story. *Add AC:* after successful OCR (new, rescanned and historical PDFs) a searchable version is created and stored next to the original.
- **Q-06:** for HIPAA mailboxes only non-admin Managers lose the searchable download; admin Managers keep it; Operators in remote login only for mail items of their own store.
- **Q-09:** open — ask the PO / designers how the disabled cover option looks (the PO-3 rule stands: no cover page in the searchable download).
- **Q-10:** open — ask the designers which proposal is final.
- **Q-17:** one download: searchable versions of the processed PDFs + originals of the rest.

## PO answers (Amr Ibrahim, Jira comment 63007, 2026-12-15)

- **Layout (Q-10):** new Figma node 12864-117373 (frame "AI Summary"): step "1 PDF version" (Choose which file you download) first, then step "2 Cover image". With Searchable selected, "Include mail item cover image" is greyed out (40% opacity) and "Don't include" is selected (answers the look of Q-09). The dialog also shows "Include AI Summary", "Use Suggested Filename" and a "Filename preview" (e.g. Envelope-118041.pdf).
- **Labels:** keep the story labels "Download searchable PDF" and "Download original" (Figma's "Searchable PDF (OCR)" / "Original PDF (not scanned)" are not final).
- **Remembered choice storage:** technical, developers to confirm (still open).
- **Remembered Searchable, item without a searchable version:** fall back to Original for that item; the saved choice stays Searchable and is used again for items that have one.
- **File name:** the searchable file gets a "_searchable" suffix; otherwise the existing naming is kept.
- **AC accepted:** after successful OCR (new, rescanned and historical PDFs) a searchable version is created and stored next to the original (storage place: developers).
- **Story notes added:** no version is selected at first; the choice is remembered after a completed download. Version is chosen first; the cover choice exists only for Original.

Readiness after 15-Dec: **Ready for test design**; still open: where the choice is remembered (developers).

## Jira

- Decisions and open questions posted as Jira comment 62635 on 2026-12-13 (with the user's OK).
- PO answers in comment 63007 (2026-12-15).
- Follow-up questions posted as comment 63015 (2026-12-15): Download button disabled while no version is selected (tester expects disabled), "Include AI Summary" with the searchable PDF; developers: where the choice is remembered.
