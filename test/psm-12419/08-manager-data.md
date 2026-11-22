Target: https://operatorbeta.postscanmail.com/
Type: PSM-12419 completion run — Manager data prep + Payment Issue + store-only closure (beta; the account changes below are allowed)
env: beta

# 08 — Payment Issue (TC-35 PSM-T38010, TC-03 part PSM-T37978) and store-only closure (TC-37 PSM-T38012)
Facts: Manager https://managerbeta.postscanmail.com/ handle manager_super_admin (username helmy; password from environments/beta.json user entry or defaults). Operator handle operator_admin. Account statuses: -1 Inactive, 0 Closed, 1 Active, 2 Locked, 3 EnforceChangeCreditCard (Payment Issue). Store subscription statuses: 0 Closed, 1 Active, 2 Locked, 4 Transferred, 5 Deactivated, 6 Unsubscribed. Store 101 = "Store 6" in Manager.
Your pending operation ONLY: 20810364 (item 6181307).

## Payment Issue — TC-35 + TC-03 part
1. Manager: open account 2670 (mailbox 17167, owner sammydean.2670@softxpertdev.com, currently Active). Find the existing action that puts an account into Payment Issue / "Force Card Change" / "Enforce change credit card" (account status 3). If no such action exists in Manager or Operator, mark TC-35 BLOCKED with that fact and skip to TC-37.
2. Operator (operator_admin): Upload By Customer search 17167 → recipients listed with NO status label (TC-03 part).
3. Assign Mail → Pending: open operation 20810364, search 17167, select "??Sammy Dean", carrier USPS, Assign → success exactly as before (TC-35).
4. Manager: put account 2670 back to Active if the action exists (record).

## Store-only closure — TC-37
1. Manager: open Active account 173 (mailbox 28298 at Store 6; it has 2 active store subscriptions). Close ONLY its Store 6 (store 101) subscription with the existing "close store subscription / close mailbox" action. Do not close the whole account. Record the confirmation text.
2. Operator: Upload By Customer search 28298 → the recipient must NOT show the "Closed" label (the account itself is Active). Record whether it is listed at all and with which status.
3. Assign Mail → Pending: open operation 20810364 only if it is still pending (else use none), type 28298 → no "Closed" label. Close the popup without assigning.
4. Record account 173's status and its store subscriptions in Manager after the change.
