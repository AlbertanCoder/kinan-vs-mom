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
