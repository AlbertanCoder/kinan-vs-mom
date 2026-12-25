# Joining the Builder branch with the Christmas branch (2026-12-25)
Branch `claude/charming-davinci-nsjmwy`. It already contains `dc04d3f` of `claude/determined-cray-ix5kc5`. Dry run against `5793326`: two files clash, everything else merges by itself.

## The two clashes
- **`index.html`, one place: `drawArena`.** Here the drawing of the boss was split off as `drawArenaBody(A, b, bsx, ox, sqX, sqY, img, tired)`, because the Builder's boss maker draws with it too. Keep the split and put the new lines of the other side (the paper turn) into the right half.
- **`sw.js`, one line: `CACHE`.** Both sides say v103 with different words. Take a number nobody has used (**104**) for `CACHE` and `KV_BUILD`. Live is 102.

## Look at these after the join, even though git joins them alone
- `mineLook`, `lookSet`, `lookWarm`, `draw` (his own levels use the paintings too: `th.mlook`). `looks/kit.js`: `mine()`, `room()`.
- Paper turn: also in a level he built, in both styles, and in the Builder's boss preview.
- `drawNow`: the sky's shift is put back by hand. Never `save()` / `restore()` round `drawFrame()` (Safari's engine, `upright-sky.spec.ts`).
- `PLACE_PICS` in `builder/builder.js` goes with `looks/places-new.jpg` and `places-old.jpg`: a painting that changed needs a new small picture.
- `sw.js` must list `builder/*.js`, `fx/*.js`, `looks/*.js` and the two pictures (the Builder opens without internet).

## Must pass after the join
`builder-*`, `upright-sky`, `dark-upright`, `looks`, `paper-*`, `party-physics`, `effects`, and all unit tests.

## Fails here on the version before the Builder as well
- Chrome: `overworld-map:228`, `w12-finale:124` and `:156`. The cause is not known; the two finale tests time out.
- Safari's engine: loading a voice clip can stop this computer's browser (its Linux sound code): `looks` "every level", some `xmas-*`. `fill-party` needs a tool only Chrome has. `menu-walk` tablet upright measures too early.
- Firefox: this computer's Firefox has no 3D (WebGL), so every 3D page fails. Also `menu-walk` phone upright (long level names), `party-menus` at 844x390, `xmas-inspect:111` (music turned down comes back), `xmas-levels:132` (a voice 0.5 to 0.6 s late instead of 0.33). Not looked into; only Firefox.

## Not tried
No real phone or tablet: speed, the share sheet of "Keep my things", scanning a QR code, sound, and the upright picture on a real iPhone.
