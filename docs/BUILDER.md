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

## New look or original (his levels, `looks/`, 2026-12-25)
🎨 Look: **✨ New look** (the paintings the story's Worlds 1 to 15 have) or **👾 Original**, for each level by itself (`b.look.style`, `'new'` or nothing). The switch in Settings is for the story only.
- A new level starts in the new look. A level from before, and a copy of a story stage, stay as they were until he taps the button. **It only paints:** the same steps lead to the same place (`builder-look.spec.ts`).
- `MINE_LOOKS` (index.html): place number -> the story level whose painting it gets. `MORE_PLACES`: story levels with a painting of their own that had no place number, as `'p2-4'` in `b.x.look.bg` / `.ground`, with the old place they fall back to. Christmas places have their own look already.
- `mineLook()` puts `[place, ground]` on the theme, `lookSet()` loads the world's file, `mine()` in `looks/kit.js` makes one look out of two paintings. Not there yet, or broken: the original look, and the level plays on.
- **A drawing that goes wrong** costs one picture (that one is drawn in the original look); three close together, and this level goes on in the original look until it is opened again. `L.lookOff` says why, 🎨 Look tells him, the console has `look …`. In the Builder nobody plays: `P` is null, so whatever is drawn there must do without a player (`builder-screens.spec.ts` draws every enemy, piece and boss there).
- **Pictures of the places** (`xPlacePanel`): `looks/places-new.jpg` and `places-old.jpg`, 12 in a row, in the order of `PLACE_PICS` in builder.js. **A new place needs a new picture in both.**
- **Speed:** the Builder keeps the painted ground in pieces of 8 by 8 blocks (`drawChunks`), as the game does; only a piece with a changed block (or ice, 249) is painted again.
- His tracks and stages have the same choice in their own 🎨 Look, page Style (`old: 1` is the original).

## Pieces, lessons, locks
- `XTOOLS` the 20 new pieces and the boss maker, `LESSONS` one lesson each, `XMOVES` the moves. The 13 tools of before keep their place; `+ More` opens the shelf.
- `bookMake()` decides what is open: a piece opens when its level is reached in the story. Everything opens after all four Christmas
  cases, or for a creator. `window.KV_TRY = 1` opens everything (test copies only). A locked piece already in a level still plays.

## The front door (`builder/home.js`, `window.KV_BHOME`, 2026-12-29)
Shad: "What if you wanted to just make a family brawl? How do you do that? Or your own racing game?" So the Builder opens on one question, **What do you want to make?**, with three big moving pictures: a level, a race, a brawl.
- `bFolder` says which page is open: `home, work` (his levels), `done, copy, race, brawl, worlds, learn`. `goF('party')` means "his races or his brawls, where he was". Back goes to `home`, from there to the opening screen.
- "Keep building": `mineAll()`, levels, races and brawls together, the last one first (`at`; tracks and stages have it too now, it is not part of what "Keep my things" compares).
- A race or a brawl can begin **ready-made** (`ROADS`, `STAGES`): it works at once, he changes what he likes. A road goes through `fixLoop` like one he drew. A story stage to copy is chosen from its picture.
- **Every button has a picture and a name.** The pictures are `UI_ART` (names with a `b`), painted by `ico()`. No emoji on buttons.
- One step deeper than before, nothing gone: Fill, Copy and Scroll are under `+ More`; size, "I can't get hurt", weight and the Power view under `Options` (`bOptsPanel`); a level's length is chosen there instead of before he begins; the weight shows on the bar only when it isn't light; width, traffic, other way, share and "Show me" of a race under its `More`; New copy, Finished and Delete of a level under the card's `More`.

## The editor's picture and buttons
- `B.zoom` (1, ½, ¼) draws the level smaller, `B.near` (1 to 3) gives the picture fewer and bigger dots. Both keep its middle where it is; `bZoomTo()` is the one door. `B.home` is how near he starts: 1 on a wide screen; upright so near that the level's whole height fills the picture (blocks of 24 to 33 px), but never nearer than a lesson's marks allow. `picSize()` tells `fitPicture()` how many dots. **So the editor reads `cv.width` / `cv.height`, never `W` / `H`** (432 × 240, the size of the game's picture). Playing is not touched.
- 🔍− goes out step by step, then to the map of the whole level, then home; 🔍+ comes nearer. Two fingers do the same.
- `--bb` is how high the buttons are (`css()` in builder.js). A phone sideways: both rows use the whole width of the screen, also beside the picture, and the picture has the whole height. Upright: the buttons stand above and under the picture, which gets all the height that is left. `builder-screens.spec.ts` measures every button (40 px with its gap) and block (22 px).
- A tablet: sideways and upright the picture is as high as the screen, and shows more sky or ground than 16:9 would (`css()`, the two `min-width` / `max-aspect-ratio` rules).
- "New level" stands above the list, so it is on the first page however much he has made. With 50 levels it stays and says why it can't make one. The level he changed last is first (`b.at`), and `toCard()` brings him back to the page and the card he left.
- **A practice level** (`b.temp`, `b.lesson`) is not in his list. The sign `.btag` says so all the time. Any way out goes through `pracAsk(go)`: if something in it is his own (`pracOwn()`: not as it began, not as the lesson left it) it asks "Keep it as my level" / "Throw it away". With a full list it waits in `held` on top of the list until he has made room or closes the game. `bOwn` keeps his own level's undo steps meanwhile.
- `sure(button, go)` is the one way to ask twice (red with white words, itself again after 4 seconds). `talkEnd()` ends the family's talk when the editor opens; in `.buildmode` no message lies over the buttons.
- A mouse: `bWheel` (scroll; with Ctrl or a pinch: nearer and further), the right button erases, Esc closes the card and then opens THE MENU, `KEYLINE` is the line of keys.

## A copy of a story stage (`copyStage`, `x.old`)
- A copy is a level of the new engine (`e: 2`), so every piece and the Power view work in it at once. `x.old = 1` says that it plays the way the stage does: `buildMine()` takes the boss, the checkpoint and the arena from `buildCustom()` and leaves `newWorld` off, so the jump is 5 blocks and the picture follows him as in the stage. **Where a rule is for his own new levels only, ask `L.mine && !L.custom`.**
- The stage's boss is `b.boss` / `b.bossAt`, its checkpoint `b.checkpoint`, as before; both have a card in 👆 Change. His own boss room takes the old boss's place (a 🚩 flag stands where that was).
- ✨ Copy with new pieces does the same for a level from before, and keeps its boss and jump. The level it was made from is never changed.

## His own bosses (`builder/boss.js`, `window.KV_BOSS`)
- Saved as `x.boss` (look, size, color, hat, up to 4 attacks, what it throws, helpers, smart, hearts, pace, many, rest, angry, what beats
  it, three lines) and one thing `['boss', c, r, w, h]` in `x.t`, the room with both gates. `norm()` turns any save, broken or not, into
  a boss that works. Words only: he never sees a number box.
- `kind()` turns it into a kind for the story's own arena (`makeArena` takes it as `d.K`), so warnings, rests, gates, the checkpoint and
  making friends are the story's. **`tune()` holds the limits: a warning of 36 frames (0.6 s) or more, tired 90 frames or more, 4 falling
  and 3 thrown things at most, a run always last.** Change a limit there and nowhere else (`builder-boss.spec.ts` tries every mix).
- A look is painted by the game's own drawing on a small canvas (`lookPaint`), then coloured, scaled and given a hat. 105 looks.
- 🤖 The robot is `arenaBotInput()` playing through `botRun` in the game loop: five tries, its fingers 0 to 8 frames late. `reason()`
  finds what stopped it, `FIXES` is the one button that helps. The result is `boss.bot { w, s }`; `s` is `mineSig(b)`, so any change
  makes it out of date. 0 wins = the "super hard" badge.
- `b.won = mineSig(b)` when he beats his level from the start without 🛡: "★ beaten". Sharing (step 5) asks for it.
- ⚖ `weigh()`: Light, Medium, Heavy from the fullest three screens and from the whole level. A Heavy level on a weaker device with
  Effects on Auto asks "Play it on Low?" first.
- `warnings()`: the flag before the boss room, no flag, a deep pit with no way out. Said when he presses Play; he can play anyway.
- Opens with the third castle beaten or Christmas case solved (`MAKER_AT` in builder.js). Two lessons: `boss` and `robot`.

## The Power view and its makers (`builder/makers.js`, `window.KV_MAKERS`)
- One switch, bottom left: **Easy | ⚡ Power** (`progress.bPower`). The same level, nothing changes in it. Easy keeps the 13 tools; Power shows 👆 Change, 🧱 Build, 🛠 Makers, 🌍 World. Old-engine levels stay Easy (the switch explains the copy).
- 🛠 Makers also shows what he made in his other levels ("From my other levels", `elsewhere(k)`, newest level first, the same thing once): one tap (`useFar`) brings it here, drawing and all, ready to put down.
- 👆 `POINT` tool: `pointDown/Move/Up`, `hitAt`, `openCard`. Tap a thing: its card. Drag a thing: it moves (pipes and doors stay linked). Drag the sky: look around. Tap the sky: the World panel.
- `x.foes` his enemies `{id:'e1', name, look:'f:sock'|'b:moose'|'a:a1', size, speed, move, color, wings, item, stomp, touch}`. A placed one is `[col, row, storyType, 'e1']`, or `[.., {design}]` when only that one was changed. The story type is what an old copy of the game shows. `''` = the story enemy's own way.
- `x.pows` his power-ups `{id:'p1', name, look:'k:cake'|'a:a1', does:[one or two], time, catch}`; in a gift block: `b.gifts[idx] = 'p:p1'`.
- `x.art` his drawings `{id:'a1', name, px}`: 16 by 16, 256 signs, a colour `0`-`f` or `.`; also a look for the boss.
- `x.place` how the level works `{grav, bounce, ice, wind, dark, sky, hearts}`. Not there = as in the story.
- Most per level: 16 enemies, 12 power-ups, 16 drawings. Everything goes through `normFoe/normPow/normPlace`, so a broken save gives no more than the buttons do.
- The game calls `BE.makers.*` only when `L.mine` or `def.mine`; a level without any of this runs exactly as before (`feel()` gives null).
- Open early: the switch, the cards' size and speed, the World panel. The makers open one after the other (`MAKER_AT`): `foemaker` from the start, then with every castle beaten or Christmas case solved the next: `powmaker`, `paint`, `boss`, all rules; all of Christmas opens everything.
- Lessons: `point`, `place`, `foemaker`, `powmaker`, `paint`. Tests: `app/tests/e2e/builder-power.spec.ts`.

## Rules, goals and story (`builder/rules.js`, `window.KV_RULES`)
Power view, 📜 Rules: three tabs, Rules / Goal / Story. Everything is words and cards, no number boxes. Every read goes through `norm()`, so a broken save still plays.
- **A rule** `b.x.rules[]` = `{ w, i, d: [up to 3] }`: WHEN (12), IF (9), DO (17). It reads as a sentence; each coloured word is a button. At most 24 rules, 12 events handled per step, no enemy is added past 24, so rules that set each other off cannot hang the game.
- **A spot** is a thing in `b.x.t`: `['spot', col, row, w, h, letter]`, eight at most (A to H), seen only in the editor. "The blocks in spot A vanish / come back" keeps what was there; a block never comes back on top of him. Flying to a spot does not count as "getting to" it.
- **A counter** `b.x.nums[]` = `{ id, name }`, four at most, shown at the top right.
- **The goal** `b.x.goal` = `{ k, s }`: flag (no entry), candles, foes, boss, clock, alive. Only flag and clock use the flag; with the others it is not drawn and does not win. Clock: too late means the level starts again. Alive: a lost life starts the time again.
- **The story** `b.x.scene` = `{ a, z }`, six lines each, before the level and after the win, in the game's own talk box. While he builds, the first scene is told once until he changes it.
- **Early:** all goals, the story, spots, and a starter set (5 WHEN, 2 IF, 6 DO). The rest opens with four castles or Christmas cases, any mix (key `allrules`).
- The boss robot plays without rules. `▶ Play` says so when a goal can't work or a rule has no spot. Lessons: rules, goal, story.

## His own worlds, and sharing (`builder/worlds.js`, `window.KV_WORLDS`)
Builder, third tab: 🗺️ My worlds (open from the first day).
- **A world** `progress.myWorlds[]` = `{ id, name, look, lv: [{ b, at }], castle, secret, done, found, won, pos }`, ten at most. `b` is a level's id, `at` a square of the 12 × 6 map (upright the map is turned on its side). Up to 10 levels, a castle (only a level with a boss in it) and a secret level, found by getting every candle in the level it hangs on. `norm()` mends anything; a deleted level just leaves the map.
- **Playing** passes `{ world: id }` to `playCustom`; `customGoal` hands the win to `BE.worlds.won`. The pause menu goes back to his map.
- **Sharing:** only what is beaten the way it is now (`b.won === mineSig(b)`); in a world, every level. A level is `KL1.<data>.<check>`, a world `KW1...` (the packing of "Move my save"). The QR picture and the link are the game's address with `#k=<code>`: a browser never sends the part after `#`, so no level goes to any server. Links over 1500 letters get no picture, only the code.
- **Opening one:** `read()` checks the code, unzips at most 3 MB, keeps known fields only, strips `<>&"'` from every word, and runs `bNorm`. Nothing is saved until he presses Keep it. The 50 levels stay the most. Locked pieces play fine in a level from somebody.
- The picture was read back from screenshots by a separate QR reader (jsQR). **UNVERIFIED:** a real phone's camera.

## His own Brawl stages and Kart tracks (`builder/party.js`, `window.KV_PARTY`)
Builder, fourth tab: 🥊 Brawl + Kart (open from the first day; the looks open with the story's own arenas and tracks). Twelve of each at most.
- **What is saved** and how it is cleaned: `arenaNorm` / `trackNorm` in `index.html`, block "HIS OWN BRAWL STAGES AND KART TRACKS". That part is in
  `index.html` because Family Brawl and Family Kart use his stages without opening the Builder. One of his is known by its id (`'a…'`, `'t…'`) where a story one has a number: `arenaOf`, `trackOf`.
- **A stage** `progress.myArenas[]` = `{ id, name, theme, f, t }`: the floor always exists (9 to 25 wide, always in the middle), `t` = blocks (up to 5 high), shelves and springs (up to 8). Everybody starts over the floor (`spots`).
- **A track** `progress.myTracks[]` = `{ id, name, theme, w, size, pts, ramp, boost, ice, mov }`: he draws a loop; `fixLoop()` closes it, smooths it, sizes it and pushes parts apart. `faults()` is the judge (too close, too sharp, too short, too long; a crossing is fine). Nothing is saved that fails it, so every saved track can be driven.
- **Playing:** `partyPlay(id)`; `partyFrom` remembers that he came from the Builder, so Leave goes back there. His row stands above the story's on both pick screens, **not in an online room** (the other phones don't have it).
- **Sharing:** `KB1.` a stage, `KT1.` a track, through `worlds.js`; first one fight or one race to the end on it (`ok === partySig(o)`). A track from outside must pass `faults()`.
- Lessons: the first stage and the first track are the lesson (the 🎓 line on the picture); 🎓 Show me brings it back. Tests: `builder-party.spec.ts`.

- **Hills:** `up: [[where, 1 to 3]]` on a track (at most 8); `kartHills()` / `kartHillAt()` in `index.html` make the ground out of them, for the race and for the picture. The start stays flat.
- **Style:** `old: 1` on a stage or a track is the original Kinan vs Mom look; without it the paper look, where the device can (`partyOld()` in `paperNow`).

### How they look (2026-12-25)
🎨 Look and 🌳 Things in the same editor. Only what he chose is saved, so an older stage or track stays just as it was (`partyLook`, `arenaNorm`, `trackNorm`).
- **Both:** `sky` (morning, day, sunset, night), `air` (snow, rain, leaves, sparkles, confetti, bubbles), `d` the things he put down (22 kinds, `PARTY_THINGS`; the numbers are in saves and codes, so **only add at the end**). Tap a thing again: bigger, small, gone.
- **A track:** `wl` another world's wall, `rc` road colour (`PARTY_ROADS`), `laps` 1 to 5, `own` (only his things beside the road), any traffic. A thing on the road is not there (`beside` in party.js and `kartDecor` make the same sum); one inside the wall can be bumped into, so it counts for "race it once before you share it".
- **A stage:** `tl` another world's blocks, `moon` gravity 0.62. Things on a stage are scenery behind the fighters and stand on what is under them.
- 🎲 Surprise picks a look and things, never the road or the shelves. Walls, blocks and places open with the story; the rest is open from the first day. Undo is on every page.

## Keep my things (`builder/keep.js`, `window.KV_KEEP`)
💾 at the top of the Builder. Everything he made in one text file (or one code, `KA1.<data>.<check>`), and back on any device, with no account and no server.
- **It only adds.** What is there already (the same level by `mineSig`, the same stage or track by `partySig`) does not come twice; nothing is replaced or deleted. A name that is taken gets a number. Worlds find their levels again. (Settings, Move my save is the other one: it replaces the whole save.)
- The red number: how many things are in no file yet (`progress.bKeep`). Everything out of a file goes through the same cleaning as a code from a stranger. No room, broken or cut off: said in plain words.
- On a phone the file goes to the share sheet (Files, Messages); on a computer it is a download. Tests: `builder-keep.spec.ts`. **UNVERIFIED:** a real phone's share sheet.

## The how-to films (`builder/films.js`, `window.KV_FILMS`)
Builder, fifth tab: 🎬 How-to films; and 🎬 beside 🎓 Show me on a piece. **Nothing is recorded:** the real Builder works by itself, a hand taps and drags, words explain. So a film needs no download, works offline, and shows the Builder as it is now.
- **Every lesson is a film.** The steps of `LESSONS` say where to tap (`mark`, `drag`, `hl`, `in`, `cells`); `lessonAct()` does just that and `done()` proves it. A new lesson: put its id on a shelf in `SHELF`.
- **Films that are no lesson** (first level, race track, brawl stage, a world, keeping his things): `OWN`, steps with `tap`, `look`, `cells`, `at`, `loop`, `road`, `node`.
- A film brings the view it needs (Easy or Power, `b.view`); his own (`progress.bPower`) is not touched.
- They build in a throw-away level, stage or track (`temp`, `PT.film()`, `WD.film()`). Only `progress.bFilm` (which ones he watched) is saved.
- `builder-films.spec.ts` plays every film fast and fails when one step did not really happen, or when anything of his changed.

## The paper look of Family Kart and Family Brawl (`fx/paper.js`, `paper-worlds.js`, `paper-brawl.js`, `paper-rides.js`)
Medium and High draw both games as a small world of cut paper and card in 3D (three.js, the copy the map uses). The files load when one of the two menus opens.
- **It only draws.** Races and fights are the same code as before. The 3D canvas lies under the game's, the scores are on a sharp one above it (`X.hud()`).
- `paperFor(kart or smash)` in `index.html` decides for one race or fight; a race that began in one look goes on in it. Every way in is wrapped in `safe()`: an error or a lost 3D context means the old look, never a black picture. `__k11.kart.paper()` says what is on and why not (`why`).
- **The family comes first** (after Shad's grades, 2026-12-25: racing 3 to 6, brawl 4 to 7). In a race the drivers are their own pictures cut out of card (`driver()`, `SEAT`): always turned to the camera, back or face, and they flip over between. No white line round scenery, no blur behind the race, a ride between you and the camera is not drawn. The pets, Annie and the grandmothers cheer (`crowdPics`). In a fight everybody is drawn 1.28 times as big as he is (`BIG`; hits are not changed) and the camera goes closer.
- **Rides, road, roadside:** `fx/paper-rides.js` (`MAKE` the five card models, `roadTex`, `roadside`: flags, arrow boards, little things). The game's own block models and painted road are only for the old look.
- **The brawl's own eye:** `smashEye()` in `index.html` moves only the picture closer to this screen's fighter (tall screens, rising stages). `smash.cam` stays the camera of the rules: on a rising stage it says where the bottom is, so never draw by changing it. The family sits on steps beside the stage, above a phone's buttons.
- **Hills** are made in the shaders: `kHill` lifts every vertex by the height of the ground under it (basic, lambert, phong, standard, depth and sprite are patched once in `fx/paper.js`). `setHills(H)` fills it, `stop()` clears it, so nothing else that uses the same three.js is moved. Only `earthGeo` has extra points, or a hill would have corners.
- **How it drives and hits** (2026-12-25, in `index.html`, so the same in both looks): quick start, three drift levels, slopes, wind shadow then SLINGSHOT, knocks by weight (`kartCollide`), walls by angle. Brawl: launches in an arc you can bend, fast fall, bounces off walls and floor, pull-up at the edge (`smashLedge`). Tests: `party-physics.spec.ts`.
- **A slow device** (`pace()`): fewer pixels a step at a time; then, on Auto, without the light effects of High; then the old look, for these two games only, tried again after a week (`kinan-paper-top`). Low, or no WebGL 2, is the old look from the start.
- A test browser gets the old look unless localStorage `kinan-paper-test` is 1. Tests: `paper-look.spec.ts`.
- **UNVERIFIED:** speed on a real phone. Measured here is only the processor's part, which is about the same as the old look's.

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
2. Boss maker, the "Can I beat it?" robot, the weight meter. **Built.**
3. Power view: enemy maker, power-up maker, pixel paint, gravity, bounce, ice, wind. **Built.**
4. Rules (WHEN / IF / DO), level goals, a scene before and after. **Built.**
5. Worlds and sharing (code or QR, nothing online). **Built.**
6. Family Brawl stages, then Family Kart tracks. **Built.**
7. Family Kart and Family Brawl in paper 3D; sky, weather, walls, roads and things in their editor. **Built.**
