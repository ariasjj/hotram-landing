# Grand Ho Tram 연결 상태 점검 (김실장 @kongdakbot)
# 이미 연결된 DM 주제: telegram:6585410515:2327
#
# 사용법:
#   .\promo\connect-hermes-telegram.ps1
#   .\promo\connect-hermes-telegram.ps1 -Ping

param([switch]$Ping)

$ErrorActionPreference = "Stop"
$ChatId = "6585410515"
$ThreadId = "2327"
$Target = "telegram:${ChatId}:${ThreadId}"

Write-Host "==> Grand Ho Tram"
Write-Host "  bot: @kongdakbot (김실장, VPS Hermes)"
Write-Host "  target: $Target"
Write-Host "  BASE: https://ariasjj.github.io/hotram-landing/"

Write-Host "`n==> VPS gateway"
ssh -o BatchMode=yes hostinger-vps "docker ps --filter name=hermes-agent-ocma-hermes-agent-1 --format '{{.Status}}'"

if ($Ping) {
  $tmp = Join-Path $PSScriptRoot "_ping.txt"
  [IO.File]::WriteAllText($tmp, "Grand Ho Tram ping $(Get-Date -Format o)")
  scp -q $tmp "hostinger-vps:/tmp/hotram-ping.txt"
  ssh -o BatchMode=yes hostinger-vps "docker cp /tmp/hotram-ping.txt hermes-agent-ocma-hermes-agent-1:/tmp/hotram-ping.txt; docker exec hermes-agent-ocma-hermes-agent-1 hermes send --to $Target -f /tmp/hotram-ping.txt --json"
  Write-Host "Ping sent. Check Telegram topic Grand Ho Tram."
} else {
  Write-Host "`n연결됨. 테스트 메시지를 보내려면: .\promo\connect-hermes-telegram.ps1 -Ping"
}
