$ErrorActionPreference = 'Stop'
$hudWorkspace = Split-Path -Parent $PSScriptRoot
$hudShell = New-Object -ComObject WScript.Shell
$hudShortcut = $hudShell.CreateShortcut((Join-Path $hudWorkspace 'SCDDB starten.lnk'))
$hudShortcut.TargetPath = Join-Path $env:WINDIR 'System32/wscript.exe'
$hudShortcut.Arguments = '"' + (Join-Path $PSScriptRoot 'Start-HUD.vbs') + '"'
$hudShortcut.WorkingDirectory = $PSScriptRoot
$hudShortcut.Description = 'SCDDB – Projekt1492.de by Chlorex'
$hudShortcut.IconLocation = Join-Path $PSScriptRoot 'public/branding/scddb.ico'
$hudShortcut.Save()
Write-Output 'SCDDB starten.lnk wurde im uebergeordneten Ordner erstellt.'
