# PSM-12791 – bug list (updated execu_2026-12-01_14-45-33)

No defects found.

## Notes (not bugs)
- **Unused dialog code (TC-12):** Chunk 723.25b1612d9f36445a.js still contains the Print Customer Label component and printCustomerFolderLabel (no caller). Not a bug — the dialog is unreachable; cleanup comment on PSM-12791 for the developer.
- **Barcode labels (TC-13–15):** "1. Label Mail Items" only shows for service sites with is_barcode_enabled = 1. Anaheim (101) had 0; the tester turned it on 2026-12-01 for the re-run.
- **Remote Login chain (TC-07):** Remote Login lands on the inbox after /remote-login → /notfound → /login (~25 s). Existing behaviour, outside PSM-12791.
- **Invalid token → 404 (TC-22):** Known platform behaviour, accepted out of scope on PSM-12088.
- **Test data:** QA A6PSM12534 (160892) is Closed, not Invited; Invited was covered with Noha A (read-only, tester OK).
