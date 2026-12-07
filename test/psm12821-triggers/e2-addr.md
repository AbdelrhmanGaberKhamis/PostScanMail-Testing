Target: https://appbeta.postscanmail.com/mail/inbox
env: beta
Read test/psm12821-triggers/_rules.md first.
DATA: qa12821.addr@softxpertdev.com — "QA R12821Addr", account 833673 (#286984), user 830998. Subscriptions: Anaheim (store 6) mbx 58 sub 484724; Atlanta (store 1146) mbx 155 sub 484725.
Address emails (subjects: "New Address Notification" = SubscribeToAddressMail, "Address Change Notification" = EditAccountAddressMail, "Address Removal Notification" = DeactivateAddressMail, "Address Restoring Notification" = RestoreAccountAddressMail). First find what triggers them: these are multi-address (account address subscriptions) events. Look in Mailbox settings (Addresses / Mailboxes), Operator customer profile and Manager account page; you may grep the KB: knowledge-base/01_PSM_System_Overview.md ("address", "multi").
1. SubscribeToAddressMail — add a new address/store to the account WITHOUT paying (Manager "add store/plan" on the account is allowed; demo account). Use an Anaheim-group or any free-plan store; if every path needs a card payment → BLOCKED.
2. EditAccountAddressMail — edit an address of this account (e.g. recipient/name/address line on the account address) and save.
3. DeactivateAddressMail — remove/deactivate the Atlanta (1146) address subscription (or the one added in step 1). Do NOT close the whole account.
4. RestoreAccountAddressMail — restore that removed address (Manager/Operator restore).
