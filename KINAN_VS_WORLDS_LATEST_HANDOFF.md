# KINAN VS. WORLDS — LATEST HANDOFF
*Updated by whoever commits last. (Engine engineer — the cutscenes and the menu, 2026-10-28: the C2 commit carries this file.)*


## 2026-12-25: Family Kart and Family Brawl in paper 3D (branch only, NOT live)
Medium and High effects draw both games as cut paper in 3D: `fx/paper*.js`; Low and old devices keep the old look. His own stages and tracks can have an hour, weather, walls, road colours, laps and things: `builder/party.js`. Read `docs/BUILDER.md`.

## 🧱 THE BIG EDITOR, STEP 6 (2026-12-25, same branch, NOT live)
His own Family Brawl stages and Family Kart tracks he draws with a finger: `builder/party.js`, `docs/BUILDER.md`. All six steps are built.

## 🧱 THE BIG EDITOR, STEP 5 (2026-12-25, same branch, NOT live; comes out with the New Year's Eve expansion)
His own worlds (a map, a castle, a secret level) and sharing by code, QR picture or link: `builder/worlds.js`, `docs/BUILDER.md`. Step 6 is above.

## 🧱 THE BIG EDITOR, STEP 4 (2026-12-25, same branch, NOT live; comes out with the New Year's Eve expansion)
Rules (WHEN / IF / DO), spots, counters, six goals, a scene before and after, three lessons: `builder/rules.js`, `docs/BUILDER.md`. Step 5 is above.

## 🧱 THE BIG EDITOR, STEP 3 (2026-12-25, same branch, NOT live; comes out with the New Year's Eve expansion)
The Power view (tap anything, its card opens), the enemy maker, the power-up maker, the pixel paint, the World panel, five lessons: `builder/makers.js`, `docs/BUILDER.md`. Step 4 is above.

## 🧱 THE BIG EDITOR, STEP 2 (2026-12-24, same branch, NOT live)
The boss maker, the 🤖 robot that tries his boss, the ⚖ weight meter and two lessons: `builder/boss.js`, `docs/BUILDER.md`. Next: step 3, the Power view.

## 🧱 THE BIG EDITOR, STEP 1 (2026-12-24, branch `claude/charming-davinci-nsjmwy`, NOT live)
Read **`docs/BUILDER.md`**. The Builder moved to `builder/builder.js`; new levels use the story's engine and 20 new pieces with a lesson each; old levels keep the old engine. Effects are Auto / Low / Medium / High (`fx/high.js`). Phones with no pointer events get a message. **UNVERIFIED:** any real old phone, and High on a real new one.

## 🧗 SEASON 2 PLAN (2026-11-10)
Shad wants the game to go up and down, not only left to right. Read **`docs/SEASON-2-PLAN.md`** first: 32 answered questions and the build order (Phase A: taller levels, up/down camera, ladders, pipes, chutes, secret rooms, better feel, in Worlds 1-11 too; Phase B after World 11: wall jump, ledge grab, climbing, swimming, puzzles, new worlds). Small steps, one per session. Also shipped: **Jump to a level** (Menu and the map's JUMP button, `jump-to-level.spec.ts`).
## 🎬 CUTSCENES · ONE MENU · NO CODES · KO-FI (2026-10-28, engine engineer)
Two commits on `feature/worlds-6-10` (nothing pushed, `main` untouched), each after a full gate (counts in the commit messages). Read `docs/OVERWORLD-MAP.md` §1 first.
- **C1 — the cutscenes** (index.html block "CUTSCENES", `fly()` in `map/engine.js`). **The opening**: the first PLAY of a new save (no map spot, nothing beaten, `introSeen` false) plays Kinan's bedroom on one 432×240 canvas — he wakes up, Shad's DO-NOT-OPEN present plays its gift card ("Don't open this until I get there!"), one little peek, Glitchy bursts out, zips round the room past Mom ("Kinan, NO!") and out of the window — then the real World 1 map: the camera follows Glitchy stop to stop, past the castle and off the edge, and comes back to Kinan on World 1, stop 1 (~46 s). Skippable at once (a tap, any key, SKIP); once per save; "Watch the intro" replays it without moving the saved spot. Four new lines in the voice script's World 1 "Opening cutscene" moment (`w01_kinan_19`, `w01_shad_05` (Brian 0/-4 Hz), `w01_mom_12`, `w01_kinan_20`), made with `build_lines.py`; the rest reuse World 1 intro/exit lines and `gen_kinan_24`. `tools/story-lines.mjs` now writes `cutscene` and `escape` (Worlds 6-9 exit lines); all precached. **The escape**: back on the map after a castle win (once per world, Worlds 1-10; World 11 keeps its 2D→3D change) Glitchy pops out at the castle, runs off the edge into the next world (over the seam, through road trips, into unbuilt worlds), hops its first stops and vanishes toward its castle; Kinan stays at the castle; the world's exit lines play. **World 6 is not in this build** (Shad): `OW_RELEASED = 5` — the road out of the 5-castle has a "WORLD 6 COMING SOON!" sign with Glitchy waving, and Kinan can't walk past it, whether or not `levels/w06/` files exist. Raise `OW_RELEASED` when World 6 is complete. Tests: `c1-cutscenes.spec.ts`.
- **C2 — one ☰ MENU, no codes, Ko-fi** (block "THE MENU"). One gold ☰ MENU button in the header's corner on every screen; the panel: Resume · World map · Pets · Shop · Settings · How to play · Watch the intro · More games (Family Brawl, Family Kart, Builder, Classic stages) · Title screen (+ Restart / Reset kart in a game). In a level it IS the pause; Shop / How to play / Pets / the intro come back to the paused level. Settings: sound switch, music / effects / voice volumes, captions, device voice, Auto-run, effects, vibration, fullscreen (in a game), Install the app, **Support future worlds** (`KOFI_URL = 'https://ko-fi.com/albertancoder'`, new tab, never during play) and credits. Gone: the header's pause / sound / audio / install buttons, the map's bottom row, the title's mode and tool rows, the play screen's footer line. The title: PLAY / CONTINUE, Start over, Menu. **Reward codes removed** everywhere (hashes, code screens, buttons, texts, the save field): every world opens by playing; the old code tests were rewritten to prove the unlock order comes from play alone. Tests: `c2-menu.spec.ts` + ~25 specs moved to the menu (same assertions).
- **Decisions made for Shad:** the cutscene is set in the bedroom (the bible's "garage" line `w01_kinan_01` is marked heard so the map intro goes on with Shad on the console and Mom's room rule); Glitchy looks like World 11's map Glitchy (purple, magenta top, cyan band, one eye); the party modes and Classic stages live under the menu's "More games"; the Ko-fi button and credit line are hidden in a level; Start over is a new save, so the opening plays again; the menu button in a sideways phone's slim top bar is 30 px tall (its tap area reaches 8 px further).
- **UNVERIFIED:** how it looks and sounds on a real iPhone / Android tablet (Playwright viewports only); the voice clips through iOS Safari; whether an 11-year-old likes the pace (~46 s, skippable).

## 🛠️ QA FIX PASS — WORLDS 1–5 READY TO GO LIVE (2026-10-28, fixer)
The QA playtest of Worlds 1–5 (evidence: `%USERPROFILE%\kvm-qa-work\`) found no blockers; its bugs are fixed on `feature/worlds-6-10` (nothing pushed, `main` untouched), one commit per group, each after a full green gate (`cd app && npm run check`, one suite at a time):
- **Fonts:** Pixelify Sans + Nunito load from `fonts/` (the embedded data: URL was broken over two lines → monospace everywhere). The **Jacquard 24** display face is still the old broken embedded copy (broken since the first commit): titles show Pixelify Sans. Making Jacquard load would change every title's look — Shad's call. `qa1-fonts.spec.ts`.
- **Privacy + trademarks:** no family street names in code/data (w04 Shad's-place street + its road and highway route, w01 the street by Kinan's house + the school route, w12 the roads round Kinan's 3D house) — reworded "a city road" / "the south-east edge of the city"; SHAD'S PLACE kept; World 4's sign reads CALGARY / TO WORLD 5. the toy-brick brand word gone from everything on screen, docs and READMEs (Brick City, Brick Mega-Mech, the Great Brick Bin, Bricktown Loop — same length on purpose: the kart track seeds its look from the name's length); GALAXYLAND → THEME PARK. Left on purpose: `audio/vo2/gen_log.json` (the record of what the TTS was asked to say), and five classic-stage clips still SAY the brand word (`kinan_001`, `narrator_015/016`, `megamech_001`, `kinan_016`) — re-record or drop. `qa-privacy-trademarks.test.ts` guards the shipped files. **Before any push:** the old street names are still in this branch's unpushed history (from `0bbb2a0` on); a plain push publishes them — squash or filter the history first (Shad's call).
- **Pets:** a level file can hold `pet: { id, col, row }` (LEVEL-AUTHORING §4.4, registry-checked): a glowing crate under a gold arrow on the main path, "MEOW?/WOOF?" within 7 tiles; walking in rescues the pet into the collection and the Pets screen, and Kinan's joins-the-team line plays then (no longer at LEVEL CLEAR). **Nothing is auto-equipped** — Kinan picks on the Pets screen, because **Ginger's higher jump (x1.1) carries further than 2-fort, 2-secret, 3-4, 3-5 and 4-1 were built for** (auto() stops clearing them with her along). Ginger 1-1 c16 · Chikastino 1-5 c25 · Vader 2-4 c199 · Hunter 3-3 c209 (mouth of the crawl space under the back porch) · Duchess 4-castle c54 · Tuxedo 5-fort c180. `qa3-pets.spec.ts`, `qa-pets.test.ts`.
- **Map + texts:** a secret exit says **SECRET LEVEL FOUND!** and its stop sparkles (all five); How to play rewritten for today's rules; the title counts golden candles; **Start over** asks on its own screen first; the top bar says WORLD 1 CASTLE / FORT / SECRET. The title stays "Kinan vs. Mom". `qa4-map-texts.spec.ts`.
- **Camera + layout:** authored levels may rise above row 0 only while Kinan (or his predicted apex) comes within 24 px of the top (jump numbers untouched); sideways phones put the map tools in a slim column beside PLAY (750×342: 474×260 picture, was 361×201); screens ≥1400×820 grow past 880 px (1920×1080: level 1584×880). `qa5-camera.spec.ts`, `qa6-layout.spec.ts`.
- **Bosses:** 3-castle's runway cone removed; the Foreman's phase 2 drops 3 cones + 1 walking cone (was 4 + 2); Chenoa: 3 plates + 2 serving carts from phase 2, shorter rests, a second pound in phase 3; Bronco: 4/5/6 fireworks, 3 hay bales in phases 2–3, longer patterns, shorter rests. Tells all ≥ 0.6 s. Bot hits over 4 entries: Foreman 0 · Chenoa 4 · Bronco 8 (`qa7-boss-order.spec.ts`); QA-style whole level ×3: 3 · 4 · 6.
- **Not done:** QA item 9 (levels wearing borrowed looks) — next week's art pass. **UNVERIFIED:** fun/feel on a real phone or iPad; how the moved pet lines sound; the 1920 layout on a real monitor; whether a kid finds the bosses fair (bots only).

## 🎙️ VOICE + STORY + AUTO-RUN PASS (2026-10-28, engine engineer)
Shad heard "the old robotic voiceovers ... almost a different language". Fixed, and Worlds 1–5 now tell the story. Three commits on `feature/worlds-6-10` (nothing pushed, `main` untouched):
- **V1 — the story speaks:** `audio/lines/lines.js` is GENERATED by **`node tools/story-lines.mjs`** from the concept folder's voice script (`voices/lines/manifest.json` + `SCRIPT.md`, Shad's picked voices; `--check` says if it is stale). Block **"STORY LINES"** in `index.html` plays one line at a time through `VO.playFile`, with a subtitle at the bottom of the level picture (`#storyLine`) or of the map picture (`#storyLineMap`, above the stop plaque). Where: the world intro on the map the first time Kinan stands in a world (the last world's exit lines first) · every level's opener at its start (49 of 55: the forts' arenas speak their own intro; 3-8 has no line in the script) · 3-1 plays the whole Onion Lake visit once, then only Grandma's first line · joins-the-team + memory-gift lines once at that level's LEVEL CLEAR (pets: 1-1, 1-5, 2-4, 3-3, 4-castle, 5-fort; memories: 1-1, 2-secret, 3-6, 4-2, 5-7; the Edmonton grandma's kitchen: 4-2; people: 2/3/4-castle) · Robin's dad joke at a World 3-5 checkpoint (40% in where there is none: the castles) · Kinan's barks: golden candle, secret found, LEVEL CLEAR (only when nobody else talks). Never pauses play; a boss line cuts a story line short and story waits while the arena fights. Story lines are said once (`progress.storyHeard`); openers, jokes and barks every time. Grandpa (no picked voice yet) = subtitles only. Annie's Punjabi lines show their English subtitle. Robin's subtitles read **DAD** (his 3 arena lines too).
- **Classic stages** play `audio/vo2/` (Shad's picked voices, 419 clips, now committed; a stage's first line waits for `clips.json`). **No robot voice:** the device voice is a new setting `deviceVoice`, OFF by default (an old save's `narration: true` is ignored), English voices only when switched on; the new flow never calls `speechSynthesis`.
- **V2 — Auto-run** (`progress.autoRun`, ON by default everywhere): `wantRun()` — on = Kinan runs, holding SHIFT or X walks; off = the old hold-to-run (SHIFT / X / gamepad B; touch still runs). Gamepad B always runs. §1.1 numbers untouched. The switch is in the pause menu and on How to play (page 2); the keys line follows it. The classic stages keep their legacy feel (SHIFT still sprints there).
- **V3 — the QA playtest's voice items + the 3D card:** iOS: the one voice `Audio` element is made and unlocked on the first tap/key (a silent blip, or the line iOS held back) and every line reuses it. The boss clips `audio/voice/*` are precached with the story clips. Chenoa's first plate throw says "Hot plate! Hot plate! Move!" ("Order up! Bounce it back!" removed: plates can't be bounced; its clip deleted, B1/B2 clip counts 55/32). The 3D level's title card names the real level from the moment it loads (BIG BRICK's arena said KINAN'S 3D HOUSE). `sw.js` cache **v43**: **342 files, 19.2 MB** precached (story + boss clips: 225 files, 6.3 MB of it).
- **Proof:** `app/tests/e2e/v1-voice-story.spec.ts`, `v2-auto-run.spec.ts`, `v3-qa-voice-3d.spec.ts`, `app/tests/unit/story-lines.test.ts`; `overworld-phone-offline` now also wants story/boss clips in the cache. Screenshots: `app/v1-shots/`, `app/v2-shots/`.
- **Still not wired:** pet crates / memory-gift pickups in level files (the join and memory lines play at a LEVEL CLEAR instead and no pet is granted), Grandpa's voice, Worlds 6–12 story lines, the Friend Assist barks. **UNVERIFIED:** how any of it sounds (nobody listened); the iOS unlock on a real iPhone; offline clip playback on iOS Safari (it wants ranged responses from a service worker).

## 🗺️ INTEGRATION — ONE REAL GAME (2026-10-27, integration engineer)
Title → PLAY → the overworld map → a level → LEVEL CLEAR → back on the map with the next stop open → the next world.
Read **`docs/OVERWORLD-MAP.md`** first. The map engine and the twelve worlds now live in `map/` — **this repo is the
source of truth**; the concept folder is history. Commits on `feature/worlds-6-10` (nothing pushed, `main` untouched):
- **IM1 — the map in the game:** `map/engine.js` (mountable, real progress instead of the concept's demo progress) +
  `map/worlds/w01..w12, w06t, w09t`. Title PLAY (`#startBtn`) opens the map at the saved spot; a stop launches the level
  file with the same world + slot; LEVEL CLEAR returns to the map (stop beaten, next open, candles banked to the wallet);
  1-7 / 2-7 / 3-8 secret exits open their secret stop; a castle opens the seam; stops without a file are "Coming soon"
  and never block. World 3's map had 3-8 and its secret swapped against the files — fixed in the map data.
  Old saves: the new map starts fresh (candles, golden candles, pets kept). The classic stages left the main flow; an old
  save reaches them from the title's **Classic stages** button (legacy code untouched).
- **IM2 — seams and World 12:** walking off a done world crosses into the next (road trips 6.5 bus / 9.5 boat both ways;
  World 10 glitches into 11). After World 11 the 2D→3D transition plays and World 12's 3D map (`map/worlds/w12_3d.js`,
  three.js r160 vendored, models packed in `w12_models.js`) mounts with the stops coloured by the save. A World 12 stop
  opens `3d/level-12-1.html?level=…&id=…` (copied from the concept's `3d-levels/`; three.js now local, packed models first,
  no `.glb` shipped); its clear is saved (backup-first) and BACK TO THE MAP returns onto the 3D map. 12-1/12-2/12-3 are
  built; the castle opens BIG BRICK's arena until the Bessborough level exists; the rest are "Coming soon". The equipped
  pets follow in the 3D map and the 3D levels (none equipped = none).
- **IM3 — phones and offline:** the map keeps its 432:240 picture as big as the window allows with big thumb buttons
  (phone sideways: ◀ ▶ left, PLAY right; upright phone and tablet: under the picture; never over it, no scrolling).
  Pixelify Sans + Nunito are local (`fonts/`); `sw.js` cache **v40** precaches the map, World 12 (3D map + 3D levels,
  three.js, packed models) and the fonts — **102 files, 12.7 MB** — and serves the 3D level page offline (it used to cache
  every page as index.html). Big packed models / three.js / fonts are cache-first (no 7 MB refetch per visit).
- **Still not wired / next:** the Bessborough castle 3D level (the arena stands in), 12-4…12-8 + fort + secret in 3D,
  a notice on the 3D map after a 3D clear, reward codes on the new map (they still open the classic worlds), the voice
  clips in the precache. **UNVERIFIED:** fun and feel on a real iPhone / Android tablet (only Playwright viewports), iOS
  Safari's WebGL memory with the 7 MB World 12 models, real offline on an installed phone app.
- **Parallel work:** World 4 (`levels/w04/`) and World 5 (`levels/w05/`) level files and `levels/manifest.js` were being
  written by other builders while this ran; the lead commits those. They are not in these commits. The map needs no
  change for them: a registered file makes its stop "built" and the next thing to beat. These gates ran in a clean
  worktree of each commit (without those in-progress files).

## ⚔️ ENGINE PASS B2 — THE BOSSES OF WORLDS 3, 4 AND 5 (2026-10-28, engine engineer)
Worlds 1–5 now each end in a castle boss, with a fort mini-boss mid-world. One commit on `feature/worlds-6-10` (nothing pushed, `main` untouched), same rules as B1 (dumb → smarter after each hit with a banner, castles 3 phases / forts 2, every tell ≥0.6 s, no game over, Glitchy after 5 lost fights, a befriend moment, LEVEL CLEAR; a castle opens its world's exit on the map):
- **New castles:** `levels/w03/castle.js` NIGHT SHIFT AT ROBIN'S RIG (the Safety Foreman: cones on shadows, rolling pipes, the megaphone, hard hats; honorary hard hat), `levels/w04/castle.js` CHENOA'S RESTAURANT RUSH (plates, the ground pound's shockwaves, a serving cart, the rush; **Shad builds two scaffold platforms in phase 2**; a proud hug and she joins the team), `levels/w05/castle.js` THE GRANDSTAND SHOW (Bronco: fireworks on shadows, pinwheels, a stamp wave, a charge that turns and comes back; **real strategy — grab the glowing ♪ to calm him or he stays spooked and goes round again**; the "stomp" is a PAT).
- **Fort arenas:** 3-fort the Big Bull Moose (calm him: a PAT on his back while he's puffed out; the clearing's stump/branches/foes came out, area 3 72→96 cols), 4-fort the Coaster Conductor (runaway cars, his whistle shockwave, his own car stalls; area 3 72→84), 5-fort the Carnival Barker (bouncing prize balls, ring-toss rings, mini donuts; area 3 78→86; he gives the giant plush moose his lines promise).
- **Difficulty climbs (frames):** castle tells P1/P2/P3 — Principal 66/52/42 · Foreman 60/48/40 · Chenoa 56/46/38 · Bronco 54/44/38 (+ the music to fetch); stomp windows and rests shrink the same way; patterns 2/3/4 attacks from World 3 on. Forts: Goalie 72/56 · Moose 66/52 · Conductor 60/48 · Barker 56/44.
- **Engine (index.html B1 block):** 6 `ARENA_KINDS` + 39 lines (33 clips copied to `audio/voice/`, the moose and Bronco snort in subtitles); attacks `wave`, `charge2`; phase keys `throwN`, `platforms`, `calm`; legacy drawings reused (moose, bull, conductor's car; foreman/barker/Chenoa sprites); throws land on the surface under their spot; a slam can't hurt Kinan up on a shelf. The boss bot holds RUN all fight (touch auto-runs, keyboard holds SHIFT) and goes for the ♪ when nothing is falling.
- **Proof:** `app/tests/e2e/b2-boss-arenas.spec.ts` (24 tests per browser) + `arena-registry.test.ts`; B1's clip count 23→56. All 33 World 3-5 files reach LEVEL CLEAR (3-2 and 3-7 by a real-input route search: auto() can't do their switchback/over-the-trailer). Screenshots of every boss in every phase, desktop + phone: `app/b2-shots/`.
- **Still not wired:** the Foreman's caution-tape gates / safety-lock switches, bouncing Chenoa's plates back, Bronco's "safe gates", the moose sniffing Kinan on a stump. **UNVERIFIED:** fun and difficulty for an 11-year-old on a real phone/tablet (bots and screenshots only); clip playback on iOS Safari.

## ⚔️ ENGINE PASS B1 — BOSSES (2026-10-27, engine engineer)
Shad's ruling (story bible, "Game rules"): every world ends in a boss; **bosses start out dumb and get smarter each time Kinan lands a hit**. One commit on `feature/worlds-6-10` (nothing pushed, `main` untouched):
- **Boss arenas for level files** — `arena: { col, cols, boss, phases?, checkpoint? }` (`docs/LEVEL-AUTHORING.md` §4.7; contract + lint in `levels/registry.js`; engine block "B1 — BOSS ARENAS" in `index.html`). Real ground, no screens: the boss door is shut from the start, the left gate rises behind Kinan, the camera frames the whole 24-tile arena, hp pips + 🧠 per phase, a "getting smarter" banner after each stomp, the win is a **befriend moment** (hearts, a hug, kind words), then the gates fall and the goal is a few steps on (LEVEL CLEAR). Rules matched to `Kinan Map Concept/3d-levels/js/boss.js`: phase 1 simple, phase 2 feints (+ minions or a new attack), phase 3 predicts / combos; every attack has a ≥0.6 s tell ("!", floor shadows, red ring); side contact hurts only while the boss is busy; stomps land only while it is TIRED/DIZZY (gold ▼ STOMP).
- **Levels:** new `levels/w01/castle.js` (BEDTIME CASTLE, Mom, 3 phases) and `levels/w02/castle.js` (THE PRINCIPAL'S BELL TOWER, 3 phases, harder, desks to stand on); `levels/w01/fort.js` S7 is now the neighbour's arena (deck removed, cols 189→198, goal c194); `levels/w02/fort.js` round 3 ends in the goalie's arena (hurdle/defender/crossbar removed, round 3 cols 72→93, goal c88).
- **No game over in a fight:** the last heart → the arena's own checkpoint flag (3 tiles before the gate), the fight starts fresh on re-entry. **5 lost fights** → Glitchy's offer (boss wording): he pesters the boss (tells ×1.3, rests ×1.5, naps ×1.4) and gives an extra heart.
- **Voices:** 23 boss clips copied to `audio/voice/` (692 KB; ids/text from `Kinan Map Concept/voices/lines/manifest.json`), played through `VO.playFile` with a subtitle line at the bottom of the picture. The goalie and the neighbour's wife have no recordings: subtitles only.
- **Proof:** `app/tests/e2e/b1-boss-arenas.spec.ts` (15 tests per browser: each arena loads; fair scripted runs beat all 4 bosses with 0 deaths; hit → phase; tells ≥36 f; tells shorter every phase; a new attack every phase; feints only from phase 2; Mom's phase 3 leads a walking Kinan by >40 px; red "!" and gold arrow found on the canvas; checkpoint respawn ×4; Glitchy help; 23 clips served; all 22 World 1-2 files reach LEVEL CLEAR) + `app/tests/unit/arena-registry.test.ts`. Screenshots: `%USERPROFILE%\kinan-b1-boss-shots\`.
- **Dev hooks:** `__k11.arenaInfo()`, `arenaBot(n)` (plays a fight through the real input state, reading only visible tells), `auto()` now fights bosses too, `arenaSetHp`, `freeze(on)`, `arenaLines()`, `arenaKinds()`.
- **Still not wired:** bosses for Worlds 3-11, the Principal's hall-pass switches, a self-building bridge on the win, golden candles for bosses, precaching the voice clips for first-launch offline play, boss progress saves (authored levels still never save). **UNVERIFIED:** fun, difficulty for an 11-year-old and the feel on a real phone/tablet (only bots and screenshots so far); the clips' playback on iOS Safari.

## ⚡ ENGINE PASS A — RULES AND PETS (2026-10-27, engine engineer; supersedes the M4b section below where they differ)
Shad's "Game rules" (story bible) built into the 2D game, five commits on `feature/worlds-6-10` (nothing pushed, `main` untouched):
- **M1** candles, not coins (canvas candle art, candle HUD icon, golden-candle HUD slot) · the `gold` block pays + saves `progress.goldenCandles[levelId]` · secret prizes paid · 1-7's painting-room secret exit saves `progress.unlockedLevels ['1-secret']` + SECRET EXIT FOUND.
- **M2** Ginger (was Garfield; old saves migrate on load) · one automatic power per pet (Ginger jumps x1.1 higher and 2D has no double jump · Chikastino barks to stun · Vader finds secrets + pulls candles · Hunter saves the last heart once per level · Duchess heals a heart every 12 s while one is missing · Tuxedo halves knockback) · the simple 🐾 Pets screen (picture, name, one power line).
- **M3** no lives, no game over in authored levels: the last heart → last checkpoint (or the start), full hearts, candles kept, a banner, no box · 5 deaths in one spot → Glitchy's yes/no offer (yes = he flies the route, a safe platform fills the gap, nearby foes poof).
- **M4** bricks break on a head bump (`toyBricks: true` keeps 1-4 Brick City's solid) · hidden gift blocks (`hidden` secret + `glint240`) invisible until bumped or walked into, glint every 4 s · LEVEL-AUTHORING updated.
- **M5** phones/tablets: in a story level the buttons never cover the picture (phone sideways: side gutters; tablet sideways: a row under the picture; portrait keeps the rotate gate) · the how-to says hold SHIFT to run · `sw.js` cache v35.
- Proof: `app/tests/e2e/engine-pass-a.spec.ts` (builder-owned). Screenshots: `%USERPROFILE%\kinan-pass-a-shots\`.
- **Still not wired:** walk-through fake walls, the map that reads `unlockedLevels`, bosses/arenas, the World 11 cutscene, the title change, per-world art. **UNVERIFIED:** fun/feel on a real iPhone and Android tablet; the Glitchy helper on every World 1 gap (tested on 1-5's gap 5).

## ⚡ WHERE WE ARE — 2026-10-27 (supersedes the M3 section below)
**NEW DIRECTION (Executive Producer, 2026-10-27 — Contract §9 ruling):** 12 worlds (1 Saskatoon home · 2 School · 3 Robin's oilfield · 4 Edmonton · 5 Calgary Stampede · 6 Drumheller · 7 Vancouver · 8 Toronto · 9 Montreal · 10 Niagara Falls · 11 Inside the Console · 12 = 3D Saskatoon, separate three.js build), **11 levels per world** (8 + fort + secret + castle), an **SMW overworld map between levels** (levels start from and return to the map).

**Commits (branch `feature/worlds-6-10`, nothing pushed, `main`/`origin/main` untouched):**
- **`1904200` M4** — the Wild Yard authored + §4.1 seam engine, gated and fixed: (a) **pit-lip pillar bug** (the column after every pit was an 11-tile wall → 1-1 was unfinishable past gap 3; fixed, 2 regression tests); (b) **why 11 legacy specs had `click({ force: true })`**: nine decorative `body` radial-gradients starved WebKit to ~8-9.5 fps in a stage (≈22.5 without), so `#dialog` never became "stable" — gradients removed, force edits NOT kept (specs pass as committed); (c) legacy-friends P14 kept + lock re-asserted. Also carries ~40 never-committed "round-2" playtest fixes from the same working tree (gate-verified only, not individually reviewed/played).
- **M4b (this commit) — levels as files:** `levels/registry.js` (data contract + design-rule lint + loader) · `levels/manifest.js` (GENERATED by `node tools/levels-manifest.mjs` / `npm run levels`) · one file per level — the Wild Yard moved to **`levels/w01/l05.js` = 1-5 THE FRONT YARD** (picket arch = the goal) · `index.html` `buildLevel()` / `playLevel()` (in-level multi-area seams kept; the 1-1→1-2 chain + `AREA_1_2` stub removed) · goal = non-blocking **LEVEL CLEAR** + 2 s victory lap → back to the title (map stub) · dev URL **`index.html?devtools=1&level=1-5`** · dev hooks `playLevel(idOrDraft)`, `levelInfo()`, `levels()`, `levelProblems()`, `auto(n,{run})` · authored levels never write a CONTINUE spot (saves safe) · `sw.js` cache **v33** precaches registry + manifest + every level · `levels/_template.js` + **`docs/LEVEL-AUTHORING.md`** · Contract §9 ruling · Sprint Plan status/next.

**Gate evidence (AUTOMATED; RAM-limited machine → one suite at a time, e2e one project per run, 2 workers):**
- M4 (`1904200`): typecheck clean · **144/144** units · desktop-chromium 138/4 skipped · touch-tablet 138/4 · firefox 138/4 · webkit 138/4 = **552 passed / 16 skipped / 0 failed**.
- M4b: typecheck clean · **161/161** units (+17 `levels-registry.test.ts`) · 145/4 on each of the 4 projects = **580 passed / 16 skipped / 0 failed** (+7 `levels-registry.spec.ts`, slice1-seam adapted to 1-5 + an in-level seam test).
- UNVERIFIED: play-feel/fun of 1-5 (no human has played it), the LEVEL CLEAR look, real-device (iPad) frame rate after the gradient removal, the round-2 fixes by hand.

## ⏭ EXACT NEXT ACTION
**Level agents build World 1 in `levels/w01/`** — the 10 remaining levels (1-1 Kinan's Bedroom · 1-2 The Living Room · 1-3 The Kitchen · 1-4 Brick City (Basement) · FORT Fence-Line Feud · 1-6 Bunny Photo Studio · 1-7 Chenoa's Art Room · SECRET The Weir and the Pelicans · 1-8 Broadway Avenue Dinner · CASTLE Bedtime Castle), **one agent per level file**, following `docs/LEVEL-AUTHORING.md` (copy `levels/_template.js`, run `node tools/levels-manifest.mjs`, test with `?devtools=1&level=<id>` + `npm run test:unit`, full gate one at a time). They touch only their own files + the regenerated manifest. Then: Builder — map integration (concept `Desktop\Kinan Map Concept\worlds.html`), progress saves for authored levels, castle arena hook (ER-3), ER-6 secrets/golden candle. Worlds 2–11 in `levels/wNN/` once World 1's format is proven.

## WHERE WE WERE — M3 closeout (2026-10-26)
**M1 FEEL CORE + M2a TERRAIN CORE + M3 CAMERA CORE + the SMW-OVERWORLD MAP PASS are DONE.** Latest full gate GREEN in one exclusive run: typecheck clean · 144/144 units · 528 passed / 16 skipped / 0 failed browser tests (544 tests × 4 browsers).** Latest commits: `4ec0554` (M3 camera), `d2f5268`+`9d0bb2e` (SMW map + cache v31), `66f2145` (M2a slopes), `16c0411`+`b290193` (M1 feel).**

**What landed:**
- **M1 (`b290193` + `16c0411`):** the Contract §1.1 movement spec (FEEL/LEGACY_FEEL dual tuning — legacy byte-frozen), §1.2 squash & stretch, §1.3 hit feedback, the §1.4 F1 buffer fix for the new game, `feelProbe`, dev `__k11.step()` frame stepper, TE-1's full feel-pin net repaired frame-exact.
- **M2a (`66f2145`):** height-mask slope tiles (2:1/1:1 up/down, IDs 10-13), §2.2 snap (2 px, jitter = 0), walkable lips + slope-climb governance, §2.1 #3 speed halving, §5.1 slope shading, dev `paint()`.
- **SMW overworld pass (`9d0bb2e`, producer ruling = Contract §9):** cliff "cake-layer" bands, dotted trails, SMW node dots (yellow/red/gray), boss castle as node with state flag, level-name plaques, rounded canopies. **VISUAL = UNVERIFIED until the Producer's in-person review.**
- **M3 (`4ec0554`):** the Contract §3 camera for the new game — deadzone 48×40 + lead clamp(vx·8, ±24) eased 0.10, X glide 0.14 (never snaps), Y up 0.10 / down 0.06 + 12 px landing lead, apex-lead, boss-gate clamps with NEVER-CLAMP-ON-FUN wall-slow ×0.5. Verified by `slice1-camera.spec.ts`: an independent §3 model chained over frame-exact samples — the engine reproduces it on every frame (walk/jump/apex-lead/fight). Legacy camera (K20-K22) byte-frozen. **Architect note: the §3 row "camX delta < 1.5 px" is impossible for a tracking camera — flagged; pinned as 0 px breathing + ≤4 px tracking transient.**
- **Coordination postmortem (why the terminals "didn't talk"):** TECH-001 = concurrent gates on port 4174; blind-written pins; `place()` dev-hook races; wall-clock/rAF timing assumptions (all fixed — measurements are frame-exact via `step()`, recorders floor at 42 frames, the model mirrors the hit-stop freeze). **Rules: ONE gate/commit window at a time; one code editor at a time.**

| Doc | Status |
|---|---|
| `docs/GAME-DESIGN-CONTRACT.md` | ✅ §1.1, §2.1-2.2, §3 IMPLEMENTED + pinned; §9 Producer rulings live (SMW map). |
| `docs/SPRINT-PLAN.md` | ✅ Slice 1 = M1–M6. M1 ✅ M2a ✅ M3 ✅ — **M4 is next.** |
| `docs/WORLD1-LEVEL-DESIGN.md` | ✅ rev 2 — `AREA_1_1` ready-to-wire. |

## WHAT'S NEXT (run order)
1. **Builder → Level Designer — M4: wire `AREA_1_1`** via the ER-1 authored-terrain hook + seam engine (zero screens). Feel + terrain + camera are all built and pinned — the engine is ready for real content. Slopes make the §2.3 hill motifs buildable; ER-2 ✅ done.
2. **M5:** 1-2 + 1-3 + MOM arena (ER-3 gates/bridge — make the arena WIDER than one screen so the §3 wall-slow becomes measurable) + World 2 entry.
3. **M6:** art & story re-home (§5 palette, bubbles, VO) + M2b leftovers (§5.1 flat auto-tile, ER-6 glint/fade).
4. **👑 Slice 1 demo gate:** Title → PLAY → 1-1 → 1-2 → 1-3 → Mom fight → walking into World 2. "Would I play this game?"

**What landed:**
- **M1 (`b290193` + `16c0411`):** the Contract §1.1 locked movement spec (FEEL/LEGACY_FEEL dual tuning — legacy stages + party modes byte-frozen), variable jump + JUMP_CUT, coyote 8f / buffer 8f with the §1.4 F1 fix for the new game (buffer checked AFTER moveY, decremented AFTER the check), §1.2 squash & stretch, §1.3 hit feedback, `feelProbe`, dev `__k11.step(n, hold)` frame stepper, and TE-1's full feel-pin net repaired to frame-exact green (the §1.4 checklist is complete — the F1 tripwire promoted to `it`).
- **M2a (`66f2145`):** height-mask slope tiles (ER-2) — engine IDs 10-13 (2:1 up/down, 1:1 up/down), linear masks continuing across runs, snap at the feet X with the 2 px tolerance + 3.5 px downhill follow (jitter = 0, per-face monotonic), walkable ≤4 px lips in moveX (a K19 one-tile step still blocks — source pins verified unchanged), uphill-on-slope mask governance (fixes the slope→flat-top seam), §2.1 #3 speed halving on 1:1 + slope speed caps, §5.1 slope shading (3-tone + rim + dither), dev `paint()` hook. Verified by `slice1-terrain.spec.ts` (frame-exact, walks all five §2.3 hill motifs against an independent §2.2 model: 6/6 on webkit + desktop).
- **Coordination postmortem (why the terminals "didn't talk" — read before spawning any new terminal):** TECH-001 = concurrent gate runs on port 4174 + shared `test-results/`; TE-1's pins were written blind (3 model bugs + wall-clock races — all repaired to frame-exact `step()` measurement); `place()` had two dev-hook races (phantom onGround, camX formula missing `P.w/2`) — both fixed; stale premises retargeted with evidence (boss threshold `x > (arenaX+3)*T` makes the far-right edge unreachable; ceiling overhangs sit 2 air-rows up; legacy moveX has a 1px penetration blind spot — characterized honestly). **Rules in force: exactly ONE gate/commit window at a time; one terminal edits code at a time.**

| Doc | Status |
|---|---|
| `docs/GAME-DESIGN-CONTRACT.md` | ✅ APPROVED v1 — Feel (§1.1) IMPLEMENTED + pinned; slopes (§2.1 #2/#3, §2.2) IMPLEMENTED + pinned. |
| `docs/LEVEL-PLAYBOOK.md` | ✅ v1 — 3-act rules + World 1 paper designs (1-1, 1-2, 1-3) + secret ledger. |
| `docs/SPRINT-PLAN.md` | ✅ v1 — Slice 1 = M1–M6 then the 👑 Producer gate. M1 DONE, M2 core DONE. |
| `docs/WORLD1-LEVEL-DESIGN.md` | ✅ rev 2 — M4 content ready-to-wire (`AREA_1_1`, all rows machine-verified). |
| `docs/TEST-PLAN-FEEL-PHYSICS.md` | ✅ landed — §1.4 rows all green; terrain/camera model pins green. |

## WHAT'S NEXT (run order)
1. **Builder — M3: Camera core** (§3: deadzone 48×40 + lead clamp(vx·8, ±24) eased 0.10 + smoothed X/Y follow + apex-lead + NEVER-CLAMP-ON-FUN + 3-layer parallax). The §3 model tests in `app/tests/unit/legacy-feel-camera.test.ts` are the acceptance — they pin the target math the engine must reproduce (the current camera is the legacy 42% follow).
2. **M2b (fold into M6 art pass or do with M4):** §5.1 auto-tile ground upgrade for flat tiles, ER-6 secret-block glint (1f/240f) + pipe diegetic fade (≤12f), and any §2.1 inventory gaps M4's 1-1 actually needs (spikes/bridge/ladder — check the level design first). Slope auto-tile shading is DONE in M2a.
3. **Builder idle → Level Designer — M4:** wire `AREA_1_1` via the ER-1 authored-terrain hook + seam engine (zero screens). The slope system makes the §2.3 hill motifs buildable now. Then **M5** 1-2 + 1-3 + MOM arena (ER-3) + World 2 entry, **M6** art & story re-home (§5 palette, bubbles, VO).
4. **👑 Slice 1 demo gate:** Title → PLAY → 1-1 → 1-2 → 1-3 → Mom fight → walking into World 2, zero screens. The Executive Producer answers "Would I play this game?"

## RULES REMINDER (golden)
- One terminal edits code at a time · one milestone = one commit after `cd app && npm run check` is green.
- NEVER deploy / push `main` without the Executive Producer. NEVER weaken a test.
- The feel table (Contract §1.1) is LOCKED — change levels, not numbers.

## ARCHITECT REVIEW — mid-Slice-1 (2026-10-26, read-only pass over all parallel work)
**Verdicts (brutal honesty):**
- **Builder (M1, in flight): ✅ direction correct.** `FEEL` object matches Contract §1.1 constant-for-constant;
  `LEGACY_FEEL` freeze + `feel()` switch is the RIGHT way to keep §6 legacy stages/party modes and every
  legacy suite intact. Judge complete at M1 acceptance only.
- **TE-1 (pins/arc/terrain + plan): ✅ characterization suite strong.** REQUIRED before M1 acceptance: the
  🟡 target rows become ✅ — pin the `FEEL` object constants AND the §1.4 derived targets (apex 4.3 tiles
  ±0.25, tap/hold ratio ≤ 0.5, coyote 8-fire/9-no, buffer 8-fire/10-no). The contract is APPROVED — targets
  no longer "await" anything. Slope semantics answer (§2.2 normative): height-mask tiles, linear floor Y at

## LEVEL DESIGN — M4 CONTENT READY (Level Designer, 2026-10-26 — this milestone)
- **Committed with this milestone (docs only):** `docs/WORLD1-LEVEL-DESIGN.md` (Revision 2, aligned to the Playbook) + `docs/BUG-BOARD.md` (ENGINE REQUESTS ER-1..ER-10 for the Builder).
- **What is ready:** 1-1 "The Wild Yard" fully authored per `LEVEL-PLAYBOOK.md` §4.1 + the §4.4 secret ledger (Secret-1 arc ledge over gap-4 · Secret-2 GOLDEN CANDLE in the terrace fake wall · Secret-3 spring-chain ledge) — 6 screens (27×15 each, rows machine-verified), normative height arrays, entity/secret/checkpoint tables, ready-to-wire `AREA_1_1` data, bubble storyboard with verbatim family copy. Spines + secret ledgers for 1-2 / 1-3 / the MOM arena are in the doc (M5 scope). All 11 legacy stages are mapped to new homes (nothing deleted).
- **EVIDENCE (honest):** AUTOMATED — all sketch rows verified 27 chars (0 bad); `tsc --noEmit` green (exit 0). `cd app && npm run check` observed RED at this commit **only** from Test Engineer 1's untracked in-flight file `tests/unit/legacy-feel-pins.test.ts` (11/29 failing across 3 polls over ~5 min; not part of this commit, not touched). Per the Executive Producer's explicit decision (2026-10-26), this docs-only milestone was committed with that evidence recorded. **WHOEVER COMMITS AFTER TE-1 LANDS GREEN MUST RE-RUN THE FULL `cd app && npm run check` AND RECORD THE COUNTS HERE.** e2e was not reached at commit time → UNVERIFIED for this commit. Play-feel/fun: UNVERIFIED (engine M1–M3 not built yet).
- **NEXT:** Builder runs M1–M3 (feel → terrain → camera). When the Builder idles, the Level Designer wires `AREA_1_1` into `index.html` level content (Sprint Plan M4) and authors M5 (1-2 + 1-3 + MOM arena + World 2 entry). Open questions awaiting Producer/Architect: `docs/WORLD1-LEVEL-DESIGN.md` §5 (grid height for 1-3's 8-tile drop, `bug`/`kite` foe skins, palette approval, VO bindings, pet-crate scope).
  the feet X, snap tolerance 2 px grounded, max gradient 1:1, flats ≥1 tile at both ends.
- **TE-2 (legacy-flow-systems): ✅ pass.** Saves/codes/shop survival = exactly the §6 "kept" set;
  seam suites correctly deferred to M4/M5. Naming per charter.
- **Level Designer (WORLD1-LEVEL-DESIGN rev 2): ✅ approved.** Realigned to the Playbook (its paper designs
  win); secrets follow the §4.4 ledger; toy + 6-motion audits present; "fun UNVERIFIED" honesty = exactly
  §7 discipline. **PALETTE PROPOSAL (§1.2): APPROVED as proposed** (day→dusk→night arc is the Playbook's
  own theme line; 1-3 may borrow the W4 dusk sky).
- **QC-1 (BUG-BOARD-FUN): ✅ board quality high.** Its "NOT YET (close)" verdict is the honest baseline and
  matches Contract §8. Design requests: #1 ACCEPTED (Playbook §5 DoD amended); #2 superseded for the core
  loop by §4 seams (no overworld in the adventure; the party map stays a side mode); #3 ACCEPTED into M5
  scope (arena-furniture kit); #4 answered — the feel spec exists and is APPROVED (Contract §1.1/§3).
- **QC-2 (BUG-BOARD-TECH): ✅.** TECH-001 is real — a git `index.lock` commit collision was observed live
  today; endorse exclusive windows for gates AND commits. TECH-005 resolved by the M0 commit.
**ER priority ruling (Sprint Plan sequencing):** ER-2 slopes = M2 critical · ER-1 authored-terrain hook =
M4 critical · ER-4 bubble queue = M4 · ER-3 arena gates + self-building bridge = M5 critical ·
ER-6 secret glint + pipe fade = M4 (glint is Contract §2.1 #15, fairness for Secret-2) · ER-5 pet-in-box =
M5–M6 · ER-7 wind zone = Builder's call, lean M6+ · ER-8 themed skins = M6 art pass.

### PASS 2 (2026-10-26) — answers to the Level Designer's §5 open questions + new ER stamps
- **Q1 (1-3's 8-tile drop — taller grid or scrolling-down?):** SCROLLING-DOWN, standard band. The drop
  fits the 15-row grid (roof rows ~3 → valley floor row ~11 = 8 tiles); Contract §3 already covers it
  (down-follow 0.06 + 0.75-tile lead when `vy > 6`, apex-lead on the way back up). Use `L.up` extension
  ONLY where a climb genuinely exceeds the band. No contract change needed.
- **Q2 (foe skins `bug`/`kite` vs reuse `squirrel`/`plane`):** APPROVED — skins over existing
  walker/flyer behaviors (ER-10). New visuals, old rhythms; new behavior only when design demands it.
- **Q3 (palette §1.2):** APPROVED as proposed — reaffirming the pass-1 ruling (commit `da535e8`).
- **Q4 (bubble VO pairings):** mechanism approved; pairings proposed in M5, **Executive Producer has
  final say on family voices** — correct as stated.
- **Q5 (pet crates in Slice 1?):** **KEEP — pets are in Slice 1.** ER-5 upgrades to **M5** (cat = double
  jump, dog = chases foes, spawned from authored data). If M5 slips, 1-1's crate falls back to the
  documented work-around (gift block with pet prize) — but the pet ships either way (§6 is sacred).
- **New ER stamps:** ER-9 sprinkler jets = **M5**, gentle (telegraphed push, NO heart loss in 1-1 —
  "an 11-year-old must never hit a wall he can't see over"); damage variants M6+ if ever.
  ER-10 foe skins = M4–M5 content polish (Builder's call within content milestones).
- **Unit gate at pass 2: 133 passed / 12 files / 1 declared expected-fail.** The expected-fail is TE-1's
  `it.fails` tripwire on §1.4 finding F1 (buffer window) — honest encoding of "target not yet met"; it
  flips loudly when the Builder's M1 buffer lands and must then be promoted to a normal `it`. ✅

- `docs/BUG-BOARD-TECH.md` is untracked and owned by **QC-2 (The Tech)** — QC-2 commits it themselves.
- **Known environment flake (not a product bug):** `legacy-audio.spec.ts` on the **firefox** project
  crashes with `RenderCompositorSWGL failed mapping default framebuffer` under full 4-project parallel
  load (3 tests failed in the full run 2026-10-26; all 5 passed when re-run on firefox in isolation,
  12.6s). Same issue class is documented in `app/playwright.config.ts` (workers bounded for this
  reason). If it recurs: re-run the spec on firefox in isolation before filing any bug.
  QC-2 may decide whether the audio spec should be quarantined on firefox — that is their call, not the Architect's.
- `KINAN_VS_WORLDS_LATEST_HANDOFF.md` (this file) — whoever commits last updates it.

---

## QC-2 (THE TECH) — session closeout, 2026-10-26 ~11:30

**Verdict: SHIP = NO (hold for the Slice 1 gate). Full evidence: `docs/BUG-BOARD-TECH.md`.**

- **Gate duty (real counts):** run #1 `288/348` and run #2 `214/348` were **INVALID** — concurrent
  `playwright test` runs (TE-2 baseline at 10:58:53; another at 11:11:46) collided on the hard-coded
  port 4174 and wiped `app/test-results/` mid-run (TECH-001; QC-1 hit the same thing). Zero genuine
  product assertion failures in either run. Run #3 (exclusive): typecheck ✅, unit **89/94** (5 red
  in TE-1's in-progress `legacy-feel-*` — TECH-006 helper bug ×4, TECH-007 K4 pin mismatch ×1),
  e2e never reached. **One exclusive full green run is still owed.**
- **Critic:** real terrain, 2-axis camera (0.42 lead confirmed live), consistent pixel art, animated
  scenes — no "flat strips" regression (screenshots reviewed: menu, explorer, The Kitchen).
- **Guardian:** zero console/page errors in probe sessions; dev hooks quarantined except the POLISH
  leak `window.__k11Draw`; saves backup-first + validated; `sw.js` v30 clean; live site untouched.
- **Ruling on the handoff's open question:** do **NOT** quarantine `legacy-audio.spec.ts` on firefox
  — re-run in isolation first (TECH-008). Never weaken the gate.
- **Process rule going forward:** only ONE `npm run check` / `playwright test` at a time on this
  machine (or give each harness its own port + output dir per QC-1's suggestion).
- QC-2 edited only `docs/BUG-BOARD-TECH.md` + this file. No game code, no tests, no deploy.
