# Two-PC sync through GitHub: project files + Claude memory/skill/settings + chat history (secrets redacted).
#   powershell -ExecutionPolicy Bypass -File .\sync.ps1            (normal sync: save, pull, push)
#   powershell -ExecutionPolicy Bypass -File .\sync.ps1 -FirstTime (new PC, right after git clone)
# .env is never in Git: copy it by hand once per PC.
param([switch]$FirstTime)
$ErrorActionPreference = 'Continue'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

$claude  = Join-Path $env:USERPROFILE '.claude'
$key     = $root -replace '[^A-Za-z0-9]', '-'       # how Claude Code names the project's folder
$memLive = Join-Path $claude "projects\$key\memory"
$sklLive = Join-Path $claude 'skills\qa-test-cycle'
$setLive = Join-Path $claude 'settings.json'
$cs      = Join-Path $root 'claude-setup'

function Mirror($from, $to) {
  if (-not (Test-Path $from)) { return }
  robocopy $from $to /MIR /R:1 /W:1 /NFL /NDL /NJH /NJS /NP | Out-Null
  if ($LASTEXITCODE -ge 8) { throw "robocopy failed ($LASTEXITCODE): $from -> $to" }
}
function Export-Claude {   # this PC's Claude setup -> repo
  # A PC that was never set up (no MEMORY.md / SKILL.md) must not mirror an empty folder over the shared copy.
  if (Test-Path (Join-Path $memLive 'MEMORY.md')) { Mirror $memLive (Join-Path $cs 'memory') }
  else { Write-Warning 'No local Claude memory yet: run .\sync.ps1 -FirstTime on this PC first.' }
  if (Test-Path (Join-Path $sklLive 'SKILL.md')) { Mirror $sklLive (Join-Path $cs 'skills\qa-test-cycle') }
  if (Test-Path $setLive) { Copy-Item $setLive (Join-Path $cs 'settings.json') -Force }
}
function Import-Claude {   # repo -> this PC's Claude setup
  Mirror (Join-Path $cs 'memory') $memLive
  Mirror (Join-Path $cs 'skills\qa-test-cycle') $sklLive
  Copy-Item (Join-Path $cs 'settings.json') $setLive -Force
}
. (Join-Path $root 'tools\chat-sync.ps1')   # Export-Chats / Import-Chats (chat history, secrets redacted)

if ($FirstTime) {
  $stamp = Get-Date -Format 'yyyyMMdd-HHmm'
  foreach ($d in @($memLive, $sklLive)) { if (Test-Path $d) { Rename-Item $d ("{0}-backup-{1}" -f (Split-Path $d -Leaf), $stamp) } }
  if (Test-Path $setLive) { Copy-Item $setLive (Join-Path $claude "settings.backup-$stamp.json") }
  git config core.longpaths true; git config pull.rebase false
  Import-Claude
  Import-Chats
  if (Get-Command npm -ErrorAction SilentlyContinue) { npm install --silent } else { Write-Warning 'Install Node.js LTS, then run npm install here.' }
  if (Get-Command claude -ErrorAction SilentlyContinue) {
    claude plugin marketplace add MhmdElGazzar/elgazzar-plugins
    claude plugin install agentex@elgazzar-plugins
    claude plugin install postman@claude-plugins-official
    claude mcp add --transport http --scope user atlassian https://mcp.atlassian.com/v2/mcp
  } else { Write-Warning 'claude CLI not found: install the agentex + postman plugins and the Atlassian MCP from Claude Code.' }
  if (-not (Test-Path (Join-Path $root '.env'))) { Write-Warning '.env is missing: copy it from the other PC into this folder.' }
  Write-Host "`nSetup done. In Claude Code run /mcp once to sign in to Atlassian and Postman."
  exit
}

# Normal sync: save local work, merge the other PC's work, apply, publish.
Export-Claude
Export-Chats
git add -A
git diff --cached --quiet
if ($LASTEXITCODE -ne 0) { git commit -q -m ("sync from {0} {1:yyyy-MM-dd HH:mm}" -f $env:COMPUTERNAME, (Get-Date)) }
git pull --no-rebase --no-edit origin main
if ($LASTEXITCODE -ne 0) { Write-Warning 'Pull stopped on a conflict: both PCs changed the same file. Resolve it (or ask Claude), then run sync again.'; exit 1 }
Import-Claude
Import-Chats
git push -u origin main
if ($LASTEXITCODE -ne 0) { throw 'git push failed' }
Write-Host 'Synced.'
exit 0

