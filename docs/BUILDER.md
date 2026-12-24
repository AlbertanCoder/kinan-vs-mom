# THE BUILDER (the big editor)
*Started 2026-12-24. The order of work is in "Steps" below; what is done says so.*

The editor is `builder/builder.js`, one function `KV_BUILDER(G)` that loads the first time somebody opens Menu › More games ›
Builder. `G` is `builderBridge()` in `index.html`: every name the editor takes must be on it (`app/tests/unit/builder.test.ts`
checks that). The file is in `sw.js`, so it opens with no internet.

## A level he saves (`progress.builds[k]`)
As before: `name, theme, w, h, g` (the packed blocks), `candles, foes, gifts, start, goal, checkpoint, look, id, folder`.
- **No `e`**: a level from before. It plays on the old engine for good (a full jump is about 5 blocks).
- **`e: 2`**: the engine of the story's worlds (about 4 blocks). `x: { c, t, mv }` holds the new pieces: `c` hills, `t` things
  (`[kind, x0, y0, x1, y1, …]`), `mv` the moves he has given Kinan. All new levels are `e: 2`.
- "Make a copy with the new pieces" (`renewBuild`) turns a copy of an old level into `e: 2`; the old one is never touched.

## Pieces, lessons, locks
- `XTOOLS` the 20 new pieces, `LESSONS` one lesson each, `XMOVES` the moves. The 13 tools of before keep their place; `+ More` opens the shelf.
- `bookMake()` decides what is open: a piece opens when its level is reached in the story. Everything opens after all four Christmas
  cases, or for a creator. `window.KV_TRY = 1` opens everything (test copies only). A locked piece already in a level still plays.
- Phone held upright: the buttons stand above and under the picture and the shelf fills the screen. Sideways: no top bar while building.

## Effects (index.html "EFFECTS", `fx/high.js`)
`FX.lv` 0 Low, 1 Medium, 2 High; `FX.pick` 'auto' or his own choice; kept per device in localStorage `kinan-fx`, not in the save.
Auto: two slow stretches of 2-3 s = one step down at once; a long easy stretch = one step up, only when a level starts; a step that
was too much is not tried again for a week; an iPhone's Low Power Mode (30 steady pictures a second, also on a still menu) is not
"slow". `fx/high.js` is fetched only on High and only READS the game. **Rule: an effect never changes a jump, an enemy, a warning or a
level** (`effects.spec.ts` plays the same buttons on all three and compares).

## Too old
No pointer events (iOS 12: iPhone 5s, 6) or a browser that can't read the game: the first script in `index.html` (ES5 only) shows a
friendly message. Oldest that should work: iPhone 6s on iOS 15, Android 8 with an updated Chrome. **Never tried on a real old phone.**

## Steps
1. Same Builder, new engine; effects. **Built.**
2. Boss maker, the "Can I beat it?" robot, the weight meter.
3. Power view: enemy maker, power-up maker, pixel paint, gravity, bounce, ice, wind.
4. Rules (WHEN / IF / DO), level goals, a scene before and after.
5. Worlds and sharing (code or QR, nothing online).
6. Family Brawl stages, then Family Kart tracks.
