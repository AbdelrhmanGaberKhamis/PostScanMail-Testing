# Set up PostScanMail-Testing on a new PC (VS Code + another account)

This gets the whole project onto a new Windows PC: every story folder, test case, run and tool, plus the Claude memory, the `qa-test-cycle` skill, settings, chat history and `.env`.
After this, both PCs stay merged through `.\sync.ps1`.

Repo: https://github.com/AbdelrhmanGaberKhamis/PostScanMail-Testing (private, branch `main`, about 235 MB)

---

## Part A: on the current PC (the one that already has the project)

1. **Push the latest work.** Open PowerShell in the project folder and run:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\sync.ps1
   ```
   It must end with `Synced.`

2. **Give the other GitHub account access** (skip this if the new PC will sign in to GitHub as AbdelrhmanGaberKhamis):
   - Open https://github.com/AbdelrhmanGaberKhamis/PostScanMail-Testing/settings/access
   - Click **Add people**, type their GitHub username, and choose **Write** access.
   - They accept the invite from their e-mail or from https://github.com/notifications.

3. **Copy `.env`.** Git never carries this file. Copy `C:\Users\abdel\PostScanMail-Testing\.env` to a USB stick, or send it through a private one-to-one channel. Never put it in e-mail, a group chat, or the repo. Delete the copy you sent once it is in place.

---

## Part B: on the new PC

### 1. Install the tools (once)
| Tool | Where to get it |
|---|---|
| Git for Windows (includes Git Credential Manager) | https://git-scm.com/download/win (keep the defaults) |
| Node.js LTS | https://nodejs.org |
| VS Code | https://code.visualstudio.com |
| Claude Code CLI | PowerShell: `irm https://claude.ai/install.ps1 \| iex` |
| Claude Code extension for VS Code | VS Code → Extensions → search **Claude Code** (publisher Anthropic) → Install |

Close PowerShell and open it again so the new commands are on `PATH`. Check that each one answers:
```powershell
git --version; node --version; claude --version
```

### 2. Configure Git (once)
```powershell
git config --global core.longpaths true          # run folders have very long paths; without this the clone fails
git config --global user.name  "Your Name"
git config --global user.email "you@example.com"
```

### 3. Clone the project
```powershell
cd $env:USERPROFILE
git clone https://github.com/AbdelrhmanGaberKhamis/PostScanMail-Testing.git
cd PostScanMail-Testing
```
A browser window asks you to sign in to GitHub. Use the account that has access from Part A, step 2.

### 4. Put `.env` in place
Copy the `.env` file into the project root, so the path is `C:\Users\<you>\PostScanMail-Testing\.env`.

**If a different person uses this PC**, replace the personal keys with their own values. Leave the shared test-environment keys as they are:
| Replace with your own | Where to create it |
|---|---|
| `JIRA_EMAIL`, `JIRA_API_TOKEN` | https://id.atlassian.com/manage-profile/security/api-tokens |
| `ZEPHYR_API_TOKEN` | Jira → Zephyr → your profile → **Zephyr API keys** |
| `POSTMAN_API_KEY` | Postman → Settings → **API keys** |
| `FIGMA_TOKEN` | Figma → Settings → Security → **Personal access tokens** |

Keep these as they are: `PSM_*`, `PSM_PRE_*`, `PSM_STA_*`, `DB_*`, `PRE_*`, `CATCHALL_*`, `BROWSERSTACK_*`.

### 5. First-time sync. Do this BEFORE you open Claude Code in this folder.
```powershell
powershell -ExecutionPolicy Bypass -File .\sync.ps1 -FirstTime
```
This command:
- backs up any Claude memory, skill and settings already on the PC (`*-backup-<date>`)
- copies in the shared Claude memory, the `qa-test-cycle` skill, `settings.json` and the chat history
- runs `npm install`
- installs the **AgenTeX** and **Postman** plugins and adds the **Atlassian** MCP server

It ends with `Setup done.` If it says `claude CLI not found`, finish step 1 and run it again.

### 6. Install the test browsers (once)
```powershell
npx playwright-cli install-browser chromium      # used by AgenTeX test execution
cd automation; npm install; npx playwright install chromium; cd ..
```

### 7. Open the project in VS Code
1. VS Code → **File → Open Folder** → `C:\Users\<you>\PostScanMail-Testing`
2. Open the Claude Code panel (the Claude icon in the sidebar) and sign in with **your** Claude account.
3. Type `/mcp`, then sign in to **Atlassian** with an account that can open the PSM Jira project, and to **Postman**.
4. Check that it works by asking Claude: *"run node tools/zephyr.js check"*. The answer should show a successful connection. Past chats appear in the Claude Code session history.

---

## Every day (both PCs)
- **When you start:** `powershell -ExecutionPolicy Bypass -File .\sync.ps1` pulls the other PC's work.
- **When you finish:** run the same command to push your work.
- If it says **"Pull stopped on a conflict"**, both PCs changed the same file. Ask Claude to show both versions, pick one, then run sync again.

## Good to know
- The sync goes both ways. Memory, the skill, `settings.json` and chats from this PC also merge into the other PC.
- Before chats go to GitHub, the sync replaces secrets in them with `[REDACTED]`. `.env` never goes to GitHub.
- On a PC that was never set up, `sync.ps1` refuses to copy an empty memory folder over the shared one. It tells you to run `-FirstTime` first.
