# PSM-12679 – test case update for R95 S2: title proposal (2026-12-24)

Status: waiting for tester approval. PSM-12679_cases.json, the CSV and Zephyr are unchanged.

"Both versions" = Searchable PDF and Original PDF. New requirement IDs: AC-S2-1 item no longer held, digital copy kept · AC-S2-2 permanent deletion · AC-S2-3 consolidation · AC-S2-4 return and reassign · AC-S2-5 undo · AC-S2-6 rescan over the limit · AC-S2-7 user, Manager and Operator roles.

**Update, 2026-12-24:** the lifecycle, consolidation, return, undo and rescan titles (TC-64 to TC-90) and the search/DB titles (S-01 to S-10) are now covered in PSM-13001 (103 cases, each checking search and download). To avoid duplicates, only the changes to existing cases and the role cases TC-91 to TC-98 are still proposed here.

## Existing cases to change

| TC | Change | Reason |
|---|---|---|
| TC-01, 04, 05, 07 | Use the labels and layout as built (cover section hidden for Searchable) | Decision 12-22 |
| TC-02 | Compare with the accepted built design | Decision 12-22 |
| TC-03 | Title: …should see "Original PDF" preselected the first time the dialog is opened | Decision 12-22 |
| TC-14, 15 | Suffix "-searchable" instead of "_searchable" | Decision 12-22 |
| TC-35 | Title: …should download only the new content in both versions after a content Rescan replaces all PDFs | Decision 12-22 |
| TC-36 | Title: …should download the unchanged original of a large PDF or of PDF + images uploaded together | Decision 12-22 |
| TC-40 | Add Trash → Deleted Scans | Decision 12-24 |
| TC-48, 59 | Non-admin Manager sees no Content tab and no download for mail of a HIPAA store subscription (both versions blocked) | Decision 12-22 |
| TC-58 | Links refused only after "Delete Permanently", not after the discard | Decisions 12-22 and 12-24 |

TC-49, 50, 51 stay as they are (HIPAA rule confirmed 12-24).

## New cases

See the reply of 2026-12-24 for the same list.

### Item no longer held, digital copy kept or deleted
- TC-64 [Mailbox][Functional] check that user should download both versions of a discarded item with a saved copy from Scan Archive — AC-S2-1
- TC-65 [Mailbox][Functional] check that user should download both versions of a shredded item with a saved copy — AC-S2-1
- TC-66 [Mailbox][Functional] check that user should download both versions of a picked-up item with a saved copy — AC-S2-1
- TC-67 [Mailbox][Functional] check that user should download both versions of a shipped item with a saved copy — AC-S2-1
- TC-68 [Mailbox][Functional] check that user should download both versions from Trash > Deleted Scans before permanent deletion — AC-S2-1
- TC-69 [Mailbox][Functional] check that user should download both versions again after restoring an item from Deleted Scans — AC-S2-1
- TC-70 [Mailbox][Functional] check that user should not download any version after "Delete Permanently" — AC-S2-2
- TC-71 [Mailbox][API] check that the system should refuse both versions of a permanently deleted item — AC-S2-2

### Consolidation
- TC-72 [Mailbox][Functional] check that user should download the correct version of each scanned item inside a consolidated item — AC-S2-3
- TC-73 [Mailbox][Functional] check that user should download saved copies of the inner items after the consolidated item is discarded or picked up — AC-S2-3

### Return, reassign and transfer
- TC-74 [Operator][Functional] check that the system should remove an item returned to the mail room from the mailbox with both versions — AC-S2-4
- TC-75 [Mailbox][API] check that the system should refuse the previous owner's download links after an item is returned — AC-S2-4
- TC-76 [Operator][Functional] check that the system should show no earlier content on a returned item reassigned to another customer — AC-S2-4
- TC-77 [Mailbox][Functional] check that the new customer should download only the new content after a reassigned item is scanned again — AC-S2-4
- TC-78 [Mailbox][Authorization] check that only the new user should download an item transferred inside the same account — AC-S2-4,AC-S2-7

### Undo
- TC-79 [Operator][Functional] check that the system should remove both versions after Open & Scan is undone — AC-S2-5
- TC-80 [Operator][Functional] check that the system should not offer the rescanned content after a Rescan is undone — AC-S2-5
- TC-81 [Operator][Functional] check that user should download both versions after a discard with a saved copy is undone — AC-S2-5
- TC-82 [Operator][Functional] check that user should download both versions after a discard with deleted content is undone before permanent deletion — AC-S2-5
- TC-83 [Operator][Functional] check that the system should not bring back permanently deleted content after a discard is undone — AC-S2-5,AC-S2-2
- TC-84 [Operator][Functional] check that user should download both versions after a shred is undone — AC-S2-5
- TC-85 [Operator][Functional] check that user should download both versions after a pickup is undone — AC-S2-5
- TC-86 [Operator][Functional] check that user should download both versions of each item after a consolidation is undone — AC-S2-5,AC-S2-3

### Rescan over the limit
- TC-87 [Mailbox][Functional] check that user should get only the new original after a Rescan takes the item over the page limit — AC-S2-6
- TC-88 [Mailbox][Functional] check that user should get only the new original after a Rescan takes the item over the size limit — AC-S2-6
- TC-89 [Mailbox][Functional] check that user should get the searchable version again after a second Rescan brings the item under the limit — AC-S2-6
- TC-90 [Mailbox][API] check that the system should refuse the old searchable version after a Rescan over the limit — AC-S2-6

### Users and roles
- TC-91 [Mailbox][Authorization] check that owner, admin sub-user and regular sub-user should download only the items they can see — AC-S2-7
- TC-92 [Mailbox][Authorization] check that Access Users (Admin, Manager, User) should download all items of every mailbox in the account — AC-S2-7
- TC-93 [Mailbox][Authorization] check that user should not download an item after their access to it is removed — AC-S2-7
- TC-94 [Manager][Authorization] check that each Manager role with Remote Login (all except Notary) should download both versions of non-HIPAA mail — AC-S2-7
- TC-95 [Manager][Authorization] check that only admin Manager roles should download HIPAA mail — AC-S2-7
- TC-96 [Operator][Authorization] check that Admin and Operator roles should download both versions of non-HIPAA mail of their own store only — AC-S2-7
- TC-97 [Operator][Authorization] check that Admin and Operator roles should download HIPAA mail of their own store only — AC-S2-7
- TC-98 [Manager][Authorization] check that a non-admin Manager should not download HIPAA mail through Operator remote login — AC-S2-7

### Search and database (proposed home: PSM-13001)
- S-01 [Mailbox][Functional] check that user should not find a permanently deleted item by its old text
- S-02 [Mailbox][Functional] check that user should not find the old text after a Rescan takes the item over the limit
- S-03 [Mailbox][Functional] check that neither the old nor the new customer should find the earlier text of a returned and reassigned item
- S-04 [Mailbox][Functional] check that user should not find the removed text after Open & Scan or Rescan is undone
- S-05 [Mailbox][Functional] check that user should find saved content of discarded, shredded, picked-up and shipped items
- S-06 [Mailbox][Authorization] check that user should find text only in items they can access
- S-07 [Mailbox][DB] check that the system should keep no OCR rows for a permanently deleted item
- S-08 [Operator][DB] check that the system should keep no OCR rows for a returned item
- S-09 [Operator][DB] check that the system should keep no OCR rows after a Rescan over the limit
- S-10 [Operator][DB] check that the system should keep only the current version's OCR rows after a Rescan or an undo
