// R94 S2+S3 regression — STAGE pass (Smoke + Defect Regression, 66 cases). Run: REG_ENV=stage node tools/r94reg_specs_pre_def.js
process.env.REG_ENV = 'stage';
const { spec, dataBlock } = require('./build_r94reg_specs');
const only = process.argv.slice(2); const want = (f) => !only.length || only.some((o) => f.startsWith(o));
const T = (ids) => ids.map((i) => [i]);
const OP = 'https://operatorstage.postscanmail.com/'; const MB = 'https://appstage.postscanmail.com/login';
const C = (story) => ({
  'PSM-12534': 'releases/R94/R94 S2/PSM-12534 - Preserve Mail Items When an Operator Closes or Requests to Close an Account/02_Test-Cases/PSM-12534_cases.json',
  'PSM-12707': 'releases/R94/R94 S2/PSM-12707 - Operator - Closed Accounts Report and Discard — Handle Mail Assigned After Store Subscription Closing or Deactivation/02_Test-Cases/PSM-12707_cases.json',
  'PSM-12725': 'releases/R94/R94 S2/PSM-12725 - Mailbox - Storage Fees — Start Storage Counting After Store Subscription Reactivation/02_Test-Cases/PSM-12725_cases.json',
  'PSM-12734': 'releases/R94/R94 S2/PSM-12734 - Mailbox — Display Mail Assigned After Store Subscription Closing or Deactivation and Restrict Operations/02_Test-Cases/PSM-12734_cases.json',
}[story]);
const HOW = `
## How to build states on YOUR DATA accounts (stage; always prefix PSM_API=https://ml-api-stage.maillabs.com/api/v2)
- Customer requests: \`node tools/psm_op.js user:<email> POST /items/actions/open '{"ids":[<itemId>]}'\` (Scan), \`/items/actions/shred '{"ids":[..],"ddc":0}'\`, \`/items/actions/recycle '{"ids":[..],"ddc":0}'\` (Discard).
- More items: Operator → Upload New Mail → Upload By Customer (search the mailbox) with test/psm-12419/envelope-sample.png, or \`OP_URL=https://operatorstage.postscanmail.com/ PW_CHANNEL=chrome node tools/psm_bulk_upload.js <operatorEmail> <n> test/psm-12419/envelope-sample.png "<SESSION_DIR>/screenshots"\` then assign ONLY your own new pending ops (\`node tools/psm12734_data.js find|assign …\`). Large Envelope: \`UPLOAD_TYPE="Large Envelope"\`.
- Customer deactivates / unsubscribes an address: Mailbox → Settings → Mailing Addresses (keep another active address unless the case closes the account).
- Operator closes: Operator → Customers → <mailbox> → Close Account. Manager (helmy): /dashboard/customers/<accountId> → confirm/reject close requests, Close Account (tick single subscriptions), Reopen, Remote Login.
- Item checks: \`node tools/psm_op.js anaheim-admin@softxpertdev.com GET "/items/actions/barcode?barcode=<barcode>"\` (operation_id 8 Scan, 9 Shred, 10 Discard, 5 Ship; status ids: 17 Forward Pending, 18 Forward Canceled — READ statuses before any destructive step).
- VERIFY every precondition from live data before a destructive action; if it is not met, mark the case BLOCKED instead of proceeding.`;
const D = (keys, extra) => dataBlock(keys, `${extra}
- STAGE SMOKE: ignore any DR-PSM line or account named in the text above that is not in your Cases list / DATA block (e.g. s3, DR-PSM-12635/12813/12808). For TC-65/TC-67 (API) use u1's covered items: GET /items list; Pickup, Discard, Shred, Forward (never pay), Return, Consolidate → 422 9499/9501 with the 1583 option unchecked. For TC-45 add the test card first if the plan step asks for payment.${HOW}`);

if (want('p1')) spec('p1-12534-closure.md', { target: OP, type: 'R94 STAGE — PSM-12534 smoke (operator closure / close request / discard)', story: 'PSM-12534',
  cases: T(['TC-01', 'TC-45', 'TC-02', 'TC-08', 'TC-22', 'TC-12', 'TC-14']),
  data: D(['a4', 't1'], `- FIRST determine the Anaheim close mode on stage: the store setting value is obfuscated ("Zoho"), so observe it. Close **t1** first (Operator → Customers → t1 mailbox → Close Account): if a close REQUEST is sent ("Your request has been sent successfully.") run TC-12 on t1 and TC-14 (Manager confirms) and then use a Manager-confirmed closure of a4 for TC-01/02/45 checks (note the mode in every verdict); if it closes DIRECTLY, t1 = the direct-close account and TC-12/TC-14 are BLOCKED (no request-mode store, same as beta B2).
- a4 = main closure account: item #0 Scan, #1 Shred, #2 Discard pending, #3–#5 none. TC-02: after closure Scan + Shred canceled, Discard still pending, no Recycle. TC-08: Reports → Closed Accounts lists a4 with Total = all its items. TC-22: Discard a4's row in Closed Accounts → only a4's items.
- Steps/expected: ${C('PSM-12534')}`),
  common: 'test/psm-12534/00-common.md', refs: ['test/psm-12534/01-ta4-direct-close.md', 'test/psm-12534/03-tat1-request-mode.md', 'test/psm-12534/10-ta2-mobile-and-discard.md'] });

if (want('p2')) spec('p2-12707-report.md', { target: OP, type: 'R94 STAGE — PSM-12707 smoke (Closed Accounts rows, counts, Discard, API)', story: 'PSM-12707',
  cases: T(['TC-05', 'TC-01', 'TC-10', 'TC-11', 'TC-27', 'TC-38', 'TC-29', 'TC-55']),
  data: D(['k1', 'k2', 'k3'], `- k1: customer DEACTIVATES the Anaheim address → TC-01 row listed; assign 2 new items to its Anaheim mailbox → TC-10 (Total includes them) / TC-11 (New = 2, before-items not counted); then TC-27 Discard the row (all remaining → Discard/Recycle Complete at once; Albuquerque item untouched).
- k2: customer deactivates Anaheim, then resubscribes the SAME address → TC-38 row removed.
- k3: operator closes the whole account (Anaheim only) → TC-29 Discard the Closed account's row as before.
- TC-05: an existing Closed account is still listed (read-only). TC-55: API GET /service-sites/101/account-store-subscriptions… returns the rows for closed / deactivated / unsubscribed subscriptions.
- Known rule: items with a pending Discard are not counted and an all-pending row is hidden (by design).
- Steps/expected: ${C('PSM-12707')}`),
  common: 'test/psm-12707/00-common.md', refs: ['test/psm-12707/02-report-ui.md', 'test/psm-12707/04-qa1-counts-discard.md', 'test/psm-12707/05-b2-lifecycle.md', 'test/psm-12707/01-api.md'] });

if (want('p3')) spec('p3-12725-storage.md', { target: MB, type: 'R94 STAGE — PSM-12725 smoke + DR PSM-12635 (storage after reactivation)', story: 'PSM-12725',
  cases: T(['TC-20', 'TC-01', 'TC-04', 'TC-05', 'TC-32']),
  data: D(['s1'], `- **Renew Storage APPROVED by the tester for this stage run, ONLY with accountId = s1's or s3's account id** (dashboard https://ml-api-stage.maillabs.com/developer-dashboard, admin/1234 → Commands → Renew Storage → accountId + date). NEVER without an accountId or for another account. Use future dates (items were assigned 2026-12-07) and write every date used.
- s1: Anaheim deactivated by the customer → assign a covered item X1 → TC-01 (no storage while deactivated, Albuquerque item still accrues) → customer resubscribes → TC-04 (counting from the reactivation date), TC-05 (full free days), TC-32 (usage API). TC-20: items assigned BEFORE the deactivation keep the current calculation.
- s3 → **R-DR-PSM-12635**: Manager closes the WHOLE account → assign items while Closed → Manager reopens → those items are charged only from the reopen date, not from their assignment date.
- Steps/expected: ${C('PSM-12725')}; rules: the PSM-12725 gap analysis.`), refs: [] });

const RULE34 = `- Current rule (2026-11-26): Move to folder, Star, Download, Email as PDF ALLOWED on items assigned before AND after the deactivation; every other operation → "Action Not Allowed" dialog (UI) / **422 code 9499** (API). If the API returns 403 code 123 (consent) record it as FAIL (K1 regression).\n`;
if (want('p4')) spec('p4-12734-ui.md', { target: MB, type: 'R94 STAGE — PSM-12734 smoke UI + DR PSM-12813 / PSM-12808', story: 'PSM-12734',
  cases: T(['TC-01', 'TC-02', 'TC-05', 'TC-14', 'TC-15', 'TC-18', 'TC-65', 'TC-67', 'TC-79', 'TC-45']),
  data: D(['u1', 'w3'], `${RULE34}- u1: customer deactivates the Anaheim address, assign 2 NEW covered items to it (Upload By Customer) → TC-01/02/05/15/18, TC-14 (Albuquerque items keep all operations), DR-PSM-12813 (Transfer → subscription restriction, not "no active mailboxes"), DR-PSM-12808 (Star a covered item → allowed; unstar after); finally TC-45 customer resubscribes → operations return.
- w3: TC-79 Manager closes ONE subscription (Anaheim) of the multi-address account → only Move/Star/Download/Email PDF on its before/after items.
- Steps/expected: ${C('PSM-12734')}`),
  common: 'test/psm-12734/12-update-common.md', refs: ['test/psm-12734/01-view-ui.md', 'test/psm-12734/02-single-ops.md', 'test/psm-12734/13-update-manager-close.md', 'test/psm-12734/14-update-deactivated.md'] });

if (false && want('p5')) spec('p5-12734-api-dr.md', { target: MB, type: 'R94 STAGE — PSM-12734 smoke API + DR PSM-12810/12814–12819/12834/12809', story: 'PSM-12734',
  cases: [...T(['TC-65', 'TC-67']), ...['DR-PSM-12810', 'DR-PSM-12814', 'DR-PSM-12815', 'DR-PSM-12816', 'DR-PSM-12817', 'DR-PSM-12818', 'DR-PSM-12819', 'DR-PSM-12834', 'DR-PSM-12809'].map((x) => [x])],
  data: D(['v1'], `${RULE34}- v1: customer deactivates the Anaheim address; assign 2 covered Envelopes + 2 covered **Large Envelopes** (Consolidate needs 2+ consolidatable items). One DR line per operation: Pickup (12810), Discard/recycle (12814), Open & Scan (12815), Return (12816), Consolidate (12817), Shred (12818), Forward/ship (12819: 422, not 500), Rescan (12834: needs a scanned covered item; if impossible BLOCKED with reason), Move to folder (12809: ACCEPTED by design). Capture the request the UI sends on an ELIGIBLE (Albuquerque) item first, then replay it on the covered item; show the exact request + HTTP response for each.
- Steps/expected: ${C('PSM-12734')}`),
  common: 'test/psm-12734/12-update-common.md', refs: ['test/psm-12734/05-api.md', 'test/psm-12734/10-api-retry.md'] });

if (want('p6')) spec('p6-12552-notifications.md', { target: MB, type: 'R94 STAGE — PSM-12552 smoke (no AI-summary-ready notifications)', story: 'PSM-12552',
  cases: T(['TC-01', 'TC-02', 'TC-08', 'TC-09', 'TC-25']),
  data: D(['ai1'], `- ai1 replaces "aiowner" of the references (abdelrhman@ does not exist on stage). It has 4 Anaheim items: request Open & Scan on them (customer API) and complete the scans as anaheim-admin@ in Operator → Requests (upload a 1-page PDF); then request AI summaries. AI summaries WORK on stage (unlike beta). Check push / in-app / email via the dashboard Logs (Queued Events, Email; read-only) and DB push_notification / notification (SELECT only).
- TC-09: assign 1 more item to ai1 → "New Mail Delivered" push + email still sent. TC-08: turn ON "Generate AI summaries after scanning" on ai1 (Settings → Automations) before one scan → Scan Complete push + email still sent; turn it OFF at the end.`),
  refs: ['test/psm-12552/a-owner-summary.md', 'test/psm-12552/c-automation-rule.md', 'test/psm-12552/d-other-notifications.md', 'test/psm-12552/f-api.md'] });

if (want('p7')) spec('p7-s3-stories.md', { target: OP, type: 'R94 STAGE — S3 smoke: PSM-12561 RA email, PSM-12791 print label, PSM-12773 next number', story: 'PSM-12773',
  cases: [...[['TC-01'], ['TC-02'], ['TC-22'], ['TC-25'], ['TC-31']]],
  extra: `
## Also run in this executor (other stories — report them with these ids)
- PSM-12791: R-12791-TC-01 (PSM-T38914) no printer icon beside the customer name; R-12791-TC-02 (PSM-T38915) Print Customer Label dialog not reachable; R-12791-TC-13 (PSM-T38926) "1. Label Mail Items" still on Upload Mail; R-12791-TC-14 (PSM-T38927) barcode label Print still starts (no DYMO here → "Please install a compatible DYMO printer." is the expected end). Use any Active / Closed Anaheim customer READ-ONLY (e.g. qa.r94pre.k2 before p2 changes it is not required — any customer page works).
- PSM-12561: R-12561-TC-01 (PSM-T38892) RA Email = brand support email; R-12561-TC-04 (PSM-T38895) self-brand store shows its own support email; R-12561-TC-09 (PSM-T38900) other RA fields unchanged; R-12561-TC-18 (PSM-T38909) API brand_store.support_email with with_brand_store=1. Find (DB, SELECT only) an ACTIVE stage customer with a Registered Agent on a store whose brand store is another store, and one on a self-brand store; open them READ-ONLY via Manager → Customers → Remote Login. If none exists, BLOCKED with the query you ran. NEVER click the RA row toggle.
- PSM-12773: you OWN store 6 Mailbox Settings during this run (operator_admin). Record the live baseline first (Random or Sequential, ranges, alias, Hide) and RESTORE it at the end. Derive expected next numbers from the live DB (account_instore_subscription.mailbox_number for instore 6 + released_mailbox_numbers) and the rule (lowest free from the first range's From; released numbers first; closed > ~6 months reused — accepted). TC-13 (new customer gets the number) is done by the orchestrator, not you.`,
  data: '## DATA\nRead-only customers (any) + store 6 settings (restore baseline). No customer creation.',
  common: 'test/psm-12773/00-common.md', refs: ['test/psm-12773/01-store6-range-matrix.md', 'test/psm-12791/00-common.md', 'test/psm-12561/00-common.md'] });

if (false && want('p8')) spec('p8-operator-dr.md', { target: OP, type: 'R94 STAGE — Operator defect regression: PSM-12761, PSM-12762, PSM-12603, PSM-12630, D37', story: 'DR',
  cases: [['DR-PSM-12761'], ['DR-PSM-12762'], ['DR-PSM-12603'], ['DR-PSM-12630'], ['DR-D37']],
  data: D(['x1', 'c9'], `- x1: customer UNSUBSCRIBES x1's Anaheim address first (Active account, store-6 subscription status 6).
- DR-PSM-12761: Assign Mail → Pending → assign one of YOUR uploaded pending items to x1 → toast "Mail assigned to QA R94PX1 - <mailbox>." (not "null"); Upload By Customer → search x1 → Mailbox column shows the number.
- DR-PSM-12762: render a PNG envelope with "QA R94PX1" + its Anaheim mailbox number (small HTML page → screenshot), Bulk Upload it → the item is AI-suggested to x1 ("AI suggested", correct name + mailbox).
- DR-PSM-12603: operator closes c9 (Close Account), then assign one uploaded item to it → no push notification and no New Mail email (dashboard Logs read-only + DB push_notification SELECT).
- DR-PSM-12630: Reports → Closed Accounts: a 0 in "New Items After Closing" is system grey #C5C5C5, not a link. DR-D37: Assign Mail recipient dropdown at 390 px: Closed label + full mailbox number visible.`), refs: [] });
