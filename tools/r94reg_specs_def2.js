// Wave 2 of the R94 S2+S3 Beta regression specs: destructive stories on fresh qa.r94reg.* accounts.
const { want, T, OP, MB, spec, dataBlock } = require('./r94reg_specs_def');
const C34 = 'releases/R94/R94 S2/PSM-12534 - Preserve Mail Items When an Operator Closes or Requests to Close an Account/02_Test-Cases/PSM-12534_cases.json';
const C07 = 'releases/R94/R94 S2/PSM-12707 - Operator - Closed Accounts Report and Discard — Handle Mail Assigned After Store Subscription Closing or Deactivation/02_Test-Cases/PSM-12707_cases.json';
const C25 = 'releases/R94/R94 S2/PSM-12725 - Mailbox - Storage Fees — Start Storage Counting After Store Subscription Reactivation/02_Test-Cases/PSM-12725_cases.json';
const C34x = 'releases/R94/R94 S2/PSM-12734 - Mailbox — Display Mail Assigned After Store Subscription Closing or Deactivation and Restrict Operations/02_Test-Cases/PSM-12734_cases.json';
const HOW = `
## How to build states on your accounts (all approved for YOUR DATA accounts only)
- Customer requests: \`node tools/psm_op.js user:<email> POST /items/actions/open '{"ids":[<itemId>]}'\` (Scan), \`/items/actions/shred '{"ids":[..],"ddc":0}'\`, \`/items/actions/recycle '{"ids":[..],"ddc":0}'\` (Discard).
- Assign MORE items to your accounts: Operator → Upload New Mail → Upload By Customer (search the mailbox number) with test/psm-12419/envelope-sample.png, or \`node tools/psm_bulk_upload.js <operatorEmail> <n> test/psm-12419/envelope-sample.png "<SESSION_DIR>/screenshots"\` then lock + complete-assign one of YOUR new pending ops (\`node tools/psm12734_data.js assign <operatorEmail> <opId> <userId> <aliasId>\`; list pending ops with \`node tools/psm12734_data.js find <operatorEmail> <site> <mailbox>\` and take only ops created by your own upload). Large Envelope / Package: \`UPLOAD_TYPE="Large Envelope" node tools/psm_bulk_upload.js …\`.
- Customer deactivates / unsubscribes a store address: Mailbox → Settings → Mailing Addresses (address row action, record the exact labels) — keep at least one other active address so the account stays Active, unless your case closes the account.
- Operator closes a store subscription / account: Operator → Customers → <mailbox> → Close Account (Anaheim and DEMO = direct close; Atlanta = close REQUEST confirmed by Manager).
- Manager (helmy, https://managerbeta.postscanmail.com/dashboard/customers/<accountId>): confirm/reject close requests, Close Account (tick single subscriptions on multi-address accounts), Reopen Account, Suspend, Remote Login. If Reopen returns 422 for the owner email, append nothing — these accounts already have @softxpertdev.com emails; record it.
- Item checks: \`node tools/psm_op.js anaheim-admin@softxpertdev.com GET "/items/actions/barcode?barcode=<barcode>"\` (last_mail_operation: operation_id 8 Scan, 9 Shred, 10 Discard/Recycle, 5 Ship; last_status_id; cancellation), or the API catalogs named in the reference (tokens: \`node integration/psm_tokens.js\` / \`node integration/psm12707_tokens.js\`; if a catalog entry has the old account baked in, call the same path with psm_op.js instead).
- Mailbox numbers in the reference files (29657, 33885, 118, 18182 …) are the OLD accounts: use your DATA mailbox numbers.`;

if (want('r01')) spec('r01-12534-direct-close.md', { target: OP, type: 'R94 regression — PSM-12534 direct operator closure (smoke TC-01/02/08/45)', story: 'PSM-12534',
  cases: T(['TC-08', 'TC-01', 'TC-45', 'TC-02', 'TC-03', 'TC-04', 'TC-05', 'TC-10', 'TC-58', 'TC-60', 'TC-56', 'TC-11', 'TC-27', 'TC-29', 'TC-49', 'TC-30', 'TC-31']),
  data: dataBlock(['a4', 'a6'], `- a4 = the "ta4" of the reference (main closure; its item #0 Scan, #1 Shred, #2 Discard pending; others none). a6 = the "ta6" (TC-30 double-click close, then TC-31 Manager reopen).\n- TC-49 second account: the pre-release closed account 814090 (sub 467217) — API close attempt only (read-only).\n- TC-11: after the closure assign ONE new item to a4 through Upload By Customer.${HOW}\n- Steps/expected: ${C34}`),
  common: 'test/psm-12534/00-common.md', refs: ['test/psm-12534/01-ta4-direct-close.md', 'test/psm-12534/07-ta6-double-click-reopen.md'] });

if (want('r02')) spec('r02-12534-negatives.md', { target: OP, type: 'R94 regression — PSM-12534 blocked closures + auth/authz/API negatives', story: 'PSM-12534',
  cases: T(['TC-06', 'TC-47', 'TC-09', 'TC-07', 'TC-41', 'TC-42', 'TC-43', 'TC-50', 'TC-51', 'TC-52', 'TC-53', 'TC-54']),
  data: dataBlock(['a7'], `- **ta1 is REUSED READ-ONLY** for the blocked-closure cases: qa.psm12534.a1@softxpertdev.com, account 814095, Anaheim mbx 33885, sub 467229, item 859248 = pending AUTOMATED shipment. FIRST verify (item-by-barcode 859248) that the automated shipment is still pending and the account Active; if not, TC-06/TC-47/TC-41/TC-50–54 that rely on it are BLOCKED (do not create a shipment). Every close attempt on ta1 must be REJECTED; if a closure ever succeeds, stop and report it as a FAIL immediately.
- a7 = the "ta7" (TC-07): lock the Scan op of a7 item #0 (find its op id via item-by-barcode last_mail_operation_id) and try to close → must be blocked. TC-53: close(account_id=814095, subscription_ids=[a7's Anaheim sub]) → rejected, nothing closed.${HOW}\n- Steps/expected: ${C34}`),
  common: 'test/psm-12534/00-common.md', refs: ['test/psm-12534/02-ta1-blocked-and-negatives.md'] });

if (want('r03')) spec('r03-12534-request-mode.md', { target: OP, type: 'R94 regression — PSM-12534 close REQUEST mode at Atlanta + Manager confirm/reject (smoke TC-12/14)', story: 'PSM-12534',
  cases: [...T(['TC-12', 'TC-13', 'TC-18', 'TC-14', 'TC-15', 'TC-57', 'TC-59', 'TC-16', 'TC-46', 'TC-48', 'TC-17'])],
  data: dataBlock(['t1', 't2'], `- t1 = the "tat1" (request → Manager CONFIRMS); t2 = the "tat2" (request → duplicate request rejected → Manager REJECTS). Operator operator_atlanta (Atlanta, site 1248; request mode — verify store setting 70 is still unset first). If the Atlanta web login hangs, inject the API token into localStorage auth_token + auth_token_date.
- ALSO record for PSM-12707 TC-74 (PSM-T38887): while t1's close request is pending, Atlanta Reports → Closed Accounts must NOT list t1 (this is the same check as TC-18 part 1 — report it as an extra line R-12707-TC-74).${HOW}\n- Steps/expected: ${C34}`),
  common: 'test/psm-12534/00-common.md', refs: ['test/psm-12534/03-tat1-request-mode.md', 'test/psm-12534/04-tat2-request-reject.md'] });

if (want('r04')) spec('r04-12534-multistore-discard.md', { target: OP, type: 'R94 regression — PSM-12534 multi-store closure + Closed Accounts discard (smoke TC-22)', story: 'PSM-12534',
  cases: T(['TC-19', 'TC-20', 'TC-21', 'TC-44', 'TC-24', 'TC-55', 'TC-22', 'TC-23', 'TC-26', 'TC-25']),
  data: dataBlock(['m1', 'c1', 'c2'], `- m1 = the "tam" (Anaheim + Albuquerque). c1 / c2 = the closed-account pair for TC-22/23/25/26: first CLOSE both directly (operator_admin → Close Account), then: TC-26 cancel the Discard on c1, TC-22 Discard c1 (only c1's items change), TC-23 c2 untouched by it, TC-25 Discard Selected with c2 + m1's Anaheim row.${HOW}\n- Steps/expected: ${C34}`),
  common: 'test/psm-12534/00-common.md', refs: ['test/psm-12534/05-tam-multistore.md', 'test/psm-12534/10-ta2-mobile-and-discard.md'] });

if (want('r18')) spec('r18-12534-role-demo.md', { target: OP, type: 'R94 regression — PSM-12534 Operator role + manual-shipment store (DEMO)', story: 'PSM-12534',
  cases: T(['TC-63', 'TC-64', 'TC-61', 'TC-62']),
  data: dataBlock(['r1', 'd1'], `- r1 = the "ta3" (Operator role operator_role = qa.psm12419.op@ closes, then discards from Closed Accounts).
- d1 = the "tad" at DEMO (instore 8, site 111, manual shipping labels). Operator operator_demo = abdelrahman.gaber@softxpertdev.com (if its login fails with the default password → TC-61/62 BLOCKED, do not reset anything). Before TC-61 the customer d1 must create a MANUAL shipment (Forward) request for item #0 in the Mailbox (DEMO brand, log in at the DEMO mailbox URL if appbeta rejects the brand; d1 has no payment card — if the Forward needs payment or cannot be submitted, TC-61/62 are BLOCKED with the exact message).${HOW}\n- Steps/expected: ${C34}`),
  common: 'test/psm-12534/00-common.md', refs: ['test/psm-12534/06-ta3-operator-role.md', 'test/psm-12534/09-tad-demo-manual-shipment.md'] });

if (want('r05')) spec('r05-12707-rows-counts.md', { target: OP, type: 'R94 regression — PSM-12707 Closed Accounts rows, counts and API (smoke TC-01/05/10/11/55)', story: 'PSM-12707',
  cases: T(['TC-05', 'TC-01', 'TC-10', 'TC-11', 'TC-02', 'TC-03', 'TC-09', 'TC-12', 'TC-14', 'TC-15', 'TC-55']),
  data: dataBlock(['p1', 'p2', 'p3', 'p4'], `- p1: customer DEACTIVATES the Anaheim address (TC-01), then assign 2 new items to it (TC-10/11: Total = 3 + 2, New = 2; an item assigned before stays out of New).
- p2: customer UNSUBSCRIBES the Anaheim address (status 6, TC-02). TC-15: on p2 the items present at unsubscribe get automatic Discard - Pending → the row must not be listed while ALL its remaining items have pending Discard (record what you see).
- p3: operator_admin closes p3's Anaheim subscription, then Manager SUSPENDS the account (TC-03 → row still listed for a Suspended account). TC-12: later the Manager closes p3's whole account → Closing Date stays the first (Anaheim) closing date.
- p4: multi-store counts (TC-09): close p4's Anaheim subscription only; Anaheim report shows only Anaheim items; Albuquerque report (operator_albuquerque) does not list p4.
- TC-14: increase the count via Upload By Customer AND Assign Mail → Pending (assign one of YOUR uploaded pending items); Flagged/Returned only if you can create such an item yourself, otherwise note "channel not available".
- TC-05: any existing Closed account still listed as before (read-only).${HOW}\n- Steps/expected: ${C07}`),
  common: 'test/psm-12707/00-common.md', refs: ['test/psm-12707/02-report-ui.md', 'test/psm-12707/03-assign-and-mixed-discard.md', 'test/psm-12707/01-api.md', 'test/psm-12707/07-reclose-and-dates.md'] });

if (want('r06')) spec('r06-12707-discard.md', { target: OP, type: 'R94 regression — PSM-12707 report Discard (smoke TC-27/29)', story: 'PSM-12707',
  cases: T(['TC-27', 'TC-31', 'TC-32', 'TC-34', 'TC-35', 'TC-28', 'TC-29', 'TC-47', 'TC-51', 'TC-57', 'TC-58', 'TC-59', 'TC-60', 'TC-61']),
  data: dataBlock(['q1', 'q2', 'q3'], `- q1: customer deactivates Anaheim → TC-27 Discard the row (all remaining items → Discard/Recycle Complete at once), TC-31 its Albuquerque item untouched, TC-34 account/subscription statuses unchanged, TC-35 no fee / plan allowance (Usage Details before/after), TC-47 a second Discard on the same row → 403 code 257 / "Cannot recycle this account items.", TC-61 API Discard sent twice → no duplicate.
- q2: put a customer Discard request on Anaheim item #0 first, then operator closes the Anaheim subscription → TC-32 report Discard creates no second request for item #0; TC-51 run that Discard as operator_role; TC-57 API recycle-account-items creates requests only for the closed subscription's items.
- q3: operator closes q3's Anaheim subscription, Manager suspends the account → TC-28; then close the whole account → TC-29 Discard of a Closed account as before.
- TC-58 (active-only account → reject): run it on q3 at the very start, while all its subscriptions are still Active. TC-59 another store's account: Discard an Albuquerque-only closed row as operator_admin → rejected. TC-60 no token / customer token.${HOW}\n- Steps/expected: ${C07}`),
  common: 'test/psm-12707/00-common.md', refs: ['test/psm-12707/04-qa1-counts-discard.md', 'test/psm-12707/08-discard-roles-logs.md', 'test/psm-12707/01-api.md', 'test/psm-12707/03-assign-and-mixed-discard.md'] });

if (want('r19')) spec('r19-12707-lifecycle.md', { target: OP, type: 'R94 regression — PSM-12707 reactivation / re-closing / preserved mail (smoke TC-38)', story: 'PSM-12707',
  cases: T(['TC-38', 'TC-39', 'TC-41', 'TC-42', 'TC-43', 'TC-45', 'TC-71', 'TC-72', 'TC-75']),
  data: dataBlock(['q4', 'q5'], `- q4: customer deactivates Anaheim (auto Discard - Pending on its items) → Discard one row item flow per TC-41 (report Discard completes the rest) → customer resubscribes the SAME Anaheim address → TC-38 row removed, TC-39 the pending customer Discard kept, TC-41 Discard Completed items not restored → customer deactivates again → TC-42 count reset + new automatic Discard requests → operator closes it again → TC-43 / TC-45.
- q5: TC-72 operator closes q5's Anaheim subscription (account stays Active via Albuquerque) → preserved items in Mail Items, New = 0; TC-71 then operator closes the whole account (Albuquerque too, operator_albuquerque) → preserved, New 0; TC-75 report Discard → items straight to Discard Completed, no requests.${HOW}\n- Steps/expected: ${C07}`),
  common: 'test/psm-12707/00-common.md', refs: ['test/psm-12707/05-b2-lifecycle.md', 'test/psm-12707/06-preserved-mail.md', 'test/psm-12707/07-reclose-and-dates.md'] });

const D25 = (keys, extra) => dataBlock(keys, `- **Renew Storage APPROVED by the tester for THIS run, ONLY with accountId = one of YOUR DATA account ids** (Developer Dashboard https://ml-api-beta.maillabs.com/developer-dashboard → Commands → Renew Storage → accountId + date). NEVER run it without an accountId or for any other account. Read the results in Jobs → Storage Renewal / the storage-renewal page and the Mailbox Usage Details.
- Your items were assigned today (2026-12-02): use future "date" values in Renew Storage (e.g. reactivation date + free days + 3) instead of waiting; write every date you used.
- Plan: Startup Mailroom monthly (Anaheim plan 9371, Albuquerque 16361) — read its free storage days and daily storage price from the plan before computing expected days/amounts.
${extra}${HOW}\n- Steps/expected (no story spec files exist for PSM-12725 — follow the cases JSON): ${C25}; rules: the PSM-12725 gap analysis in 01_Gap-Analysis.`);
if (want('r07')) spec('r07-12725-storage-a.md', { target: MB, type: 'R94 regression — PSM-12725 storage from reactivation (smoke TC-01/04/05/20/32) + DR PSM-12635', story: 'PSM-12725',
  cases: [...T(['TC-20', 'TC-01', 'TC-04', 'TC-05', 'TC-06', 'TC-32', 'TC-33', 'TC-21', 'TC-47', 'TC-25', 'TC-09', 'TC-46']), ['DR-PSM-12635']],
  data: D25(['s1', 's2', 's3'], `- s1 = "test account A/B": Anaheim deactivated by the customer, new item assigned while deactivated (X1), Albuquerque item stays active (B2) → TC-01, then resubscribe → TC-04/05/06/32/33/25.
- s2: avoid-storage rule cases TC-21 (rule ON) and TC-47 (rule OFF), same deactivate → assign → reactivate flow.
- s3: Manager closes the WHOLE account → assign items while Closed → Manager reopens → TC-09 (from reopen date), TC-46 (items assigned before closing keep their assignment date) and **R-DR-PSM-12635** (PSM-12635 fixed: items assigned while Closed are NOT charged from their original assignment date after reopen — charged only from the reopen date).
- TC-20: items assigned BEFORE the deactivation keep the current calculation (check on s1's Anaheim items #0/#1 — note they get automatic Discard - Pending at customer deactivation; if that stops storage, record it and use the Albuquerque item as the before-item baseline).`) });
if (want('r08')) spec('r08-12725-storage-b.md', { target: MB, type: 'R94 regression — PSM-12725 storage: other statuses, re-closure, discards', story: 'PSM-12725',
  cases: T(['TC-02', 'TC-03', 'TC-07', 'TC-10', 'TC-11', 'TC-12', 'TC-13', 'TC-14', 'TC-15', 'TC-16', 'TC-18']),
  data: D25(['s4', 's5', 's6'], `- s4: TC-02 (operator closes Anaheim, Manager suspends the account → Closed-sub items no storage, Suspended-sub items keep accruing), TC-03 (unsubscribed) can use s5 before its reactivation.
- s5: deactivate → assign → resubscribe (TC-14 pending Discard kept, TC-15 no storage while Discard pending, TC-16 customer cancels the Discard → storage resumes without free-day reset) → TC-07 plan change after reactivation → TC-10 second closure → TC-11 customer deactivates again (automatic Discard requests).
- s6: TC-12 operator closes the account after reactivation (no automatic Discards), TC-13 Manager deactivates the subscription after reactivation, TC-18 the other active subscription's storage unchanged.`) });

const D34 = (keys, extra) => dataBlock(keys, `- "Covered item" = item assigned WHILE its store subscription is Closed / Deactivated / Unsubscribed. Build it: customer deactivates/unsubscribes the Anaheim address (or operator closes it), then assign NEW items to that Anaheim mailbox through Upload By Customer. Items #0..#n in DATA were assigned BEFORE (they get automatic Discard - Pending when the customer deactivates).
- Current rule (2026-11-26, overrides the reference): Move to folder, Star, Download, Email as PDF ALLOWED on before- and after-items; everything else → "Action Not Allowed" dialog (UI) / **422 code 9499** (API). The store option "Require USPS Form 1583 for Mail Operations" stays as it is (do NOT change store settings); if an API call returns 403 code 123 consent, record it as FAIL (K1 regression).
${extra}${HOW}\n- Steps/expected: ${C34x}`);
if (want('r09')) spec('r09-12734-single-ops.md', { target: MB, type: 'R94 regression — PSM-12734 covered items UI + single operations (smoke TC-01/02/05/14/15/18) + DR 12813/12808', story: 'PSM-12734',
  cases: [...T(['TC-01', 'TC-02', 'TC-08', 'TC-05', 'TC-12', 'TC-10', 'TC-14', 'TC-15', 'TC-17', 'TC-18', 'TC-19', 'TC-20', 'TC-09', 'TC-75', 'TC-11']), ['DR-PSM-12813'], ['DR-PSM-12808']],
  data: D34(['u1', 'u2'], `- u1: customer UNSUBSCRIBES (or deactivates — record which) the Anaheim address, assign 2 covered items → TC-01/02/08/05/12/10/14 (Albuquerque items = active store) /15/17/18/19/20/09/75, DR-PSM-12813 (Transfer → subscription restriction message, not "no active mailboxes"), DR-PSM-12808 (Star a covered item → ALLOWED now; unstar after).
- u2: operator_admin closes u2's Anaheim subscription, assign 1 covered item → TC-11.`),
  common: 'test/psm-12734/12-update-common.md', refs: ['test/psm-12734/01-view-ui.md', 'test/psm-12734/02-single-ops.md', 'test/psm-12734/04-old-items.md', 'test/psm-12734/14-update-deactivated.md'] });
if (want('r10')) spec('r10-12734-api-dr.md', { target: MB, type: 'R94 regression — PSM-12734 API (smoke TC-65/67) + DR 12810/12814–12819/12834/12809', story: 'PSM-12734',
  cases: [...T(['TC-65', 'TC-66', 'TC-67', 'TC-69', 'TC-70', 'TC-78']), ['DR-PSM-12810'], ['DR-PSM-12814'], ['DR-PSM-12815'], ['DR-PSM-12816'], ['DR-PSM-12817'], ['DR-PSM-12818'], ['DR-PSM-12819'], ['DR-PSM-12834'], ['DR-PSM-12809']],
  data: D34(['v1'], `- v1: customer deactivates the Anaheim address, assign 2 covered Envelopes + 2 covered **Large Envelopes** (Consolidate needs 2+ consolidatable items: \`UPLOAD_TYPE="Large Envelope"\`). Albuquerque items = eligible items for TC-69 (bulk: only eligible ids processed).
- One DR line per operation: Pickup (12810), Discard/recycle (12814), Open & Scan (12815), Return (12816), Consolidate (12817), Shred (12818), Forward/ship (12819: 422 not 500), Rescan (12834, needs a scanned covered item — if none can exist, use a before-item that was scanned or mark BLOCKED with reason), Move to folder (12809: ACCEPTED, by design). Capture the request the UI sends for each operation on an ELIGIBLE item first, then replay it on the covered item. Show the exact request + HTTP response for each.
- TC-70 Account API-key request: if the account has no API key and you cannot create one without changing account settings, mark BLOCKED.`),
  common: 'test/psm-12734/12-update-common.md', refs: ['test/psm-12734/05-api.md', 'test/psm-12734/10-api-retry.md'] });
if (want('r11')) spec('r11-12734-automation-close.md', { target: MB, type: 'R94 regression — PSM-12734 automations, reactivation, closing, remote login (smoke TC-45/79)', story: 'PSM-12734',
  cases: T(['TC-60', 'TC-61', 'TC-52', 'TC-38', 'TC-39', 'TC-40', 'TC-42', 'TC-45', 'TC-46', 'TC-79', 'TC-57', 'TC-58']),
  data: D34(['w1', 'w2', 'w3'], `- w1: customer deactivates Anaheim, covered items → TC-60 (Manager Remote Login view + Action Not Allowed), TC-61 (Operator remote login), TC-52 (no 1583 banner/tab change when a covered item arrives), automations TC-38/39/40/42 (create the user automation rules on w1 yourself; delete them at the end), then TC-45 customer resubscribes → operations return.
- w2: operator closes Anaheim → covered item → TC-46 customer re-adds the address → operations return. Then TC-57/58: close the whole w2 account (customer or operator per the case) → no Discard requests for covered items; earlier automatic Discards kept.
- w3: TC-79 Manager closes ONE subscription (Anaheim) of the multi-address account → only Move/Star/Download/Email PDF on its before/after items.`),
  common: 'test/psm-12734/12-update-common.md', refs: ['test/psm-12734/06-remote-login.md', 'test/psm-12734/09-multi-automation-reactivation.md', 'test/psm-12734/07-opclose-and-close.md', 'test/psm-12734/08-single-reopen.md', 'test/psm-12734/13-update-manager-close.md'] });

if (want('r17')) spec('r17-operator-dr.md', { target: OP, type: 'R94 regression — Operator defect regression: PSM-12761, PSM-12762, PSM-12603, PSM-12630, D37', story: 'DR',
  cases: [['DR-PSM-12761'], ['DR-PSM-12762'], ['DR-PSM-12603'], ['DR-PSM-12630'], ['DR-D37']],
  data: dataBlock(['x1'], `- x1: customer UNSUBSCRIBES x1's Anaheim address first (Active account, store-6 subscription status 6).
- DR-PSM-12761: Assign Mail → Pending → assign one of YOUR uploaded pending items to x1 (search its Anaheim mailbox) → toast must read "Mail assigned to QA R94X1 - <mailbox>." (not "null"); Upload New Mail → Upload By Customer → search x1's name and mailbox → the Mailbox column shows the number (not blank).
- DR-PSM-12762: create a PNG envelope image showing "QA R94X1" and its Anaheim mailbox number (e.g. render a small HTML page with playwright-cli and screenshot it), Bulk Upload it, then open the item (Assign Mail → Pending / Assigned) → the recipient x1 is AI-suggested ("AI suggested" label, correct name + mailbox).
- DR-PSM-12603: assign one uploaded item to the Closed QA account qa.psm12734.close@softxpertdev.com (account 814126, Anaheim mbx 41922, QA-owned, approved) → no push notification and no New Mail email (developer dashboard Logs → Queued Events / Email, read-only; DB push_notification SELECT).
- DR-PSM-12630: Reports → Closed Accounts: a 0 in "New Items After Closing" is system grey rgb(197,197,197) / #C5C5C5 and not a link.
- DR-D37: Assign Mail recipient dropdown at 390 px width: Closed label + full mailbox number visible (no clipping).
- Upload pending items for yourself with \`node tools/psm_bulk_upload.js anaheim-admin@softxpertdev.com 3 test/psm-12419/envelope-sample.png "<SESSION_DIR>/screenshots"\` and use only those ops.`),
  refs: [] });

if (want('r20')) spec('r20-12734-bulk.md', { target: MB, type: 'R94 regression — PSM-12734 bulk selection dialogs (mixed / all restricted)', story: 'PSM-12734',
  cases: T(['TC-06', 'TC-07', 'TC-31', 'TC-33', 'TC-34', 'TC-77']),
  data: D34(['b1'], `- b1: customer deactivates the Anaheim address → Anaheim items #0..#3 are BEFORE-items (automatic Discard - Pending); assign 2 NEW covered items to the Anaheim mailbox (Upload By Customer). Albuquerque items = eligible.
- TC-06 / TC-31 / TC-32-style mixed selection: covered + Albuquerque items → "Please Confirm — {n} of the selected mail items cannot be processed …" → Confirm processes ONLY the Albuquerque items (use Open & Scan or Move-type operations that are cheap; record which). TC-07 / TC-33 all-restricted → "Action Not Allowed — {n} of the selected …", nothing processed. TC-34 an item excluded for another reason too (e.g. already has a pending request) lists both reasons. TC-77 before + after items together all counted as restricted.`),
  common: 'test/psm-12734/12-update-common.md', refs: ['test/psm-12734/03-bulk.md', 'test/psm-12734/14-update-deactivated.md'] });
