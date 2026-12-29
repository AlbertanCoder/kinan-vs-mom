# 1. World Builder: faults found, for the owner of the Builder

This branch leaves `builder/` alone from Dec 29 on. The Builder's own branch wins at the join.
A half-finished try at most of these points stands in the commit "World Builder: set aside"; the commit after it takes it out again. It was not checked, so take ideas from it, not the whole.

Faults seen on the version of commit 0863636
1. Pieces ("+ More"): "Skateboard street" is wider than its card, "Checkpoint" goes from edge to edge; the lock sign is a blob; the small pictures are dark; the shelf scrolls and cuts a row of cards in half at the bottom, every other page of the game turns pages.
2. A press on a locked piece pushes the whole shelf down to make room for the message.
3. New level at 360x640: the picture of "Extra long" is smaller than that of "Long"; the list of stages cuts "Stage 1 · Kinan's Bedroom".
4. Top bar: "Candle" stands 3 px higher than the others; the sign of "Save and leave" is 4 px from the edge, the others 13.
5. 568x320: buttons of "Brawl + Kart" and the "..." are 36 px high (40 wanted); in "My levels" the place's name is cut; the look of a level and the ready-made rules do not fit.
6. The name fields of own worlds, stages and tracks (`#kwName`, `#kpName`) are 38 px high, and on small upright phones they cut the name ("My s...", "My trac...").
7. Rules on upright phones up to 420 px: "Done" runs out of the panel.
8. Boss and thing makers on big screens: small pictures, half of the page empty.

Seen by a fresh reviewer on 173ccb0 (Dec 29), measured
9. List, tabs "Finished", "My worlds", "Brawl + Kart" at 844x390 and 667x375: the title is centred, the sentence under it stands at the right edge (title 315-529, sentence 471-808); the icons there are the system's colour emoji, everywhere else drawn ones.
10. Pieces at 1920x1080: "Checkpoint", "Skateboard street" and "Moving platform" run out of their cards while about 600 px beside them are free; milder at 1180x820 and 1366x768.
11. New level at 820x1180: five lines spread over the whole height.
12. Upright phones: the list's tabs wrap into two uneven rows; the list for copying is the system's plain one.
