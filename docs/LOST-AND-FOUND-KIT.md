# The kit for World 19 (The Lost and Found)

`space/moon-n.js` is the engine piece for all of World 19. It uses the ordinary platform physics of the game (walls, floors, movers, checkpoints,
goal, hearts), so a level is a normal level file plus its own small piece of code, both in `levels/lab/w19-<x>.js`. `w19-1.js` is the example.

- **The move:** he carries loose things on his head (`M.held`, lowest first). KICK sends the lowest one off: flat from the ground, at 45 degrees from the
  air; a dotted line and a ghost show where it ends up. It sticks to walls and to things that already stick, and carries him. Under a ceiling it slides
  along to the next wall. What hits nothing within 14 tiles comes back to him by itself; so does the oldest of more than `max` (5), and what is left
  `leave` (17) tiles behind. A kick with empty hands takes a stuck thing down again. Jump, kick, land on it: he can build a stair in the air.
- **Numbers:** tile 16 px, picture 432 by 240, floor row 12 (y = 192), jump 65 px (4 tiles) up and about 6 tiles across, off a cushion 5.5 up. A beat is
  27 frames. Same repeats him 81 frames later, his kicks too (his things hold 8 beats).
- **`KV_FAR.level(id, hooks)`** hooks: `init(M, a, base)`, `pre(M)` each frame before he moves, `back / mid / over (M, g, ox)` drawing behind the tiles /
  behind him / in front (x on the picture = world x - ox, y = world y), `sky(M, g)`, `tile`, `below`, `cam(M, want)` returns camY or null, `hall(M)` returns
  camX or null, `flip(M)` 0 to 1 turns him, `kick(M, dir)` true = the kick was used, `aim(M, a, thing)` may change a flight, `stuck(M, thing, end)`,
  `took(M, thing, pile)`, `knock(M, n, spot, rhythm)` true = nothing falls down, `answers(M)`, `again(M)` after a fall, `slam(M, x, y)`, `still(M)`,
  `free(M)`, `look(M)` more for the robots. Keep a level's own state in `M.s`. `M.softAim = 1`: a line that would meet nothing is only a few dots long, without the X. `M.quiet = 1`: no hopping and no confetti after the goal.
- **`KV_FAR.kind(name, { w, h, draw(g, thing, x, y), stick, spring, range, fly, land })`** makes a new kind of thing.
- **`M.targets.push({ x, y, w, h, kinds, test(thing), hit(thing, end) })`**: things meet it in flight. `hit` returns 'stop' (it comes back), 'pass', 'gone', or
  nothing / `{ x, y }` (it sticks there). With `carry: { x, y }` (an object that moves) the thing rides along with it.
- **Movers of a level's own:** push `{ kind: 'pad', ride: 'moon', own: true, x, y, w, h: 6, dx: 0, dy: 0, off: false, f: (m, t) => { m.x = ...; m.y = ...; } }` to
  `M.tw.movers`: one can stand on it (from above only) and it carries him.
- **Walls that open:** `M.set` while building; later change `B.L.g[(row + (B.L.up | 0)) * B.L.w + col]` (1 = shelf, 0 = air).
- **Talk:** inline rows `[col, 'WHO', 'text', seconds]` are said when he walks by. `KV_FAR.AT(CUES, rows)` makes rows that are said by `cue(k)` (now) or
  `soon(k, ...)` (one after the other, when nobody else talks). CUES columns lie right of the level; the level's width must hold CUES + 4 * rows.
- **Drawing help:** R (rect), oval, disc, line, poly, pic (paint once), text, item(name, hue), HUES, person, keeper(g, x, feet, face, { talk, walk, shut, ring, up, hold }), ball / limb (round things with light on them, with a ramp of colours), sameDraw, keyTag, say (words in the air),
  `B` (the game: P = Kinan, camX, camY, W, H, frame, solid, dust, part, glowDisc, SFX, shake, hurt, addCandle, confetti, gold() = the golden candle).
