# The kit for World 20 (The Quiet)

`space/moon-q.js` is the engine piece for World 20 (engine letter `q`). A level is a normal level file plus its own small piece of code, both in
`levels/lab/w20-<x>.js`. Examples: `w20-1.js` (stamps, hidden ledges, the first stamp, the picture at the end) and `w20-2.js` (Stay, things that move).

- **The move:** a slam sends out a ring of light, 9 tiles (easy: 11), and paints what it touches, for good. Same's stamp comes 81 frames (3 beats) later: 7 tiles.
- **Two worlds, one on top of the other.** Everything is drawn once, in colour; the kit makes the black one from it, and `M.mask` (a small picture of the level,
  only ever added to) says where the colour shows. You never draw "dark" art for `finds`. In `back` and `front` you are called twice: `dark` true = paint it as
  a near-black shape (`#101a3c`, rim `#24346a`) or leave it out (then it is hidden). `mid` and `over` are drawn on top of the dark: always seen, like Kinan.
- **Numbers:** tile 16, picture 432 by 240, jump 65 px (4 tiles) up; gaps: 5 on the flat, 4 if it goes up 2 or more. A beat is 27 frames, he runs 5 tiles a beat.
- **Falling costs nothing:** an owl brings him back to the last solid ground (`M.safe`). 2 falls between the columns of a `hints` row say that line, 4 falls: a
  big ring shows him everything. So put no solid ledge down there from which there is no way on or back.

**Area data (`moon: {...}`)**, all documented at the top of the kit: `cues, len, hue` (blue, violet, teal, rose, gold), `chimneys, shelves, hidden, secret,
facades, finds, fresh, yellow, same, stay, hints, asleep, meter`. Build roofs with `solid` rectangles down to row 14 (they become houses by themselves:
snow, shingles, gutter, windows) and leave `heights` null there: steps in `heights` make slopes, and this kit draws none. `up`: 28 is a good height.

**`KV_DARK.level(id, hooks)`**: `init(M, a, base)`, `start(M)` (first frame), `pre(M)` each frame before he moves, `sky (M, g, dark, ox, cy, y0, h)` (returns true: its own distance, the kit leaves out the far roofs), `back / front (M, g, ox, dark)` behind
**`KV_DARK.level(id, hooks)`**: `init(M, a, base)`, `start(M)` (first frame), `pre(M)` each frame before he moves, `scene(M, g, dark, ox, y0, h)` true = you painted the whole backdrop yourself,
`sky / back / front (M, g, ox, dark)` behind
everything / behind the houses / in front of them, `mid / over (M, g, ox)`, `slam(M, x, y)` true = no ring, `ring(M, q)` a ring starts, `found(M, o, q)`,
`stay(M, S)`, `come(M, S)` true = you do it yourself, `kick(M, dir)` true = used, `yellow(M)`, `woke(M)`, `fell(M, n)`, `again(M)`, `cam`, `hall`, `lead`, `tile`,
`look(M)` more for the robots, `quiet: true` no hopping and no confetti at the end. Your own state goes in `M.s`.

## Recipes
- **Something new that takes colour:** `F.find('bell', { w, h, art(g, v), live(g, o, x, y, M), on(M, o), ring: 1 })`, then `finds: [['bell', col, row]]`. `art` is
  painted once; `live` moves; `on` runs when the light finds it. There already are: antenna, dish, vane, snowman, skylight, pots, birdhouse, crate, bucket,
  boots (tiny), post, bump (asleep under the snow), wash and lights (`{ cols: 7 }`), owl.
- **An owl:** `['owl', col, row, { v: 0..2, sleep: 1, mute: 1, on }]`; change `o.pose` ('sit', 'shh', 'shut', 'back', 'wide', 'fly0', 'fly1'), `o.x`, `o.y`, `o.hopY`.
- **A thing that hears every stamp** (a wing for 6 beats, a word, an antenna): `M.ears.push({ x, y, hear(q) {...} })`; `q.who === 'same'` if it was his.
- **Something to stand on that comes and goes or moves:** `m = F.pad(M, x, y, w, (m, t) => { m.x = ...; m.off = ... })`, one can stand on it from above only.
  `m.home = 1`: an owl brings him back onto it. Draw it yourself. On cloth return true from `slam` and say "Fff."
- **A ledge seen only once painted:** `hidden`, always solid. Hang it on a `facades` house. More than 9 tiles from where he stands: he needs two stamps, or Same.
- **Stay:** `stay: true` (or `[[c0, c1]]`: only there the tag is shown). KICK beside Same: stay. KICK again, from anywhere: come (he races along Kinan's way).
  Three small lamps over Kinan count the beats until Same's stamp; out of the picture he's in a bubble at the edge. `S.on = pad, S.ox` puts him on something.
- **New snow (20-5):** `fresh` swallows the stamp and takes no colour until `F.clear(M, c0, r0, c1, r1)`. It isn't solid: it only lies on the ground.
- **Quiet (20-8, castle):** `meter: true`, `F.noise(M, 0.3)` when he is loud, hook `woke`. Eases off by itself.
- **The yellow ring:** `yellow: { col, row, text, from, to }`, once in a level, just before the clever part.
- **The whole level in one picture:** `F.picture(M, seconds)` on a safe ledge: he stands still, the camera goes back until all of it is in the picture.
- **Awnings** throw him up again (hold JUMP: higher). Every 9 columns, 7 wide, 3 rows lower each: he can run down them without stopping.
- **Colour without a ring** (a light that runs along something): `F.paint(M, x, y, r)`; what stands there is found with `F.found(M, o, null)`.
- **Your own light:** `F.ring(M, x, y, { max: 12 * 16, v: 5, c: '255,240,200' })`; a small lamp that doesn't paint: `M.lamps = [{ x, y, r: 30, a: 0.6 }]`.
- **Sound:** every new thing found is the next note of the walking song, by itself. `F.tone(hz, seconds, wave, volume, slideTo)`, `F.chime(midi, 1)`.
- **Changing a block:** `B.L.g[(row + (B.L.up | 0)) * B.L.w + col] = 1 | 7 | 0`, then `F.redraw(M, c0, c1)`.
- **Talk:** `F.AT(CUES, rows)`, `cue(k)`, `soon(k, ...)`, `F.say(x, y, word, colour, frames)` as in World 19. CUES right of `len`; the width must hold CUES + 4 * rows.

**What it costs** (one core of a server, no graphics card; a phone has one): 1 to 2 ms a frame in the dark or where all is painted, 3 to 6 sideways where both
worlds are in the picture, 7 to 12 held upright. A piece of ground (16 columns) is painted once, 18 pieces are kept. "Low" leaves out snow, aurora and sparkles.
**Look at your level** in all three sizes before and after painting. Nothing that he needs may be only a dark shape on dark.
