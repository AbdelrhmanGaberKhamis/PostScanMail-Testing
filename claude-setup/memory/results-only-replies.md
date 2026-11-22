---
name: results-only-replies
description: "User wants only the final result in replies — no narration of thinking, commands or tool output"
metadata:
  node_type: memory
  type: feedback
  originSessionId: f5740b01-e1ab-406c-9239-2f0d6f6460f0
  modified: 2026-11-02T14:06:26.096Z
---

Reply with the final result only: what was done / the answer, in a short clean form. Don't narrate reasoning, bash commands or tool output, and keep tool calls to the minimum needed.

**Why:** User said "i need the final result of the prompt not the thinking and bash" (2026-11-02) after replies that walked through the investigation.

Repeated 2026-11-02 ("Always i need the reply only i dont need the bash or write or the steps") after a health check where I posted progress lines between tool calls ("Running the connector checks now…", "refreshing the beta ones now").

**How to apply:** Do the work quietly — NO text messages between tool calls (no progress updates, no "now doing X", no step narration), even if a status nudge appears; only one final message with the result. Mention no scripts/commands written. Give a concise outcome summary (files created/changed as links, what to do next). Related: [[after-every-execution]] still applies for test runs.
