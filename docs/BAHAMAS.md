# WORLD 12: THE BAHAMAS (design, 2026-12-26)

Fourteen worlds go left to right on land, or up. This one goes **down, and with the water**. A real country at its best, the way Saskatoon is
shown in World 1: bright, clean, kind, full of people who know more than Kinan does. Eleven levels, each with one idea that is nowhere else in
the game. Both looks (the original and the new one), every phone, tablet and computer.

## The story in one breath
World 11 ends at home with the party. Shad's globe flashes and pulls Glitchy in. This time a WAVE sound comes out of it, and a little pink sand.
Annie holds up her scanner: "Salt water. Pink sand. Coral." Mom goes white: "That's page ELEVEN." She has had a holiday page about the Bahamas on
the fridge since before Kinan was born. "PACK. YOUR. BAGS."
**MOM'S HOLIDAY LIST. Number one: SIT DOWN.** That is the running joke of the whole world: in every level Mom has found a beach chair, and in every
level something gets it first (a crab, a pig, a flamingo, the tide, Dad). In the last scene she finally sits down. For one second. Then the globe
opens again: Japan.
- **Good morning first.** In the Bahamas you greet people before you ask them anything. Kinan learns it in 12-1 (Zoe: "Good morning first. THEN the
  question."). Glitchy's word this time is that: "Good... MORNING!", said at midnight, at noon, at the bottom of the sea.
- **Sabumnim's move by video call: THE LONG DIVE.** "Breathe in slowly. A calm heart needs less air. Then go down like a stone, and come up like a
  bubble."
- Why the glitch is here: Glitchy fell into the deepest place he could find. His loose bits drifted up on the tide and made small things odd.

### The people (all invented; normal good English, no written accents, nobody a joke)
| Name | Who | Where |
|---|---|---|
| ZOE | eleven, like Kinan; the best diver on her island; his friend all through the world, dry sense of humour | 12-1, 12-2, 12-6, 12-castle |
| CAPTAIN RUTH | Zoe's grandmother; builds wooden sloops by hand and races them; has not lost since 1998 | 12-5, 12-8 |
| DESMOND | looks after the pigs; you ask him first | 12-3 |
| MR. SAM | keeper of the lighthouse; winds it by hand every two hours, all night | 12-fort |
| WARDEN GRACE | looks after the flamingos | 12-4 |
| DR. NIA | reef and blue-hole scientist, with a notebook that survives anything | 12-2, 12-secret, 12-7, 12-castle |

### Care (binding)
No Queen's Staircase, no colonial forts, no Junkanoo (not decided yet), no steel drums and no "beach hotel" music, no rum, pirates, hotels, cruise
ships, brands or film names, no folklore monster of the blue holes, nothing about hurricanes as fun. Coral is alive: it is never kicked, stomped
or broken. Animals are never hurt; pigs get carrots, and only after asking. The islanders teach him, not the other way round.
True things a child remembers are gold (parrotfish make the white sand; flamingos really march; lobsters really walk in line; the lamp really is
wound by hand). Only things a source says: list at the end.

## THE SEA (sea/core.js): the feel is the world
Salt water carries you. That is the difference to the ponds of Worlds 13 to 15 (they stay exactly as they are).
- **Floating.** Let go and he rises, gently (about -0.9 px a frame), and bobs at the surface with his head out. ◀ ▶ paddle (2.2).
- **The long dive.** Hold ▼: he tips over and glides down (to about 2.6), with ◀ ▶ in a long slanting glide. Let ▼ go: he levels out and floats up.
  The picture shows it: his whole body turns the way he swims, a trail of bubbles, sunbeams, his shadow on the sand.
- **JUMP** under water: one strong stroke up (-3.2). At the surface: he leaps right out (-6.4), high enough for a dock three tiles up.
- **KICK** under water: the **dolphin kick**, a burst (about 5 px a frame for 14 frames) the way he holds, or the way he looks; ready again after half
  a second. It crosses a current, pops a big bubble, rings a bell, pushes a loose thing. It never breaks coral.
- **Breath.** Seven bubbles in a ring near his head, only while he is under. Easy 36 s, Medium 24 s, Hard 17 s. One breath fills them all: the
  surface, a pocket of air under a roof (its surface glitters), a big slow bubble from the sand. The last two bubbles blink, with a soft heartbeat.
  **Empty: nobody drowns.** A big bubble picks him up and carries him to the last air he had. What went wrong costs nothing on Easy and a heart on Hard; on Medium the first time in a level is free
  (and says so), the next ones cost a heart, but never the last one (`slip` in sea/core.js).
- **Currents** (`sea.currents`): a stream carries him; streaks, little fish and leaning sea grass show it before he is in it.
- **The tide** (`sea.tide`): the water itself goes up and down, slowly and always announced (a line of foam climbs, gulls call).
- Out of the water he runs, jumps, slams and kicks exactly as in Worlds 1 to 15. Dripping for a second, that is all.
- Phone: the fixed cross with ▲▼, KICK and JUMP on the right, as in Worlds 13 to 15. ▼ lights up when there is something to dive for.
- Nothing needs a wild press: every level can be finished slowly; speed is only for stars.

### How it is built
`sea/core.js` is one file, loaded by a plain script tag (index.html), in sw.js, same `?v=`. index.html gives it a bridge (like lookBridge: live getters
for P, L, ctx, camera, frame, input, sounds, sparks, toast, pop, Story ...) and calls it at a few places only:
`build` (buildLevel, from `sea` of the level and of its areas), `pre` (before Kinan moves: rides, tide), `move` (in s2Tick: returns true when the sea
moves him), `tick` (after), `back` / `front` / `over` (drawing), `cam` (the picture in a deep level), `pose` (which way his body lies), `hud`.
A level without `sea` never touches any of it: Worlds 1 to 11 and 13 to 15 and Christmas stay as they are, not a pixel different.
**Each level's own idea is a toy**: `KV_SEA.toy('pigs', { build(q, base), pre, tick, move, back, front, over, hud, cam, state })`, written in the level's own
file under the level data (`levels/w12/l03.js`: `KinanLevels.register({...}); if (self.KV_SEA) KV_SEA.toy(...)`), so eleven levels never fight over one
file. A toy gets its data from `sea: { toys: [['pigs', {...}]] }`. Reload-safe, no timers: everything counts frames.
Looks: the original look of level n is `theme: 300 + n` (S2_LOOKS 300 to 310, layers painted in `sea/scenes.js`); the new look is one painting a level
in `looks/w12a.js` ... `w12e.js`, joined by `looks/w12.js`.

## THE ELEVEN LEVELS
Every level: one idea, taught in a safe place, turned three times, a real test, then a small wow at the end. Three secrets and a golden candle that
use the level's idea. Two flags. Treats are slices of **guava duff**. Mom's chair in every one. 3 to 5 minutes. No two may feel alike.

**12-1 GOOD MORNING, NASSAU** (harbour, morning; Nassau). Pastel houses with white shutters, wooden boats, straw weaving at the market, clear turquoise
water you see the sand through. He runs over docks and boat decks that sink a little under him; Zoe drops her swim goggles, a box, a lantern: each a
dive a bit deeper. Sabumnim's call on the end of the dock teaches the long dive in the calmest water in the game. Turns: swim UNDER a boat that
blocks the way; dive through sunken archways of a boat ramp; the harbour bell hangs under water and must be rung with a dolphin kick to open the
harbour gate. Wow: the last dive runs past a turtle who swims beside him all the way to the flag.
**12-2 THE CORAL GARDEN** (reef; Andros). A **drift dive**: the current has him, and he steers through arches, over brain coral, past sea fans, choosing
the upper, middle or lower stream at every fork. The coral is alive: touching it does not hurt HIM, it makes the garden flinch (colours fade for a
moment, the polyps close) and his followers scatter. **Followers are the game**: little fish join him, one, five, thirty; with enough of them the
school is big enough to make a big shape and big things let them pass. Dr. Nia counts them. Parrotfish joke: the white beach comes out of a fish.
Wow: the school closes round him like a silver ball and opens on the blue edge of the reef.
**12-3 THE SWIMMING PIGS** (Exuma, bright noon). Ask Desmond first. KICK throws a **carrot** (it floats). A pig paddles to it: a swimming pig is a
ferry, three pigs side by side are a bridge, a pig that climbs out shakes itself and the spray fills a bucket or a boat, a piglet fits through a
hole. Puzzles with pigs, none of them hard to press, all of them funny. Mom's chair: there is a pig in it, asleep, in her hat. Wow: all the pigs at
once pull the stuck boat off the sandbar.
**12-4 THE FLAMINGO MARCH** (Inagua, sunrise, pink on pink). Flamingos really dance: they march, flag their heads, salute with their wings. Kinan walks in
the middle of the flock and **copies the leader on the beat** (▶ step, ▲ head flag, ▼ bow, JUMP wing salute). Get it right and more birds join: 12, 60,
400, the whole lake. Wrong is only funny (they all stare). Between the dances a quiet wade with Warden Grace. The tune of the level IS the dance.
Wow: the sun comes up and all the birds rise.
**12-fort THE CANDY-STRIPE LIGHT** (Hope Town, dusk to night). A red and white lighthouse, climbed inside. The lamp is turned by a clockwork that must be
**wound by hand** (KICK the crank round), then the beam sweeps through the tower: where the light falls, the way up is there (steps, hands of glass),
and when the clock runs down it goes dark and still, and he must find the next crank. Boss at the top: a giant hermit crab has moved into the
lamp glass and the whole sea is dark. He is not bad, his shell is too small. Three rounds: he only comes out while it is dark; roll him a new home
in time (too small: a bucket; too big: the ship's bell; just right: the great pink conch). Wow: the light goes out over the sea and four boats blink back.
**12-5 THE SLOOP RACE** (Man-O-War Cay in the Abacos, where wooden boats have been built by hand since the 1880s; afternoon, wind). Captain Ruth's wooden sloop, five boats, one race. Start at anchor with the sail down: haul the anchor hand
over hand, pull up the sail, and she goes. The boat leans in the gusts: Kinan runs out on the long board (the pry) and his weight brings her up
again; flat boat = fast boat. Duck the boom at every turn (▼). Read the dark patches of wind on the water. Three legs, rivals with faces, places 1 to 5.
Nobody can lose the level: a boat that tips over is pulled up again and goes on. Gold for first place. Wow: the last leg, all five side by side.
**12-6 THE TURNING WRECK** (an old freighter on the reef; empty, clean, long asleep). Square rooms. The swell rolls the whole ship a quarter turn: floor
becomes wall, a door becomes a shaft, and **the air always goes to the top**. A bell and a groan come before each roll; later he turns her himself by
moving the anchor chain (dolphin kick). The way out is only there in the right order. Everything loose slides: crates, a tea trolley, a very calm grouper.
Wow: the last roll opens the big hatch and the whole blue sky falls in.
**12-secret THE LOBSTER PARADE** (Bimini, night, moon). Every autumn spiny lobsters walk the sea floor in single file, thousands of them. Kinan is at the front.
The line follows exactly where he went: it must not be cut or tangled; more lobsters join from the side; a triggerfish waits for gaps; the longer the line
the bigger the score. Round the coral heads, through the sea grass, under the sleeping stingray. Dr. Nia: "They do this every year. Nobody knows who starts."
**12-7 THE GLASS WINDOW** (Eleuthera). A strip of rock ten metres wide: on one side the Atlantic, dark and wild, on the other the bank, calm and turquoise.
**One level, two sides.** At a doorway in the rock the page turns (the paper turn of the game) and he stands on the other side at the same spot. What
he does on the calm side changes the wild side and back: a plug pulled drains a pool there; a wave there throws a boat up here. The puzzle level.
Wow: the last window frame: both seas at once, left half and right half, and he runs along the line between them.
**12-8 THE TIDE RACE** (Exuma sandbars, afternoon). The sandbars are only there at low tide, and the tide is coming in. The chase of this world: a bright
rising line of water from behind and below. Sprint the sand, slam open a sluice, dive a channel, and leap from the back of one **eagle ray** to the next as
they fly out of the water. Captain Ruth's boat waits at the end. Caught: he floats, a ray picks him up, back to the last bar.
**12-castle THE BLUE HOLE** (Dean's Blue Hole, Long Island; 202 metres). A white beach, a round dark blue eye. The way is DOWN: a depth counter from 0 to 202. The
light goes from turquoise to blue to black; he carries what he finds (glow jellies follow him), air is in the caves of the wall and in big bubbles;
Zoe holds the line and counts for him on the radio until 60, then he is alone with Dr. Nia's little lamp. Glitchy's voice from below: "Good... morning?"
At 202: a very old, very big octopus, tangled in Glitchy's wires, frightened. She breathes: the water is pulled in, and pushed out. **Free one arm at a time**
(five arms, five different knots) between her breaths. No hitting, ever. Then she carries both of them up, 202 to 0 in twenty seconds, black to blue to gold.
On the beach Mom sits down. One second. The globe opens: "...neon? ...trains?" Annie screams with joy: JAPAN.

## The rest of the world
- **Map** (`map/worlds/w12s.js`): the real islands a little closer together, one round trip: Nassau, Andros, Exuma, down to Inagua, up the Atlantic side to Hope Town and Man-O-War Cay, the wreck, Bimini, Eleuthera, the sandbars, Long Island. Over the water Kinan sails a sloop. Ids 12-1 ... 12-castle like every world.
- **Music**: a tune of its own (`w12`): warm, open, a little rolling like a boat; guitar-like plucks, soft marimba, hand claps, no steel drum. The race and
  the tide race have faster variations, the blue hole a slow deep one that loses an instrument every 40 metres and gets them all back on the way up.
- **Joins**: World 11's end flies here (globe film), World 12's castle opens Japan; 13-1 keeps its gentle start. The finale's guests, credits and goodbyes get
  Zoe, Captain Ruth, Desmond, Mr. Sam, Warden Grace, Dr. Nia and the octopus. The Builder gets the places. Old saves: clears of the World 12 that was
  taken out are cleared once, the candles stay.

## Facts (open the page before a line states one)
Dean's Blue Hole 202 m: en.wikipedia.org/wiki/Dean%27s_Blue_Hole · Sloops: woodenboat.com/online-exclusives/bahamian-sloops-part-i, Man-O-War Cay: en.wikipedia.org/wiki/Man-O-War_Cay_Boat_Building · Flamingos:
bnt.bs/explore/inagua/inagua-national-park, audubon.org/magazine/spring-2018/the-bahamas-are-filled-flamingos-once-again · Lighthouse:
en.wikipedia.org/wiki/Elbow_Reef_Lighthouse · Reef: bnt.bs/explore/andros/northsouthmarinepark ("one of the longest") · Pigs: bahamas.com/swimming-pigs (nobody
knows how they got there) · Lobsters: pubmed.ncbi.nlm.nih.gov/5783720 · Glass Window: bahamas.com/natural-wonders/glass-window-bridge
