# Phase 10: Defect Summary Report

Goal: after each release, produce a defect summary for a team from Jira — defects categorized by severity, priority, category and component, with quality KPIs and trends against earlier releases — so the team and management can see where quality is improving or slipping.

## Step 1: Inputs

The user gives the **release number** and the **team name**. Ask only for what can't be found:

- **Project:** If the release name exists in several projects, or the team works across projects, ask which to include.
- **Trend depth:** Earlier releases to compare against (default: the previous 3 released versions of the same project).
- **Previous data files:** If an earlier report's data file (`defect-data-<release>.json`) is available, reuse it for that release instead of pulling it from Jira again.

## Step 2: Resolve the release and the team

1. **Release:** Find the version with `getJiraProjectVersions` (filter with `query` = the release number) to get its id, start date, release date and whether it's released. If it isn't released yet, say the report will be a mid-release snapshot and continue only if the user wants that. List the previous released versions (`status: ["released"]`, `orderBy: "-releaseDate"`) for the trend.
2. **Team:** Teams are recorded differently from site to site. Fetch one recent bug of the team with `view: "evidence"` and look for where the team appears:
   - **Atlassian Team field:** JQL uses the team's id, e.g. `"Team[Team]" = <team-id>`; read the id from the field value.
   - **Custom field** such as "Squad" or "Team Name": `"Squad" = "Payments"`.
   - **Component, label or a separate project.**

   Show the user the team clause you'll use, and ask them to confirm it the first time. Note it in the report (Scope) so the next release uses the same rule.
3. **Fields:** From the same evidence view, identify the custom fields for severity, environment / found-in, and root cause, if the site has them. When a field doesn't exist, the report marks it "Not set" rather than guessing.
4. **Severity scale:** The report always uses four levels: **Critical, High, Medium, Low**. Jira values are mapped onto them by default:
   - **Critical:** Blocker, Critical
   - **High:** Major, High
   - **Medium:** Medium, Normal, Minor
   - **Low:** Low, Trivial

   This matches the mapping Phase 5 uses when it creates bugs in a Jira with legacy values, so a bug keeps the same level from creation to reporting.

   Check which severity values the team's bugs actually use, and show the user the mapping the first time. If the site uses other values (e.g. S1–S4 or "Showstopper"), or the team wants a different mapping, pass it as `severity_map` in the data file. The script warns about any value it can't map and counts it as "Not set", so nothing is silently misclassified. The Defect List keeps the original Jira value alongside the mapped one. Category and environment fall back to labels (e.g. the `ui` / `api` / `functional` labels from Phase 5, or `production`).

## Step 3: Pull the data

Use `searchJiraIssuesUsingJql` with `view: "evidence"` (or explicit fields including the custom field ids), paging with `nextPageToken` until `isLast`. Save each page's issues to a file as you go rather than holding everything in the conversation.

- **Defects in the release:**
  `<team clause> AND issuetype in (Bug, Defect) AND (fixVersion = "<release>" OR affectedVersion = "<release>")`
  Use the bug issue types the project actually has (check `listJiraProjectIssueTypesMetadata` — some teams also use "Sub-bug").
- **Stories in the release** (for defect density): the same team clause with `issuetype = Story AND fixVersion = "<release>"`, using `searchResultMode: "count"`.
- **Untagged defects (data-quality check):** team bugs created between the release's start and release dates with no fix or affected version. Count them; if there are many, mention it, because the report can't see them.
- **Reopens:** For resolved bugs, use `listJiraIssueChangelogs` and count transitions from a done status back to an open one. If there are more than about 200 bugs, ask before doing this for all of them, or mark the reopen rate as not measured.
- **Earlier releases:** Repeat the defect and story queries for each trend release, unless a saved data file covers it.

## Step 4: Build the report with the script

Write everything to a data file named `defect-data-<release>.json` and run:

```bash
python <skill-dir>/scripts/build_defect_report.py defect-data-<release>.json Defect_Summary_<team>_<release>.xlsx
```

Data format:

```json
{
  "project": "PROJ", "team": "Payments Squad",
  "jql": "\"Team[Team]\" = 1a2b... AND issuetype = Bug AND (fixVersion = \"2.4\" OR affectedVersion = \"2.4\")",
  "as_of": "2026-10-21",
  "severity_map": {"Showstopper": "Critical"},
  "release": {"name": "2.4", "start": "2026-10-01", "release_date": "2026-10-15", "stories": 40},
  "bugs": [
    {"key": "PROJ-512", "summary": "Discount not applied to order total", "status": "Closed",
     "status_category": "Done", "resolution": "Done", "severity": "Major", "priority": "High",
     "components": ["Checkout"], "labels": ["functional"], "category": "", "environment": "QA",
     "root_cause": "Coding error", "created": "2026-10-03", "resolved": "2026-10-06",
     "reopen_count": 0, "assignee": "Ahmed Ali", "affects_versions": ["2.4"], "linked_story": "PROJ-210"}
  ],
  "previous_releases": [
    {"name": "2.3", "start": "2026-08-21", "release_date": "2026-09-30", "stories": 38, "bugs": []}
  ]
}
```

- **status_category:** Jira's status category (To Do / In Progress / Done), so custom status names don't matter.
- **category / environment:** Leave empty to derive them from labels.

How the script counts:
- **Valid defects:** Rejected resolutions (Duplicate, Not a Bug, Won't Fix, Cannot Reproduce and similar) are excluded from valid defects but counted in the rejection rate.
- **Escaped defects:** A defect counts as escaped if it was found in Production, or if it was reported after the release date against this release as the affected version.
- **Defect removal efficiency (DRE):** The share of valid defects caught before release.

The workbook has these sheets:
- **Summary:** KPIs compared with the previous release, coloured green or red by whether each change is better or worse, plus a severity chart.
- **Severity x Priority:** A matrix, plus a list of mismatches, such as a high-severity bug with low priority.
- **By Category:** Categories with severity breakdown and a chart.
- **By Component:** Components with a Pareto column showing which ones account for 80% of defects.
- **By Environment & Cause:** Where defects were found, and their root causes.
- **Status & Resolution:** Current statuses and resolutions.
- **Resolution Time:** Resolution time per severity.
- **Open Defects:** Open defects with their age.
- **Trend:** KPIs per release, with line and stacked severity charts, and the category mix.
- **Defect List:** Every defect in scope.

## Step 5: Analyze

Read the numbers and write the findings — evidence-based, short, and in order of importance:

- **Headline:** Is quality better or worse than last release, and the one or two numbers that show it (e.g. DRE, high-severity count, escaped defects).
- **Hotspots:** The components and categories in the Pareto top 80%, and any that grew sharply against the trend.
- **Risk carried forward:** Open Critical and High severity defects going into the next release, and the oldest open defects.
- **Escapes:** What escaped to production and which test phase should have caught it.
- **Process signals:**
  - **High reopen rate:** Fixes are incomplete, or retesting is too narrow.
  - **High rejection rate:** Bug reports need sharpening (Phase 5).
  - **Severity/priority mismatches:** Defects that need triage.
  - **Many "Requirement gap" root causes:** Strengthen Phase 1.
  - **Untagged defects:** Release tagging is incomplete.
- **Recommendations:** Two to four concrete actions. For example, add the hotspot components to the next regression suite (Phase 9), or automate the escaped scenarios (Phase 6).

Report on the team and the process, not on individuals: don't rank developers or testers by defect counts. Those numbers depend on what each person worked on, and they discourage reporting. Assignees appear only in the defect list.

When there are fewer than two earlier releases, say the trend is limited rather than drawing conclusions from one comparison.

## Step 6: Deliver

Send the workbook, and keep the data file for next release's trend. In the reply, give the headline, the KPI changes that matter, the findings and the recommendations, using the bold-title list format.

Offer, without doing it unasked:

- **Management summary:** A short message ready to send upward, opening with "Hi," and written in a concise, professional tone.
- **Confluence page:** Publish the summary to the team's release page, or as a comment on the release. Do this only after the user confirms where and what will be published.
