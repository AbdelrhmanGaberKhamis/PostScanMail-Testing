---
name: multi-device-work
description: "The user works on the same stories from another device; check the story folder's current state before continuing any phase and never re-start finished work"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 72659832-2c4a-44ec-89f2-675efd5edc79
  modified: 2026-11-22T21:20:44.034Z
---

The user runs the QA phases for a story on more than one device (primary/secondary PC), and the results land in the same `releases/.../<KEY> - <Summary>/` folder. An old chat about a story can be far behind the real state. On 2026-11-22, in an old PSM-12725 chat, I re-asked Phase 1 questions and then tried to "finish" the execution. In fact the PO had already answered on 11-18, the test cases, RTM, run and bugs were all done, and the user said "the execution is done for this task!"

The user had already said mid-turn "those updates are done on other device", and I still pushed on with execution questions. When the user says work was done on the other device, treat that work as done: summarize it and stop. Don't propose re-running or finishing it unless they ask.

**Why:** Re-doing or re-asking finished work wastes the user's time. Blind edits can also overwrite files written on the other device (I nearly truncated the newer gap-analysis file; it was restored from `~/.claude/file-history`).

**Since 2026-11-22:** the user has Remote Control (`/remote-control`) connected, but they also want a real, identical copy of the project on the other PC. Remote Control alone was not enough ("no no i need to have the same project on the other device"). On 11-22 I sent a full sync bundle through Remote Control with SendUserFile. Files over 30 MiB can't be sent that way, so the 214 MB zip went as 28 MB parts plus JOIN-AND-RESTORE.cmd. The bundle holds the project including .env, the memory, the qa-test-cycle skill and settings.json, and it is kept at Desktop\PSM-Sync-2026-11-22-parts. The restore merges with robocopy /XO, so a newer file on the other PC is kept, and it makes a backup first. That bundle is superseded: syncing now goes through GitHub, see [[github-sync]]. The user's choice was "what is here to be there": the other PC becomes an EXACT copy of this PC (mirror, not merge). Rename the other PC's old project and memory to dated backup folders; never delete them.

**How to apply:** When an old chat resumes ("cont", "there are updates"), first list the story folder (file names and dates only; per CLAUDE.md, open `04_Execution` only when asked about a run) and check the Jira status. Summarize what is already done and ask what's next as choices ([[choosable-questions]]). Don't assume a phase is open just because the run log lists "Blocked/Not run" cases. Always Read a file before editing it. Related: [[stop-and-ask]].
