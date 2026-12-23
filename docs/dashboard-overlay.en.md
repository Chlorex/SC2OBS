# Dashboard overlay and ship-light tile – 0.8.1-beta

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

## 04 / Dashboard

**Dashboard background transparency** ranges from 0 % opaque to 100 % transparent. Native Windows dashboard windows reveal the desktop or application behind them. Text and tiles retain their own colours and separate tile transparency. In a regular browser, transparency applies within the page; it does not turn the browser window into a desktop overlay.

**Keep dashboard on top** keeps all native dashboard windows above normal application windows. Use windowed or borderless-windowed Star Citizen; exclusive fullscreen can obscure desktop overlays.

**Display dashboard only – pass mouse clicks through** makes native dashboard windows borderless and passes clicks to the window underneath, including clicks on visible tiles, without taking input focus. Menus, editing handles and grid dots are hidden. Dashboard action buttons cannot be clicked in this mode.

To edit again, turn click-through off in the **SCDDB main window → 04 / Dashboard**. If hidden, use **system tray → Open**. The main window remains interactive.

Configure the dashboard first, optionally lock the tab, choose background transparency, then enable on-top and click-through for a passive overlay. Changes apply live to every native dashboard window and persist across restarts. Older settings default to 0 % background transparency, on-top off and click-through off.

[Official telemetry guide](https://github.com/cig-oss/starcitizen-sdk/blob/main/docs/telemetry-service.md) · [RSI API](https://developers.robertsspaceindustries.com/sc/sdk/5.0.0/api/)
