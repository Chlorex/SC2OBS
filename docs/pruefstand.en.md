# Validation 0.8.4-beta

38 automated application tests include manufacturer matching, manual fallback colours, independent dashboard/OBS frames, dynamic font sizes, persistence and strict option validation. Native checks cover the input surface at 100 % transparency and narrowly scoped Discord URL handling.

Windows checks used an isolated profile and simulated gRPC server: clicking empty dashboard space at 100 % transparency with on-top enabled and click-through disabled left the underlying test application's counter at 0. A tile could then be moved and enlarged, with saved geometry and growing text. Enabling click-through allowed a click through a visible tile (counter 1).

Browser checks: reported Drake manufacturer selects its palette while the manual comparison stays cyan. Names/values fit after accounting for border width. OBS sources at 480 × 180 and 960 × 360 scale text from approximately 51 to 103 px. Opposite dashboard/OBS frame settings were saved from the tile menu and updated live without changing the OBS URL. Project logo is served locally; Discord and website links are present.

No live Star Citizen or two physical monitors were tested. The native input regression was checked with a separate test application; game fullscreen and global hotkeys with Star Citizen focused were not verified.

mobiGlas: crates/sc-telemetry-client/tests/integration.rs contains a mock mobiglas action. This does not establish a received open/close state or live-game availability. No such field exists in the current telemetry schema/events. No inferred state from key counting or missing readings.
