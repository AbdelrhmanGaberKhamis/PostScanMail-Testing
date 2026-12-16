# Gap Analysis: PSM-12652 – Mailbox - Search Mail Items by Sender, Mail ID, or Scanned Content

| Item | Value |
|---|---|
| Sprint / Status | R95 S1 (12-10 → 12-31) / To Do; Story; parent PSM-12697 Foxit OCR |
| Readiness | **Ready with clarifications** (2026-12-13, after the tester's answers): language, pages and HIPAA answered; open: whether Partial Match is built at all (Q-14) and the text of the two incomplete ACs |
| Developer | Not assigned yet (PSM-12653 Technical document In Progress; PSM-12654 Development To Do) |
| QA sub-tasks | PSM-12658 Writing, PSM-12659 Execution, PSM-12660 Bug Closing |

## Sources reviewed

| Source | Result |
|---|---|
| Story description + ACs | AC sections 1–4, 7, 8 (5 and 6 are missing in the numbering), affected areas, Exact/Partial examples |
| Open notes in the story | AC 2: "Arabic letter variants match each other — @Amr Confirm"; comment Amr 12-09: "The logic behind displaying the result in a sentence" (no answer) |
| PO clarifications (user, 2026-12-13) | PO-1 support all languages (replaces "English and Arabic at launch") |
| Related stories | PSM-12643 (indexing, limits), PSM-12661 (open matching page), PSM-12688 (HIPAA, encryption), PSM-12679 (HIPAA wording "non admin manager") |
| Knowledge base | HIPAA is a per-mailbox yearly subscription (C, add-ons); remote login = admin or operator acting inside a customer's mailbox |

## PO clarifications applied

- **PO-1 Support all languages:** AC 4.8 ("supports English and Arabic text at launch") must change to all languages. The matching rules (ignore case, diacritics and punctuation; Arabic letter variants) must then be defined for every script, and AC 2 "Partial Match = every word appears" needs a rule for languages without spaces between words.

## Missing Acceptance Criteria

- **[High] Language scope (PO-1):** *Suggested AC:* Mail Content search finds text in every supported language; case, diacritics and punctuation are ignored; Arabic variants match each other (أ/إ/آ/ا, ة/ه, ى/ي); excerpts and highlights show right-to-left text in the correct order.
- **[High] Which pages have the search:** the description and AC 1.1 list Inbox, All Mail Items, Scan Archive, **Outgoing Mail, Trash** and My Folders; the sprint goal lists only Inbox, All Mail Items, Scan Archive and My Folders. *Suggested AC:* one final list; for Trash, say whether items in Trash return OCR matches.
- **[High] HIPAA rule is inconsistent:** AC 7.1 "cannot search OCR text for HIPAA subscriptions"; AC 7.2 "cannot search or see HIPAA-protected content & OCR text"; PSM-12688 AC 4 "cannot search or see HIPAA-protected mail"; PSM-12679 "non admin manager". *Suggested AC:* For a mailbox with an active HIPAA subscription, in any staff session (Operator remote login, Manager remote login, Manager > Operator > Mailbox), the Mail Content filter is hidden or disabled and the API returns no OCR matches or excerpts; Sender Name / Mail ID search is unchanged. Also cover a customer with several mailboxes where only some have HIPAA.
- **[High] Two ACs have no expected result:** "Check that when both metadata and OCR content match." and "search failures display a suitable message" (no text). *Suggested AC:* When both match, the item is listed once, marked as a Sender/Mail ID match, with its OCR excerpts listed under it. Failure message: give the exact text.
- **[Medium] Filter defaults:** which filter(s) are selected by default, whether both can be cleared, and whether the choice is kept across pages and sessions. *Suggested AC:* both filters selected by default; at least one must stay selected.
- **[Medium] Input rules:** what happens under 3 characters (button disabled? message?), whether spaces count, the maximum length, and how the search starts (Enter, button, or while typing).
- **[Medium] Excerpts and pager:** excerpt length, several matches on one page, order of matches (PDF order, then page), pager size (AC: pager when more than 5 matches), and Amr's open note on the sentence logic.
- **[Medium] Partial Match definition:** the example uses word prefixes ("pay" → "payment"); the AC says "every word appears". Prefix only, or any part of a word? What about words shorter than 3 characters inside a query ("of", "to")? — Q-14.
- **[Medium] Results order and paging:** default sort of search results; existing paging keeps the search; result count shown or not.
- **[Low] Logging scope:** "Inbox search terms are not logged" — only Inbox, or every page and the API access logs?

## Uncovered Scenarios

- **[Medium] Mail ID inside the text:** with both filters, a Mail ID that also appears in a document page → one item, both sources shown.
- **[Medium] Address filter:** a customer with several addresses filters on one; OCR matches from the other addresses must not appear.
- **[Medium] Account users with limited permissions:** results limited to the addresses and documents they may see.
- **[Medium] Account status:** closed account (excluded until reopened, per PSM-12688), suspended account, account in payment issue.
- **[Medium] Item transferred to another user on the same account:** OCR matches move with the item.
- **[Medium] Digital copy removed:** Discard, Shred, Ship or Pickup "without saving content", and Return to store → matches disappear at once (affected areas). Return to sender is not listed.
- **[Medium] Rescan while results are on screen:** results refresh, old page text no longer matches.
- **[Low] Special input:** only spaces, quotes, `%`, `_`, `*`, regex characters, emoji, SQL-like text, very long text, mixed Arabic + English query.
- **[Low] Clear search:** returns to the same folder, sort and page.
- **[Low] Responsiveness and mobile web view:** filters, excerpts and pager on small widths.

## Potential Risks

- **[High] Encryption vs flexible matching:** PSM-12688 asks for encrypted and hashed OCR text, while this story needs prefix, diacritic-insensitive, multi-language search. Hashed words cannot match prefixes. Get the technical design before test design.
- **[Medium] Mobile shares the search API:** "Mobile unchanged" can break if the shared endpoint changes. Run mobile search regression (Android; iOS on BrowserStack).
- **[Medium] Automations > Specific Sender:** uses sender matching; run its regression.
- **[Medium] Test data depends on PSM-12643:** indexed items with known text in several languages, multi-PDF and multi-page items, items with more than 5 matches, excluded large items. PSM-12832 and PSM-12833 are still open.
- **[Low] Search speed on large accounts:** Performance tests only if requested.

## Questions for PO/BA

- **Q-05 "All languages" scope (Blocking):**
  - Every language the OCR engine supports, auto-detected, incl. Arabic and mixed-language pages (Recommended) / A fixed list of languages / Ask the PO
- **Q-06 HIPAA staff access (Blocking):** What do staff sessions lose for HIPAA mailboxes?
  - Only OCR search, excerpts, match-page opening and searchable download, for every staff role; Sender/Mail ID search and viewing unchanged (Recommended) / The whole HIPAA mail is hidden from staff / Only non-admin Managers are restricted / Ask the PO
- **Q-08 Search pages (Blocking):**
  - All six in the story: Inbox, All Mail Items, Scan Archive, Outgoing Mail, Trash, My Folders (Recommended) / Only the four in the sprint goal / Ask the PO
- **Q-14 Partial Match (Non-blocking):**
  - Word prefix only: "pay" finds "payment", "ment" does not (Recommended) / Any part of a word / Ask the PO

## Answers (tester, 2026-12-13)

- **Q-05:** Every language the OCR engine supports, auto-detected, including Arabic and mixed-language pages. AC 4.8 ("English and Arabic at launch") must change.
- **Q-06:** For HIPAA mailboxes only **non-admin Managers** lose the OCR features (content search, excerpts, matching page, searchable download); admin Managers keep them. Operators in remote login see OCR content only for mail items of the store they own and logged in from. AC 7.1–7.3 must be rewritten to match.
- **Q-08:** All six pages: Inbox, All Mail Items, Scan Archive, Outgoing Mail, Trash, My Folders.
- **Q-14:** Open — ask the PO whether Partial Match will be implemented at all.

## Jira

- Decisions and open questions posted as Jira comment 62632 on 2026-12-13 (with the user's OK).
