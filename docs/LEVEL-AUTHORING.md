# LEVEL AUTHORING — how to build a Kinan vs. Worlds level
**Owner: Architect / Level Designer. Read this, then `docs/GAME-DESIGN-CONTRACT.md` §1–§4 and §9 (the 2026-10-27 ruling), then copy `levels/_template.js`.**
Since M4b (2026-10-27) every level is **one data file** under `levels/`. You never touch `index.html` to add a level.

---

## 1. The big picture (Producer ruling 2026-10-27)

- **12 worlds:** 1 Saskatoon home · 2 School · 3 Robin's oilfield (Onion Lake → Fort McMurray) · 4 Edmonton · 5 Calgary Stampede · 6 Drumheller · 7 Vancouver · 8 Toronto · 9 Montreal · 10 Niagara Falls · 11 Inside the Console · 12 = 3D Saskatoon (built separately in three.js — **not** a level file).
- **11 levels per world** (worlds 1–11): 8 regular + 1 fort + 1 secret + 1 boss castle.
- Levels start from and return to an **SMW-style overworld map** (Kinan walks a trail between level dots). Inside a level, the authored terrain, camera and seams of the contract still apply.
- World 1's trail, in order (`slot`): 1 **1-1 Kinan's Bedroom** · 2 **1-2 The Living Room** · 3 **1-3 The Kitchen** · 4 **1-4 Brick City (Basement)** · 5 **1-5 The Front Yard** · 6 **FORT Fence-Line Feud** · 7 **1-6 Bunny Photo Studio** · 8 **1-7 Chenoa's Art Room (Remai Modern)** · 9 **SECRET The Weir and the Pelicans** · 10 **1-8 Broadway Avenue Dinner** · 11 **CASTLE Bedtime Castle (The Bessborough)** — Mom.

## 2. Files, names and ownership (read twice — this is how parallel agents never collide)

| Level | File | id |
|---|---|---|
| regular 1–8 | `levels/wNN/l01.js` … `l08.js` | `'N-1'` … `'N-8'` |
| fort | `levels/wNN/fort.js` | `'N-fort'` |
| secret | `levels/wNN/secret.js` | `'N-secret'` |
| boss castle | `levels/wNN/castle.js` | `'N-castle'` |

(`NN` is two digits: `w01`, `w11`. Example: 1-5 lives in `levels/w01/l05.js`.)

**The one-file-per-level rule:**
1. You own exactly the level files you were assigned (normally one world folder `levels/wNN/`). You edit nothing else.
2. **Never edit** `index.html`, `levels/registry.js`, `sw.js`, another agent's level, or the shared docs. Need an engine feature? File an **ENGINE REQUEST** in `docs/BUG-BOARD.md` and build around it.
3. `levels/manifest.js` is **generated** — after adding a file run `node tools/levels-manifest.mjs` (or `npm run levels` in `app/`). If two agents both regenerate, the result is identical; a merge conflict in it is fixed by re-running the generator.
4. Drafts: name them `_something.js` — files starting with `_` are never loaded.
5. One commit window at a time (team rule): only commit after the full gate is green, and only your files + the regenerated manifest.

## 3. The file format

A level file is one call:

```js
KinanLevels.register({
  id: '1-5', world: 1, slot: 5, kind: 'level',   // kind is optional; it must match the id
  name: 'THE FRONT YARD',                         // the map plaque, capitals, ≤ 40 chars
  theme: 5,                                       // borrow a stage look (see §4.6)
  cols: 162,                                      // width in tiles (27 per screen), 27..1200
  heights: [ /* one per column */ ],
  solid: [[c0, r0, c1, r1]],                      // optional ground rectangles
  deck: [c0, c1], fakeWall: [c0, c1],             // optional structures (see §4.2)
  tiles: { gift: [[c, r, prize]], brick: [[c, r]], spring: [[c, r]], shelf: [[c, r]], board: [[c, r]], crack: [[c, r]], crate: [[c, r]] },
  pipes: [[c, r]], foes: [[c, r, 'type']], candles: [[c, r]],
  secrets: [{ kind: 'visible' | 'hidden' | 'skill', col, row, prize }],
  goldenCandle: { col, row }, checkpoint: { col, row },
  arena: { col, cols, boss },                     // castles and forts: the boss arena (see §4.7)
  pet: { id: 'cat1', col, row },                  // the pet rescued in this level (see §4.4) — six levels have one
  spawn: { col, row }, goal: { col, row },
  noSecrets: 'why'                                // only if the design truly has none
});
```

**Coordinates:** `col` 0 is the level's left edge; `row` 0 is the sky, row 14 the bottom; 1 tile = 16 px; a screen is 27 × 15 tiles (432 × 240 px). The usual floor top is y = 192 (row 12 is the first ground row; Kinan stands in row 11).

**Tall levels (Season 2, 2026-11-10):** `up: N` (0-70; the campaign stays within 45) adds N rows **above** row 0, so the level's rows run from `-N` to 14
and it is `(15 + N) / 15` screens tall; the camera follows Kinan up and down (and catches up fast on a long fall). Put
anything up high at negative rows (`solid: [[19, -20, 62, -19]]` is a roof 20 rows up, `candles: [[30, -23]]`); `heights`
may go as high as `32 - 16 * up`. Falling a long way never hurts; only falling off the bottom (a pit) does. To go "deep
down", start the level high up and finish low. The example is the test level `levels/lab/playground.js`
(`?lab=playground`). Not tried in a tall level yet: World 7's twists and boss arenas.

**Season 2 pieces (2026-11-10, block "SEASON 2 MOVES" in `index.html`):** only a level that uses them gets them; the rest play as before.
- `ladders: [[col, topRow, bottomRow]]`, `vines: [...]` — JUMP held climbs, let go slides down slowly, ◀ ▶ steps off; climbing past
  the top hops him up (a ladder through a **shelf** comes out on top of it).
- `water: [[c0, r0, c1, r1]]` — swim: JUMP is a stroke, no air limit, a stroke at the surface jumps out.
- `warps: [{ col, row, kind, to: { col, row } }]` — `row` is the floor row (his feet stand on its top): `pipe` is a 2-wide steel pipe
  whose top is `row` (`len` rows tall, default 2), `chute` a hatch in the floor at (col, row), `door` a door standing on row.
  Standing still on it for half a second (or ↓) takes him to `to` (he lands standing on that row). Two-way: add one back.
- `moves: true` (on the level) — the wall jump (JUMP beside a wall in the air; holding toward it slides down slowly) and the
  ledge grab (falling past an edge he faces, he catches it and pulls up).

**Season 2 adventure pieces (block "SEASON 2 ADVENTURE PIECES"):** `s2checkpoints: [[col, row]]` (more than one checkpoint;
`row` is the floor he stands on), `dark: true` (a dark area lit only round Kinan), and one `s2boss` per area: `{ kind: 'mole',
col0, col1, rowTop, holes: [[col, row]] }` (walls at col0 and col1 shut for the fight) or `{ kind: 'tide', col0, col1, startCol,
stopRow, summitRow, crab: [col0, col1], gateCol }` (the glitch tide, then King Crab; it guards the level's goal). The foe `fish`
swims back and forth at any depth. Example: `levels/lab/adventure.js` (`?lab=adventure`). A test level's goal shows an end card.

**The bosses of Worlds 12 to 15 (block "THE BOSSES OF WORLDS 12 TO 15", table `LB`):** eight fights, each with one idea of its own.
Castles: `{ kind: 'rise', …, summit: 'frog' | 'samurai' | 'iguana' | 'gargoyle', lb: { hatch: [col0, col1], surge: true } }` (`hatch`:
the opening he climbs in through, shut for the fight; `surge`: the rise comes in waves). Forts: `{ kind: 'late', look: 'monkey' |
'snowmonkey' | 'axolotl' | 'pigeon', col0, col1, rowTop }` (gates at col0 and col1, at most 25 columns between them so that all of it is
in the picture). The towers and the yards come from `tools/season2/late.py`; the robots that play them from `tools/late-bots.js`.
Their spoken lines are in `S2_SUMMITS` and `S2_POPPERS` (recorded: a changed line loses its voice); new hints are `lbTell` notices.

**Test levels (`lab-<name>`):** a file in `levels/lab/` registering `id: 'lab-<name>'` (no `slot`, any `world`) is never on the
map, never in the manifest and never cached offline; `?lab=<name>` plays it (on the live site too) and it saves nothing.

**Multi-area levels (in-level seams):** instead of putting the geometry at the top level, give `areas: [ {id, name, cols, heights, …entities…}, … ]`. Each area uses its own local columns; the engine joins them left to right and places a **seam** (a gate landmark, Contract §4.1 — no screen, no cut, a banner slides in) at every join. Exactly one area holds the `goal`; the `spawn` goes on the level or its first area.

## 4. Legend

### 4.1 Ground — `heights`
One number per column = the y (px) of the walkable top, or `null` for a pit.
| Rule | Why |
|---|---|
| values are multiples of 8 from 32 to 224 | the engine's height-mask grid |
| a **flat** run sits on a multiple of 16 (192, 176, 160 …) | flats are whole tiles |
| a step of **8** between neighbours = a **2:1 slope** (the workhorse hill) | Contract §2.1 #2 |
| a step of **16** = a **1:1 slope** (steep; walking speed halves going up) — only between multiples of 16 | §2.1 #3 |
| **any other step is refused** — build walls and ledges with `solid` | slopes, not cliffs |
| an up-slope and a down-slope must have a flat between them (no zigzag) | §2.2 |
| never put a gift block or enemy where slope snapping could trap Kinan in a tile | §2.2 |

Hill shapes to draw with (§2.3): BROW, TERRACE, BOWL, RIDGE, MESA — **use at least 3 per world.**

### 4.2 Structures
- `solid: [[c0, r0, c1, r1], …]` — fills that rectangle with plain ground (walls, steps, overhangs, ceilings, floating islands). Inclusive on both ends.
- `deck: [c0, c1]` — the columns become a ONE-tile-thick bridge at their height with a tunnel floor at row 12 under it (1-5's run-under hill arch, the BOWL). The deck columns' `heights` give the deck top.
- `fakeWall: [c0, c1]` — ground-looking blocks on rows 8–10 over those columns (1-5's terrace wall that hides the golden candle).

### 4.3 Tiles (`tiles`)
| key | what | notes |
|---|---|---|
| `gift` | `?` gift block, `[col, row, prize]` | prize: `candle` (default) · `popper` · `cake` · `heart` · `hat` · `lasso` · `umbrella` · `gold` (the golden candle: paid on the bump and saved per level, pass A). A gift at a `hidden` secret marked `glint240: true` is a **hidden block**: invisible (it wears the wall's look when set in one), glints every 4 s, appears when bumped from below or walked into. **A BUTT SLAM from above opens it too** (2026-10-31): same prize, same spent block — but the prize comes out **downwards** and falls to the ground under the box (a head bump still pops it up) |
| `brick` | brick | **breaks when Kinan head-bumps it** (pass A; a foe standing on it is bonked) **or when a BUTT SLAM lands on it from above** (2026-10-31) — but only a brick with **nothing solid under it**, so a slam never opens a hole in a floor, wall or staircase. A level whose bricks are its floor, stairs and bridges sets `toyBricks: true` and they never break (1-4 Brick City) |
| `spring` | trampoline | launches at the locked `SPRING_V`; put one wherever a toy is needed |
| `shelf` | semisolid ledge | land from above, jump up through |
| `board` | wooden taekwondo board on its holder, `[col, row]` | solid; **only Kinan's KICK breaks it** (POW / X with no Party Popper; a head bump never does), with a crack and splinters. Taekwondo (2026-10-28): boards are **bonus spots** — each guards candles, a gift or a shortcut to an existing secret, **never on the main path and never needed to clear the level**. Put a board at Kinan's standing height (the kick reaches about one tile in front at body height), never in a boss arena (⚙ refused). Counts as a screen's toy (break). The first board near Kinan shows the "Tap KICK" / "Press X" hint until he has broken one |
| `crack` | cracked floor board, `[col, row]` (§4.3b) | solid; pale planks with a dark zigzag crack; **only a BUTT SLAM from above breaks it** (walking, kicks and head bumps never do) |
| `crate` | wooden crate, `[col, row]` (§4.3b) | solid; dark frame, an X brace, four nails; **only a BUTT SLAM from above breaks it**. Stack them: one slam drops through the whole stack |

### 4.3b Slam spots (`crack`, `crate`; the butt slam, 2026-10-29)
In the air, DOWN (↓ / S, a gamepad's down, the touch ▼ that shows beside JUMP only while Kinan is in the air) is the **butt slam**: a 0.2 s spin in place, then a fast straight drop. It breaks every `crack` / `crate` directly under him and he drops on through to the next one. Since 2026-10-31 (Shad: "make the butt slam break boxes/bricks and the boxes that give you coins/items") it also **opens a `gift` block** he lands on — the same prize a head bump pays, with the usual spent block — and **smashes a `brick` that has nothing solid under it**, dropping through it. Ground, a brick that holds up a floor/wall/staircase, `board`s and `shelf`es are never broken. The landing's shockwave leaves small foes within about two tiles dizzy for 1.5 s (tough foes wobble; bosses and arena foes are never touched). The jump, gravity and run numbers are not changed by it (contract §1.1 stays LOCKED).
- Slam spots are **bonus secrets**, never on the main path and never needed to clear: a `crack` set flush in the floor over a pocket of candles (`open` the row under it, put the candles in the pocket, keep a solid floor under the pocket), or a `crate` stack that is a shortcut into an existing secret (a crawl space, a gift's underside).
- ⚙ Under every slab there must be solid floor before the bottom of the level (a slam never drops Kinan into a pit), and the cell above it must be open (he must be able to land on it). A pocket is at most 2 rows deep, so he can always jump back out.
- Never in a boss arena. The first slab near Kinan shows the "Press ↓ in the air" / "Tap ▼ in the air" hint until he has smashed one (World 1's 1-2 teaches it with a Kinan line).

### 4.4 Things
- `foes: [[col, row, 'type']]` — stand them on the row above the ground (row 11 on a 192 floor). Types (behaviour → names):
  - walker: sock, teddy, lego, robot, roomba, egg, broccoli, sheep, tumbleweed, mud, cone, mallwalker, cart, zamboni, drummer, corndog, haybale, slug, rollerblader, raccoon
  - hopper: toast, ball, bunny, paint, carrot, cupcake, gopher, hopcone, wetsign, babydino, puddlefrog, flyingfish
  - flyer: plane, camera, brush, ghost, sparkler, crow, mosquito, magpie, goose, seagull, umbrellabat, raincloud
  - thrower: neighbor, teacher, waiter, busker, lassolizard · charger: squirrel, bully, biker, minibull · peeker: pothole
  (An unknown type fails the gate.)
- `candles: [[col, row]]` — the collectible (a candle, not a coin — Shad's ruling). Arcs teach the safe line; a candle inside a solid tile is dropped.
- `pipes: [[col, row]]` — a solid grey steel riser two tiles tall (rows row-1 and row) that Kinan stands on (since 2026-10-29). Only EMPTY cells turn solid, so put it on open ground, never inside a slope or the ground, and keep it clear of candles, run-ups and checkpoints (glitch-hunt checks every riser). A level whose pipes are only markers says `pipesSolid: false` (3-6). **No warp.**
- `secrets` — exactly **3** in a regular level, one of each Playbook §3 kind: `visible` (visible-but-tricky), `hidden` (hidden-in-terrain), `skill` (skill-gated), each with `col, row, prize`. Pass A pays every prize: a gift block at the secret's spot pays through the block; otherwise the prize floats at the spot (the first free cell at or above it) — prize words: heart · hat · cake · popper · lasso · umbrella · candles (+5) · golden, joined with `+` (`heart+candles`). Each find shows SECRET n/3. Add `exit: 'N-secret'` to a secret for a **secret exit**: bumping its block opens a door on the floor below (one column towards the way in); walking in saves that level as unlocked (`progress.unlockedLevels`) and clears the level with SECRET EXIT FOUND (1-7 → `1-secret`).
- `goldenCandle: { col, row }` — 1 per regular level, inside one of the secrets.
- `pet: { id, col, row }` — a **pet crate** (QA fix 2026-10-28): the pet waits in a glowing crate with a gold arrow over it, calls out ("MEOW?" / "WOOF?") when Kinan comes within 7 tiles, and joins when he walks into it — the collection and the Pets screen (Kinan picks who comes along there; the first cat and the first dog rescued join the team automatically (fixes run 3, 2026-10-29: auto-equip); later rescues go to the Pets screen. `id`: `cat1` Ginger · `dog1` Chikastino · `cat2` Vader · `dog2` Hunter · `cat3` Duchess · `cat4` Tuxedo. One per level; a pet already found leaves no crate. Put it **on the floor of the main path** (flat ground, before any arena) so a kid runs into it. Today: Ginger 1-1, Chikastino 1-5, Vader 2-4, Hunter 3-3, Duchess 4-castle, Tuxedo 5-fort (story bible).
- `talk: [[col, 'WHO', 'what they say', seconds?], …]` — story bubbles (World 6, 2026-10-28): when Kinan passes that column the line shows as a subtitle at the bottom of the level picture (no recording; seconds default from the length, ≤ 8; text ≤ 140 letters). Once per visit; lines not said yet are dropped when a boss fight starts. 6-castle uses them (Shad on the radio, Kinan, Robo-Rex's growls).
  A 5th item is an optional fx (2026-10-29, docs/DAD-JOKES.md): `'wheeze'` (Dad starts a joke and can't finish it: his face doubled over and shaking in the subtitle, the breathy hee-hee-hee sound; put the punchline, said by someone else, as the next bubble at the SAME column), `'laugh'` (Mom cracks up) or `'walkoff'` (Mom: "Is that all you do, tell jokes?" and her face walks off; Dad's next bubble keeps going). Never in a boss level or on a line a kid needs. Bubbles that come together (within 3 columns) are a conversation: 5 at most (app/tests/unit/dad-lines.test.ts). Every story line can be skipped: a tap on the subtitle, Enter in a level, Esc on the map. `'hold'` (2026-11-04): Kinan stands still from the moment he reaches the bubble until it and the bubbles at the same column are said (a tap still skips them); for a line a kid must hear at a spot (Shad's note on the desk in 11-secret). Nothing else freezes: foes, music and the subtitles go on. `'now'` (2026-12-24, Christmas): how to do the thing right ahead; it takes the place of older talk at once, and he keeps running (never `'hold'` a child in the middle of a level). `'call'` (2026-12-25, 11-castle): "someone's calling": said before the black belt's video call, which waits for it, and never once he has the belt.
- `checkpoint: { col, row }` — the flag. A pit costs a heart and respawns here. No lives, no game over (pass A): the last heart restarts Kinan here (or at the spawn before he reaches it) with full hearts and his candles, and after 5 deaths in one spot Glitchy offers to show the way (a safe platform over the gap) — so a hard spot never stops a kid, but keep gaps honest.
- `flags: [[col, row]]` — more checkpoints of the same kind, after the first one (2026-12-25). Put one wherever a fall would cost more than about 12 seconds, and one a few steps before every pit that comes after a long stretch.
- `notes: { col, tune, end }` — a music mat on the floor (1-1): one pad of 2 columns for each letter of `tune` (`cdefgabCDEFG`); each pad plays its note when he runs over it, and `end` is the word shown when all were played.
- `hot: { from, to, word, end }` — a pretend-lava rug on the floor between two columns (1-2): it never hurts; a foot on it says `word` and hops, and whoever crosses without touching it reads `end`.
- `play: [{ at: [[c0, r0, c1, r1], …], say, tone, how, end }]` — things to touch (2026-12-25, the longer levels of Worlds 2 and 3): hens, bells, keys of a keyboard, cars that honk. When Kinan comes into box n its word pops up (`say`: one word, or a list with one a box), it sounds (`tone`: a name of `PLAY_SOUND` in index.html, or notes like `'cegC'`, one a box) and its picture moves. `how`: `'in'` (left out), `'fall'` (only on his way down: a hoop), `'land'` (only with his feet on it). All boxes touched: `end` and a jingle, and it can be played again. Nothing but sound, words and pictures: it never moves or hurts him.
- `play: [['kind', col, row, { … }], …]` — the toys of the longer levels (2026-12-25): `hop` `spray` `pool` (1-5) · `snap` `face` `carpet` (1-6) · `mural` (1-7) · `pans` `lights` (1-8) · `horns` `wash` (2-1) · `bang` `bowl` (2-2) · `mix` `wheel` (2-3). They only play (light, sound, a cheer): they never hurt and give no candles. `row` is the floor's row or the row of the thing itself. How each one works stands over its `TOY.kind` in `index.html` (THE PLACES OF THE LONGER LEVELS); a new kind goes there.
- A moving platform may bring its own look: `look: 'duck'` and so on, drawn by `RIDE_OWN` at the same place (`brolly` also does something of its own, in `moverLand`: an umbrella throws him up); a slamming door with `look: 'locker'` by `DOOR_OWN`.
- `spawn: { col, row }` — the tile Kinan stands IN (feet rest on row + 1). Default `{ col: 2, row: 11 }`.
- `goal: { col, row }` — the picket arch. When Kinan's middle crosses that column: a non-blocking **LEVEL CLEAR** banner, a 2-second victory lap (he can't be hurt), then back to the map (today: the title screen — the overworld map is not integrated yet). Exactly one per level.

### 4.4b The first four levels (2026-12-25)
1-1 to 1-4 were over in 11 to 17 seconds for a runner, so each got a new middle: a second verse of its own idea. A runner now needs about 30 seconds; the openings and endings are as they were, only further right. The new columns:

| Level | New columns | What is there | Flags |
|---|---|---|---|
| 1-1 | 87–286 (200) | the closet, the top shelf of toys, the music mat, the big bed | 211, 284 |
| 1-2 | 107–282 (176) | the blanket fort, THE FLOOR IS LAVA, the hall and stairs with the cubbyhole | 162, 264 |
| 1-3 | 109–243 (135) | the tall cupboard over the mouse's kitchen, the dough, the birthday cake, the milk lake | 161, 211, 243 |
| 1-4 | 107–282 (176) | the brick dinosaur, the brick train, the harbour | 153, 208, 282 |

Their pictures lie in `looks/w01.js` (the `dress…b` lists and `dress14`, new look) and in `index.html` (`FUN_BACK` and `FUN_SKIN`, original look), both placed by column: **whoever moves a column in these levels moves them there too.** `app/tests/e2e/first-levels.spec.ts` runs all four with real keys and tries every jump of the new parts.

### 4.4c The longer levels 1-5 to 2-3 (2026-12-25)
The same for the next seven: a part to play in, one to find something in, and a test of the level's own idea with a flag a few steps before it. A runner needs 25 to 32 seconds. The old flag stands where it stood, the second one is new:

| Level | New columns | What is there | Flags |
|---|---|---|---|
| 1-5 | 135–288 (154) | hopscotch, lemonade stand, sprinkler, burrow, tree house, paddling pool · the washing line over three holes | 96, 233 |
| 1-6 | 162–269 (108) | the photo spot, boards with a hole, the prop hall and its darkroom · the blinking lamps, the red carpet | 110, 229 |
| 1-7 | 162–269 (108) | the big white canvas, the mobile, the family gallery · paint spills under gliding canvases | 111, 229 |
| 1-8 | 189–296 (108) | the diner's kitchen, the big switch and the way over the roofs · the patio umbrellas | 110, 256 |
| 2-1 | 162–269 (108) | four honking buses and the pit under them, the bus wash · the crane over three holes | 109, 229 |
| 2-2 | 162–269 (108) | six surprise lockers, the janitor's den, the sock slide · the slamming doors | 84, 229 |
| 2-3 | 162–269 (108) | the paper volcano, the cracked boards, the hamster wheel · the electric floor | 109, 229 |

Their pictures are placed by column too: `looks/w01.js`, `looks/w02.js` and, for both looks, `PLACE` in `index.html`. New candles go at the END of `candles` (a kept flag remembers his by their number). `app/tests/e2e/longer-levels.spec.ts` runs all seven with real keys in both looks, tries every jump of the new parts and looks for spots without a way on.

### 4.4d Six longer levels of Worlds 2 and 3 (2026-12-25)
They were over in 16 to 21 seconds for a robot that plays them with real keys on Medium; now it needs 25 to 27. Each got one new place early on, and, behind a flag in its last third, one small test of its own idea. The new columns:

| Level | Columns (before) | New place | Test, its flag |
|---|---|---|---|
| 2-5 | 291 (189) | 57–118 Hoops Night, the foam pit | 224–263 three springboards, 225 |
| 2-6 | 297 (216) | 52–101 the kitchen, the dish sink, the lunch belt | 239–269 the flying trays, 240 |
| 2-7 | 304 (216) | 54–113 the big keyboard, the invader of bricks, the cable duct | 249–276 the light bars, 250 |
| 3-1 | 297 (216) | 79–131 the hen house, the orchard over the root cellar, the hay wagon | 242–269 the windmill, 243 |
| 3-2 | 297 (216) | 70–122 the car carrier, the truck wash, the tires | 242–269 the trucks in the mud, 243 |
| 3-5 | 297 (216) | 79–131 the barrel drums, two pumpjacks that carry him, the pig in the pipe | 246–273 nodding time, 247 |

Their pictures: `LONG_ROOMS` in `index.html` (block "THE LONGER LEVELS"), **one drawing for both looks**, placed by column; the new look asks for them with `K.place(id)` in the level's `dress`. Whoever moves a column in these levels moves it there, in the level's `play` / `rides` / `belts` …, and in `looks/w02.js` / `looks/w03.js` too. `app/tests/e2e/longer-levels-b.spec.ts` plays each from start to goal in both looks, tries every jump from end to end (every candle, gift and secret can be had, no dead end), and checks both flags.

### 4.4e One real test per level (2026-12-25)
Worlds 8 and 9 (every numbered level), 10-5, 10-7, 11-4 and 11-7 have one place in their second half that asks him to look, wait or choose. No two in a world are alike. What a level file needs for it:

- `trial: { from, to }` (columns): inside it a pit may be up to 16 wide **if** something carries him (a ride, hands, lifts, vents, zips, ropes, bars, an updraft …). On Easy the `rides` in such a level run a fifth slower and a `crumb` holds longer.
- `flags: [[col, row]]`: a checkpoint flag 14 columns or fewer before `from` (the gate checks it). No foe within six columns of it: he stands there and looks.
- `rides` looks painted for one place each (`TRIAL_LOOK` in `index.html`, what stands behind them in `TRIAL_BACK`): bags, crane, paddle, cradle, basket, metro, floe, planet, elevator, scale, flutter, drowsy. A pulley's seventh value is its look.
- `gale: true`: in the trial the wind's gusts also push him in the air. `glide: [c0, c1]`: gliding works between these columns only.
- `vents` may stand in a pit (a stone chimney is drawn under them).
- `hazards: [[c0, r0, c1, r1, 'soft']]`: soft goo puts him back on the bank and costs no heart (the first goo of 12-1 and 12-2, and practice gaps).

A place where a full-run jump off a high spot comes down must stay floor: look at `HIGH` in `wN-levels.spec.ts` before a pit is moved. `app/tests/e2e/late-trials.spec.ts` plays every test with the real keys (on Easy, Medium and Hard, in both looks) and checks that holding right and jumping is not enough.

### 4.5 What the engine adds for you
Flat run-out ground after the goal and a world wall at the very end; the §1.1 feel, §2 slopes and §3 camera (every authored level runs the new engine); the legacy HUD, hearts, the ☰ MENU (it is the pause), pets and Shad's checkpoint drop-in.

### 4.6 `theme` — borrowing a look
`theme` is a stage index whose sky, backdrop and ground colours the level wears (World 1: 0 bedroom · 1 living room · 2 kitchen · 3 brick city · 4 photo studio · 5 front yard · 6 art room · 7 school playground · 8 dinner table · 9 bedtime castle · 10 cake volcano; later worlds: `__k11.worlds.stages()` in a dev page lists every index and place). World 8 has its own looks, numbered from 100 so the story-stage list stays as it was (`index.html` `TO_LOOKS`, drawn by `W8BG`): 100 the Toronto airport · 101 the subway (its viaduct opens onto the Don Valley) · 102 Nathan Phillips Square · 103 up the CN Tower · 104 the Toronto Islands · 105 the aquarium tunnel · 106 Kensington Market · 107 the rooftops at dusk · 108 the Islands at sunset · 109 Casa Loma; `__k11.levelInfo().look` says which look a level wears. Per-level palettes (§5.2) come with the M6 art pass.

### 4.7 Boss arenas — `arena` (castles and forts; engine pass B1, 2026-10-27)
Story bible, "Game rules": every world ends in a boss, and **bosses start out dumb and get smarter each time Kinan lands a hit**. An arena is real ground in your level (Contract §4.2) — no screen, no dialog box, play never stops.

```js
arena: { col: 73, cols: 24, boss: 'mom' }            // on the level, or on the area that holds it
arena: { col: 58, cols: 24, boss: 'goalie', phases: 2, checkpoint: { col: 54, row: 11 } }
```

| key | what |
|---|---|
| `col`, `cols` | the first floor column and the floor width (12-60). **24 fits one screen with both gates** — the camera then frames the whole fight (every tell in view, the fair choice on a phone); a wider arena follows Kinan inside its gates |
| `boss` | `mom` (World 1 castle) · `principal` (World 2 castle) · `neighbour` (1-fort) · `goalie` (2-fort) · B2: `foreman` (World 3 castle) · `chenoa` (World 4 castle) · `bronco` (World 5 castle) · `moose` (3-fort) · `conductor` (4-fort) · `barker` (5-fort) · World 6: `magpies` (6-fort) · `robo-rex` (World 6 castle) · World 7: `banana-slug` (7-fort) · `drizzle` (World 7 castle) · World 8: `octopus` (8-fort) · `raccoon-king` (World 8 castle) — the looks, voice lines and phase plans live in `index.html` `ARENA_KINDS` |
| `phases` | optional: a number (the boss's first N phases; castle bosses have 3, the fort mini-bosses 2) or a list of 1-3 objects that override a phase's numbers (below). **Hits to win = phases.** |
| `checkpoint` | optional `{ col, row }`: the arena's own flag. Default: three tiles before the left gate (`col - 4`) |

**The ground rules (⚙ the gate refuses a level that breaks them):** ⚙ the floor is flat from the left gate (`col - 1`) to the right gate (`col + cols`) — same height, no pits; ⚙ nothing solid inside it (no `solid`, gift, brick, spring or board in its columns above the floor) — **desks are `shelf` tiles** (2-castle); ⚙ the `goal` stands past the right gate; ⚙ one arena per level; ⚙ the default checkpoint spot must be ground (else give `checkpoint`). The arena's columns count as a toy for every screen they cross, and **the act thirds for the gap caps (§5.4) are the thirds of the platforming before the left gate**.

**What the engine does:** the right gate (the boss door, red trim and a lock) is shut from the start. Kinan passes the arena's checkpoint flag, steps 3 tiles in and the left gate rises behind him; the boss's name and how to beat it slide in as a banner, its intro lines play with subtitles at the bottom of the picture (`audio/voice/<id>.mp3`), the hp bar shows one pip per phase and a 🧠 per phase reached. Each stomp: the boss backs off, a **"getting smarter"** banner says what changed, the next phase starts. The last stomp is a **befriend moment** (hearts, its kind words, a hug if Kinan walks up to it), then both gates fall and the goal is a few steps on: **LEVEL CLEAR** (the victory lap waits for the boss's last line).

**Fairness (every boss):** every attack has a wind-up tell of at least 0.6 s (a flashing red "!" and a shake; rain shadows and the slam's red ring are on the floor for the whole wind-up and fall); side contact hurts only while the boss is busy; a stomp lands only while it is **TIRED** or **DIZZY** (a gold "▼ STOMP" arrow) — otherwise Kinan bounces off unhurt; the stomp window waits until its last throw has landed; minions walk in on the side away from Kinan. **No game over:** the last heart puts Kinan back at the arena's checkpoint with full hearts and the fight starts fresh on re-entry. **5 lost fights** and Glitchy offers help (Kinan can say no): he buzzes round the boss (tells ×1.3, rests ×1.5, naps ×1.4) and Kinan gets an extra heart for the level.

**Phase numbers** (override any of them per phase): `walk` pacing speed px/f · `windup` tell frames (never under 36) · `rest` frames between attacks · `tired` the stomp window in frames · `pattern` the attacks in order, then TIRED · `n` things per throw or rain · `speed` throw/roll/charge speed × · `feint` every third wind-up is a fake (the real one starts with a STOMP) · `predict` aims where Kinan is going · `minions` walkers called at the phase start · `heal` a heart is tossed in at the phase start · `bounce` throws bounce.
**Attacks:** `toss` (a lob at Kinan) · `roll` (along the floor — jump it) · `rain` (falls on shadows marked first) · `charge` (a dash to the far gate — jump it; it ends DIZZY) · `slam` (a jump onto a red ring; pillow puffs roll out) · `blow` (a leaf blower pushes Kinan back while a gnome rolls; never damage) · B2: `wave` (a shockwave runs out both ways along the floor — jump it) · `charge2` (a charge that turns at the far gate, a fresh "!" of 0.6 s+, and comes back).
**B2 phase keys:** `throwN` things per toss when it differs from `n` · `platforms` someone builds shelves in the arena at the phase start (Shad, in Chenoa's kitchen; a lost fight takes them down) · `calm: 1|2` the stomp window only comes once Kinan has grabbed the glowing ♪ (1 on the floor, 2 up high, a jump away); no music by the end of the pattern = the boss stays spooked and goes round again (Bronco). A throw now comes down on the surface under its spot (a desk or a shelf, not the floor below it). A calm-him boss (the moose, Bronco) wears a gold ▼ **PAT** arrow instead of STOMP.

| boss | phase 1 (dumb) | phase 2 (smarter) | phase 3 (smartest) |
|---|---|---|---|
| `mom` | 1 sock at where Kinan is, twice; tired (folding laundry) | 2 socks; feints; + a rolling laundry pile; 2 walking socks | aims ahead; + the bedtime slam (red ring) |
| `principal` | 3 bells on floor shadows + a lob; tired (checks his watch) | feints; + runs in the halls (dash → dizzy); 2 bouncing balls | 4 bells aimed ahead, a lob, then the dash |
| `neighbour` | gnome bowling ×2; tired (catches his breath) | feints; + the leaf blower with a gnome; 2 newspapers; his wife tosses a cookie (heart) | — |
| `goalie` | a bouncing kick, then a dive along the grass (→ flat: stomp) | feints; + a low rolled ball; then the dive | — |
| `foreman` (B2) | 3 cones on floor shadows + a rolling pipe; tired (a coffee break) | feints; + the megaphone pushes Kinan back while a pipe rolls; 3 cones; 1 walking cone (QA 2026-10-28: was 4 + 2) | aims ahead; + 3 lobbed hard hats: cones, hats, megaphone, pipe |
| `chenoa` (B2) | 2 plates + the ground pound (red ring, shockwaves both ways); tired (catches her breath) | feints; Shad builds 2 scaffold platforms (the shockwaves pass under); 3 plates; + a rolling serving cart; 2 serving carts roll in | aims ahead; 3 plates, pound, cart, the rush (a charge → dizzy), then another pound (QA 2026-10-28: harder than the Foreman) |
| `bronco` (B2) | `calm: 1` fireworks on 4 shadows, a charge, fireworks again; the ♪ on the floor | feints; + a pinwheel rolls; 5 fireworks; the charge turns and comes back (`charge2`); 3 hay bales trot in; the ♪ up high | aims ahead; + his stamp (`wave`): 6 fireworks, dust wave, pinwheel, double charge, a second stamp, fireworks again; 3 hay bales (QA 2026-10-28: the hardest castle boss) |
| `moose` (B2) | a mud clod, then a charge into the far gate (→ puffed out: PAT) | feints; 2 clods + a rolling log, then the charge; 2 beavers | — |
| `conductor` (B2) | an empty coaster car rolls, then he rides his car across (→ stalls: stomp) | feints; + his whistle (`wave`), a car, his ride | — |
| `barker` (B2) | 2 bouncing prize balls, twice; tired (counting his toonies) | feints and aims ahead; + ring-toss rings on shadows, balls, a rolled prize ball; 2 mini donuts | — |
| `magpies` (W6) | flies up high (`hover`); `swoop` ×2: a magpie dives in a V onto a shadow on the floor (a touch grabs a candle; the flock gives them all back when befriended); the big one dips to the floor to peck: stomp | feints and aims ahead; + shiny junk on 4 shadows, 3 magpies per swoop; 2 gophers | — |
| `robo-rex` (W6) | the stomp (`wave`), the tail `sweep` (a wide red band on the floor: its reach), another stomp; cools down: a loose wire glows on his back — land on it: **FIX** | feints; + the roar (`blow`, a gear rolls), 5 bones on shadows, 2 bones kicked at Kinan; Shad builds 2 platforms; 3 baby dino robots | aims ahead; 6 bones twice, then a charge that turns and comes back (`charge2`) → dizzy: the last wire. Befriended, he gives Kinan a ride to the goal (`ride`) |
| `banana-slug` (W7) | rears up and flops onto a red ring (`slam`, a short low lunge; slime splashes roll out both ways), curls into a ball and rolls to the far gate (`curl`), flops again; slippery slime where it crawls, rolls and lands (`slime`); stretches up tall to catch its breath (`tall`): stomp its head | feints and aims ahead; + slime blobs on 3 shadows; 2 little slugs. Befriended, it slides off to nap in the cedars (`nap`) | — |
| `drizzle` (W7) | floats high (`hover`), a soft cloud (`soft`: never hurts, never stomped); `lanes` ×2: drips mark 2 rain lanes for the whole wind-up, then they pour; big raindrops on shadows. Rests (sinks a little, `lowHover`): walk into the glowing **SUN LAMP** (`lamps`, 3 on the pier) — the hit | feints; + gusts (`blow` with `gust`: an umbrella floats down and keeps Kinan steady), 3 lanes; flowers grow where the rain lands | aims ahead; + warned lightning (`bolt`): 3 flashing targets for the whole wind-up, then the bolts strike one by one. The third lamp is the rainbow: the sky clears |
| `octopus` (W8) | `grab` ×2: tentacles slam down on 2 shadows marked on the floor; `toss`: an ink blob (`batBack`: a KICK bats it back, it splats on the octopus harmlessly); `sweep`: a tentacle sweeps the floor (a ring shows its reach): jump it. Rests flopped on the tunnel floor: hop on its head for a gentle **PAT** | feints and aims ahead; + the ink cloud (`ink`: it hides in ink for a moment, with its tell, and pops up somewhere new), 3 tentacles, 2 ink blobs. Befriended, it waves all eight arms goodbye | — |
| `raccoon-king` (W8) | `grab` ×2: paws reach down from above onto 2 shadows (`thief`: a grab that touches Kinan takes a candle); `toss`: old junk. Rests (sits down to count his treasure): a glinting **BOTTLE CAP** appears — pick it up and touch him with it (**OFFER**, never a stomp) — the hit | feints; + green bins roll across the floor (`roll`: jump them); 2 little raccoons sneak in to snatch candles | aims ahead; 3 paws at a time, faster bins, + the belly slide on his cape (`charge`: jump him). The third cap is the trade: Glitchy for the shiny caps |

**Test it:** `__k11.arenaInfo()` (state, gates, boss phase/hp/state, the tell being drawn, shots, floor marks, the event log, the voice lines played) · `__k11.arenaBot(n)` plays the fight through the real input state, reading only what a kid can see · `__k11.auto()` fights too, so `auto(30, {run: true})` clears an arena level (`app/tests/e2e/b1-boss-arenas.spec.ts`, `b2-boss-arenas.spec.ts`). The bot holds RUN for the whole fight (touch always runs; a keyboard holds SHIFT), so one scripted run proves a fight on both; `arenaInfo()` also gives the ♪ (`note`, `noteGot`), Shad's shelves (`built`) and the arrow's word (`pat`).

### 4.9 Generated levels with real ground (the Christmas levels, 2026-12-23)

`tools/season2/xmas.py` still builds a level from pieces on row 12; `tools/season2/land.py` then lifts the ground under them.
`LAND[n] = (rows, kind, lively)` gives each place its own shape (`hills`, `steps`, `climb`, `mix`); a level laid by hand uses
`at(a, rows)` before each part (`xmas-9`, the night train). `tools/season2/shapes.py` holds 3-4 shapes of every repeated piece, taken
in turn (`v=0` picks one), and the rides `zipline`, `lift`, `sled`. Level key `ride: [c0, c1]`: a moving train between two columns.

**The three Christmas finales** (`xmas-6`, `xmas-12`, `xmas-18`; index.html "THE THREE FINALES") are never stomped. `xf` on
the boss's kind names the fight:

| `xf` | Boss | How it is won |
|---|---|---|
| `patrol` | Mom's Midnight Patrol | carry three presents to the tree; stand still behind the furniture when her flashlight comes. Seen with a present: it goes back where it was. Rubber ducks squeak. |
| `lights` | the 'reindeer' | hold the loose end of the Christmas lights and jump over him, back and forth: 2, then 3, then 4 loops |
| `statues` | the Blizzard Wizard | KICK his own ice block: 3 kicks a snowman, 5 a moose, 6 the swan. What he throws breaks on the block. |

Their numbers sit in `phases` (`beam`, `see`, `look`; `loops`; `cuts`).

### Try it with several starts

One clear can be luck. Run a new or changed level with several starts: `node tools/s2-sweep.mjs --levels xmas-10 --seed 1`,
then `--seed 2`, `--seed 3`. On 2026-12-23 one start said "cleared" while others showed an avalanche that caught him in a
trench between two posts, and a motor that never froze. When the robot fails, find out who is wrong, the level or the robot,
before changing either: play the spot with real keys. Do not edit the code while it runs (it then refuses to save its results).

## 5. The rules (the gate enforces the ones marked ⚙)

1. **The feel table (Contract §1.1) is LOCKED. Change the level, never a number.** If a jump is too hard, move the platform.
2. ⚙ **Every screen has a toy** (bounce / break / discover: gift, brick, spring, shelf, pipe, foe or secret in each 27-column screen). Coins alone are not a toy.
3. ⚙ **No flat run over 8 tiles** without a toy, a foe, a coin run, a wall or a height change (§2.3).
4. ⚙ **Gaps per act** (thirds of the level — of the platforming before the left gate when it has a boss arena, §4.7): act 1 ≤ 3 tiles · act 2 ≤ 4 · act 3 ≤ 5. Never more than 5 — a full-run jump is ~6.4 tiles, a walking jump ~3.8 (a 4- or 5-wide gap needs RUN).
5. ⚙ **3 secrets + 1 golden candle** in every regular level (fort / secret / castle levels are exempt; a regular level without them needs `noSecrets: '<the design reason>'`).
6. **Teach → twist → test** (Playbook): act 1 teaches the level's ONE idea safely, act 2 twists it, act 3 tests it; a breath screen after a hard one; a reward screen before the goal.
7. **Max unwarned drop 4 tiles.** Enemies per screen: act 1 one · act 2 two · act 3 two–three. Spikes never on the only path in act 1.
8. **Boss arenas live in the terrain** (§4.2): a castle's boss (and a fort's mini-boss) is fought on real ground at the end of the level, gates rise behind Kinan, no victory screen — declare it with `arena` (§4.7). ⚙ Its floor is flat open ground between its gates and the `goal` stands past its right gate. **After every high point (a mesa, a spring, a terrace) leave a runway before the next pit**: a full-run jump off a 2-tile ledge carries ~7 tiles, a spring bounce ~9.
9. **No screens inside a level** (§4.1): story rides as bubbles/banners, never a dialog box.
10. ⚙ The file shape itself (ids, worlds, slots, heights steps, cells inside the area, one goal…) — `KinanLevels.validate()`.

## 6. Testing your level

**a) The fast check (no browser):** `cd app && npm run test:unit` — `tests/unit/levels-registry.test.ts` loads every file in the manifest and fails on any problem or lint warning, a stale manifest, a duplicate id or a file in the wrong place. It prints the exact message (`1-3: pit at cols 20-24 is 5 wide; act 1 allows 3 (Playbook §2)`).

**b) Play it:** `cd app && npm start`, then open
`http://127.0.0.1:4173/index.html?devtools=1&level=1-5` (any registered id). Kinan spawns in that level; the goal shows LEVEL CLEAR and returns to the world map (the level counts as beaten there). `?devtools=1` only works on localhost — the live site ignores `?level=`.

**c) Script a playthrough (Playwright + the frame-exact stepper).** Every call below runs synchronously inside the page, one update per frame, identical on every browser:

```ts
import { expect, test } from '@playwright/test';

test('1-3: spawn to goal with RUN held makes every gap', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('http://127.0.0.1:4174/index.html?devtools=1');
  await page.waitForFunction(() => (window as any).KinanLevels?.ready && (window as any).__k11);
  const r = await page.evaluate(() => {
    const k = (window as any).__k11;
    k.playLevel('1-3');            // or k.playLevel(aDraftObject) to try an unregistered draft
    k.godMode(); k.clearFoes();    // geometry only
    let s = { paused: false };     // a pit death opens the story box and pauses the run
    for (let i = 0; i < 60 && !k.levelInfo().cleared && !s.paused; i++) s = k.auto(60, { run: true });
    return { cleared: k.levelInfo().cleared, fellInPit: s.paused };
  });
  expect(r.fellInPit).toBe(false);
  expect(r.cleared).toBe(true);
  expect(errors).toEqual([]);
});
```

Useful dev hooks (`window.__k11`, dev pages only): `playLevel(idOrDraft)` · `levelInfo()` (id, spawn, goal, areas, seams, cleared, secrets…) · `levels()` (every id with its problems + lint) · `step(n, { left, right, jump, tapJump, fire })` (frame-exact, returns one probe per frame) · `auto(n, { run })` (holds right, jumps at gaps/walls/foes) · `place(x, y)` · `probe()` · `godMode()` · `clearFoes()`.
Put level-specific specs in `app/tests/e2e/wNN-*.spec.ts` (yours to own). The shared `levels-registry.spec.ts` already builds every registered level in all four browsers and checks it has a spawn on solid ground and a goal.

**d) Before you hand off:** `cd app && npm run check` green (one gate at a time on this machine — check free RAM first), your files + `levels/manifest.js` only, and a note in the handoff of what you verified by playing vs. by tests. Fun is UNVERIFIED until the Producer plays it.

## 7. Not wired yet (honest list — build around these, file ENGINE REQUESTS)
- (Wired 2026-10-27: the overworld map between levels — `docs/OVERWORLD-MAP.md`. Your level appears on its map stop as soon as its file is registered: the stop at index `slot - 1` of its world launches it, and it becomes the next stop Kinan must beat. A finished level is saved in `progress.levelsBeaten`; pause/checkpoint still never write a mid-level CONTINUE spot for authored levels.)
- (Wired in engine pass A: candles, the golden-candle reward saved per level, secret prizes, hidden blocks + glint, breakable bricks, the 1-7 secret exit, no game over + the Glitchy helper, one power per pet. Wired in engine pass B1: boss arenas in authored terrain (ER-3, §4.7) with the World 1 and 2 castles and fort mini-bosses, and the bosses' recorded lines with subtitles. Wired in engine pass B2: the World 3, 4 and 5 castles and fort mini-bosses — foreman, chenoa, bronco, moose, conductor, barker.) Still not wired: walk-through fake walls (a `fakeWall` is solid; its hidden gift pops when walked into), pipe warps / secret rooms, sidekick bubbles in levels (ER-4 — boss lines ride their own subtitle line), sprinkler jets (ER-9), per-level music and §5.2 palettes (M6), bosses for Worlds 9-11 (World 6's are wired: `magpies`, `robo-rex`; World 7's: `banana-slug`, `drizzle`; World 8's: `octopus`, `raccoon-king`; add a kind to `ARENA_KINDS` + its lines, and to `ARENA_BOSSES` in `levels/registry.js`), switches and gates (the Principal's hall-pass switches, the Safety Foreman's caution-tape gates, Bronco's safe gates), bouncing Chenoa's plates back, golden candles for beating a boss.
