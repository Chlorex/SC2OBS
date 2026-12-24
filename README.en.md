# SCDDB – Star Citizen Data DashBoard

[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md)

<img src="assets/scddb-logo.png" alt="SCDDB logo" width="240">

**0.8.5-beta · Windows 10 version 1903 or later / Windows 11 x64**

<a href="https://www.Projekt1492.de"><img src="assets/projekt1492.jpeg" alt="Projekt1492 Logo" width="32" height="32"> www.Projekt1492.de</a>

[Discord – community & support](http://discord.projekt1492.de/)

SCDDB turns your Star Citizen telemetry into a personal dashboard. Choose the instruments you want to keep in view while playing: on a second monitor, as a transparent overlay above the game, or on another device on your private network.

Customisable tiles, multiple views and independent dashboard windows are at the heart of the application. For streamers, **OBS browser sources are a handy companion**: display individual instruments in your stream and style them to match your scene.

SCDDB runs locally and is an independent, unofficial project.

## Your dashboard, your instruments

Open the dashboard in a browser or its own Windows application window. Create named tabs for activities such as flight, missions, mining or salvage, and populate them with the data available in each situation.

- **Arrange tiles freely:** move them with the cross handle, resize at their edges and corners, and align them to the dotted grid. Overlaps are prevented.
- **Organise your views:** create, rename, duplicate and reorder tabs. Each window or device can display a different tab.
- **Customise each tile:** choose its instrument, title, colours, background transparency and suitable history charts.
- **Protect your layout:** lock individual tiles or an entire tab. Grid dots disappear when the tab is locked.
- **Use your screen space:** choose grid spacing from 10 to 100 px. New tabs start with an empty grid. Tile positions and sizes scale proportionally with the window.
- **Keep your settings:** tabs, layouts and instrument profiles survive restarts.

Choose from **210 instruments in 16 categories**. Actual data availability depends on the game state and enabled telemetry options. Suitable individual measurements offer a 60-second history; heart rate has its chart enabled by default.

## An overlay above the game

In each dashboard header, **Window overlay** opens settings for that window only:

- **Background transparency:** enable the switch, then use the slider to choose 0–100 %. Tiles retain their own appearance.
- **Keep dashboard on top:** display the Windows dashboard above normal application windows.
- **Pass mouse clicks through:** use the dashboard as a passive display. Clicks reach the application underneath, even beneath visible tiles. The header and editing controls are hidden in this mode.

You can use two differently configured windows at the same time:

1. **Above the game:** enable transparency, always-on-top and click-through.
2. **On the second monitor:** open another dashboard and leave click-through off. Its menus, tiles and game-action buttons remain interactive.

Both windows share tabs and tiles, but have independent overlay settings and active-tab selections. Always-on-top and click-through require a Windows application window. Use windowed or borderless-windowed mode for the game overlay; exclusive fullscreen can obscure desktop overlays.

Under **04 / Dashboard**, choose the default transparency for windows without their own saved preferences. **Restore dashboard window interaction** makes passive windows editable again. The main window is also accessible through **system tray → Open**.

[Game overlay and second-monitor guide](docs/dashboard-overlay.en.md)

## See status and trigger matching game actions

A tile can combine a sensor with a compatible, documented game action. For example, **Exterior lights** displays the reported state of the ship's lights and provides a **v_lights** button to toggle them. Action-only tiles are also available.

Enable **Game Telemetry Actions** in the game and reconnect SCDDB. Available actions are obtained from the game; each action requires a deliberate click. These buttons cannot be used in a passive click-through overlay, but remain usable in a second, interactive dashboard.

[Step-by-step: actions and the ship-light tile](docs/dashboard-overlay.en.md)

## Your dashboard on other devices

After explicitly enabling access under **02 / LAN / DASHBOARD**, you can open the dashboard on another device on your private network. SCDDB displays an access link and a locally generated QR code.

Devices with the link can view telemetry, edit shared dashboard tabs and trigger permitted game actions. Access can be revoked and ends when SCDDB exits. Traffic uses unencrypted HTTP; use a trusted private network and keep the access link confidential.

[Network setup](docs/netzwerk.md) (German)

## A handy companion for streamers: OBS browser sources

Alongside the dashboard, you can use individual instruments as freely positioned OBS browser sources. Add speed, shields or vital signs to your stream scene, for example.

Select an instrument, copy its stable source link and add it once as a **480 × 180** OBS browser source. Changes to colours, transparency and history charts update automatically, without replacing the link.

Dashboard tiles have their own instrument profiles and can provide their stable OBS links through the right-click menu. This also lets you create independently styled versions of the same instrument. OBS sources remain display-only; use the interactive dashboard for game actions.

[Set up OBS browser sources and history charts](docs/overlay.md) (German)

## Download and first start

**[Download Windows release 0.8.5-beta](https://github.com/Chlorex/SCDDB/releases/tag/v0.8.5-beta)**

1. Fully quit any previous version, including its system-tray process.
2. Extract the entire ZIP and run **SCDDB.exe**. Keep all files together.
3. In Star Citizen, open **Options → Comms, FOIP, VR & Head Tracking**, enable **Game Telemetry** and copy the passphrase.
4. Connect under **01 / CONNECTION to Star Citizen** in SCDDB, then choose **Open dashboard**.

Requires Windows 10 version 1903 or later / Windows 11 x64, .NET Framework 4.8 and Microsoft Edge WebView2 Runtime. Node.js and the SDK descriptor are embedded; the Windows package does not require a separate SDK installation. The application is unsigned.

Choose **DE / EN / FR** next to the version number. The global manufacturer/faction palette styles the application; tiles can use their own palettes or manually selected colours.

When closing the main window, you can quit SCDDB or keep it running in the system tray. Closing a dashboard window alone does not stop the telemetry service.

## Settings, privacy and source code

Settings are stored in **%LOCALAPPDATA%\\SCDDB**. Keep this folder when updating to retain profiles and stable OBS links. Protected passphrases and display settings from the previous CitizenHUD folder are migrated when needed.

No tracking or upload of game values. Chart history stays in the memory of the respective view. Support and privacy contact: [GitHub Issues](https://github.com/Chlorex/SCDDB/issues). Do not publish passphrases, administration tokens or personal telemetry data.

Application source, tests and build scripts are in [app](app). **Cloud Imperium SDK files, Protobuf schemas and generated catalogue data are not included in this repository.** For your own build, supply the SDK separately through SCDDB_SDK_DIR. GitHub's “Source code” archives are not ready-to-run Windows applications.

[Development and build instructions](docs/entwicklung.md) (German)

## Further documentation

- [Installation and upgrades](docs/installation.md) (German)
- [Usage](docs/bedienung.md) (German)
- [Dashboard and tabs](docs/dashboard.md) (German)
- [Colour palettes](docs/farben.md) (German)
- [Official telemetry API](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/)
- [Validation and limitations](docs/pruefstand.en.md)
- [Changelog](CHANGELOG.en.md)

## Trademark notice

Star Citizen® is a trademark of Cloud Imperium Rights LLC. In-game names and designations are trademarks or protected names of Cloud Imperium and/or their respective owners. SCDDB is an independent, unofficial project and is not endorsed or supported by Cloud Imperium Games / Roberts Space Industries. [Official legal information](https://robertsspaceindustries.com/en/legal).


## Tab and overlay controls in 0.8.3-beta

- New tabs start with an empty, subtle dot grid instead of 4 × 4 placeholders. Add tiles with + or right-click; unlocked tabs show tile dimensions in grid units.
- Per-tile switch to hide missing readings in overlays. Click-through mode hides action buttons.
- Window overlay: configurable global Windows shortcut, default Ctrl + Shift + #. Only overlay windows are toggled; matching shortcuts toggle multiple overlays together.
- Tab menu: automatic activation for FPS, pilot, turret, crew, passenger, mining, salvage, scanning and quantum navigation. Enable automatic tab selection per window. Specialised operator modes take priority; unmatched contexts keep the current tab.
- The reported pause-menu state temporarily hides overlays and passes input through. The current SDK does not expose a mobiGlas-open state; use the shortcut for that.
- Existing tabs, tiles and profiles are preserved. Documentation and Windows packages include DE/EN/FR READMEs and changelogs.

## 0.8.4-beta

- Tile settings: independent “Show frame” switches for dashboard/overlay and OBS. Turning a frame off removes the background, border, meter and history, leaving the name and value. Existing source URLs remain valid.
- “Use manufacturer design” selects the inspired palette of the currently reported vehicle manufacturer. Missing or unknown manufacturers retain the chosen fallback colours. Supported: RSI, Drake, Aegis, Anvil, Origin, MISC, Crusader and ARGO.
- Text and tile contents scale with dimensions and text length, including resized OBS sources; removed the former fixed font-size cap.
- Fixed unwanted mouse passthrough with click-through disabled: interactive windows retain a practically invisible input surface (alpha 1/255) even at 100 % background transparency. Drag operations end cleanly on focus/capture loss; unchanged native window styles are no longer repeatedly written.
- Discord link and small linked Projekt1492 logo in SCDDB and the READMEs. Replaced the previous “by” attribution in maintained files; the project logo is bundled locally.
- Rechecked current SDK schema, events and action API: no transmitted mobiGlas-open state. Menu suppression and the manual shortcut remain available.

## 0.8.5-beta

- “Reactivate overlay” in the system tray and under 04 / Dashboard. Its tooltip explains restoring the fullscreen menu; window-overlay help lists both routes. Manually or actor-hidden windows become visible and interactive again.
- Successful mobiGlas/Starmap actions triggered through SCDDB toggle configured dashboard overlays. Rejected actions do not. This is session-level coupling to external actions, not a telemetry-reported game state. In-game keys remain unobserved; OBS sources and ordinary interactive dashboards stay visible.
- Tile full-text search starts at two characters, including mid-word substrings (e.g. “freq” matches German “Herzfrequenz”), data paths, descriptions and action names.
- Three-way All / Sensors / Actions slider directly below categories. Category/element lists filter together; the old action-only checkbox is removed. Sensors retain compatible optional actions; standalone actions are selected directly.
- Design directly below the title: automatic / manual. Manufacturer list and custom colours appear only for manual selection. Both frame switches share one row.
- DE/EN/FR updated. New folder structure and adjusted SDK path preserved; personal settings remain under %LOCALAPPDATA%\SCDDB.
