#!/bin/bash
# usage: items.sh <tag>
cd "c:/Users/Lenovo/Desktop/PostScanMail-Testing"
S="releases/R94/R94 S2/PSM-12534 - Preserve Mail Items When an Operator Closes or Requests to Close an Account/04_Execution/execu_2026-11-12_19-39-51/browser-sessions/s07-ta6-193951-9374"
for b in 859128 859129 859130; do
  L="$S/logs/api-$1-item-$b.log"
  node C:/Users/Lenovo/.claude/plugins/cache/elgazzar-plugins/agentex/0.28.1/skills/api-integration/scripts/run_api.js --entry psm12534-op_ana.item-by-barcode --param barcode=$b --env beta --log "$L" | head -c 300; echo
done
