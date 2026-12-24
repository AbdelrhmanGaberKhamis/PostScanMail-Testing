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

## Re-run data 2026-12-22

Prepared 2026-12-22 (~11:30-12:00 UTC) on beta, store Anaheim, by anaheim-admin@. Scans through the Operator UI (psm_scan.js). OCR checked in `item_content_ocr` (status 2 = done) and `GET /items/{id}/actions/download-file-name`.

| Handle | Mail ID | item id | Account | Content | OCR status |
|---|---|---|---|---|---|
| PN2 | 876750 | 6555541 | qa.psm12661.main@ (663525 / acct 329201) | Open & Scan requested, NOT scanned | none (has_searchable_pdf false) |
| OFF2 | 876751 | 6555542 | main | Open & Scan requested, NOT scanned | none (has_searchable_pdf false) |
| RSB | 876752 | 6555543 | main | RS_old_3p.pdf | 2 (done), has_searchable_pdf true |
| R2B | 876753 | 6555544 | main | KP_kestrelpoint_3p.pdf + MR_mossridge_3p.pdf | 2 (done, 2 files), true; **2026-12-24: rescan undone, now Not Scanned, do not reuse** |
| TR2 | 876754 | 6555545 | main | TR_frostline_4p.pdf (in Inbox) | 2 (done), true |
| DD2 | 876755 | 6555546 | main | DD_stonebridge_2p.pdf | 2 (done), true |
| BK | 876756 | 6555547 | main | ONE Open & Scan: C1a_plain_3p.pdf + C1_image.jpg + C1b_silvermaple_5p.pdf | 2 (done, 3 OCR rows), true |
| FR2 | 876757 | 6555548 | qa.psm12679.fresh2@ (user 734302, Manager customer id 729983, acct 306069) | IW_ironwood_2p.pdf | 2 (done), true |
| CL2 | 876758 | 6555549 | qa.psm12679.close2@ (user 734303, Manager customer id 729984, acct 155030) | OG_ambergate_3p.pdf | 2 (done), true |

- fresh2 / close2: created in Manager (store 6 - PostScan Mail, Anaheim, Free plan, no billing), password 12345678 set by psm_mgr_pw.js, 1583 accepted. Only API calls were made as these users (open request, download-file-name); never logged in to the Mailbox web UI, no Download dialog, no settings endpoint.
- Item OPs created by bulk upload: 22259978-22259986 (envelope image, 9 items 876750-876758).
- Mailbox web bundle on 2026-12-22: **main-2XHDIUES.js** (the 12-16 run used main.0d8c6f3e3f966271.js, so the web app was redeployed - re-read the dialog texts/labels).
- Sub-user qa.psm12679.sub@ (account 663525): the 12-16 invite was never sent (resend/invite fails with 9488 "Email address is not verified to receive email notifications"). Old row 660361 deleted, re-invited -> new user 734305; the invitation e-mail did not arrive (catch-all Junk folder has no mail for it). Activated by building the link from the DB key: `https://reset-password-beta.postscanmail.com/access-users/accept-invitation?token=<forgot_password.user_link_random_key>` -> page "Activate Your Account", password 12345678, POST /accounts/663525/access-users/734305/actions/activate 200, `active = 1`. **BUT login `POST /users/actions/auth` still returns 404 "User not found"** (suspected: soft-deleted old row 660361 with the same username shadows the lookup; also is_email_verified = 0). Sub-user NOT confirmed loginable -> TC-21 / TC-52 still blocked unless the dev/PO clears this.
- Manager user qa.psm12679.support (admin id 19742, role Support): password was NULL (invite link of 12-16 expired). Requested a new reset (POST /admins/actions/forgot-password), the e-mail did not arrive, built the link from `admin_forgot_password` key: `https://reset-password-beta.postscanmail.com/admins/reset-password?resetToken=<key>` (note: e-mails use reset-password-STAGE.postscanmail.com, which says "Invalid URL" for beta tokens), set password 12345678 (POST /admins/actions/reset-password 200). **Login to https://managerbeta.postscanmail.com/ works** (POST /admins/actions/auth 200, lands on /dashboard/stores-list).
- Catch-all note: app e-mails land in the **Junk** folder of the Roundcube catch-all (INBOX search finds nothing); search with scope "all folders".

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

## Sub-user data 2026-12-22 (afternoon, TC-21 / TC-52)

Existing account tj@softxpertdev.com (user 465, Manager customer 377, account no. 22850, Anaheim) with the regular sub-user mollylgreene@softxpertdev.com (user 155852, alias 249520). Both emails were stored without a domain (login 404); they were set back to @softxpertdev.com and the passwords reset to the default in Manager. support@ (18026) still has no domain.

| Handle | Mail ID | item id | Owner | Content | OCR |
|---|---|---|---|---|---|
| KP3 | 876760 | 6555555 | tj@ (alias 1011 Thomas Ferguson) | KP_kestrelpoint_3p.pdf | 2 (done), true |
| MR3 | 876761 | 6555556 | mollylgreene@ (alias 249520) | MR_mossridge_3p.pdf | 2 (done), true |

- TC-36 check (tester): qa.psm12661.main@ — LG Mail ID 876690 (100 p), BK Mail ID 876756 (PDF + JPG + PDF).
