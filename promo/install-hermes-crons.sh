#!/bin/bash
set -euo pipefail
C=/opt/data/workspace/hotram-promo/hermes-cron-prompts
D=telegram:6585410515:2327
TZ=Asia/Seoul

# host path vs container path: prompts synced to workspace
if [ ! -d "$C" ]; then
  C=/docker/hermes-agent-ocma/workspace/hotram-promo/hermes-cron-prompts
fi

create_job() {
  local name="$1"
  local sched="$2"
  local file="$3"
  local prompt
  prompt="$(cat "$C/$file")"
  hermes cron create \
    --name "$name" \
    --timezone "$TZ" \
    --deliver "$D" \
    --no-wrap-response \
    --workdir /opt/data/workspace/hotram-promo \
    "$sched" \
    "$prompt"
}

create_job "hotram-golf-tue" "0 9 * * 2" "golf-tue.txt"
create_job "hotram-family-thu" "0 9 * * 4" "family-thu.txt"
create_job "hotram-solo-sat" "0 9 * * 6" "solo-sat.txt"
create_job "hotram-offers-biweekly" "0 10 1,15 * *" "offers-biweekly.txt"

hermes cron list
echo "DONE"
