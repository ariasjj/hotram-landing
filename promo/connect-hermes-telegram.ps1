# Grand Ho Tram 주제방에 Hermes 텔레그램을 연결하기 위한 점검·적용 스크립트
# 사용법:
#   .\promo\connect-hermes-telegram.ps1
#   .\promo\connect-hermes-telegram.ps1 -ChatId "-1001234567890" -ThreadId 42
# 봇 토큰은 Hermes Desktop Messaging → Telegram → Create with QR 로 넣는 것을 권장

param(
  [string]$ChatId = "",
  [string]$ThreadId = ""
)

$ErrorActionPreference = "Stop"
$HermesHome = Join-Path $env:LOCALAPPDATA "hermes"
$HermesExe = Join-Path $HermesHome "bin\hermes.exe"
$EnvFile = Join-Path $HermesHome ".env"
$ConfigFile = Join-Path $HermesHome "config.yaml"

function Write-Step([string]$msg) { Write-Host "`n==> $msg" -ForegroundColor Cyan }
function Write-Ok([string]$msg) { Write-Host "  OK  $msg" -ForegroundColor Green }
function Write-Need([string]$msg) { Write-Host "  TODO $msg" -ForegroundColor Yellow }

if (-not (Test-Path $HermesExe)) {
  throw "hermes.exe 없음: $HermesExe"
}

Write-Step "1. 게이트웨이 상태"
& $HermesExe gateway status

Write-Step "2. TELEGRAM_BOT_TOKEN 확인"
$tokenSet = $false
if (Test-Path $EnvFile) {
  $envLines = Get-Content $EnvFile
  $tokenSet = $envLines | Where-Object { $_ -match '^TELEGRAM_BOT_TOKEN=.+' -and $_ -notmatch 'your_token|ABCdef' }
}
if ($tokenSet) {
  Write-Ok "TELEGRAM_BOT_TOKEN 이 .env 에 있습니다."
} else {
  Write-Need "토큰이 없습니다. Hermes Desktop → Messaging → Telegram → Create with QR"
  Write-Need "또는 BotFather 봇 생성 후 .env 에 TELEGRAM_BOT_TOKEN=... 추가"
  Write-Need "이어서 TELEGRAM_ALLOWED_USERS=본인숫자ID 추가 (@userinfobot)"
}

Write-Step "3. 플랫폼 상태"
& $HermesExe status 2>&1 | Select-String -Pattern "Gateway|Platforms|telegram" | ForEach-Object { $_.Line }

Write-Step "4. Grand Ho Tram 주제 바인딩"
if ($ChatId -and $ThreadId) {
  $topicKey = "${ChatId}:${ThreadId}"
  Write-Ok "주제 키: $topicKey"
  Write-Host "  config.yaml 에 platforms.telegram 블록을 수동 병합하거나"
  Write-Host "  promo/hermes-grand-hotram.yaml 의 REPLACE_CHAT / REPLACE_THREAD 를 바꾼 뒤 복사하세요."
  Write-Host "  allowed_topics / free_response_topics 예시: $topicKey"
} else {
  Write-Need "ChatId·ThreadId 미지정. Telegram에서 Grand Ho Tram 링크 열기 → t.me/c/그룹번호/주제번호"
  Write-Need "예: .\promo\connect-hermes-telegram.ps1 -ChatId '-1001234567890' -ThreadId 42"
}

Write-Step "5. 연결 후 사람이 할 일"
Write-Host @"
  1) 그룹에 Hermes 봇 초대 → 관리자(또는 Group Privacy OFF 후 재초대)
  2) hermes gateway restart  (토큰 넣은 뒤)
  3) Grand Ho Tram 에서 @봇이름 안녕
  4) 답이 오면 연결 완료
"@

if (-not $tokenSet) {
  Write-Host "`n토큰이 없어 자동 연결은 여기서 멈춥니다. QR 연결 후 이 스크립트를 다시 실행하세요." -ForegroundColor Yellow
  exit 2
}

Write-Ok "토큰이 있으므로 게이트웨이만 재시작하면 텔레그램 플랫폼이 붙습니다."
Write-Host "재시작: hermes gateway restart"
exit 0
