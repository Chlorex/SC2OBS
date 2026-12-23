# Validation 0.8.2-beta

31 automated tests plus native policy/parser checks cover per-window isolation, persistence, validation, recovery and existing gRPC/layout/localisation/migration behaviour. Legacy global click-through/on-top flags are ignored for new windows.

Real Windows mouse input verified header menus, enabling transparency, moving the 50 % slider, saving, adding tiles, right-clicking and resizing. Two simultaneous windows were tested: #1 transparent, topmost and click-through; #2 remained interactive with independent options. Clicking through a visible tile incremented another application's counter while the overlay stayed above it. Main-window recovery and conditional slider visibility were checked in the browser, including French labels.

No live Star Citizen or two physical monitors were tested. Parallel windows were checked on one desktop; exclusive fullscreen is not guaranteed.
