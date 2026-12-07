Rerun the PSM-12821 email comparison (needs CATCHALL_EMAIL / CATCHALL_PASSWORD in the repo .env):
1. FOLDER=Junk node imap.js <repo>/.env headers junk.json
2. node match.js junk.json matches.json
3. build uids.txt from matches.json, then FOLDER=Junk node imap.js <repo>/.env fetch uids.txt eml
4. node select.js            (env = sending server; new design = #f3f4f6 frame and no #3758a7 header block)
5. node build_report.js "<story>/01_Gap-Analysis/attachments/email.html" PSM-12821_email-comparison.html
Run all steps from one working folder (scripts expect eml/, matches.json, selection.json next to them).
