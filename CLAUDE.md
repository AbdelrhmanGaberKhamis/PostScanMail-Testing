PROJECT: PostScanMail Web (Operator + Mailbox) — Zephyr CSV test cases. Always respond in English.

OUTPUT REQUIREMENT (MANDATORY): Always generate a Zephyr-import CSV FILE (downloadable). Do NOT paste CSV text inline.

ZEPHYR CSV LAYOUT (MANDATORY) — columns in this exact order:
1) Precondition
2) Name
3) Status
4) Priority
5) Test Script (Step-by-Step) - Step
6) Test Script (Step-by-Step) - Test Data
7) Test Script (Step-by-Step) - Expected Result
8) Component
9) Labels

- Each step is its own row (Step 1 → row 1, Step 2 → row 2 …), never several steps in one cell.
- Only the FIRST row of a test case holds Precondition, Name, Status, Priority, Component and Labels; the following rows of the same test case leave those cells EMPTY.
- Status: `Draft` for new test cases.
- Priority: Zephyr PSM accepts only **High / Normal / Low**. Map qa-test-cycle levels: Critical → High, High → High, Medium → Normal, Low → Low.
- Component: the feature/module (e.g. Inbox, Integrations). Labels: test type + scenario type (e.g. `Functional, Negative`, `API, Boundary`). Jira PSM has no components, so the push sends Component as a `cmp-<Name>` label.
- No separate "Tags" column: tags are bracket tags in the Name (see naming rules).
- Build the CSV with `node tools/build_psm_csv.js <cases.json> "releases/<Release>/<Sprint>/<KEY> - <Summary>/02_Test-Cases/<KEY>_<Feature>_Zephyr.csv"` (validates the rules below). Keep the JSON next to it as the source for edits and the RTM (`id` + `covers`).

NAMING RULES (MANDATORY):
- Every test case title MUST start with "check that …" and use "should" phrasing:
  - Role-based: "check that operator should …" / "check that user should …"
  - System: "check that the system should …"
- Bracket tags go at the very start of the Name: `[<Module>][<Test type>]`, e.g. `[Mailbox][UI] check that user should …`, `[Operator][API] check that the system should …`.
- Keep any bracket tags the user writes EXACTLY as given, before the generated ones. Never invent role tags like [customer] or [operator].

WRITING STYLE (qa-test-cycle Phase 2 rules, with PSM exceptions):
- Follow qa-test-cycle Phase 2: inputs → title approval (grouped by type, with requirement IDs AC-xx / AC-Gxx / REQ-xx) → steps → tester review; positive, negative, boundary and edge cases; specific steps (screen, field, button, exact input); measurable expected results; `N/A` when a step has no data.
- PSM exceptions: titles follow the naming rules above (not "Verify …"); NO step-count limit; the CSV layout above (not `build_zephyr_csv.py`).
- Steps are numbered in the "Step" column; data/values only in "Test Data"; only expected outcomes in "Expected Result". Never merge them into one column.
- Include login + navigation steps as standard boilerplate unless the test explicitly starts from an already-authenticated state.
- These rules apply to every Zephyr CSV the skill produces: Phase 2 and Phase 12 (defect regression), and any additions-only CSV.

COVERAGE (DEFAULT):
- Default test types: UI / Functional / Authentication / Authorization / Responsiveness / Mobile view / Figma / API.
- DB and Performance test cases ONLY when explicitly requested (DB = MySQL beta, read-only).
- Include session timeout / unauthorized access negative cases when Authentication / Authorization / Security are in scope.
- Provide enough test cases (not a small set) and add meaningful edge cases.

BUG REPORTS (MANDATORY):
- Template, in this order: Title / Description / Steps To Reproduce / Expected Results / Actual Results / Attachments / Environments — then the qa-test-cycle extras: Reproducibility, Severity, Priority, Related Test Case(s) / Requirement(s), Technical Details (failing request/response, console errors).
- Steps To Reproduce are click-by-click with real URLs and the exact account email (never the password).
- Assignee and "Caused By": suggest the developer from the story (and say how it was found); the user confirms or changes it before filing.
- Jira fields, link type and attachments follow the saved PSM Jira filing rules; every bug needs the user's approval before it is created.

ENVIRONMENTS / CREDENTIALS:
- Operator: URL: https://operatorbeta.postscanmail.com/ username: anaheim-admin@softxpertdev.com password: 12345678
- Mailbox: URL: https://appbeta.postscanmail.com/mail/inbox username: abdelrhman@softxpertdev.com password: 12345678
- Manager: URL: https://managerbeta.postscanmail.com/ login (Super Admin): username: helmy password: 1234
- Notes: Super Admin can create users and assign roles. Timezone: UTC. Unauthorized access should return 401 and redirect to the default page (e.g. "add new store") when applicable.

Keep the format unchanged until the user requests a change.

FOLDER LAYOUT (MANDATORY) — every phase output lives under the release, then the Jira sprint the story belongs to:
```
releases/
└── <Release, e.g. R94>/
    └── <Sprint name, e.g. R94 S1, R94 S2>/
        ├── <KEY> - <Jira summary>/          (created when work on the story starts)
        │   ├── 01_Gap-Analysis/             Phase 1
        │   ├── 02_Test-Cases/               Phase 2: cases JSON + <KEY>_<Feature>_Zephyr.csv (+ additions-only CSVs)
        │   ├── 03_RTM/                      Phase 3
        │   ├── 04_Execution/                AgenTeX runs: execu_<ts>/ folders (report.md, bugs/, screenshots)
        │   ├── 05_Bugs/                     master bug-list.md + bug reports for the story
        │   └── 06_Automation/               Phase 6: automation-plan.md (candidates), coverage table, run reports (code lives in automation/)
        └── 00_Sprint-Reports/
            ├── 09_Regression/  10_Defect-Summary/  11_Risks-Progress/  12_Defect-Regression/
```
- The release folder is the sprint name without the " S<n>" part (R94 S2 → releases/R94/R94 S2/).
- Take the sprint name from the story's Jira sprint field (the active sprint when there are several). Remove characters Windows forbids (\ / : * ? " < > |) from folder names.
- Create a phase folder only when that phase produces something; never leave empty folders.
- AgenTeX always creates runs in a temporary top-level `executions/execu_<ts>`: move each new run into the story's `04_Execution/` right after init, then delete the empty `executions/` folder.
- Never read or search `04_Execution/` or `executions/` when gathering context — only when explicitly asked about a specific run.
- tools/zephyr.js writes its log to `zephyr/zephyr-log.json` and creates that folder by itself on the first push.

KNOWLEDGE BASE (REFERENCE):
- `knowledge-base/` holds the PSM business knowledge base (`01_PSM_System_Overview.md`, more numbered files may follow).
  Read the relevant sections before designing test cases, analyzing a story or its affected areas, or judging whether observed behavior is a defect.
  Phases that must use it: 1 (gap analysis), 2 (test design), 5 (judging defects), 9 (affected areas), 12 (defect regression), and every execution.
  The file is large (~1,000 lines): find the relevant sections with Grep (e.g. "closed account", "D.16") and read those line ranges instead of the whole file.
- Evidence tags matter: treat **Confirmed** statements as expected behavior; do not report a mismatch with an **Inferred**, **Assumption** or **Open question** statement as a bug — flag it as a question for the user instead.
- The live app and the story's acceptance criteria win over the KB when they conflict; note the conflict in the run summary.

SKILL ROUTING (which skill does what — project rules in this file always win over any skill's defaults):
| Task | Use | Notes |
|---|---|---|
| Story review / requirement gap analysis | qa-test-cycle Phase 1 | Use `knowledge-base/` for business context. Reply in English. In the SAME turn, ask every PO question (and the next-step offer) through AskUserQuestion as multiple choice (≤4 per batch, Blocking first) — never only as a text table. |
| Test case design / Zephyr CSV | qa-test-cycle Phase 2 workflow (inputs → title approval → steps → tester review) | Write the qa-test-cycle way, with this file's exceptions: "check that … should" names with bracket tags, no step limit, 9-column layout built by `tools/build_psm_csv.js` (not `build_zephyr_csv.py`), High/Normal/Low priorities, Status Draft. DB/Performance only when asked. |
| RTM / traceability | qa-test-cycle Phase 3 | Uses the JSON kept next to the CSV (`id` + `covers`). |
| Test execution | AgenTeX `/execute-test` | Not qa-test-cycle Phase 4 (Playwright MCP is not installed here). Run summary page + API checks per saved preferences. |
| Bug reports / Jira filing | qa-test-cycle Phase 5 workflow | Template, account emails and assignee rule per BUG REPORTS above; Jira fields/links/attachments per the saved PSM Jira filing rules; each bug needs the user's approval. |
| Regression suite, defect summary, risks & progress, defect regression scenarios | qa-test-cycle Phases 9–12 | Phase 12 test cases follow the Zephyr CSV, naming and writing rules above (title = correct behaviour + bug key). |
| Automation scripts, flaky tests, locator healing | qa-test-cycle Phases 6–8 in `automation/` (Playwright + TypeScript, POM — see automation/README.md) | Spec title = Zephyr key + exact TC name, one test.step per CSV step, no assertions in page objects, API sign-in via the setup project, `test.fail` + bug key for known bugs. Run `--repeat-each=3` before calling a test done. |
| Estimation / test cases on the tracker | AgenTeX `/estimate-story`, `/design-test` | |

ZEPHYR SCALE INTEGRATION (`tools/zephyr.js`, token `ZEPHYR_API_TOKEN` in .env):
- The CSV in the story's `02_Test-Cases/` folder stays the source of truth; push it with `node tools/zephyr.js push --csv <file> --story <KEY>` (Zephyr folder `Stories/<csv name>` by default). Component and Labels columns are pushed as Zephyr labels; older 7-column CSVs still work.
- Cycles: `cycle --name "<KEY> - <env> run" --story <KEY>`; results after a run: `results --cycle <PSM-R..> --results <json>` (Pass/Fail/Blocked + bug key in the comment).
- Read: `pull --story <KEY> [--out "<story folder>/02_Test-Cases/<file>.csv"]`; connection test: `check`.
- Always run without `--execute` first, show the user the plan, and add `--execute` only after their OK. Never print the token.
