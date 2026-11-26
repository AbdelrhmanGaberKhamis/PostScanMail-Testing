// PSM-12734 risks & progress report (Phase 11 style) from the run's run-summary.json.
// node tools/build_12734_progress.js "<run dir>"
const fs = require('fs'); const path = require('path');
const runDir = path.resolve(process.argv[2]);
const S = JSON.parse(fs.readFileSync(path.join(runDir, 'run-summary.json'), 'utf8'));
const out = path.join(runDir, '..', '..', '..', '00_Sprint-Reports', '11_Risks-Progress', 'PSM-12734_Risks-Progress_2026-11-26.md');
const s = S.summary; const tc = S.testCases;
const by = (st) => tc.filter((c) => c.status === st).map((c) => c.id).join(', ') || '—';
const pct = Math.round(((s.total - tc.filter((c) => c.status === 'na').length) / s.total) * 100);
const md = `# PSM-12734 – Risks & Progress (2026-11-26)

**Story:** PSM-12734 Mailbox — Display Mail Assigned After Store Subscription Closing or Deactivation and Restrict Operations (R94 S2, sprint ended 2026-11-25) · **Status:** In Progress — re-tested 2026-11-26 after the tester update (Move / Star / Download / Email PDF allowed on items before and after; everything else restricted)
**Online execution report:** https://claude.ai/artifact/LbTDXWK4XgVifdrEZWtU93 · Zephyr cycle PSM-R6

## Progress
| Metric | Value |
|---|---|
| Test cases | ${s.total} |
| Executed | ${pct}% |
| Pass | ${s.passed} |
| Fail | ${s.failed} (${by('failed')}) |
| Blocked | ${s.blocked} (${by('blocked')}) |
| Question (tester/PO decision) | ${tc.filter((c) => c.status === 'warning').length} (${by('warning')}) |
| Not run | ${tc.filter((c) => c.status === 'na').length} (${by('na')}) |
| Defects | ${S.defects.map((d) => `D${d.id} ${d.jira || "not filed"} (${d.severity}, ${d.status.split(" ")[0]})`).join(" · ")} + known issue K1 |

## What works
- Covered items (assigned while the store subscription is closed / deactivated) appear in the inbox with the closed address pill; filter by address and the 1583 wizard behave as specified.
- New rule (2026-11-26): Move to folder, Star and Email as PDF work on items before and after the deactivation/closing (UI + API 200); Open & Scan, Rescan, Forward, Pickup, Discard, Shred, Return to Mailroom and AI summary show "Action Not Allowed" with the story reason on both, in the UI.
- Manager closing ONE subscription of a multi-address account (Close Account → tick one store → Deactivate subscription) keeps the account Active and applies the same rule (TC-79).
- Bulk dialogs count before and after items as restricted and process only eligible ones; bulk Move works on covered items.
- Reactivation (customer re-adds the address; Manager reopens a closed single-address account) returns the items to the normal rules; account closure creates no Discard for covered items.

## Risks
| # | Risk | Impact | Evidence | Mitigation |
|---|---|---|---|---|
| R1 | The server does not enforce the restriction: Pickup (PSM-12810) and Discard (PSM-12814) are accepted on covered items; Forward/ship crashes with 500 (PSM-12819) | High – mail can be picked up or destroyed; API clients get server errors | PSM-12810, PSM-12814, PSM-12819 (TC-67, TC-68, TC-78) | Add server-side checks for every restricted operation; re-run TC-67, 68, 78 |
| R2 | Wrong API errors: Open & Scan, Return, Consolidate, Shred return 400 "subscription is suspended" (PSM-12815–PSM-12818); with the store 1583 option on, every call returns 403 code 123 (K1) | Medium – misleading errors for mobile / API clients | PSM-12815–PSM-12818, K1 | Return 422 with the story message |
| R3 | Transfer shows the old "no active mailboxes" message (PSM-12813) | Low – wrong guidance to the customer | TC-22 | Use the subscription message |
| R4 | Not proven on beta: Download of a covered item with scanned content, Suspended accounts, packages / consolidation, international (IDV) address, sub-user recipient | Medium | TC-13, 23, 25, 49, 54, 55, 63 | Prepare data (scan an item before deactivating; package upload) |
| R5 | Old accounts cannot deactivate or close a store subscription (500 after ~100 s, PSM-12820); the Transfer API with a real target on a covered item could not be tested because of it | High – long-time customers blocked; Transfer server rule unverified | PSM-12820, TC-22, TC-67 | Fix PSM-12820, then re-run Transfer on account 123888 (item at Enterprise AL, target 99844) |
| R6 | Sprint R94 S2 ended 2026-11-25 with the story In Progress and 5 open bugs | Schedule | Jira | Move the story with its bugs to the next sprint or agree a fix window |

## Open questions (need tester / PO)
${(() => { try { return require(path.join(__dirname, 'psm12734_results.js')).questions.map(([k, v]) => `- **${k}:** ${v}`).join('\n'); } catch { return '-'; } })()}
`;
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, md); console.log('wrote', out);
