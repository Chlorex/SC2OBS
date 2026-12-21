$ErrorActionPreference = 'Stop'
$hudWorkspace = Split-Path -Parent $PSScriptRoot
$hudShell = New-Object -ComObject WScript.Shell
$hudShortcut = $hudShell.CreateShortcut((Join-Path $hudWorkspace 'Citizen HUD starten.lnk'))
$hudShortcut.TargetPath = Join-Path $env:WINDIR 'System32/wscript.exe'
$hudShortcut.Arguments = '"' + (Join-Path $PSScriptRoot 'Start-HUD.vbs') + '"'
$hudShortcut.WorkingDirectory = $PSScriptRoot
$hudShortcut.Description = 'OBS HUD und Telemetry Viewer gemeinsam starten'
$hudShortcut.Save()
Write-Output 'Citizen HUD starten.lnk wurde im uebergeordneten Ordner erstellt.'
