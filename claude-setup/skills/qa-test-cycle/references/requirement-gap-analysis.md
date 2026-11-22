# Phase 1: Requirement Gap Analysis

Goal: review a user story before test cases are written and surface what's missing or risky, so design defects are caught upstream — when they're cheapest to fix.

## Step 1: Get the story

- **Jira ID given (e.g. PROJ-123):** Fetch the issue with the Atlassian/Jira tools. Pull the summary, description, acceptance criteria (often in the description or a custom field — request the full/evidence view if AC isn't visible), issue type, status, linked issues, parent epic, subtasks, attachment names and comments. Comments and linked issues often contain decisions that changed the scope, so read them.
- **Pasted text given:** Use it as-is.
- **Jira ID given but Jira isn't reachable:** Say so in one line and ask the user to paste the story text. Don't guess the content from the ID.
- **Designs or attachments referenced but not readable:** Note this as a limitation at the top of the output, since some gaps may be answered there.

## Step 2: Build a model of the feature

Before looking for gaps, briefly work out (for yourself, not in the output):

- Who the actors and roles are
- Preconditions and entry points
- The main flow and its expected result
- The data involved (inputs, fields, formats, sources)
- Business rules and calculations
- States the entity moves through
- Integrations (APIs, third parties, other modules)
- What happens afterwards (notifications, records, reports, audit)

Gaps show up as holes in this model.

## Step 3: Analyze through these lenses

Use the lenses that are relevant to this story — skip ones that don't apply rather than forcing a finding.

- **Functional completeness:** Is every step of the flow and its outcome defined? Are alternate flows described?
- **Ambiguity:** Vague terms ("fast", "user-friendly", "appropriate", "etc.", "and so on"), undefined terms, or statements that could be read two ways.
- **Testability:** Can each AC be verified with a clear pass/fail? AC without a measurable expected result is a gap.
- **Contradictions:** AC that conflict with each other, with the description, with comments, or with linked stories.
- **Input validation and data:** Required/optional fields, formats, min/max lengths and values, special characters, duplicates, empty states, default values.
- **Boundaries and limits:** Edge values, zero/one/many, pagination, file size/type limits, date and time zone edges.
- **States and transitions:** Allowed and forbidden transitions, what happens to in-progress items, cancel/undo, re-entry.
- **Roles and permissions:** Who can and cannot do this, what unauthorized users see, ownership rules.
- **Error handling:** Failure messages, network/API failures, timeouts, partial failures, retry behaviour, recovery.
- **Integrations and dependencies:** Contract with other modules or services, behaviour when a dependency is down or returns unexpected data.
- **Concurrency:** Two users or two tabs acting on the same record, double submission.
- **Non-functional:** Performance expectations, security (data exposure, injection, auth), accessibility, localization and RTL, browser/device/platform coverage.
- **Notifications and side effects:** Emails, push, SMS, audit logs, reports, analytics events.
- **Impact on existing features:** Areas that might regress, data migration, backward compatibility.

## Step 4: Classify each finding

- **Missing acceptance criteria:** Behaviour the story needs defined for the team to build and test it, but which isn't stated. Suggest the AC wording so the PO can accept or adjust it quickly.
- **Uncovered scenarios:** Situations a tester will meet (negative, edge, alternate, cross-role) that the story doesn't address.
- **Potential risks:** Things that could cause defects, rework, delays or production issues — technical, business, data, security, dependency or scheduling risks.

If a finding fits more than one category, put it in the one where it's most actionable and don't repeat it.

Give each finding a priority:

- **High:** Blocks development or testing, or could cause a serious production issue (data loss, security, money, legal, core flow broken).
- **Medium:** Likely to cause defects or rework if not clarified.
- **Low:** Polish, minor edge cases, nice-to-clarify.

## Step 5: Write the output

Use this structure. Keep it concise — the reader is a QA lead or PO who wants to act on it, not read an essay. Order items within each section by priority (High first), and within the same priority by the natural flow of the feature.

```
# Gap Analysis: [Story ID] – [Story title]

**Summary:** [One or two sentences: overall readiness of the story and the most important issue to resolve.]
**Readiness:** [Ready for test design / Ready with clarifications / Not ready]
[Optional line noting limitations, e.g. "Attached Figma design not reviewed."]

## Missing Acceptance Criteria
- **[High] [Short title]:** [What is missing and why it matters.] *Suggested AC:* [Given/When/Then or a clear statement.]

## Uncovered Scenarios
- **[Medium] [Short title]:** [The scenario and what's unclear about the expected behaviour.]

## Potential Risks
- **[High] [Short title]:** [The risk, its likely impact, and a suggested mitigation.]

## Questions for PO/BA
- **[Short title]:** [A direct question that would close one or more of the gaps above.]
```

Notes on the output:

- **Readiness rule of thumb:** Any High item in Missing AC → "Not ready"; only Medium/Low items → "Ready with clarifications"; nothing significant → "Ready for test design".
- **Questions section:** Keep it short — only questions that unblock the most items. Skip it if the gaps above are already self-explanatory.
- **Empty sections:** If a section genuinely has nothing, write "None identified." rather than padding it.
- **Quantity:** Aim for the findings that matter. A well-written story might have three items; a weak one might have twenty. Don't hit a number.
- **Language:** Respond in the language the user wrote in; keep the section headings in English unless the user asks otherwise.

## Step 6: Ask the questions as choices and offer the next step

MANDATORY (user rule): never end with the questions or the next-step offer as text only. In the same turn, ask EVERY question from the Questions section through AskUserQuestion — multiple choice, 2–4 realistic options each (recommended first, include an "Ask the PO" option where the user may not know), at most 4 per call, Blocking questions first, then the Non-blocking ones in the next calls. The next-step offer (e.g. posting the analysis as a Jira comment — only post after the user confirms — or moving on to test case design) is also an AskUserQuestion option. The last tool call of a Phase 1 turn is AskUserQuestion.
