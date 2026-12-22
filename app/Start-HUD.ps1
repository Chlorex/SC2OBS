param([switch]$NoWindow)
$ErrorActionPreference = 'Stop'
$hudRoot = $PSScriptRoot
$hudData = if($env:SCDDB_DATA) { $env:SCDDB_DATA } elseif($env:CITIZEN_HUD_DATA) { $env:CITIZEN_HUD_DATA } else { Join-Path $env:LOCALAPPDATA 'SCDDB' }
New-Item -ItemType Directory -Force -Path $hudData | Out-Null
$hudSessionFile = Join-Path $hudData 'session.json'
$hudSession = $null
try {
    $hudHealth = Invoke-RestMethod -Uri 'http://127.0.0.1:29420/health' -TimeoutSec 2
    if ($hudHealth.app -eq 'scddb' -and (Test-Path -LiteralPath $hudSessionFile)) {
        $hudSession = Get-Content -LiteralPath $hudSessionFile -Raw | ConvertFrom-Json
    }
} catch {}
if (-not $hudSession) {
    $hudNode = Join-Path $hudRoot 'runtime/node.exe'
    $hudServer = Join-Path $hudRoot 'server.mjs'
    if (-not (Test-Path -LiteralPath $hudNode)) {
        $hudNodeCommand = Get-Command node.exe -ErrorAction SilentlyContinue
        if (-not $hudNodeCommand) { throw 'Node.js fehlt. Node.js 22 oder neuer installieren oder die portable Laufzeit unter runtime/node.exe ablegen.' }
        $hudNode = $hudNodeCommand.Source
    }
    $hudProcess = Start-Process -FilePath $hudNode -ArgumentList @(('"' + $hudServer + '"')) -WorkingDirectory $hudRoot -WindowStyle Hidden -PassThru -RedirectStandardOutput (Join-Path $hudData 'runtime.log') -RedirectStandardError (Join-Path $hudData 'error.log')
    for ($hudAttempt = 0; $hudAttempt -lt 50; $hudAttempt++) {
        Start-Sleep -Milliseconds 200
        if ($hudProcess.HasExited) { throw ('SCDDB konnte nicht starten. Details: ' + (Join-Path $hudData 'error.log')) }
        try {
            $hudHealth = Invoke-RestMethod -Uri 'http://127.0.0.1:29420/health' -TimeoutSec 1
            if ($hudHealth.app -eq 'scddb') {
                $hudSession = Get-Content -LiteralPath $hudSessionFile -Raw | ConvertFrom-Json
                break
            }
        } catch {}
    }
}
if (-not $hudSession) { throw 'Das Begleitprogramm antwortet nicht auf Port 29420.' }
if (-not $NoWindow) {
    $hudEdge = Join-Path ${env:ProgramFiles(x86)} 'Microsoft/Edge/Application/msedge.exe'
    if (Test-Path -LiteralPath $hudEdge) {
        Start-Process -FilePath $hudEdge -ArgumentList @(('--app=' + $hudSession.url), '--window-size=1100,900')
    } else { Start-Process $hudSession.url }
}
