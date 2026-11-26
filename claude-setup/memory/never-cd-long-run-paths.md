---
name: never-cd-long-run-paths
description: "Never cd into a story's 04_Execution/browser-sessions/... folder: the path passes Windows MAX_PATH and breaks every shell/agent spawn for the rest of the session"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 3bfef583-de4c-42d4-9a99-878732d55f44
  modified: 2026-11-23T09:00:41.229Z
---

On 2026-11-23, while I was resuming the PSM-12707 run, I `cd`'d into `releases/R94/R94 S2/PSM-12707 - …/04_Execution/execu_…/browser-sessions/api-01-…/logs` (~250 chars). The Bash cwd persisted there. From then on every process spawn failed with exit code 1, no output: Bash, PowerShell, Grep/rg, and every subagent spawned or resumed afterwards, because they inherit the cwd. Trying to recover through EnterWorktree made it worse: its isolation guard blocked all six running executors (they returned BLOCKED and nothing was tested). The only fix is to restart/resume the session, which puts the cwd back at the project root.

**Why:** Story folder names are long (Jira summaries), and Windows CreateProcess fails when the cwd is longer than MAX_PATH.

**How to apply:** Never `cd` below `releases/`. Run commands from the project root with absolute, quoted paths (`ls "…/logs"`, `node script.js "<path>"`), or use a node script that builds the path itself. Never use EnterWorktree as a shell-recovery trick while executors are running. Related: [[faster-execution]], [[after-every-execution]].
