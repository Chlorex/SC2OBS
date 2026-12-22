# SCDDB

[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md)

www.Projekt1492.de by Chlorex – https://www.Projekt1492.de

The current source version is 0.7.4-beta. The Windows package is [0.7.4-beta](https://github.com/Chlorex/SCDDB/releases/tag/v0.7.4-beta).

For that binary package, extract the entire ZIP and run SCDDB.exe. Keep all files together.
Requires Windows 10/11 x64, .NET Framework 4.8 and Microsoft Edge WebView2 Runtime.
Node.js and the SDK descriptor are included. The application is unsigned.

Choose DE / EN / FR next to the version number. The selection applies to setup,
dashboard, instrument labels, state values and Windows dialogs. Game content
and original SDK documentation retain their supplied language.

Enable Game Telemetry in Star Citizen and enter its passphrase in SCDDB.
Enable Game Telemetry Debug Info for performance and network values.
Optional passphrase storage uses Windows DPAPI for your Windows account.

OBS: Select an instrument and add its stable source link once as a 480 x 180
browser source. Colour, transparency and chart changes update automatically.
Old field-based URLs follow the instrument's default profile once created.
Multiple old sources for the same instrument therefore share that profile.

Dashboard: Click Open dashboard next to connection status, then choose browser
or application window. Add tiles; right-click to configure, lock or remove.
Drag unlocked tiles to move or swap them. The 5 x 5 default grid supports
1–10 rows and columns independently per tab; tiles scale with the window.
Full screen is available. Each tile has an independent profile; its context
menu can copy a stable OBS link. Changes to the tile update that OBS source.
Closing the dashboard alone keeps the service running.

Closing the main window offers Quit, Keep running in tray or Cancel.
The tray menu offers Open, Dashboard, Donate and Close.
Settings: %LOCALAPPDATA%\SCDDB. Existing protected passphrase and display files
are copied from CitizenHUD when needed. The previous WebView2 profile may be
reused to retain local designer preferences. Quit the old version before updating.
Keep the settings folder to preserve source IDs between versions.

No tracking or upload of game data. Chart history stays in memory for 60 seconds.
PayPal opens in your browser only when clicked. Never publish passphrases or
session.json. Application source is available in app/. Cloud Imperium SDK files and generated catalogues are excluded from Git. Supply the SDK separately using SCDDB_SDK_DIR; see [development instructions](docs/entwicklung.md). Actual game/OBS live testing
is still required. Documentation: https://github.com/Chlorex/SCDDB

Star Citizen® is a trademark of Cloud Imperium Rights LLC. In-game names belong
to Cloud Imperium and/or their respective owners. SCDDB is independent and
unofficial, not endorsed or supported by CIG/RSI. See licenses for notices.

## Network dashboard

Select **Allow network access** under LAN / DASHBOARD and confirm. Open the displayed access link on your other device or scan its QR code. Choose the correct private IPv4 interface if several are listed. Default: TCP **29421**; local access stays on 29420.

Access is disabled at startup and ends when SCDDB exits or you select **Disable network access**. Existing connections are closed and old links invalidated. Every new permission creates a new link. Devices with the link may view telemetry and edit the shared dashboard; game credentials and program controls remain local. All devices share one layout.

HTTP traffic is unencrypted. Use only a trusted private network and treat the link as a password. Allow SCDDB.Telemetry.exe / TCP 29421 for private networks in Windows Firewall if necessary. No firewall or router rules are changed automatically. Never configure router port forwarding. Guest Wi-Fi isolation may block access. Private IPv4 networks only (10/8, 172.16/12, 192.168/16).

Named dashboard tabs with independent 1–10 row and column grids, shared across paired devices. Automatic GitHub update notifications on startup.
