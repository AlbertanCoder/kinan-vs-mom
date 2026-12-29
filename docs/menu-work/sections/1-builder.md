# 1. World Builder

Goal: the building screen and its lists look as calm and finished as the rest, on every size.

Open points
1. Pieces panel ("+ More"): "Skateboard street" is wider than its card, "Checkpoint" goes from edge to edge, the lock sign is a blob, the small pictures are dark. Wanted: every name inside its card with room at both sides, pictures clear, a readable lock.
2. New level at 360x640: the picture of "Extra long" is lower (32 px) than that of "Long" (64 px); the list of stages cuts "Stage 1 · Kinan's Bedroom".
3. The bar on top: "Candle" stands 3 px higher than the others; the icon of "Save and leave" is 4 px from the edge, the others 13.
4. 568x320: the buttons of the list "Brawl + Kart" are 36 px high (40 wanted), the "..." too; in "My levels" the place's name is cut ("Kinan's Bedroom · Short").
5. "Menu" in the editor and in practice is 30 px high on a laptop (40 wanted).
6. The two name fields for own worlds and own tracks (`#kwName`, `#kpName`) are 38 px high (40 wanted).

Files: `builder/*.js`, a new part `src/bside.css` (last in the order).
Decided: folder tabs My levels, Finished, My worlds, Brawl + Kart, How-to; making something new is the first card; "..." opens copy, share, delete.
Check: `everyall.cjs` on the pages `build.*|making.*` at all sizes, look at every picture; tests builder-screens, builder-phone, builder-party, builder-worlds, builder-films, menu-review8, menu-sizes, menu-deeper.
Done means: no point above is left, nothing new in the check's list, tests clean.
