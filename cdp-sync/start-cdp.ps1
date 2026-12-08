# Starts a dedicated Chrome for CDP sync on port 9334.
# 9333 was requested but is LISTENING by msedge.exe (not CDP http) - do not kill it.
# This profile is separate from your normal Chrome; you log in manually inside it.
$ErrorActionPreference = 'Stop'
$Port = 9334
$Profile = Join-Path $PSScriptRoot 'chrome-profile'
$Chrome = @(
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $Chrome) { throw 'chrome.exe not found' }

$listening = netstat -ano | Select-String ":$Port\s+.*LISTENING"
if ($listening) {
  try {
    $v = Invoke-RestMethod -Uri "http://127.0.0.1:$Port/json/version" -TimeoutSec 3
    Write-Host "CDP already up on $Port : $($v.Browser)"
    exit 0
  } catch { throw "Port $Port is LISTENING but not CDP http - pick another port in this script and inject-context.mjs" }
}

New-Item -ItemType Directory -Force -Path $Profile | Out-Null
Write-Host "Starting Chrome CDP on http://127.0.0.1:$Port  profile=$Profile"
Write-Host 'Log in MANUALLY to muse.ai / Facebook, Gemini, ChatGPT in this window. No script types passwords.'
Start-Process -FilePath $Chrome -ArgumentList @(
  "--remote-debugging-port=$Port",
  "--user-data-dir=$Profile",
  '--no-first-run',
  '--no-default-browser-check',
  'https://www.muse.ai/',
  'https://gemini.google.com/app',
  'https://chatgpt.com/'
)
for ($i = 0; $i -lt 20; $i++) {
  Start-Sleep -Milliseconds 500
  try {
    $v = Invoke-RestMethod -Uri "http://127.0.0.1:$Port/json/version" -TimeoutSec 2
    Write-Host "CDP ready: $($v.Browser)  webSocketDebuggerUrl=$($v.webSocketDebuggerUrl)"
    exit 0
  } catch {}
}
throw "Chrome started but CDP http://127.0.0.1:$Port/json/version did not answer in 10s"
