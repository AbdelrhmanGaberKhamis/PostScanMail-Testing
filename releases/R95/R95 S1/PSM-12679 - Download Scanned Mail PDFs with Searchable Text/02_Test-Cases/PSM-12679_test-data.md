# PSM-12679 — Test data (beta, PREPARED 2026-12-16)

The plan below (written 12-15) used accounts that no longer exist after the ~12-10 beta DB refresh. **Actual data used in the 12-16 run** (also in `test/psm-12679/00-common.md`):

| Handle | Mail ID | item id | Account | Content | Notes |
|---|---|---|---|---|---|
| S1 | 876637 | 6519566 | qa.psm12661.main@ (663525 / acct 329201) | cover + PDF 3 p ORCHIDVALE p2 | |
| PH | 876678 | 6519616 | main | PDF 8 p REDCOMET | |
| AR | 876679 | 6519617 | main | PDF 3 p Arabic | PSM-12833 |
| IMG | 876680 | 6519618 | main | JPG GREENLANTERN | |
| MX | 876681 | 6519619 | main | PDF 4 p COPPERFIELD + blank 2 p | blank = OCR done, no text |
| NF | 876682 | 6519620 | main | blank 2 p | encrypted PDFs are rejected at upload ("Pdf info error") |
| M2 | 876683 | 6519621 | main | PDF 3 p + PDF 5 p SILVERMAPLE | |
| RS | 876684 | 6519622 | main | PDF 3 p OLDWILLOW/WILLOWBROOK | rescan RS_new_4p.pdf |
| R2 | 876685 | 6519623 | main | KESTRELPOINT 3 p + MOSSRIDGE 3 p | rescan RS2_rescan_1p.pdf |
| SA | 876686 | 6519624 | main | LIMESTONE 5 p | Scan Archive |
| FD | 876687 | 6519625 | main | PINECREST 6 p | My Folders → QA-12661 |
| TR | 876688 | 6519626 | main | FROSTLINE 4 p | moved to Trash in TC-40 |
| DD | 876689 | 6519627 | main | STONEBRIDGE 2 p | discarded + digital deleted in TC-58 |
| LG | 876690 | 6519628 | main | 100 p (test-files/LG_100p.pdf) | OCR'd despite the limit (PSM-12832?) |
| S2 | 876691 | 6519629 | main | Tidewater 2 p | bulk / email |
| PN / OFF | 876638 / 876639 | 6519567 / 6519568 | main | scanned during TC-27 / TC-29 | |
| NX | 876504… | 6515522… | main | scanned 15-Dec (before the deploy) | no searchable version |
| FR1 | 876692 | 6519630 | qa.psm12679.fresh@ (670074 / acct 341300) | IRONWOOD 2 p | |
| CL | 876693 | 6519631 | qa.psm12679.close@ (670075 / acct 316585) | AMBERGATE 3 p | account closed in TC-58 |
| HP | 876694 | 6519632 | qa.psm12661.hipaa@ (663526) | HELIOSTAT 2 p | HIPAA enabled by the user 12-16 |
| AN | 876695 | 6519633 | qa.psm12661.multi@ (663527) | ANAHEIMOAK 2 p | Anaheim |

Out of scope (user, 12-16): historical items (TC-37..39). TC-43 (mobile app) skipped by the user.

---

# PSM-12679 — Test data plan (beta)

Prepare once PSM-12643 extraction + the searchable-PDF build are deployed and both Dashboard switches are On.
Content goes in through Operator Open & Scan (anaheim-admin@softxpertdev.com) with our own test PDFs; wait for the stated OCR result in the Dashboard log. Fill the Mail ID / item id column after creation.

## Main customer: abdelrhman@softxpertdev.com (account 600811, pw 12345678)

| Item | Content | OCR result | Location | Used by | Mail ID / id |
|---|---|---|---|---|---|
| S1 | cover image + `S1_orchidvale_3p.pdf` (ORCHIDVALE p2) | Completed | Inbox | TC-01, 02, 04–06, 08–16, 19–24, 28, 30, 36, 40–42, 46, 47, 53, 56, 61–63 | |
| NX | 2-page PDF scanned before release, never processed | none | Inbox | TC-07, 22, 55 | |
| PH | 5 pages with photos, table, stamp | Completed | Inbox | TC-10, 19, 36 | |
| AR | p1 "مستند اختبار التحميل", p2 "Invoice رقم 4521 للعميل" | Completed | Inbox | TC-17 | |
| IMG | JPG with "GREENLANTERN" | Completed | Inbox | TC-18 | |
| MX | PDF 1 2 p "NORTHWIND" + PDF 2 encrypted 3 p | PDF 1 Completed, PDF 2 Failed | Inbox | TC-25 | |
| NF | single PDF that Foxit fails | Failed | Inbox | TC-26, 30 | |
| PN | `PN_10p.pdf`, created during the test | Pending → Completed | Inbox | TC-27 | |
| OFF | `OFF_2p.pdf`, scanned while "New scans & rescans" Off | none | Inbox | TC-29 | |
| LG | PDF above the PSM-12643 limit | Excluded | Inbox | TC-31 | |
| M2 | PDF 1 2 p "NORTHGATE" + PDF 2 4 p "SOUTHGATE" | Completed | Inbox | TC-32, 36 | |
| RS | 3 p "OLDWILLOW"; rescan file `RS_rescan_4p.pdf` "NEWBIRCH" | Completed | Inbox | TC-33, 34, 57 | |
| R2 | PDF 1 2 p "KEEPOAK" + PDF 2 3 p "SWAPELM"; rescan `R2_new_2p.pdf` "NEWELM" | Completed | Inbox | TC-35 | |
| HS | historical, processed by PSM-12670 migration | Completed | any | TC-37 | |
| HN | historical, not processed | none | any | TC-38 | |
| HD / HSH / HPK | historical processed: discarded (copy kept) / shipped / picked up | Completed | All Mail Items | TC-39 | |
| SA / FD / TR | processed items in Scan Archive / My Folders → QA-12679 / Trash | Completed | as named | TC-40 | |
| EM | `EM_2p.pdf` "EMAILCHECK", created during the test | Completed | Inbox | TC-45 | |
| DD | 2 p, discarded with "delete digital copy" during the test | Completed | Inbox | TC-58 | |

## Account 377 (tj@softxpertdev.com owner, mollylgreene@softxpertdev.com regular sub-user)

| Item | Owner | Used by |
|---|---|---|
| KP | tj@ only (sub-user has no access) | TC-21, 52, 54, 60 |
| MR | mollylgreene@ | TC-21, 60 |

## New accounts (create in Manager without billing, pw 12345678, emails @softxpertdev.com)

| Account | Setup | Items | Used by |
|---|---|---|---|
| qa.psm12679.fresh@ | never used the dialog | FR1 (Completed) | TC-03, 24 |
| qa.psm12679.hipaa@ | HIPAA subscription on its mailbox | HP "HELIOSTAT" (Completed) | TC-48, 49, 59 |
| qa.psm12679.multi@ | addresses at Anaheim (store 6) + Albuquerque (store 1022) | AN (Anaheim), AQ (Albuquerque), both Completed | TC-50 |
| qa.psm12679.close@ | closed with data deletion during TC-58 | CL (Completed) | TC-58 |
| Manager user qa.psm12679.support | non-admin role, created by helmy | — | TC-48, 51, 59 |

## Notes

- TC-28/29 toggle the Developer Dashboard switch: the user's OK is needed per run.
- TC-43 runs on BrowserStack (iOS test build) or an Android build.
- Placeholders filled at execution: `<DOWNLOAD_REQUEST>` (download endpoint, captured from DevTools), item/file ids, `<limit from PSM-12643>`.
- Open with PO (Jira): Download button state with no version selected (TC-03); "Include AI Summary" with the searchable PDF (not covered). Developers: where the remembered choice is stored (TC-23, TC-60).
