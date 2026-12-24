Target: https://appbeta.postscanmail.com/login
Type: Functional recheck — PSM-12679 TC-45 / TC-46 attachments + TC-47 automation baseline on prestage
Drivers: browser, api

Accounts: catchall_inbox (Roundcube; type its email/password ONLY with the browser-driver fill_secret.js — the fields are envSecret refs), qa12661_main (beta). Prestage: see memory C:/Users/Lenovo/.claude/projects/c--Users-Lenovo-Desktop-PostScanMail-Testing/memory/prestage-env.md (URLs, same passwords; pick an existing prestage customer per that memory, never team accounts).

## TC-46 Email as PDF attachment (beta, S1 876637)
An email "Email Scanned Document" for S1 was sent 2026-12-22 ~11:43 UTC to qa.psm12679.share@softxpertdev.com. In the catch-all webmail search ALL folders (app mail often lands in Junk) for that recipient. Download the attachment(s): record names, types; for a PDF run pdf_text.py (PYPDF_PATH=C:/Users/Lenovo/AppData/Local/Temp/claude/s/403192428315/scratchpad/py) → expected original (no text layer, no "searchable" in the name).

## TC-45 Open & Scan email (beta)
Find the "Scan Complete"/content emails of 2026-12-22 for qa.psm12661.main@softxpertdev.com (items scanned today ~11:50–12:20 UTC, e.g. Mail IDs 876752–876756). Record the attachment(s): if any PDF → must be original (no text layer). If only the envelope image → PASS by evidence (nothing searchable sent).

## TC-47 step 3 — Add Automation baseline on PRESTAGE
On beta, Settings → Mail Automations → Add Automation shows NO "Automation Operation" section, so a Specific Sender rule cannot be saved ("Automation operation can not be empty…"). Repeat the same on prestage (Mailbox prestage URL from prestage-env memory) with a prestage test customer: is the operation selector there? Do NOT save a rule on prestage if it would affect real mail; if the selector exists, choose Scan and Cancel. Report: same on prestage (existing behaviour) or different (beta regression). Also re-check beta once more (qa12661_main) with a fresh login.
