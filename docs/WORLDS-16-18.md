# Worlds 16 to 18 (build 131)

The trip after World 15: 33 levels and two story scenes. They are a set of their own, like the Christmas levels, and not part of
the main trail's tables, so nothing in Worlds 1 to 15 had to move.

- **Levels:** `levels/lab/w16-*.js`, `w17-*.js`, `w18-*.js`, ids `lab-w16-1` and so on. They are not in `levels/manifest.js`.
- **Engine pieces:** `space/moon-a.js` to `moon-z.js`. Each level runs with the piece it was built and tested on; the `SPACE` table in
  `index.html` says which one. Only one is in use at a time (`spaceEngine`).
- **Maps:** `space/map.js` (`KV_SMAP`), one map for each world.
- **Code in `index.html`:** the block from "WORLDS 16 TO 18: begin" to "WORLDS 16 TO 18: end", plus small hooks marked `isSpace`,
  `s2.moon`, `KV_MOON`.
- **The way in:** opens when the castle of World 15 is beaten. The SPACE button on the world map, walking right past that castle, or
  Menu, All games. EARTH goes back.
- **The save:** `progress.space`, for example `{ "16-1": 1, "g:16-1": 1, "at": "16-2" }` (`g:` is the golden candle). Older saves
  have no such part and lose nothing.
- **Trying a level:** open the page with `?devtools=1`, then `__k11.space.play('17-3')`.
- **When this is joined with another branch:** keep the block and the hooks together, keep the nine `space/` files and the 35 level
  files in the list in `sw.js`, and raise the build number.
