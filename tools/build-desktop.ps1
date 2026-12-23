param([Parameter(Mandatory=$true)][string]$OutputDirectory)
$ErrorActionPreference = 'Stop'
$scRoot = Split-Path -Parent $PSScriptRoot
$scOutput = [IO.Path]::GetFullPath($OutputDirectory)
New-Item -ItemType Directory -Path $scOutput -Force | Out-Null
$scSource = Join-Path $scRoot 'app/desktop'
$scWebView = Join-Path $PSScriptRoot '../.cache/webview2/package'
$scCompiler = Join-Path $env:WINDIR 'Microsoft.NET/Framework64/v4.0.30319/csc.exe'
$scCore = Join-Path $scWebView 'lib/net462/Microsoft.Web.WebView2.Core.dll'
$scForms = Join-Path $scWebView 'lib/net462/Microsoft.Web.WebView2.WinForms.dll'
$scWpf=Join-Path $scWebView 'lib/net462/Microsoft.Web.WebView2.Wpf.dll'
$scFramework=Join-Path $env:WINDIR 'Microsoft.NET/Framework64/v4.0.30319/WPF'
$scIcon = Join-Path $scRoot 'app/public/branding/scddb.ico'
$scExe = Join-Path $scOutput 'SCDDB.exe'
$scLocales=Join-Path $scRoot 'app/public/locales.json'
& $scCompiler /nologo /target:winexe /platform:x64 /optimize+ /utf8output /codepage:65001 ("/out:"+$scExe) ("/win32icon:"+$scIcon) ("/win32manifest:"+(Join-Path $scSource 'app.manifest')) ("/resource:"+$scIcon+',SCDDB.ico') ("/resource:"+$scLocales+',SCDDB.locales.json') /reference:System.dll /reference:System.Core.dll /reference:System.Drawing.dll /reference:System.Windows.Forms.dll /reference:System.Net.Http.dll /reference:System.Web.Extensions.dll ("/reference:"+$scCore) ("/reference:"+$scForms) ("/reference:"+$scWpf) ("/reference:"+(Join-Path $scFramework 'WindowsBase.dll')) ("/reference:"+(Join-Path $scFramework 'PresentationCore.dll')) ("/reference:"+(Join-Path $scFramework 'PresentationFramework.dll')) ("/reference:"+(Join-Path $scFramework 'WindowsFormsIntegration.dll')) /reference:System.Xaml.dll (Join-Path $scSource 'Program.cs') (Join-Path $scSource 'NativeText.cs') (Join-Path $scSource 'DashboardWindow.cs')
if($LASTEXITCODE -ne 0){throw 'Desktop-Build fehlgeschlagen'}
Copy-Item -LiteralPath $scCore,$scForms,$scWpf -Destination $scOutput -Force
Copy-Item -LiteralPath (Join-Path $scWebView 'runtimes/win-x64/native/WebView2Loader.dll') -Destination $scOutput -Force
[IO.File]::WriteAllText(($scExe+'.config'),'<?xml version="1.0" encoding="utf-8"?><configuration><startup><supportedRuntime version="v4.0" sku=".NETFramework,Version=v4.8" /></startup><runtime><AppContextSwitchOverrides value="Switch.System.Net.DontEnableSystemDefaultTlsVersions=false" /></runtime></configuration>')
$scLicenses=Join-Path $scOutput 'licenses/WebView2'
New-Item -ItemType Directory -Path $scLicenses -Force | Out-Null
Get-ChildItem -LiteralPath $scWebView -File | Where-Object { $_.Name -match '(?i)license|notice' } | Copy-Item -Destination $scLicenses -Force
Write-Output 'SCDDB Windows-Fenster und Tray-Anbindung erstellt.'
