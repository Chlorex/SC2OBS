# Validation 0.8.3-beta

35 automated tests cover gRPC serialisation, persistence and migration, automatic tab selection with specialised modes taking priority, missing values, menu suppression, shortcut validation and DE/EN/FR. Native policy/parser checks include the default shortcut and function keys.

Windows UI checked with a separate profile and simulated gRPC server: tab menu, subtle dots, tile dimensions, empty pilot/mining tabs, automatic FPS → pilot → mining selection and recovery after the pause menu. A custom shortcut was captured, saved and used to hide the overlay and restore it from the main window. The configured missing speed tile disappeared; action buttons were visible interactively and hidden in click-through mode. Windows build and standalone startup without an installed SDK are checked separately.

No live Star Citizen, two physical monitors or exclusive fullscreen test. The SDK provides no mobiGlas-open state; automatic hiding for that is not claimed. Ctrl + Shift + # was tested in the native parser; actual keyboard interaction used a modified letter shortcut.
