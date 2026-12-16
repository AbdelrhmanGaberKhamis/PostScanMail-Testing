# PSM-12661 — Test data (beta, prepared 2026-12-15)

**Beta DB was refreshed around 2026-12-10:** abdelrhman@, tj@, mollylgreene@ and all earlier qa.* customers no longer exist ("User not found"). Every case uses the new accounts below.

Source files: `test-files/` in this folder. All PDFs are image-only (no text layer), so OCR reads the pixels like a real scan. Every page has the header "QA TEST DOCUMENT <item> / Page N of M", which makes the opened page easy to verify, and every page contains the word "notice" (TC-24).

## Accounts (password 12345678, Anaheim store 6 / site 101)

| Handle | Email | User / Account id / Acct no. | Mailbox | Notes |
|---|---|---|---|---|
| main | qa.psm12661.main@softxpertdev.com | user 652265 / account 663525 / 329201 | 25307 | Startup Mailroom, 1583 Accepted, Users limit set to 1 in Manager (+$5/user) |
| hipaa | qa.psm12661.hipaa@softxpertdev.com | 652266 / 663526 / 340714 | 26035 | **HIPAA NOT enabled** — Manager API → 403 "Action not permitted" (code 48) |
| multi | qa.psm12661.multi@softxpertdev.com | 652267 / 663527 / 291841 | Anaheim 90371 (sub 319807) + Albuquerque 66 (sub 319808) | 1583 Accepted on both |

## Items — main account (all scanned 2026-12-15 by anaheim-admin@, OCR status 2 = extracted, page text checked in item_content_ocr_page)

| Item | Mail ID | item id | Content (viewer order) | Keyword → page | Location now | Used by |
|---|---|---|---|---|---|---|
| S1 | 876504 | 6515522 | PDF 3 p | ORCHIDVALE → p2 | Inbox | TC-01, 07, 15, 18, 23, 25, 26, 30, 33–35, 41–45 |
| M1 | 876505 | 6515523 | PDF 6 p | BLUEHARBOR → p1, p3 (×2), p6 | Inbox | TC-02, 06, 19, 31, 32, 46, 47 |
| B1 | 876506 | 6515524 | PDF 5 p | FIRSTLIGHT → p1 | Inbox | TC-04 |
| B2 | 876507 | 6515525 | PDF 9 p | LASTHARBOR → p9 | Inbox | TC-05 |
| P2 | 876508 | 6515526 | PDF 1 (2 p) + PDF 2 (4 p) | COPPERFIELD → PDF 2 p3 | Inbox | TC-03, 20 |
| PG | 876509 | 6515527 | PDF 8 p | REDCOMET → p1…p7 | Inbox | TC-08, 24 |
| AR | 876510 | 6515528 | PDF 3 p | "مستند اختبار البحث الضوئي" → p2 | Inbox | TC-09 — **OCR text is garbled** ("jjphll <'tyll…"), known PSM-12833 |
| AM | 876511 | 6515529 | PDF 4 p | AMBERFIELD → p3 | Inbox (All Mail Items) | TC-10 |
| SA | 876512 | 6515530 | PDF 5 p | LIMESTONE → p4 | **Scan Archive** (Discard completed, digital copy kept, is_archived=1) | TC-11 |
| OG | 876513 | 6515531 | PDF 3 p | AMBERGATE → p2 | **Outgoing Mail → Pickup Pending** (Forward impossible on beta: "No shipment methods found") | TC-12 |
| TR | 876514 | 6515532 | PDF 4 p | FROSTLINE → p4 | **Trash** (Discard completed + digital copy deleted; OCR rows still in DB) | TC-13 |
| FD | 876515 | 6515533 | PDF 6 p | PINECREST → p5 | **My Folders → QA-12661** (folder id 617914) | TC-14 |
| BOTH | 876516 | 6515534 | PDF 2 p, sender "Tidewater Supplies" | Tidewater → p1 | Inbox | TC-16 |
| SND | 876517 | 6515535 | PDF 1 p, sender "Quillfeather Legal" | — | Inbox | TC-17 |
| C1 | 876518 | 6515536 | envelope image + JPG + PDF 1 (3 p) + PDF 2 (5 p) | SILVERMAPLE → PDF 2 p4 | Inbox | TC-21 |
| IMG | 876519 | 6515537 | JPG (OCR'd as 1 page) | GREENLANTERN → p1 | Inbox | TC-22 |
| RS | 876520 | 6515538 | PDF 3 p | OLDWILLOW p1, WILLOWBROOK p2; rescan file `RS_new_4p.pdf` (WILLOWBROOK p4) | Inbox | TC-27, 44 |
| RS2 | 876521 | 6515539 | PDF 3 p | HAZELCOURT → p3; rescan file `RS2_rescan_1p.pdf` | Inbox | TC-28 |
| DD | 876522 | 6515540 | PDF 2 p | STONEBRIDGE → p2 | Inbox (Discard + delete digital copy during the test) | TC-29 |
| KP | 876523 | 6515541 | PDF 3 p | KESTRELPOINT → p2 | Inbox (owner) | TC-36, 43, 44 |
| MR | 876524 | 6515542 | PDF 3 p | MOSSRIDGE → p3 | Inbox — to transfer to the sub-user once it exists | TC-36 |
| IW | 876525 | 6515543 | PDF 2 p | IRONWOOD → p2 | Inbox (owner; transferred during TC-37) | TC-37 |

Bulk "notice" (TC-24): all 22 items above contain "notice" on every page.

## Other accounts' items

| Item | Mail ID | item id | Account | Keyword → page | Status |
|---|---|---|---|---|---|
| HP | 876526 | 6515544 | hipaa | HELIOSTAT → p2 | Scanned + OCR done; HIPAA still off |
| AN | 876527 | 6515545 | multi (Anaheim) | ANAHEIMOAK → p2 | Scanned + OCR done |
| AQ | — | — | multi (Albuquerque) | MESAROCK → p3 | **Not created**: all Albuquerque operator logins return 500 after the refresh |

## Not ready (waiting for decisions)

- **Regular sub-user (TC-36, TC-37):** POST /accounts/663525/users → 403; "Add Mailbox" stays disabled even after Users limit = 1.
- **HIPAA (TC-38, TC-39):** enabling via Manager → 403 code 48.
- **Albuquerque item AQ (TC-40 negative half).**
- **Manager non-admin user qa.psm12661.support (TC-38):** not created yet.
- **Search UI (PSM-12652) not deployed on beta yet:** the box still shows "Search by Sender Name or Mail ID".

## Open placeholders (filled at execution)

- `<OPEN_MATCH_REQUEST>`: endpoint not built yet.
- `<KP PDF ID>`, `<RS old PDF ID>`: from item_mail_content when needed.
