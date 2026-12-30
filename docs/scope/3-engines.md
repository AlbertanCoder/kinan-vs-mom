# 3. Safari's engine and Firefox, the changed parts
**Goal.** Kinan's phone is an iPhone, and the redesign has only been seen in Chrome.
**Do.** `builder`, `nye-builder`, `party-menus`, `title-games`, `last-lap` with `--project=webkit`, then `firefox`, `--workers=3`, output to a file. Compare any failure with the live version before calling it old. Known old one: a Firefox camera test that runs out of time.
Then pictures from WebKit of the front page, Make a race and the level editor at 667x375 and 375x667.
**Done.** Lists of passes and failures in this file, faults fixed.

## Results so far (2026-12-29, on `67877ca1`)
`builder nye-builder party-menus title-games fill-party brawl-menus`: Chrome 150 passed; WebKit 148 passed, 1 failed; Firefox 148 passed, 1 failed (1 skipped in each).
Both failures are old: 5 of 5 on this branch and 5 of 5 on the live version. WebKit `brawl-menus` "two players…" (the engine's note "ResizeObserver loop completed…" counts as an error in the test); Firefox `brawl-menus` "where the fight is paper 3D…" (never asks for the stage picture).
Racing, on `39212a49` (`last-lap kart-`): Chrome 98 passed, WebKit 98 passed, Firefox 94 passed, 3 skipped, 1 failed: the old camera test that runs out of time (`kart-look`, "nothing between the camera…").
Pictures from WebKit at 667x375 and 375x667 looked through: no cut words, nothing out of place.
