$ErrorActionPreference='Stop'
$scRoot=Split-Path -Parent $PSScriptRoot
New-Item -ItemType Directory -Force -Path (Join-Path $scRoot 'build') | Out-Null
$scWV=Join-Path $PSScriptRoot '../.cache/webview2/package/lib/net462'
$scFramework=Join-Path $env:WINDIR 'Microsoft.NET/Framework64/v4.0.30319/WPF'
$scCsc=Join-Path $env:WINDIR 'Microsoft.NET/Framework64/v4.0.30319/csc.exe'
$scOut=Join-Path $PSScriptRoot '../build/desktop-policy-tests.exe'
& $scCsc /nologo /target:exe /platform:x64 /optimize+ /utf8output /codepage:65001 /main:SCDDB.DesktopTests ("/out:"+$scOut) ("/resource:"+(Join-Path $scRoot 'app/public/locales.json')+',SCDDB.locales.json') /reference:System.dll /reference:System.Core.dll /reference:System.Drawing.dll /reference:System.Windows.Forms.dll /reference:System.Net.Http.dll /reference:System.Web.Extensions.dll ("/reference:"+(Join-Path $scWV 'Microsoft.Web.WebView2.Core.dll')) ("/reference:"+(Join-Path $scWV 'Microsoft.Web.WebView2.WinForms.dll')) ("/reference:"+(Join-Path $scWV 'Microsoft.Web.WebView2.Wpf.dll')) ("/reference:"+(Join-Path $scFramework 'WindowsBase.dll')) ("/reference:"+(Join-Path $scFramework 'PresentationCore.dll')) ("/reference:"+(Join-Path $scFramework 'PresentationFramework.dll')) ("/reference:"+(Join-Path $scFramework 'WindowsFormsIntegration.dll')) /reference:System.Xaml.dll (Join-Path $scRoot 'app/desktop/Program.cs') (Join-Path $scRoot 'app/desktop/PolicyTests.cs') (Join-Path $scRoot 'app/desktop/NativeText.cs') (Join-Path $scRoot 'app/desktop/DashboardWindow.cs')
if($LASTEXITCODE -ne 0){throw 'Desktop-Test-Build fehlgeschlagen'}
& $scOut
if($LASTEXITCODE -ne 0){throw 'Desktop-Policy-Tests fehlgeschlagen'}
