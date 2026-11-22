---
name: realistic-story-estimates
description: "Estimate the story via AgenTeX = judgment-based PSM hours per task, two columns (AI-assisted vs manual); NEVER create [Testing] sub-tasks on the story"
metadata:
  node_type: memory
  type: feedback
  originSessionId: c034d5ec-13d1-48b9-9c61-f896a0491db0
  modified: 2026-11-04T00:25:06.306Z
---

When the user asks to estimate a story through AgenTeX (/agentex:estimate-story, "estimate the story"), always give a realistic, judgment-based estimate per [Testing] task, sized to the full PSM workflow: Requirement Review (gap analysis vs ACs + knowledge-base), Test Creation (count of TCs across UI/Functional/Authz/Responsive/Figma/API + Zephyr CSV), Test Execution (data prep + UI + regression + API checks, see [[always-test-api]]), Bug Review and Retest, Automation (0 / skip while PSM has no automation repo). Show a table with hours and what each covers, **NEVER create sub-tasks on the story** (user, 2026-11-10, "NEVER") — estimates are reported only. Give two estimates per task: my AI-assisted estimate (Claude + AgenTeX doing the work) and the manual-QA estimate.

**Why:** on 2026-11-04 the script's starter-default ranges (no team history: no [Testing] sub-tasks in R93 S1/S2) produced 3 h for PSM-12437 (16 ACs) — the user rejected it ("are you sure?!") and approved a 12.5 h judgment estimate, saying "ALWAYS do this".

**How to apply:** still run the script's reads/dry run (one gate, one approval), but rate factors honestly (heavy stories get 3–4) and override hours with `adjust`; label the numbers as my judgment. Assignee for PSM stories = abdelrahman.gaber@softxpert.com (the user) unless told otherwise. Jira hours mode is `none` (time tracking not on the Sub-task screen) → hours go in the description as "Estimate: <n>h".


**UPDATE 2026-11-10 (overrides the create/adjust parts above):** read stories with the script (`stories --ids … --full`) only — no spec, no dry run, no --execute, no sub-tasks ever. Output = table per story with AI vs manual hours.
