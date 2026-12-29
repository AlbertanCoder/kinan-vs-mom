# 2. Fresh eyes on the racing faults
**Goal.** The Inspector's seven faults really gone for a player, not only for a robot.
**Decided.** Numbers in `KART_EASE_LAP`, `KART_HELP_LAP`, `K.tail` (index.html) and `ease` in `go()` (kart/lap.js). Measured, robots without drifting, last place: Normal steering late 1 of 22, Hard steering well 1 of 33 (first 2), Easy hardly steering 1 of 22. Plain Family Kart is not touched.
**Files.** index.html (kart), kart/lap.js (`mark`, `mid`, `putBack`, `raceTab`), kart/lap4.js (push), fx/paper.js (names, fading), fx/paper-rides.js (flags).
**Check.** Pictures every 5 s of races 2, 5, 8, 11, 12 in the 3D look at 667x375. Does a rival who waits look silly (crawling in plain sight)? Is Normal still a race, not a parade, for somebody who drifts well? Reload in the middle of races 3, 9 and 12, also twice, and with a car changed in between; reload in the push itself.
**Done.** Notes and fixes in; `last-lap`, `kart-` green in Chrome.
