Target: https://operatorbeta.postscanmail.com/
Type: PSM-12791 — second store, cached build, bundle check, tablet + mobile widths
env: beta

Read each TC's steps/expected in PSM-12791_cases.json. Read-only.

## TC-10 (PSM-T38923) — second store
Login as operator_admin; look for a store switcher (user menu "anaheim admin ▾", the "Operator / ShipDesk" toggle). If one exists, switch store, open an Active customer there, check no icon, switch back. If there is NO store switcher: record that, then log in (after logout) as operator_albuquerque and open /customers/161469 (Abdelrhman Storage) → no icon; verdict PASS with note "no store switcher; second store checked with its own admin".

## TC-11 (PSM-T38924) — cached front end
The pre-deploy cache cannot be recreated. Login operator_admin, open /customers/236217, record the main-*.js file name from `performance.getEntriesByType('resource')` (expected main.c071721f3f5694fe.js or newer), Ctrl+F5 / reload → still no icon. Verdict PASS with note "pre-deploy cache not reproducible".

## TC-12 (PSM-T38925) — bundle no longer loads the dialog
On /customers/236217, fetch every loaded .js URL (from `performance.getEntriesByType('resource')`) inside page JS and count occurrences of: "Print Customer Label", "printCustomerFolderLabel", "openCustomerFolderLabelPreview", "assets/img/printing.png". Record the count per string per file, and whether any template CALLS openCustomerFolderLabelPreview (more occurrences than its one definition). Orchestrator pre-check: dialog component + methods still present in chunk 723 as dead code, printing.png 0. If confirmed, verdict QUESTION (dead code left, not reachable) — not FAIL.

## TC-16 (PSM-T38929) — tablet 768x1024, then 1024x768
Login operator_admin, /customers/236217: no icon, no overlap/horizontal scroll (record `document.documentElement.scrollWidth` vs `innerWidth`). Screenshots of both.

## TC-17 (PSM-T38930) — mobile 375x667
Same page: header wraps, no empty icon space, no overlap with tabs, no horizontal scroll. Screenshot.
