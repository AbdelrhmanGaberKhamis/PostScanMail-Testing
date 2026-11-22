Target: https://operatorbeta.postscanmail.com/
Type: PSM-12419 recipient-types run — assign to Closed account 377, owner sub-user "SubAdm" (testingmore@softxpertdev.com) (beta)
env: beta

# 11-SubAdm — recipients of sub-user testingmore@softxpertdev.com on Closed account 377 (mailbox 22850, Anaheim site 101)

Facts:
- Operator: handle operator_admin (anaheim-admin@softxpertdev.com).
- Account 377 (owner tj@softxpertdev.com) was Closed (close only) by the setup run. Sub-user "SubAdm" = testingmore@softxpertdev.com.
- Upload By Customer page: https://operatorbeta.postscanmail.com/mail/upload-mail/customer . Assign Mail: https://operatorbeta.postscanmail.com/mail/assign-mail
- Your 4 recipients and the Pending item (barcode / Mail ID) reserved for each — use ONLY these; another executor uses other barcodes:
| # | Recipient (search text) | Type | Pending barcode |
|---|---|---|---|
| 1 | QA12419 Biz SubAdm LLC | Business recipient | 858375 |
| 2 | QA12419 IndivSubAdm | Individual — Individual | 858374 |
| 3 | QA12419 EmpSubAdm | Individual — Employee | 858373 |
| 4 | QA12419 ChildSubAdm | Individual — Child under 18 | 858372 |
Spares (only if a reserved card is missing; note which): .

## Steps (per row; record results RSubAdm-1 … RSubAdm-4)
1. Log in as operator_admin (once).
2. Upload By Customer: type the recipient search text → listed with mailbox 22850 and the red "Closed" label in Status. Screenshot. Do not upload.
3. Assign Mail → Pending: open the card with the row's barcode / Mail ID (the modal may auto-advance to the next card — always check the barcode before assigning).
4. "Mailbox or Recipient Name": type the search text → recipient shown once with 22850 and red "Closed". Screenshot.
5. Select it, Carrier "USPS", click "Assign" → success toast "Mail assigned to <name> - 22850." Screenshot.
6. Record per row: Upload By Customer (label), Assign dropdown (label, mailbox), toast, barcode used, UTC time.
Verdict per row: PASS if listed with "Closed" in both places and assignment succeeded; FAIL otherwise; BLOCKED if the recipient does not exist.
