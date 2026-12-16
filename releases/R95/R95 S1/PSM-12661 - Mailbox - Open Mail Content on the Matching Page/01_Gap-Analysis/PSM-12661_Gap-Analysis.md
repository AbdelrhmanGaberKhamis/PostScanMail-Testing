# Gap Analysis: PSM-12661 – Mailbox - Open Mail Content on the Matching Page

| Item | Value |
|---|---|
| Sprint / Status | R95 S1 (12-10 → 12-31) / To Do; Story; parent PSM-12697 Foxit OCR |
| Readiness | **Ready with clarifications** (2026-12-13, after the tester's answers): the opening rule is answered (Q-07); no Figma frame is linked for the results and match UI |
| Developer | Not assigned yet (PSM-12662 Technical Document Done; PSM-12663 Development To Do) |
| QA sub-tasks | PSM-12667 Writing, PSM-12668 Execution, PSM-12669 Bug Closing |

## Sources reviewed

| Source | Result |
|---|---|
| Story description + ACs | 5 AC sections + "Multiple-Match Notes" table; AC 2.1 has an open note "@Amr Check with designers" |
| Comments | None |
| Sprint goal (R95 S1) | "With no match selected, it opens the first matching page." |
| Figma | No frame linked for this story |
| Related stories | PSM-12652 (results, excerpts, pager), PSM-12643 (page indexing), PSM-12679 (cover image option) |

## PO clarifications applied

- None of the 13-Dec clarifications changes this story directly. PO-1 (all languages) affects which matches exist; PO-3 (no cover in searchable downloads) does not change the viewer.

## Missing Acceptance Criteria

- **[High] Opening an item without choosing a match:** the description and the sprint goal say PSM opens the first matching PDF on its earliest matching page. AC 2, AC 2.2, AC 2.3 and the notes table say the item expands normally, the search is kept, and the results come back on collapse. *Suggested AC:* keep one rule (Q-07).
- **[Medium] What the customer clicks and where the page opens:** an excerpt row, a page number, a "View" link? Opens inside the expanded item or in the full-screen viewer? No Figma frame is linked, so UI cases cannot be designed. *Suggested AC:* link the frame and name the control.
- **[Medium] Page numbers with cover image and several files:** if the viewer shows the cover image first, or several PDFs and images in one viewer, the indexed page number (per PDF) must map to the right viewer page. *Suggested AC:* page N of content PDF X opens on the viewer page that shows page N of PDF X, whatever comes before it.
- **[Medium] Uploaded images:** AC 3.4 says navigation works for "PDFs & images". For uploaded images converted to PDF, does the match open the converted page or the image?
- **[Medium] Staff sessions:** AC 5 covers customers only. Remote login on a HIPAA mailbox follows the PSM-12652 rule (Q-06); say so here too.
- **[Low] When the error message appears:** "We couldn't open the selected page…" — list the triggers: PDF replaced by a Rescan after the search, digital copy deleted, item moved to Trash, page number beyond the page count.

## Uncovered Scenarios

- **[Medium] Match positions:** first page, last page, several pages of one PDF, a match in the second PDF of the item, two matches on the same page.
- **[Medium] Returning to the results:** after collapse, scroll position, pager page, filters and match type are kept.
- **[Medium] Browser Back and refresh** after opening a match.
- **[Medium] Rescan between search and click:** the old page number must not open the replaced content.
- **[Low] Tampering:** change the Mail ID, PDF ID or page number in the request → 403/404, no content returned (API).
- **[Low] Responsiveness and mobile web view.**

## Potential Risks

- **[Medium] Dependencies:** relies on the PSM-12652 results UI and on PSM-12643 page indexing; an off-by-one page (0-based vs 1-based) is a likely defect.
- **[Medium] Viewer limits:** the current viewer may not support "open at page N" for images or mixed content.
- **[Low] Scope wording:** "Outgoing mail" and "Trash" are listed here too; the final page list from PSM-12652 (Q-08) applies.

## Questions for PO/BA

- **Q-07 Opening an item without selecting a match (Blocking):**
  - Expands normally, search kept, results return on collapse — AC 2 (Recommended) / Opens the first matching PDF on its earliest matching page — description and sprint goal / Ask the PO / designers
- **Q-08 Search pages (Blocking):** shared with PSM-12652.
  - All six in the story: Inbox, All Mail Items, Scan Archive, Outgoing Mail, Trash, My Folders (Recommended) / Only the four in the sprint goal / Ask the PO
- **Q-06 HIPAA staff access (Blocking):** shared with PSM-12652, PSM-12679, PSM-12688.

## Answers (tester, 2026-12-13)

- **Q-07:** Clicking the mail item itself expands it as today (Cover / Content / Info tabs). Clicking any search result opens the content on the page that has the text. The wording "opens the first matching PDF on its earliest matching page" (description, sprint goal) no longer applies.
- **Q-08:** All six pages: Inbox, All Mail Items, Scan Archive, Outgoing Mail, Trash, My Folders.
- **Q-06:** For HIPAA mailboxes, non-admin Managers cannot open OCR matches; admin Managers can; Operators in remote login only for mail items of their own store.

## Jira

- Decisions and open questions posted as Jira comment 62633 on 2026-12-13 (with the user's OK).
