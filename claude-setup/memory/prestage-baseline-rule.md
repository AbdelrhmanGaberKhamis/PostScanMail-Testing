---
name: prestage-baseline-rule
description: When beta behaviour may be pre-existing logic rather than the story's change, compare with prestage (live code); same there = OK, not a bug
metadata:
  type: feedback
---

When an execution finds behaviour that differs from the agreed rule but may be existing logic (not the story's change), compare it on prestage (it runs the live code without the sprint's stories). If prestage behaves the same, it is OK — not a bug.

**Why:** the user said so on 2026-12-01 for PSM-12773 Q2/Q3 ("check the live behavior on prestage, if it was the same then it is ok").
**How to apply:** offer the prestage comparison as an option for such questions; reproduce with the same data shape on prestage (writes allowed there, restore settings after), record the evidence in the run, then mark the TC Pass with the note. Related: [[prestage-env]], [[psm-12773-number-rules]], [[stop-and-ask]].
