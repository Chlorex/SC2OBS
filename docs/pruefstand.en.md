# Validation 0.8.1-beta

30 automated tests pass, covering gRPC commands, authentication/origin checks, settings persistence/migration, layout collisions and overlay-setting validation. Native policy/parser checks pass.

Windows visual/input testing used a separate gold-coloured test window with a click counter. Background alpha was checked at 50 and 100 percent while tile text stayed visible. Clicks through both empty areas and visible tiles incremented the underlying application's counter. The overlay remained on top without taking click focus. Disabling passive mode restored dashboard editing. DE/EN/FR controls were inspected in the browser.

No live Star Citizen session, exclusive-fullscreen game or physical second device was tested.
