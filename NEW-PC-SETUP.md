# Set up PostScanMail-Testing on a new PC: step by step

This guide copies everything to a new Windows PC: all story folders, test cases, runs, tools, the Claude memory, the `qa-test-cycle` skill, settings, chat history and `.env`.
After setup, both PCs stay merged through `sync.ps1`.

- Repo: https://github.com/AbdelrhmanGaberKhamis/PostScanMail-Testing (private, branch `main`, about 235 MB)
- **OLD PC** means the PC that already has the project. **NEW PC** means the PC you are setting up.

> **If the NEW PC belongs to a friend or teammate, this is a one-time copy:**
> - They use **their own GitHub account**: do A2. Never sign in as AbdelrhmanGaberKhamis on their PC.
> - In B9 they **must** replace `JIRA_EMAIL`, `JIRA_API_TOKEN`, `ZEPHYR_API_TOKEN`, `POSTMAN_API_KEY` and `FIGMA_TOKEN` with their own values.
> - They run only `sync.ps1 -FirstTime` (B10), once. **They never run the plain `sync.ps1`**: it would push their memory, settings and chats into this repo. Skip the "Every day" section.
> - When they have finished B13, the owner removes them: repo **Settings → Collaborators → Remove**.
> - Shareable page version: https://claude.ai/artifact/J4uc7AG8gpdWPZ2DHBBGhL

---

# PART A: on the OLD PC

## A1. Push the latest work to GitHub
1. Open VS Code with the `PostScanMail-Testing` folder.
2. In the top menu, click **Terminal → New Terminal**. A PowerShell terminal opens at the bottom.
3. Type this and press **Enter**:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\sync.ps1
   ```
4. Wait until the last line says **`Synced.`**. Red `NativeCommandError` lines are normal: Git writes its progress to the error stream.

## A2. Give the other GitHub account access
Skip this step if the NEW PC will sign in to GitHub as **AbdelrhmanGaberKhamis**.

**Owner, on github.com:**
1. Open https://github.com and sign in as **AbdelrhmanGaberKhamis**.
2. Open https://github.com/AbdelrhmanGaberKhamis/PostScanMail-Testing
3. Click the **Settings** tab, the last tab under the repo name.
4. In the left menu, under **Access**, click **Collaborators**. GitHub may ask for your password or 2FA code.
5. Click the green **Add people** button.
6. Type the other person's **GitHub username or e-mail**, then click their name in the list.
7. Click **Add <name> to this repository**. Their status shows **Pending invite**.

**Other person:**
1. Open the e-mail **"AbdelrhmanGaberKhamis invited you to collaborate"** and click **View invitation**. Or open https://github.com/AbdelrhmanGaberKhamis/PostScanMail-Testing/invitations while signed in to their GitHub account.
2. Click **Accept invitation**.

## A3. Copy the `.env` file
Git never carries `.env`, so it has to be copied by hand.
1. Open **File Explorer** and go to `C:\Users\abdel\PostScanMail-Testing`
2. Click **View → Show → File name extensions** to switch it on. This lets you confirm the file is named exactly `.env` and not `.env.txt`.
3. Right-click `.env` → **Copy**, then paste it onto a **USB stick**.
   - Instead of a USB stick, you can send it in a private one-to-one message.
   - **Never** send it by e-mail, in a group chat, or put it in the repo.
   - Delete the sent copy after step B9.

---

# PART B: on the NEW PC

## B1. Install Git for Windows
1. Open https://git-scm.com/download/win and click **Click here to download** to get the 64-bit installer.
2. Run the downloaded `Git-<version>-64-bit.exe` and click **Yes** at the Windows prompt.
3. Click **Next** on every page to keep the defaults. Check these pages as you go:
   - **Choosing the default editor**: you can pick *Use Visual Studio Code as Git's default editor*.
   - **Choose a credential helper**: keep **Git Credential Manager**. This is required.
4. Click **Install**, then **Finish**.

## B2. Install Node.js
1. Open https://nodejs.org and click **Download Node.js (LTS)**.
2. Run the `.msi`. Click **Next**, tick *I accept*, **Next**, **Next**, **Next**.
3. On *Tools for Native Modules*, **leave the box unticked**. Click **Next**, **Install**, **Yes**, **Finish**.

## B3. Install VS Code
1. Open https://code.visualstudio.com and click **Download for Windows**.
2. Run the installer and choose *I accept the agreement*. Click **Next** until **Select Additional Tasks**.
3. Keep **Add to PATH** ticked. You can also tick both **Add "Open with Code"** boxes.
4. Click **Next**, **Install**, **Finish**.

## B4. Install the Claude Code CLI and sign in
1. Press the **Start** key, type `PowerShell`, and open **Windows PowerShell**.
2. Paste this line and press **Enter**:
   ```powershell
   irm https://claude.ai/install.ps1 | iex
   ```
3. Wait for **Installation complete**. If the installer prints a line about adding a folder to PATH, follow it.
4. **Close PowerShell and open it again**, so the new commands are found.
5. Type `claude` and press **Enter**.
   - Pick a theme, then choose the login method **Claude account with subscription**. Use *Anthropic Console account* only if that is what you use.
   - A browser opens. Sign in with **YOUR Claude account** and click **Authorize**.
   - Back in PowerShell you see `Login successful`. Press **Enter**.
   - If Claude asks to trust a folder, choose **No, exit**. You only needed the login.
6. Type `/exit` and press **Enter** if Claude is still open.

## B5. Install the Claude Code extension in VS Code
1. Open **VS Code**.
2. Press **Ctrl+Shift+X** to open the Extensions panel.
3. Search for `Claude Code` and pick the one by publisher **Anthropic**. Click **Install**.

## B6. Check the installs
In a **new** PowerShell window, run:
```powershell
git --version; node --version; npm --version; claude --version
```
Each command must print a version number.
If one says *is not recognized*, close all PowerShell windows and open a new one. If it still fails, restart the PC.

## B7. Configure Git (once per PC)
In PowerShell, run these commands, using your own name and e-mail:
```powershell
git config --global core.longpaths true
git config --global user.name  "Your Name"
git config --global user.email "your.email@example.com"
```
`core.longpaths` is required. The execution folders have very long paths, and without it the clone fails with **Filename too long**.

## B8. Clone the project
In PowerShell, run:
```powershell
cd $env:USERPROFILE
git clone https://github.com/AbdelrhmanGaberKhamis/PostScanMail-Testing.git
```
1. A **Connect to GitHub** window opens. Click **Sign in with your browser**.
2. In the browser, sign in with the GitHub account that has access (step A2). Click **Authorize git-ecosystem**. You see *Authentication Succeeded*.
3. Go back to PowerShell and wait for the download to finish. It is about 235 MB and ends with `Updating files: 100%`.
4. Run:
   ```powershell
   cd PostScanMail-Testing
   ```
   The project is now at `C:\Users\<you>\PostScanMail-Testing`.

## B9. Put `.env` in place
1. Plug in the USB stick. Copy `.env` and paste it into `C:\Users\<you>\PostScanMail-Testing\` (the project root, next to `sync.ps1`).
2. Check it in PowerShell:
   ```powershell
   Test-Path .env
   ```
   It must print **True**.
3. **Do this only if a different person uses this PC.** Open `.env` in Notepad or VS Code and replace these values with their own:

   | Key | How to get your own value |
   |---|---|
   | `JIRA_EMAIL` | The e-mail you use to sign in to Jira |
   | `JIRA_API_TOKEN` | Open https://id.atlassian.com/manage-profile/security/api-tokens and click **Create API token**. Enter a name (e.g. `PSM testing`), click **Create**, then **Copy**. |
   | `ZEPHYR_API_TOKEN` | In Jira, click your **profile picture → Zephyr API keys → Generate a key**, then copy it. |
   | `POSTMAN_API_KEY` | On https://postman.com, click your **avatar → Settings → API keys → Generate API Key**, then copy it. |
   | `FIGMA_TOKEN` | On https://figma.com, open the **menu → Settings → Security → Personal access tokens → Generate new token**. Give it read access to file content, click **Generate**, then copy it. |

   **Leave every other key as it is.** `PSM_*`, `PSM_PRE_*`, `PSM_STA_*`, `DB_*`, `PRE_*`, `CATCHALL_*` and `BROWSERSTACK_*` are shared test-environment values.
   Save the file with **Ctrl+S**. The format is `KEY=value` on one line, with no spaces and no quotes.

## B10. First-time sync: brings in memory, skill, settings, chats and plugins
**Do this BEFORE opening the project in Claude Code.**
In PowerShell, inside `PostScanMail-Testing`, run:
```powershell
powershell -ExecutionPolicy Bypass -File .\sync.ps1 -FirstTime
```
It does the following, in order:
1. backs up any Claude memory, skill and settings already on this PC (as `*-backup-<date>`)
2. copies in the shared Claude **memory**, the **qa-test-cycle skill**, **settings.json** and the **chat history**
3. runs `npm install`
4. installs the **AgenTeX** and **Postman** plugins and adds the **Atlassian** MCP server

Wait for **`Setup done.`**
- If you see `claude CLI not found`, finish B4/B6 and run the same command again. Running it twice is safe.
- If you see `.env is missing`, finish B9 and run it again.

## B11. Install the test browsers
In the same PowerShell, run:
```powershell
npx playwright-cli install-browser chromium
cd automation
npm install
npx playwright install chromium
cd ..
```
The first command is for AgenTeX test execution. The rest are for the Playwright automation suite.

## B12. Open the project in VS Code and connect the services
1. In VS Code, click **File → Open Folder…**, select `C:\Users\<you>\PostScanMail-Testing`, and click **Select Folder**.
2. When VS Code asks *Do you trust the authors?*, click **Yes, I trust the authors**.
3. Open Claude Code: click the **Claude icon** in the left sidebar or at the top-right of an editor tab.
   - If it asks you to sign in, use the same Claude account as in B4.
4. In the Claude chat box, type `/mcp` and press **Enter**.
   - Click **atlassian → Authenticate**. Sign in to Atlassian in the browser with an account that can open the **PSM** Jira project, then click **Accept**.
   - Click **postman → Authenticate** and sign in to Postman.
   - Both must show **connected**.

## B13. Check that everything arrived
In the Claude chat, send each of these:
1. `run node tools/zephyr.js check`. The answer must report a successful Zephyr connection, which proves `.env` works.
2. `what is in my memory index?`. Claude must list the PSM memories (Jira filing rules, environments, and so on).
3. Click the **history (clock) icon** at the top of the Claude panel. The chats from the other PC must be listed.
4. Open the `releases/` folder in the Explorer. You must see `R94/R94 S2`, `R94/R94 S3` and their story folders.

Setup is complete.

---

# Every day (on both PCs)
In VS Code, click **Terminal → New Terminal**, then run:
```powershell
powershell -ExecutionPolicy Bypass -File .\sync.ps1
```
- **When you start work**, run it to get the other PC's changes.
- **When you finish work**, run it to send your changes.
- It must end with **`Synced.`**

---

# If something goes wrong
| Message | Fix |
|---|---|
| `Filename too long` during clone | Run `git config --global core.longpaths true`, delete the half-cloned `PostScanMail-Testing` folder, then clone again (B8). |
| `Repository not found` / `Authentication failed` | The invite was not accepted (A2), or Git signed in with the wrong GitHub account. Open **Control Panel → Credential Manager → Windows Credentials**, remove `git:https://github.com`, then clone again. |
| `'claude' is not recognized` | Close and reopen PowerShell. If it still fails, restart the PC, or run the B4 installer again. |
| `running scripts is disabled on this system` | Always start the script with `powershell -ExecutionPolicy Bypass -File .\sync.ps1`, as shown above. |
| `Pull stopped on a conflict` | Both PCs changed the same file. Ask Claude: *"show me the sync conflict"*, pick a version, then run sync again. |
| `No local Claude memory yet: run .\sync.ps1 -FirstTime` | This PC was never set up. Run B10. |
| Zephyr / Jira check fails | Check the `.env` values from B9. There must be no spaces around `=`, and the token must not have expired. |

# Good to know
- The sync goes **both ways**. The NEW PC's memory, skill, settings and chats also merge into the OLD PC.
- Before chats are uploaded, secrets in them are replaced with `[REDACTED]`. `.env` never goes to GitHub.
- On a PC that was never set up, `sync.ps1` refuses to copy an empty memory folder over the shared one.
