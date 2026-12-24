# Changelog

[Deutsch](CHANGELOG.md) · [English](CHANGELOG.en.md) · [Français](CHANGELOG.fr.md)

## Unreleased

## 0.8.5-beta

- “Reactivate overlay” in the system tray and under 04 / Dashboard. Its tooltip explains restoring the fullscreen menu; window-overlay help lists both routes. Manually or actor-hidden windows become visible and interactive again.
- Successful mobiGlas/Starmap actions triggered through SCDDB toggle configured dashboard overlays. Rejected actions do not. This is session-level coupling to external actions, not a telemetry-reported game state. In-game keys remain unobserved; OBS sources and ordinary interactive dashboards stay visible.
- Tile full-text search starts at two characters, including mid-word substrings (e.g. “freq” matches German “Herzfrequenz”), data paths, descriptions and action names.
- Three-way All / Sensors / Actions slider directly below categories. Category/element lists filter together; the old action-only checkbox is removed. Sensors retain compatible optional actions; standalone actions are selected directly.
- Design directly below the title: automatic / manual. Manufacturer list and custom colours appear only for manual selection. Both frame switches share one row.
- DE/EN/FR updated. New folder structure and adjusted SDK path preserved; personal settings remain under %LOCALAPPDATA%\SCDDB.

## 0.8.4-beta

- Tile settings: independent “Show frame” switches for dashboard/overlay and OBS. Turning a frame off removes the background, border, meter and history, leaving the name and value. Existing source URLs remain valid.
- “Use manufacturer design” selects the inspired palette of the currently reported vehicle manufacturer. Missing or unknown manufacturers retain the chosen fallback colours. Supported: RSI, Drake, Aegis, Anvil, Origin, MISC, Crusader and ARGO.
- Text and tile contents scale with dimensions and text length, including resized OBS sources; removed the former fixed font-size cap.
- Fixed unwanted mouse passthrough with click-through disabled: interactive windows retain a practically invisible input surface (alpha 1/255) even at 100 % background transparency. Drag operations end cleanly on focus/capture loss; unchanged native window styles are no longer repeatedly written.
- Discord link and small linked Projekt1492 logo in SCDDB and the READMEs. Replaced the previous “by” attribution in maintained files; the project logo is bundled locally.
- Rechecked current SDK schema, events and action API: no transmitted mobiGlas-open state. Menu suppression and the manual shortcut remain available.

## 0.8.3-beta

- New tabs start with an empty, subtle dot grid instead of 4 × 4 placeholders. Add tiles with + or right-click; unlocked tabs show tile dimensions in grid units.
- Per-tile switch to hide missing readings in overlays. Click-through mode hides action buttons.
- Window overlay: configurable global Windows shortcut, default Ctrl + Shift + #. Only overlay windows are toggled; matching shortcuts toggle multiple overlays together.
- Tab menu: automatic activation for FPS, pilot, turret, crew, passenger, mining, salvage, scanning and quantum navigation. Enable automatic tab selection per window. Specialised operator modes take priority; unmatched contexts keep the current tab.
- The reported pause-menu state temporarily hides overlays and passes input through. The current SDK does not expose a mobiGlas-open state; use the shortcut for that.
- Existing tabs, tiles and profiles are preserved. Documentation and Windows packages include DE/EN/FR READMEs and changelogs.

- Reorganised the German, English and French READMEs around dashboards, game overlays and multiple windows; presented OBS browser sources as a handy companion for streamers.
- Removed outdated grid descriptions and duplicated feature summaries; aligned instructions, system requirements and documentation links across languages.

- The existing 0.8.2-beta Windows ZIP previously received updated READMEs and changelogs with unchanged application binaries.

## 0.8.2-beta

- Fixed dashboard mouse input using a composed native WebView2 surface instead of global colour-key transparency.
- Window overlay in each header stores independent transparency, on-top and click-through settings.
- Transparency is a switch; its slider appears only when enabled, including in 04 / Dashboard.
- The main window provides new-window defaults and a restore-interaction button.
- Legacy global click-through/on-top flags no longer affect every window. Tabs, profiles and OBS links remain intact.
- On-top uses one independent native window with no separate background window.
- Windows 10 version 1903 or later / Windows 11; WebView2 WPF DLL included in the ZIP.
- 31 automated tests plus native checks; two simultaneous Windows dashboards verified with real mouse input.

## 0.8.1-beta

- Background transparency slider in 04 / Dashboard, from 0 to 100 percent; text and tiles retain their own appearance.
- Optional always-on-top native Windows dashboard windows.
- Passive overlay mode: borderless, no focus acquisition, mouse clicks pass to underlying windows, even underneath visible tiles.
- Hide menus, grid dots and editing handles in passive mode. Return to editing through the main window or system tray → Open.
- Centrally persisted settings apply live to every dashboard window; existing tabs, profiles and OBS source links remain intact.
- Three-language instructions for enabling Game Telemetry Actions and combining vehicle.state.lightsEnabled with v_lights.
- Updated German, English and French README, changelog and overlay documentation.

## 0.8.0-rc1

- Free tile layout with a 10–100 px dotted grid, move and resize handles, docking, collision prevention and tab locking.
- Game-provided actions as tiles and compatible sensor/action bindings generated from the external SDK.
- Global manufacturer/faction theme selection, independent tile palettes.
- Multiple application windows sharing dashboard tabs.
- Existing settings and source IDs preserved with a backup.

## Earlier versions (summary)

- **0.7.4-beta:** Startup GitHub update check, download notice, named shared dashboard tabs, tab context menus, adaptive tab selector and per-tab grids with settings migration.
- **0.7.3-beta:** Auto-hidden fullscreen toolbar; collapsed setup sections and reorganised streaming settings; web quit button removed.
- **0.7.2-beta:** QR links open the dashboard directly; pairing cookie and access-parameter handling improved.
- **0.7.1-beta:** Explicit opt-in private LAN access with local QR generation and revocation; shared editing; gRPC dependency updated to 1.14.7.
- **0.7.0-beta:** Windows beta ZIP and application source/build tools published; external SDK and generated catalogues excluded from Git.
- **0.6.0-alpha:** Renamed SCDDB; stable live OBS sources, DE/EN/FR, browser/native dashboard, responsive tiles and settings migration.
- **0.5.0-alpha:** Centred overlay values, larger titles, optional 60-second history, live transparency settings; branding removed from OBS instruments.
- **0.4.0-alpha:** PayPal donation button, WebView2 application window, tray support and close/keep-running choice.
- **0.3.0-alpha:** SC2OBS branding, logo, icons and trademark notice.
- **0.2.0-alpha:** Standalone app, complete instrument catalogue, categories/search, preview and OBS links, manufacturer palettes and manual colours.
- **0.1.0-alpha:** Initial status instruments, local telemetry, protected passphrase storage and Windows ZIP.

For the detailed historical entries before 0.8.0, see the [original German changelog](CHANGELOG.md).
