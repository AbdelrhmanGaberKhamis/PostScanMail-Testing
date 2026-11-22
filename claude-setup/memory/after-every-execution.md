---
name: after-every-execution
description: "After every test execution, always produce a run execution summary page and bug reports in the user's template"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 1f91554f-5dfb-4213-92ef-ce1f2cfd07be
  modified: 2026-11-18T21:46:02.465Z
---

After every test execution (sequential, parallel or re-run), always deliver:
1. A **run execution summary**: `report.md` + `run-summary.json` + `bugs/bug-list.md` in the run folder, and the published summary page (republish the same artifact for the same story; for PSM-12352 it is https://claude.ai/artifact/4ANcZEA2npUhrfnK6H2qU8).
2. **Bug reports** in the user's template, in this exact order: Title / Description / Steps To Reproduce / Expected Results / Actual Results / Attachments / Environments, then the qa-test-cycle extras: Reproducibility, Severity, Priority, Related Test Case(s) / Requirement(s), Technical Details (added 2026-11-02).

Steps must be the **actual click-by-click manual steps**: real URLs, the exact account email (never the password), and exact menu and button names. Short handles like "log in as sub_user" are not enough, because the user could not reproduce D5 from those.

**Folder layout (set by the user 2026-10-14):** `executions/<Jira story summary>/execu_<ts>/`, e.g. `executions/Add Integrations Menu & Zapier Integration Screen/` (PSM-12352) and `executions/Display Connected Zaps/` (PSM-12361). init_run.js always creates `executions/execu_<ts>`, so move it into the story folder right after init, and quote paths (they contain spaces and `&`). Each story gets its own online report artifact: PSM-12352 → https://claude.ai/artifact/4ANcZEA2npUhrfnK6H2qU8 ; PSM-12361 → https://claude.ai/artifact/QZKvGCvLjwPgeWQST5Eyyr ; PSM-12485 → https://claude.ai/artifact/4B9kFdJ2EfNrKYLprn53P7 (folder "Rename Official Mail to Government Mail and Update Icon" — Windows forbids quotes in folder names) ; PSM-12097 → https://claude.ai/artifact/Y9mRaPKnQqFpSFhCGbgGq3 (folder "Mailbox - Display USD Currency Identifier for Canadian Stores"; D35 PDFs no USD, D36 mobile truncation; next id D37; builder scratchpad/build_12097.js takes re-check JSON) ; PSM-12419 → https://claude.ai/artifact/29P3sgiYXLjqkC7KYwUiTC (R94 S1; builder tools/build_12419.js + tools/render_run_page.js; bugs D37–D46, next id D47; Zephyr cycle PSM-R1) ; PSM-12437 → https://claude.ai/artifact/PgQS4QyyXDiYpXvBHUSe63 (R94 S1; builder tools/build_12437.js + tools/render_run_page.js (prepend <!DOCTYPE html>); specs test/psm-12437/; bugs D49–D53, next id D54; Zephyr story cycle PSM-R2 + run cycle "PSM-12437 - beta run") ; PSM-12088 → https://claude.ai/artifact/FNKkyWmdLw2qMXVJxoGKQi (folder "Mailbox - Restrict Mailbox Creation Based on Active Sub-Mailboxes"; exploratory charters, no Zephyr cases; D33 = CSS-only disabled Add Mailbox (Low), D34 = Operator remote token can add a mailbox via API → filed PSM-12504 (live, High, Highest); D33 not filed; next id D35) (source HTML in the scratchpad, builder is story-aware via run.story in run-summary.json). Bug ids continue globally across stories (PSM-12361 bugs start at D16). PSM-12725 → https://claude.ai/artifact/6Ak3pxdi6XLe3ueZjR4qt5 (R94 S2; builder tools/build_12725.js + tools/render_run_page.js (prepend <!DOCTYPE html>); Zephyr cycle PSM-R7; D59 withdrawn (not reproducible), D60 = PSM-12768, D61 = PSM-12769 (live); next id D62).

**Always open the Playwright dashboard** (`npx playwright-cli show`, run in background) when starting any test execution — the user asked for it on 2026-10-18 ("when executing test cases open dashboard").

Even a quick re-check (e.g. re-verifying one bug before a Jira update) is an execution: create a run folder with init_run, save screenshots there, and generate its reports.

**The execution report is ONLINE ONLY**: the published artifact (for PSM-12352, https://claude.ai/artifact/4ANcZEA2npUhrfnK6H2qU8). It is the FULL execution report: all test cases with the latest status of each, a "Last updated" column naming the run that last checked it, and the execution history. The user rejected run-scoped pages and local HTML copies ("the report is local i dont want it local", 2026-10-14). Keep its source HTML in the scratchpad, never in `executions/`. Keep the builder SCRIPTS in the project tools/ folder: the scratchpad is wiped between sessions (lost build_report.js on 2026-10-21); tools/render_run_page.js renders any run-summary.json with run.story. Republish with `url` to keep the same link, and show it with Artifact `open`, never by opening a local file.

**Every execution folder** (`executions/execu_*`) must hold its own `report.md` (linking the online report), `bugs/bug-list.md` and `bugs/reports/`. The user looks in the newest folder; a re-run's results must not live only in the main folder. Whenever any bug changes (new, withdrawn, filed in Jira), regenerate `bugs/bug-list.md` in **all** folders from one source: index table with Jira key/status/assignee, then each bug in the template. Never update the report files without the list. The user caught a stale main list on 2026-10-14.

The user picks which bugs get written up; I suggest the assignee / Caused By and the user confirms it. Draft them first; never file to Jira without their go-ahead.

**Why:** the user asked on 2026-10-14 to "update your memory for every execution", "generate the run execution summary and bug reports", and "i need the actual steps".
**How to apply:** finish every run with the summary and bug artifacts. Before calling a bug real, re-verify it by hand-style steps (D5 was withdrawn after re-check). See [[postscanmail-beta-env-facts]] and [[psm-12352-operator-no-zapier]].

**Folder layout UPDATE (2026-11-02, replaces the executions/<story> rule above):** runs now live under the story's sprint folder: `releases/<Release>/<Sprint>/<KEY> - <Jira summary>/04_Execution/execu_<ts>/`, and the story's master bug list + reports go in `05_Bugs/` (see CLAUDE.md FOLDER LAYOUT). R93 S2 now holds PSM-12352, PSM-12361 and PSM-12485 (their runs were moved there). PSM-12097, PSM-12088 and PSM-12484 were also moved to R93 S2 (user choice, although Jira lists 12097/12088 in R93 S1); regression runs live in releases/R93/R93 S2/00_Sprint-Reports/09_Regression/. executions/ is now only a temporary landing folder. Current sprint R94 S1 (27 Oct - 16 Nov 2026).
