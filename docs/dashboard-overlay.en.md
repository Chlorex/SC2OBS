# Dashboard overlay and ship-light tile – 0.8.5-beta

[Deutsch](dashboard-overlay.md) · [English](dashboard-overlay.en.md) · [Français](dashboard-overlay.fr.md)

## Enable game actions

1. In Star Citizen, open **Options → Comms, FOIP, VR & Head Tracking** and scroll to Game Telemetry.
2. Set **Game Telemetry = Yes** and **Game Telemetry Actions = Yes**. Local Services Access may remain Local Only.
3. Copy **Game Telemetry Passphrase**.
4. In SCDDB, expand **01 / CONNECTION to Star Citizen**, paste the passphrase and connect. Reconnect if SCDDB was already connected when actions were enabled.

SCDDB obtains permitted actions from **ListTriggerableActions** on connection. The seat, vehicle, menus and other game context can prevent an action from taking effect.

## Display and toggle ship lights

1. Choose **Open dashboard → Open as application window** or **Open in browser**.
2. Choose **Add tile** or **+**. Unlock the tab for editing.
3. Select **Ship & systems → Exterior lights**, field `vehicle.state.lightsEnabled`.
4. Select **`v_lights`** under the game-action selector. Leave **Show action only** unchecked to keep the sensor visible. If the action is missing, verify game options and reconnect SCDDB.
5. Choose title and colours, then save.
6. In the applicable vehicle context the tile displays **Yes / No**. Click **Trigger** to toggle the lights. The status updates from game telemetry rather than predicting success.

For existing tiles use **Right-click → Settings**. OBS sources remain display-only.

## 04 / Dashboard and Window overlay

Background transparency is now a **switch**, with the slider visible only when enabled. The main-window section provides defaults for windows without their own saved settings. **Restore dashboard window interaction** makes passive application windows interactive again.

Each dashboard header has **Window overlay**, applying **only to that window**: transparency on/off and 0–100 %, always-on-top and click-through. Click **Save** to apply. New windows without saved preferences start interactive; legacy global click-through/on-top flags are ignored.

### Game overlay plus a second monitor

1. Enable **Allow multiple dashboard windows** under 04 / Dashboard.
2. Open an application dashboard. In its header, open **Window overlay**, enable and adjust transparency, then enable **Keep dashboard on top** and **Pass mouse clicks through**. Save.
3. Request another dashboard application window from the main window and choose **Yes** to create a new window.
4. Leave click-through off in the second window, configure its other options independently and move it to the second monitor.

Both windows share tabs and tiles; active-tab selection and overlay options are independent. Native windows are numbered #1, #2, etc., with preferences saved per window slot. Browser tabs keep their own session preferences and disable native-only switches.

Passive windows hide their header, grid and editing handles. Clicks, including clicks on visible tiles, reach the underlying application. Action tiles in the other, interactive dashboard remain usable.

To edit a passive window again, use **main window → 04 / Dashboard → Restore dashboard window interaction**. Reopening an existing application window through the open-window choice also restores its interaction. The main window remains accessible through **system tray → Open**.

The native dashboard now uses a composed WebView2 surface rather than a colour key and a separate background window, restoring mouse input with transparent backgrounds and making on-top/click-through independent per window. Requires Windows 10 version 1903 or later / Windows 11, .NET Framework 4.8 and WebView2 Runtime. Use windowed or borderless-windowed Star Citizen; exclusive fullscreen can obscure desktop overlays.

[Official telemetry guide](https://github.com/cig-oss/starcitizen-sdk/blob/main/docs/telemetry-service.md) · [RSI API](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/)

## 0.8.3-beta

- New tabs start with an empty, subtle dot grid instead of 4 × 4 placeholders. Add tiles with + or right-click; unlocked tabs show tile dimensions in grid units.
- Per-tile switch to hide missing readings in overlays. Click-through mode hides action buttons.
- Window overlay: configurable global Windows shortcut, default Ctrl + Shift + #. Only overlay windows are toggled; matching shortcuts toggle multiple overlays together.
- Tab menu: automatic activation for FPS, pilot, turret, crew, passenger, mining, salvage, scanning and quantum navigation. Enable automatic tab selection per window. Specialised operator modes take priority; unmatched contexts keep the current tab.
- The reported pause-menu state temporarily hides overlays and passes input through. The current SDK does not expose a mobiGlas-open state; use the shortcut for that.
- Existing tabs, tiles and profiles are preserved. Documentation and Windows packages include DE/EN/FR READMEs and changelogs.

Right-click the tab name → Automatic activation → choose a situation. Enable Automatic tab selection under Window overlay. If multiple tabs match, the first is used. Focus the shortcut field, press the combination (Ctrl or Alt required) and save. Missing readings are hidden only in windows configured as overlays; they remain editable in an ordinary dashboard. Action-only tiles have no sensor and are not treated as missing readings.

## 0.8.4-beta

- Tile settings: independent “Show frame” switches for dashboard/overlay and OBS. Turning a frame off removes the background, border, meter and history, leaving the name and value. Existing source URLs remain valid.
- “Use manufacturer design” selects the inspired palette of the currently reported vehicle manufacturer. Missing or unknown manufacturers retain the chosen fallback colours. Supported: RSI, Drake, Aegis, Anvil, Origin, MISC, Crusader and ARGO.
- Text and tile contents scale with dimensions and text length, including resized OBS sources; removed the former fixed font-size cap.
- Fixed unwanted mouse passthrough with click-through disabled: interactive windows retain a practically invisible input surface (alpha 1/255) even at 100 % background transparency. Drag operations end cleanly on focus/capture loss; unchanged native window styles are no longer repeatedly written.
- Discord link and small linked Projekt1492 logo in SCDDB and the READMEs. Replaced the previous “by” attribution in maintained files; the project logo is bundled locally.
- Rechecked current SDK schema, events and action API: no transmitted mobiGlas-open state. Menu suppression and the manual shortcut remain available.

[GameFrame](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/sc-game-telemetry-v1/messages/gameframe/) · [GameEvent](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/sc-game-telemetry-v1/messages/gameevent/) · [VehicleState](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/sc-game-telemetry-v1/messages/vehiclestate/)

SDK note: `mobiglas` appears as a mock action in an SDK test, not as an incoming state notification. Only the live game action list establishes whether that command is available.

## 0.8.5-beta

- “Reactivate overlay” in the system tray and under 04 / Dashboard. Its tooltip explains restoring the fullscreen menu; window-overlay help lists both routes. Manually or actor-hidden windows become visible and interactive again.
- Successful mobiGlas/Starmap actions triggered through SCDDB toggle configured dashboard overlays. Rejected actions do not. This is session-level coupling to external actions, not a telemetry-reported game state. In-game keys remain unobserved; OBS sources and ordinary interactive dashboards stay visible.
- Tile full-text search starts at two characters, including mid-word substrings (e.g. “freq” matches German “Herzfrequenz”), data paths, descriptions and action names.
- Three-way All / Sensors / Actions slider directly below categories. Category/element lists filter together; the old action-only checkbox is removed. Sensors retain compatible optional actions; standalone actions are selected directly.
- Design directly below the title: automatic / manual. Manufacturer list and custom colours appear only for manual selection. Both frame switches share one row.
- DE/EN/FR updated. New folder structure and adjusted SDK path preserved; personal settings remain under %LOCALAPPDATA%\SCDDB.
