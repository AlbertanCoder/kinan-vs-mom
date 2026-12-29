# Worlds 16 to 20 (16 to 18 since build 131)

The trip after World 15: 55 levels and the story scenes between them. They are a set of their own, like the Christmas levels, and not part of
the main trail's tables, so nothing in Worlds 1 to 15 had to move.

- **Levels:** `levels/lab/w16-*.js` to `w20-*.js`, ids `lab-w16-1` and so on. They are not in `levels/manifest.js`.
- **Engine pieces:** `space/moon-a.js` to `moon-z.js` (`moon-n.js` for World 19, `moon-q.js` for World 20). Each level runs with the piece it was built and tested on; the `SPACE` table in
  `index.html` says which one. Only one is in use at a time (`spaceEngine`).
- **Maps:** `space/map.js` (`KV_SMAP`), one map for each world.
- **Code in `index.html`:** the block from "WORLDS 16 TO 20: begin" to "WORLDS 16 TO 20: end", plus small hooks marked `isSpace`,
  `s2.moon`, `KV_MOON`.
- **The way in:** opens when the castle of World 15 is beaten. The SPACE button on the world map, walking right past that castle, or
  Menu, All games. EARTH goes back.
- **The save:** `progress.space`, for example `{ "16-1": 1, "g:16-1": 1, "at": "16-2" }` (`g:` is the golden candle). Older saves
  have no such part and lose nothing.
- **The table `SPACE` in `index.html` is the only place that counts:** how many worlds, how many levels, which scenes. `start` is a film before a world's first level (once, with SKIP; remembered
  as `19-start`), `turn` a list of scenes and road levels that follow the castle one after the other. Whoever stops halfway finds the next one behind PLAY on that castle.
- **`SP_LATER`:** everything in the table that has no file yet. A scene in it is passed over, a level in it stays shut. When a file is there: take its name out, and put the file into the list in
  `sw.js`. `app/tests/e2e/space-worlds.spec.ts` fails if a name stands in the wrong place.
- **World 19's map:** the brass pipe along the ceiling. A tap on it (or KICK) knocks, and until 19-6 is beaten somebody knocks back. **World 20's map** starts black; every finished level paints
  its own part (`own`, `part` in `space/map.js`), and after `20-turn` the lamps are back.
- **A film's look:** `html.spfilm` hides hearts and buttons and shows the whole picture on a phone held upright, `html.sppress` brings the buttons back for one press, `B.filmOver()` ends it.
- **Trying a level:** open the page with `?devtools=1`, then `__k11.space.play('17-3')`.
- **When this is joined with another branch:** keep the block and the hooks together, keep the `space/` files and the level
  files in the list in `sw.js`, and raise the build number.
