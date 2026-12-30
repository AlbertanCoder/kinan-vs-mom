# 2. Fresh eyes on the racing faults
**Goal.** The Inspector's seven faults really gone for a player, not only for a robot.
**Decided.** Numbers in `KART_EASE_LAP`, `KART_HELP_LAP`, `K.tail` (index.html) and `ease` in `go()` (kart/lap.js). Measured, robots without drifting, last place: Normal steering late 1 of 22, Hard steering well 1 of 33 (first 2), Easy hardly steering 1 of 22. Plain Family Kart is not touched.
**Files.** index.html (kart), kart/lap.js (`mark`, `mid`, `putBack`, `raceTab`), kart/lap4.js (push), fx/paper.js (names, fading), fx/paper-rides.js (flags).
**Check.** Pictures every 5 s of races 2, 5, 8, 11, 12 in the 3D look at 667x375. Does a rival who waits look silly (crawling in plain sight)? Is Normal still a race, not a parade, for somebody who drifts well? Reload in the middle of races 3, 9 and 12, also twice, and with a car changed in between; reload in the push itself.
**Done.** Notes and fixes in; `last-lap`, `kart-` green in Chrome.

## Results (2026-12-29)
Robots, 33 races each (races 1 to 11, no drifting unless said), before -> after. Chance alone moves these by a few races.

| | last | won | a rival at under 64% of his speed on a straight, close ahead |
|---|---|---|---|
| Easy, hardly steering | 0 -> 1 | 14 -> 15 | 1.9% -> 1.1% of the time |
| Easy, late | 0 -> 0 | 10 -> 15 | 3.7% -> 2.1% |
| Normal, late | 1 -> 1 | 7 -> 5 | 11.2% -> 3.3% |
| Normal, clean | 1 -> 1 | 11 -> 11 | 3.0% -> 1.2% |
| Normal, drifting | 1 -> 0 | 20 -> 11 | 3.0% -> 1.2% |
| Hard, clean | 0 -> 3 | 9 -> 7 | 5.6% -> 2.6% |
| Hard, drifting | 6 -> 6 | 6 -> 9 | 5.2% -> 2.2% |

(The last column before: a second run of 22 races. All runs together, the drifting robot on Normal won 37 of 77 before and 19 of 55 after: perhaps a little harder for it now.) Normal is a race for a good driver: somebody within 450 of him 98% of the time, first for a third of it.
- **Fixed.** Rivals who wait do it in the bends, not on the straight in plain sight (`kartSoftHere`, `wake`). A name never stands half under a card, a button or the edge (`K.taken`, `kartTagCut`; 15 of 283 before, 0 of 213 after). In the push Dad climbs in from behind (he filled half the picture and hid Kinan). Race 12: Grandpa's corner sign is clear of the map, which hid half of RIGHT on a phone held upright, and of HOLD HOP; its word has a card.
- **Holds.** Reload in races 3, 9 and 12: once, twice, in the countdown, with another car, in the push (it goes on just before the breakdown).
- **Still weak.** Rivals who wait are still clearly slower in bends for a late driver. On Hard the drifting robot is last in 6 of 33. Grandpa's flag walk starts with a slice of him at the edge of the picture for a moment. SPECIAL READY! can touch the name of whoever is ahead.

## Easy on a tablet (2026-12-29, asked by the main chat)
On the live game rivals on Easy ease off by about 0.04 to 0.1 for somebody who drives and only steers (the test wants more than 0.1): the easing grew with how far ahead they were, so it hardly began while they were close. The change of `d9d6cf14` (the slowest rival waits a set way behind him, a quicker start) gives about 0.27 to 0.30 at the same moment, so the game needed nothing more. The test itself was blind on a computer: nobody held the gas, he stood at the start. It drives now, and wants the same 0.1. Eight runs in each of Chrome tablet, Chrome, WebKit and Firefox: all pass here, 31 of 32 fail on live.
