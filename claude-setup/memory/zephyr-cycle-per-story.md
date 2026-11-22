---
name: zephyr-cycle-per-story
description: "Every Zephyr push of a story's test cases also creates a test cycle named after the user story (\"<KEY> - <Jira summary>\")"
metadata:
  node_type: memory
  type: feedback
  originSessionId: c034d5ec-13d1-48b9-9c61-f896a0491db0
  modified: 2026-11-04T14:43:11.275Z
---

When pushing a story's test cases to Zephyr, ALWAYS also create a test cycle named exactly after the user story: `<KEY> - <Jira summary>` (e.g. "PSM-12437 - Operator - View Mail Items Assigned After Account Closure"), linked to the story, containing the pushed test cases. This overrides the CLAUDE.md example name "<KEY> - <env> run".

ALSO ALWAYS link every pushed test case (and the cycle) to the user story (`--story <KEY>`); verify the link count in the push output.

**Why:** user said on 2026-11-05 (PSM-12437): "Push to zephyr and ALWAYS create test cycle with the name of the user story", then "and ALWAYS link the test cases to the user story".

**How to apply:** plan push + cycle together (`tools/zephyr.js push … --story <KEY>` then `cycle --name "<KEY> - <summary>" --story <KEY>`), dry run first, show both plans in one approval, then `--execute`. Related: [[choosable-questions]].
