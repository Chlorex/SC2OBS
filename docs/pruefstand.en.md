# Validation 0.8.5-beta

41 automated application tests cover settings, permissions, translations, manufacturer colours, frames, full-text search and combined category/sensor/action filters. The gRPC integration test checks successful mobiGlas/Starmap actions, rejected actions without visibility changes, and recovery through the settings API. Native checks compile WinForms/WPF and cover window, input, navigation and hotkey rules.

UI checks used an isolated profile and simulated gRPC server: “freq” finds heart rate, the Actions filter contains only actions, automatic manufacturer design hides manual selection. A mobiGlas action tile was saved. DE/EN/FR were opened; French search also finds heart rate. No browser console errors. A successful external mobiGlas action hid the native on-top overlay; Reactivate overlay in the main window restored its window and menu. An ordinary browser dashboard remained visible. The German tooltip matches the requested text.

No live Star Citizen test. Successful external actions toggle session overlay visibility; this is not a game-reported mobiGlas/Starmap open state. In-game keypresses are not detected. The tray entry is implemented and compiled; its right-click menu was not separately checked manually.
