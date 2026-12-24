# SCDDB application source – 0.8.4-beta

[Project overview](../README.md) · [Development and build instructions](../docs/entwicklung.md)

From the repository root:

```powershell
$env:SCDDB_SDK_DIR = 'D:\SDKs\starcitizen-sdk-sc-5.0.4'
npm ci --prefix app
npm ci --prefix app/tools/release-builder
npm --prefix app test
npm --prefix app start
```

The web UI is available on http://127.0.0.1:29420/. The native window is built separately; see the development guide.
