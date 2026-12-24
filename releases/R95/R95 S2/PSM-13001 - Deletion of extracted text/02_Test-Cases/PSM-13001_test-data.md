# PSM-13001 — Test data plan (beta)

Status: **not prepared yet** (2026-12-24); the story is still To Do. Fill "Mail ID / item id" when the items are created.

Rules: one item per handle, each with its own search word on page 2 of a 3-page image-only PDF unless the case says otherwise. Password of all QA accounts: default. Create accounts in Manager without billing; no team accounts.

## Accounts

| Account | Setup | Used by |
|---|---|---|
| qa.psm13001.main@softxpertdev.com | Active, Anaheim, not HIPAA | most cases |
| qa.psm13001.other@softxpertdev.com | Active, Anaheim | reassign and cross-account cases |
| qa.psm13001.hipaa@softxpertdev.com | HIPAA enabled; HP in the Inbox, HC in Scan Archive | TC-25 to 28, 64, 98 to 100 |
| qa.psm13001.mixed@softxpertdev.com | three store subscriptions: Anaheim HIPAA on (HM); second store HIPAA off (NM); third store HIPAA off, toggled in the test (HS, HV, HD) | TC-87 to 97 |
| qa.psm12679.support | existing Manager user, role Support | TC-24, 27, 64, 87 to 93, 95, 96 |
| qa.psm13001.susp@softxpertdev.com | suspended after the scan | TC-10 |
| qa.psm13001.closedel@ / closekeep@ / selfclose@softxpertdev.com | disposable, closed during the test | TC-52 to 55 |
| qa.psm13001.sub@ / access@softxpertdev.com | sub-user / Access User of main@ | TC-48, 49, 78 to 82 |
| tj@, testingmore@, mollylgreene@softxpertdev.com | owner, admin and regular sub-user; check the logins first | TC-46, 47 |
| qa.psm13001.operator@softxpertdev.com | Operator role, Anaheim | TC-23, 25, 41, 51, 75, 98 |
| Manager test user | role changed per run (6 roles with Remote Login; Notary) | TC-26, 99, 50, 83, 84 |

## Items

| Handle | Search word | Used by TC | Mail ID / item id |
|---|---|---|---|
| DN | DUNECEDAR | 01, 56 | |
| SN | SANDMAPLE | 02 | |
| PN | PLUMRIVER | 03 | |
| FN | FERNSTONE | 04 | |
| DS | DAWNPEARL | 05, 73, 78, 79, 80, 82 | |
| SS | SNOWCOPPER | 06, 73 | |
| PS | PINECORAL | 07, 73 | |
| FS | FROSTAMBER | 08 | |
| HA | HARBORLILY | 09, 17, 50, 58, 78, 79, 80, 82 | |
| SU | SUNKENOAK | 10 | |
| RT | ROSETHORN | 12, 51, 60, 69, 81 | |
| RA | RAVENMOSS | 13, 62 | |
| RN | NEWSPARROW | 14, 70, 82 | |
| RB | BIRCHLANTERN | 15 | |
| DC | DELTAWILLOW | 16 | |
| CX | CANCELROSE | 85 | |
| RE | RESTOREFIG | 18, 19 | |
| DP | DEEPJASPER | 20, 50, 51, 58, 60, 61, 68, 81 | |
| MP | MULTIBASIL | 21 | |
| RO | REMOTEFERN | 23 | |
| RM | MANAGERPLUM | 24 | |
| HP | HIDDENPINE | 25, 26, 27, 64, 98, 99, 100 | |
| HC | HAZELCROWN | 28 | |
| LP | LARGEPAPAYA | 29, 56, 60, 63, 71 | |
| LS | LARGESILVER | 30 | |
| L9 | NINETYLEMON | 31 | |
| RR | OLDRIBBON | 33, 72 | |
| CV | COVERCLOVER | 34 | |
| UO | UNDOORCHID | 35, 72 | |
| UR | UNDORAVEN | 36 | |
| UD | UNDODAHLIA | 37 | |
| UE | UNDOEMBER | 38 | |
| UP | UNDOPOPPY | 41, 77 | |
| US | UNDOSAGE | 39 | |
| UK | UNDOKIWI | 40 | |
| C1 | CRATEONE | 42, 43 | |
| C2 | CRATETWO | 42, 43 | |
| TX | TRANSFERTEAL | 46 | |
| AC | ACCESSASTER | 48, 78, 79, 80 | |
| CK | CLOSEKELP | 53, 54 | |
| QP | QUEUEPEONY | 57 | |
| AD | AUTODAFFODIL | 11 | |
| VA | VIEWAZALEA | 22 | |
| RD | READYFREESIA | 65, 66, 67, 86 | |
| LB | LOWERBAMBOO | 32 | |
| C3 | CRATETHREE | 44 | |
| C4 | CRATEFOUR | 44 | |
| C5 | CRATEFIVE | 45 | |
| C6 | CRATESIX | 45 | |
| UG | UNDOGINGER | 74 | |
| UH | UNDOHAZEL | 75, 77 | |
| UF | UNDOFENNEL | 76 | |
| AS | ALLSPRUCE (item of the sub-user) | 78, 79, 80, 82 | |
| UC | UNDOCLOVE | 101 | |
| UV | UNDOVIOLET | 102 | |
| UM | UNDOMAPLE | 103 | |
| HM | MIXEDHEATHER | 87, 88, 89, 96 | |
| NM | MIXEDNUTMEG | 87, 88, 89, 96 | |
| HS | HIPAASORREL | 90, 93, 94, 95 | |
| HV | HIPAAVERBENA | 91, 97 | |
| HD | HIPAADAHLIA | 92 | |
| CD1, CD2 | CLOSEDELONE, CLOSEDELTWO | 52 | |
| SC | SELFCLOSEIVY | 55 | |
| NT | item whose OCR failed | 56 | |
| OW / AM / RG | OWNERTULIP / ADMINTULIP / REGULARTULIP | 47 | |
| SB | SUBUSERLILAC (item of the sub-user) | 49 | |

MP also has a second PDF with MULTICEDAR. RN is first scanned with MOSSYRAVEN. UR is rescanned with UNDONEWER. CON1 = C1 + C2, CON2 = C3 + C4, CON3 = C5 + C6 (all packages).

## Extra files

- LP_overlimit_100p.pdf (100 pages, OVERLIMIT) · LS_overlimit_40mb.pdf (over 40 MB, OVERLIMIT) · L9_undermark_99p.pdf (UNDERMARK) · LB_backunder_4p.pdf (BACKUNDER) · RR_newribbon_4p.pdf (NEWRIBBON) · RN_newsparrow_2p.pdf · CV_cover.jpg

## Things to settle before the run

- **Shipped cases (TC-04, 08):** Anaheim has no shipment method on beta; another store is needed.
- **Save-content choice:** Discard and Shred have "Delete Scanned Content(s)" and Forward has "Delete scanned mail after shipping" (seen in the beta build). Pickup has none: the content stays in Scan Archive.
- **Access User login (TC-48):** blocked on beta on 22-Dec.
- **Order:** TC-20 before 50, 51, 60, 61, 68 (DP) · TC-12 before 51, 60, 69 (RT) · TC-29 before 56, 60, 63, 71 (LP) · TC-41 and 75 before 77 (UP, UH) · TC-78 to 82 before 48 and 49 (Access User, AS) · TC-87 to 93 before 95 · TC-42 before 43 (CON1) · TC-18 before 19 (RE).
