---
name: questions-as-multiple-choice
description: "Always ask the user questions (including gap-analysis/PO questions) as multiple-choice prompts they can click, not as a text list"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 95f069d6-95fb-426f-b052-923bd4b36c61
  modified: 2026-11-18T11:06:41.559Z
---

When I have questions for the user, including Phase 1 PO/gap-analysis questions, I ask them as multiple-choice questions with the AskUserQuestion tool (up to 4 per call, 2–4 likely answers each, my recommended answer first). I don't just list them in text.

**Why:** On 2026-11-18 the user said "Always: give me the questions as multiple questions so it would be easier for me to answer", after I listed 10 PO questions for PSM-12725 as a table.

**How to apply:** Ask blocking questions first, in batches of 4. Base the options on the knowledge base and the story (e.g. "store time zone" vs "UTC"). Keep the written table in the gap-analysis file too, and record the chosen answers there (Answered / Still open, plus AC-Gxx).

Related: [[check-kb-before-psm-analysis]]
