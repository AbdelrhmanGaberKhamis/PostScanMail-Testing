# Phase 5: Bug Reporting

Goal: turn failed test cases and UI deviations from Phase 4 into detailed, reproducible bug reports, and create them in Jira linked to the user story and assigned to the developer who built it — but only after the tester has confirmed each one.

## The confirmation rule

Never create a bug in Jira until the tester has explicitly approved that specific bug in this conversation. Approval of one bug doesn't cover another, and approving the drafts in general ("looks good") only covers the drafts as shown — if anything changes afterwards, show the changed version again. A bug created by mistake is noise in the developer's queue and undermines trust in the process, so when in doubt, ask.

## Step 1: Collect the failures

Start from the Phase 4 results: every Failed test case, and every UI deviation from the Figma comparison. Blocked test cases aren't product bugs by default; list them separately and ask the tester whether any should be raised (e.g. an environment issue the DevOps team should know about).

Group failures that share one root cause into a single bug (e.g. the same API error failing three test cases), and list all affected test cases in it. Mention the grouping when presenting the drafts so the tester can split them if they disagree.

## Step 2: Check for duplicates

Search Jira for open bugs already linked to the story or with a similar summary in the same project (JQL such as `project = PROJ AND issuetype = Bug AND statusCategory != Done AND issue in linkedIssues(PROJ-123)`, plus a text search on the key words). If a likely duplicate exists, say so in the draft and suggest adding a comment to the existing bug instead of creating a new one.

## Step 3: Confirm reproducibility and capture evidence

Before drafting, re-run each failing flow once from its precondition to confirm it reproduces. Record the result as "Always (2/2)", "Intermittent (1/2)" and so on. A bug that didn't reproduce on the second run is still worth reporting, but say so clearly.

Evidence depends on the bug type:

- **UI issues:** Attach images. Take a screenshot of the affected screen or element with `browser_take_screenshot`, named `<BUG ref>_actual.png`. When a Figma design exists, also save the design image (`get_screenshot` from the Figma tools) as `<BUG ref>_expected.png`, so the developer sees both side by side.
- **Multi-step flows:** Attach a video of the reproduction, so the developer can watch the exact sequence. Also attach a screenshot of the final failing state.
- **Single-step functional or API failures:** A screenshot of the failing state, plus the failing request and response from `browser_network_request` (method, URL, status, response body with any personal data removed) and relevant `browser_console_messages` errors pasted into the description.

### Recording video

Playwright MCP has no start/stop recording tool; it records only when the server is started with video enabled (the `--save-video=1280x720` argument in the Playwright MCP config). The video for a browser context is written when that context closes.

- **If recording is enabled:** Run the reproduction in its own context, then close it with `browser_close` so the video file is finalized. Find the file in the Playwright output folder on the tester's computer and rename it `<BUG ref>_repro.webm`. If closing the browser loses the signed-in session, ask the tester to sign in again before the next reproduction.
- **If recording isn't enabled:** Tell the tester once that adding `--save-video=1280x720` to the Playwright MCP arguments (then restarting it) will enable videos. Meanwhile, capture a numbered screenshot for each reproduction step (`<BUG ref>_step1.png`, `_step2.png` …) and attach them as the step-by-step evidence.

## Step 4: Identify the developer

The assignee should be the developer who built the story. Look for them in this order and use the first reliable answer:

1. **A developer field:** A custom field on the story such as "Developer" or "Dev Owner" (fetch the story with the full/evidence view to see custom fields).
2. **The issue history:** Use `listJiraIssueChangelogs` to find who the story was assigned to while it was In Progress, or who moved it to Code Review / Ready for Testing.
3. **Development sub-tasks:** The assignee of the story's development sub-tasks.
4. **The current assignee:** Only if they're not on the QA team — at Ready for Testing the story is often already assigned to a tester.

Resolve the person to an account id with `listJiraIssueAssignableUsers` for the bug's project. Show the developer in each draft with how you found them (e.g. "Assignee: Ahmed Ali — assigned while In Progress"), so the tester can correct it. If you can't find a developer, leave the assignee empty in the draft and ask.

## Step 5: Draft the bug reports

Write each draft using this structure:

```
Summary: [Module] Concise description of the defect (what's wrong, where)

Environment: URL, browser and version, screen size, build/version if known
Preconditions: State and data needed before reproducing (same as the test case)
Steps to Reproduce:
  1. Exact action with the exact test data
  2. ...
Expected Result: What should happen, per the test case / acceptance criterion / Figma design
Actual Result: What actually happened — exact message text, status code, value, or visual difference
Reproducibility: Always (2/2) / Intermittent (1/2)
Severity: Critical / High / Medium / Low
Priority: Per the team's Jira priorities
Related Test Case(s): TC-04 (PROJ-T45)
Related Requirement(s): AC-02
Evidence: Files to attach (screenshots, video, Figma image)
Technical Details: Failing request/response, console errors (if any)
Labels: e.g. functional, ui, api
Assignee: Developer name — how they were identified
Link: Relates to PROJ-123
Possible duplicate: (only if found)
```

Severity guide — the team uses four levels, the same scale as the Defect Summary Report (Phase 10):

- **Critical:** Core flow broken with no workaround, data loss or corruption, security or payment issue, or the app or a key screen is unusable.
- **High:** A feature doesn't work as specified, but there's a workaround, or a High-severity Figma deviation (missing or wrong functional element).
- **Medium:** Incorrect behaviour with limited impact, wrong message text or validation, or a Medium-severity visual deviation.
- **Low:** Cosmetic issues such as small spacing, alignment or colour-shade differences, or a Low-severity visual deviation.

Severity is the impact on the product; priority is how soon it should be fixed. Set them independently — e.g. a Low-severity typo on the home page can still be High priority.

Write steps another person can follow without having seen the test run: name the screen, field and button, and give the exact data. Keep personal data and real credentials out of the description — say "signed in as Admin test user" rather than writing a password.

## Step 6: Present the drafts and wait for confirmation

Show the drafts in the conversation, then a one-line list of the bugs (BUG-1 … BUG-n with summary and severity). Ask the tester to choose for each bug: create as is, edit, merge with another, or don't create. Use the AskUserQuestion tool with multi-select for the approval when it's available, listing each bug as an option, and invite edits in the free-text answer.

Before the first creation, also confirm once per project:

- **Link type:** The link type to use between the bug and the story (default "Relates"; check `listJiraIssueLinkTypes` for what the site offers, e.g. "Blocks" or "is caused by").
- **Fields:** Whether severity is a separate custom field and which priority names the project uses. If the Jira severity field has different values (e.g. Blocker / Major / Minor / Trivial), show the tester how the four levels map onto them (Critical → Critical, or Blocker when it blocks testing or the release; High → Major; Medium → Minor; Low → Trivial — unless they say otherwise; Phase 10 reads them back the same way) and use that mapping consistently. If a create is rejected, use the repair hint and allowed values in the error, and show the tester what changed.

Then stop and wait. Apply any edits and show the changed bug again before creating it.

## Step 7: Create the approved bugs in Jira

For each approved bug only:

1. **Create the issue:** Use `createJiraIssue` with issue type Bug, the story's project, the summary, the description (markdown, structured as above), priority, labels, assignee account id, and severity if it's a separate field.
2. **Link it to the story:** Use `createJiraIssueLink` with the confirmed link type between the bug and the story.
3. **Attach the evidence:** Use `uploadAttachmentToJiraIssue` for each screenshot and video. It runs in two phases: first call it with the file path to get an upload command, run that command from the shell, then call it again with the returned file id to attach the file. Evidence files live on the tester's computer, so bring them into the workspace first with the device file tools. If an upload fails (e.g. the file is too large or the network blocks it), keep going with the other bugs and list the files the tester needs to attach by hand.
4. **Check the result:** Confirm the issue key, link and attachments in the tool responses. If creation fails part-way, don't create the bug again. Report what exists and finish the missing pieces on the same key.

If an approved bug is a likely duplicate and the tester chose to comment on the existing bug instead, use `addOrEditJiraIssueComment` on that bug with the new evidence.

## Step 8: Report back

In the reply, list each bug created:

- **PROJ-456 [Login] Wrong error message for invalid password:** High, assigned to Ahmed Ali, linked to PROJ-123, 2 attachments

Then list anything that needs the tester: bugs not created (and why), attachments to add by hand, and Blocked test cases not raised.

If the execution report or RTM from earlier phases is in this conversation, offer to rebuild them with the bug keys added to the failed test cases' notes, so the reports point to the defects.
