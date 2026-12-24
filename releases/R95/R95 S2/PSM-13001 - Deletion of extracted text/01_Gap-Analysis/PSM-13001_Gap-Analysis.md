# Gap Analysis: PSM-13001 – Deletion of extracted text

**Summary:** The store actions and account closure rules are mostly clear. The main hole is the moment of deletion: the story does not mention Trash → Deleted Scans, Restore, Delete Permanently or Undo, all of which exist in the app.
**Readiness:** Not ready (2026-12-24)

| Item | Value |
|---|---|
| Sprint / Status | R95 S2 (Updates & Rescoping), 2026-12-24 → 2027-01-13 / To Do |
| Developer | Not assigned (all sub-tasks To Do) |
| QA sub-tasks | PSM-13007 Writing, PSM-13008 Execution, PSM-13009 Bug Closing |
| Sources read | Story (no comments, attachments or links), PSM-12679, PSM-12643 decisions, PSM-12992, PSM-13010, knowledge base (D.6, D.7, D.16, E.1–E.3) |
| Not readable | Feature Analysis Foxit OCR Web v3.9; PSM-12688 (Jira: does not exist or no permission) |

## Decisions already given (tester)

- **Download (2026-12-24):** content can be downloaded from Trash → Deleted Scans and from Scan Archive.
- **Digital copy (2026-12-24):** it can still be present after an item is discarded, shredded, picked up or shipped.
- **Return to mail room (2026-12-24):** the item is no longer in the mailbox. If it is reassigned, it must not carry the earlier content.
- **Fully deleted items (2026-12-24):** no longer found by search.
- **Rescan that makes the content too large (2026-12-24):** the extracted data is deleted and is no longer available in download or search.
- **Coverage (2026-12-24):** items inside a consolidated item, all undo operations, users with different access, all Manager and Operator roles; checked in the UI and the database.
- **Undo and rescan (2026-12-13):** after either one, the old OCR text must not appear or be found.
- **Permanent deletion (2026-12-22):** content is gone only after "Delete Permanently".

## Missing Acceptance Criteria

- **[High] When the text is deleted:** the story says deletion happens when the Operator completes the request. In the app, the content then sits in Deleted Scans, where it can be restored and downloaded. *Suggested AC:* While content is in Deleted Scans it is not returned by search; the extracted text, searchable copy and search records are deleted on "Delete Permanently". — Q-09
- **[High] Undo:** Operators can undo scan, rescan, discard, shred, pickup and consolidation. The story covers none of them. *Suggested AC:* Undoing a scan or rescan deletes that version's text. Undoing a discard or shred restores saved content without new OCR; with deleted content the undo is refused with a message (answered 2026-12-24, see below). — Q-10
- **[High] What is removed besides the text:** the decision table names only the extracted text for discard/shred/ship/pickup and for a rescan over the limit. *Suggested AC:* Every row also removes the searchable copy and the search records. — Q-11
- **[Medium] Reassigned item:** *Suggested AC:* An item returned to the store and assigned to another customer shows no earlier content, text or search match to either customer.
- **[Medium] Consolidation:** *Suggested AC:* Consolidating items does not change their text; shipping or discarding the consolidated item applies the save choice to every item inside it. — Q-12
- **[Medium] Access removal:** the actions are not listed. *Suggested AC:* User removed from the account, item transferred to another user, access-user role or permission removed. — Q-13
- **[Medium] HIPAA deletion block:** no behaviour is defined for a blocked remote login, and it is not clear whether an Operator can still complete a HIPAA customer's own request from the Operator app. — Q-14
- **[Medium] Limit value:** "over the limit" has no number here. *Suggested AC:* 100 pages or more, or 40 MB or more, for the whole mail item.
- **[Low] Contradiction with PSM-12992:** this story allows remote login to delete non-HIPAA mail only, and PSM-12992 blocks all remote logins from HIPAA search. PSM-12679 stays non-admin Managers only (confirmed 2026-12-24). The three rules should be written in one place.

## Uncovered Scenarios

- **[Medium] Save choice by action:** discard, shred, ship and pickup, each with and without saving the content.
- **[Medium] Deletion while OCR is pending or retrying:** no text may appear afterwards.
- **[Medium] Rescan back under the limit:** the item becomes searchable again with the new text only.
- **[Medium] Item with several PDFs:** all text rows are removed, not only the first PDF's.
- **[Medium] Automation rules:** auto-discard and auto-shred follow the same rules as manual requests.
- **[Medium] Closure routes:** closed by the customer, an Operator or a Manager; one mailbox closed while the account stays open; closing recycles the remaining items.
- **[Medium] Reopened account, data kept:** old text searchable again without a new scan (PSM-13010 queues only unprocessed PDFs).
- **[Medium] Old links and open tabs:** a viewer page or download link opened before the deletion.
- **[Medium] Cancelled request:** the customer cancels the deletion request, or the Operator cancels it; nothing is deleted.
- **[Low] Cover-only rescan:** content text is not touched.

## Potential Risks

- **[High] Privacy:** text left behind after a deletion or a reassignment exposes one customer's mail to another. These cases need High priority.
- **[High] Undo after deletion:** if deletion is immediate, an Operator undo cannot restore the text without running OCR again.
- **[Medium] Proof of deletion:** the search index and stored files are not visible to QA. The database check covers `item_content_ocr` and `item_content_ocr_page` only; developers must confirm the rest.
- **[Medium] PSM-12832:** the page and size limit is not applied on the first scan today, which may also affect the rescan rule.
- **[Medium] Beta data:** the Anaheim store has no shipment methods on beta, so the "shipped" cases need another store or a developer's help.

## Questions for PO/BA

- **Q-09 (Blocking):** At which moment are the text, searchable copy and search records deleted?
- **Q-10 (Blocking):** After an Operator undo, does the item become searchable again?
- **Q-11 (Blocking):** Do all rows of the decision table also remove the searchable copy and search records?
- **Q-12:** Does the save choice on a consolidated item apply to every item inside it?
- **Q-13:** Which actions count as "access to a PDF is removed"?
- **Q-14:** What does a remote login see when it tries to delete HIPAA mail?

## Status of the questions (2026-12-24, third review)

This section replaces the earlier assumptions; where it differs from the text above, this section is right.

**Rules given by the tester:**

- **Deletion (Q-09):** deleting scanned content sends no request to the Operator. Content in Scan Archive and Deleted Scans is still in the mailbox and can be downloaded. It is unavailable only after "Delete Permanently".
- **Undo Discard / Undo Shred (Q-10):** refused only after "Delete Permanently", with "This action can't be taken as the scanned content is permanently deleted." Otherwise the content is restored and searchable again with no new OCR.
- **Undo Rescan (Q-10):** keep the current behaviour (see below).
- **Cover-only Rescan:** only the cover is scanned again; the content stays.
- **Users:** a regular sub-user sees only the items they should see, as today. Access Users see, search and download all items of every mailbox in the account.
- **HIPAA:** applies per store subscription. For a HIPAA store subscription a non-admin Manager in remote login has no Content tab, no download and no content search results. If HIPAA is enabled after results are shown, they cannot open, keep viewing or download the content. Operators and admin Managers are not blocked: they view, download and get HIPAA items in content search. The customer keeps access to their own mail.
- **Deletion through remote login (AC-2.2, AC-2.3):** existing scope, not tested here. The remote login cases check only viewing the content and downloading the original and searchable PDF.

**Current behaviour checked on beta (2026-12-24):**

- **Undo Rescan:** does not bring back the first scan. The rescanned content and its OCR record are removed, the item becomes Not Scanned, and neither text is found (Mail ID 876753). TC-36 expects this.
- **Deleted Scans:** the content is still found by search and the searchable PDF is still offered (Mail ID 876689).
- **Notary:** menu shows only Customers and SOP Activity Dashboard. There is no Remote Login; the API refuses it with 401, code 210.
- **Permanently deleted item:** OCR rows still exist today (Mail ID 876755). This is what the story has to change (TC-68).
- **Pickup:** has no option to delete the scanned content (app code). In the beta data, scanned items normally stay in Scan Archive after a completed pickup.
- **"Delete Scanned Copy" (from the app code):** offered for an envelope or package only when the physical item is no longer at the store.

**Story text changed (read again 2026-12-24):** the story now has seven Undo Scan criteria (AC-1.5 to AC-1.11). After Undo Scan the item has no text and the previous scan is not restored, which matches the behaviour seen on beta. Cancel, failure and Manager remote login are covered by TC-101 to 103.

**Differs from the story:** the story says the Operator completes the customer's deletion request; the tester rule says no request is sent to the Operator.

**Still open; used as assumptions in the cases:**

- **Q-11:** the searchable copy and search records are removed together with the text.
- **Q-12:** the save choice on a consolidated item applies to all items inside it.
- **Q-13:** transfer, sub-user removal and Access User removal count as access removal.
- **Conflict with PSM-12992 (not an assumption):** that story hides HIPAA mail from content search for every remote login. The tester decided on 2026-12-24 that Operators and admin Managers do get the results (TC-97 to 100). PSM-12992 should be aligned, otherwise these cases will fail once it is built.

Test cases: `02_Test-Cases/PSM-13001_OCR-Deletion_Zephyr.csv` (103, Draft, in Zephyr). AC numbers follow the order of the story: 1 store actions, 2 digital copy and rescans, 3 access removal, 4 account closure, 5 messages. AC-G01 Deleted Scans · G02 undo · G03 all OCR data removed · G04 reassigned items · G05 consolidation · G06 users and roles · G07 database · G08 no new OCR after an undo · G09 HIPAA per store subscription.
