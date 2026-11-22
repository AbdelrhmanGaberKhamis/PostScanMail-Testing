#!/bin/bash
# usage: items.sh <tag> barcode...
cd "c:/Users/Lenovo/Desktop/PostScanMail-Testing"
export MSYS_NO_PATHCONV=1
SD="releases/R94/R94 S2/PSM-12534 - Preserve Mail Items When an Operator Closes or Requests to Close an Account/04_Execution/execu_2026-11-12_19-39-51/browser-sessions/s10-ta2-193951-9374"
tag=$1; shift
for b in "$@"; do
  log="$SD/logs/api-$tag-$b.log"
  node C:/Users/Lenovo/.claude/plugins/cache/elgazzar-plugins/agentex/0.28.1/skills/api-integration/scripts/run_api.js --entry psm12534-op_ana.item-by-barcode --param barcode=$b --env beta --expect-status 200 --log "$log" >/dev/null
  node "$SD/logs/summ.js" "$log" $b
done
