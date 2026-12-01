# Chat-history sync between PCs, dot-sourced by sync.ps1 (needs $root, $memLive, $cs).
# Each PC exports its own Claude Code chats to claude-setup/chats/<this PC's sync id>/ with
# secrets replaced by [REDACTED]; it imports the other PCs' folders into its own chat
# folder. Local chats are never rewritten by export, and an import never replaces a
# local chat that is the same size or longer.

$chatLive  = Split-Path $memLive -Parent            # ~/.claude/projects/<project key>
$chatRepo  = Join-Path $cs 'chats'
# Both PCs share a computer name (and maybe a cloned MachineGuid), so each PC keeps its own
# random sync id in ~/.claude/.sync-pc-id, created on its first chat sync.
$pcIdFile  = Join-Path $env:USERPROFILE '.claude\.sync-pc-id'
if (-not (Test-Path $pcIdFile)) { Set-Content $pcIdFile ('{0}-{1}' -f $env:COMPUTERNAME, [guid]::NewGuid().ToString().Substring(0, 8)) -Encoding ASCII }
$chatPc    = (Get-Content $pcIdFile -TotalCount 1).Trim()
$importLog = Join-Path $chatLive '.sync-imported.json'
$textExt   = @('.jsonl', '.json', '.txt', '.md', '.log')
$utf8      = New-Object System.Text.UTF8Encoding($false)
$secretPatterns = @(
  'ATATT[A-Za-z0-9_\-=]{20,}',                                  # Atlassian API token
  'gh[pousr]_[A-Za-z0-9]{30,}',                                 # GitHub tokens
  'github_pat_[A-Za-z0-9_]{30,}',
  'figd_[A-Za-z0-9_\-]{20,}',                                   # Figma
  'PMAK-[A-Za-z0-9\-]{20,}',                                    # Postman
  'eyJ[A-Za-z0-9_\-]{10,}\.eyJ[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}',   # JWT
  '(?<=Bearer )[A-Za-z0-9|._\-]{20,}',
  '(?<=(TOKEN|PASSWORD|_PAT|API_KEY|SECRET)=)[^\s"\\]{8,}'
)

function Get-ChatSecrets {    # literal secret values from .env, longest first
  $list = @()
  $envFile = Join-Path $root '.env'
  if (Test-Path $envFile) {
    foreach ($line in Get-Content $envFile) {
      if ($line -match '^\s*([A-Za-z0-9_]+)\s*=\s*(.+?)\s*$') {
        $name = $matches[1]; $v = $matches[2].Trim('"', "'")
        if ($name -match 'TOKEN|PAT$|KEY|PASSWORD|SECRET|PASS' -and $v.Length -ge 12) { $list += $v }
      }
    }
  }
  @($list | Select-Object -Unique | Sort-Object Length -Descending)
}

function Protect-ChatText([string]$t, $secrets) {
  foreach ($s in $secrets) { $t = $t.Replace($s, '[REDACTED]') }
  foreach ($p in $secretPatterns) { $t = [regex]::Replace($t, $p, '[REDACTED]') }
  $t
}

function Read-ImportLog {
  $h = @{}
  if (Test-Path $importLog) {
    (Get-Content $importLog -Raw | ConvertFrom-Json).PSObject.Properties | ForEach-Object { $h[$_.Name] = [long]$_.Value }
  }
  $h
}

function Export-Chats {       # this PC's chats -> claude-setup/chats/<PC>/ (redacted)
  if (-not (Test-Path $chatLive)) { return }
  $secrets  = Get-ChatSecrets
  $imported = Read-ImportLog
  $dest = Join-Path $chatRepo $chatPc
  $n = 0
  $files = Get-ChildItem $chatLive -Recurse -File |
    Where-Object { -not $_.FullName.StartsWith($memLive, [StringComparison]::OrdinalIgnoreCase) -and $_.Name -ne '.sync-imported.json' }
  foreach ($f in $files) {
    $rel = $f.FullName.Substring($chatLive.Length + 1)
    if ($imported.ContainsKey($rel) -and $imported[$rel] -eq $f.Length) { continue }   # untouched copy from another PC
    if ($f.Length -gt 95MB) { Write-Warning "Chat file too big for GitHub, skipped: $rel"; continue }
    $out = Join-Path $dest $rel
    if ((Test-Path $out) -and (Get-Item $out).LastWriteTimeUtc -ge $f.LastWriteTimeUtc) { continue }
    New-Item -ItemType Directory -Force (Split-Path $out) | Out-Null
    if ($textExt -contains $f.Extension.ToLower()) {
      [IO.File]::WriteAllText($out, (Protect-ChatText ([IO.File]::ReadAllText($f.FullName)) $secrets), $utf8)
    } else { Copy-Item $f.FullName $out -Force }
    (Get-Item $out).LastWriteTimeUtc = $f.LastWriteTimeUtc
    $n++
  }
  Write-Host "Chats exported: $n file(s)."
}

function Import-Chats {       # other PCs' chats -> this PC's chat folder
  if (-not (Test-Path $chatRepo)) { return }
  $imported = Read-ImportLog
  $n = 0
  foreach ($pc in Get-ChildItem $chatRepo -Directory | Where-Object { $_.Name -ne $chatPc }) {
    foreach ($f in Get-ChildItem $pc.FullName -Recurse -File) {
      $rel  = $f.FullName.Substring($pc.FullName.Length + 1)
      $live = Join-Path $chatLive $rel
      if ((Test-Path $live) -and (Get-Item $live).Length -ge $f.Length) { continue }
      New-Item -ItemType Directory -Force (Split-Path $live) | Out-Null
      Copy-Item $f.FullName $live -Force
      $imported[$rel] = (Get-Item $live).Length
      $n++
    }
  }
  $imported | ConvertTo-Json | Set-Content $importLog -Encoding UTF8
  Write-Host "Chats imported: $n file(s)."
}
