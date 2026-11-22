---
name: choosable-questions
description: "Always ask questions (PO gap questions, clarifications) as multiple-choice options the user can pick, not open text"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 772580ab-04c1-46a6-83eb-b97b388d47a1
  modified: 2026-11-10T16:17:19.262Z
---

Whenever I have questions for the user — including Phase 1 PO/gap-analysis questions, clarifications, approvals — present them as selectable choices (AskUserQuestion with 2–4 concrete options each, recommended option first), not as open-ended text tables only. Batch up to 4 per call; blocking questions first.

**Why:** User said (2026-11-02, after the PSM-12419 gap analysis) "always for questions give me a questions that can i choose to make it easier for me".

Repeated 2026-11-04 ("ALWAYS ask the questions as multiple choices") after I ended the PSM-12437 Phase 1 with only a text table of PO questions — I had missed this rule once, so never skip it.

Repeated AGAIN 2026-11-10 (PSM-12534 Phase 1): I ended with a text table + a yes/no offer. Third miss. Checklist before ending ANY Phase 1 / any turn that lists questions: did I call AskUserQuestion for every question (batches of ≤4, blocking first, then the non-blocking ones in the following batches)? If not, do it before finishing.

Repeated a 4th time 2026-11-10 (PSM-12552 Phase 1): same miss (text table + text yes/no offer). Rule also added to CLAUDE.md (Phase 1 row) so it is in the project instructions. The closing "next step" offer must ALSO be an AskUserQuestion option, never a text question.

Repeated a 5th time 2026-11-10 (PSM-12707 Phase 1): text table + text "Should I post…?" again, even though the CLAUDE.md Phase 1 row already says it. The LAST tool call of a Phase 1 turn must be AskUserQuestion (Q1–Q4 blocking first); the final text only points to the file.

Repeated a 6th time 2026-11-10 (PSM-12734 Phase 1): the rule IS in the CLAUDE.md Phase 1 row (line ~90) and I still ended with a text table. Before writing the final text of a Phase 1 turn, the AskUserQuestion call must already be made.

Repeated a 7th time 2026-11-10 (PSM-12635 Phase 1). The rule is now also in the skill's own Step 6 (`~/.claude/skills/qa-test-cycle/references/requirement-gap-analysis.md`), which is read at Phase 1 time, so the workflow itself ends with AskUserQuestion.

Repeated a 6th time 2026-11-10 (PSM-12725 Phase 1): text table + text "Should I post…?" again. Also write the answer options INTO the deliverable file (each PO question followed by its choices), not only in the AskUserQuestion call.

**How to apply:** In the same turn as the deliverable (never as a later follow-up), after writing questions in a deliverable (e.g. the gap-analysis file), also ask them through AskUserQuestion with realistic answer options derived from the story/tech doc/KB, so the user can pick quickly; "Other" covers free text. Related: [[stop-and-ask]], [[results-only-replies]].
