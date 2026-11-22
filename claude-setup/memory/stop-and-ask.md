---
name: stop-and-ask
description: "When any question comes up during work, stop and ask the user instead of assuming or marking it blocked"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 1f91554f-5dfb-4213-92ef-ce1f2cfd07be
  modified: 2026-10-19T14:55:40.333Z
---

If any question comes up (unclear expected behavior, missing test data, product intent), stop and ask the user with AskUserQuestion before continuing. Don't guess, and don't just record it as an open question in the report. Said 2026-10-19 (PSM-12088): "always if there any question stop and ask me".

**Why:** the user knows the intended behavior. Example: they confirmed that a newly added sub-user being inactive is intended, which I had reported as a question.
**How to apply:** ask during gap analysis and as soon as an executor reports something ambiguous, then continue with the answer. See [[after-every-execution]].

**Exception for regressions (user, 2026-10-21):** "if something blocks you for a question, do not stop, finish the rest of the regression." During a regression run, don't pause the run for a question. Record the question and the blocked check, finish everything else, then ask all the questions together at the end.
