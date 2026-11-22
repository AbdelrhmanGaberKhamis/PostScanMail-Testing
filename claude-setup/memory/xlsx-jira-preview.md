---
name: xlsx-jira-preview
description: "Excel files attached to Jira must have explicit row heights for wrapped text, or Jira's preview overlaps the lines"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 7a699563-10b7-4482-83d2-d83e1427cd1a
  modified: 2026-11-11T12:25:47.709Z
---

Jira's attachment preview does not autofit wrapped rows like Excel does, so wrapped cells overlap the next row. The user called the PSM-12552 RTM preview "trash" on 2026-11-11.

**Why:** openpyxl workbooks leave row heights unset, and Excel fixes that when it opens the file, but Jira's viewer doesn't.

**How to apply:**
- Before attaching any .xlsx to Jira, set the row heights in the file itself.
- `build_rtm.py` now does this with `fit_row_heights()`, added 2026-11-11.
- The other qa-test-cycle xlsx scripts (`build_execution_report`, `build_regression_suite`, `build_defect_report`, `build_risk_progress_report`) still lack it. Apply the same fix before attaching their output.
- Related: [[psm-jira-bug-filing]].
