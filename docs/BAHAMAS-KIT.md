# THE BAHAMAS KIT: how to build one level of World 12

You need nothing else to start. `docs/BAHAMAS.md` has the design of your level and the care rules (binding). `levels/w12/l01.js` (12-1) is a finished level to look at.

**Only these files are yours** (n = `2`..`8`, `fort`, `secret`, `castle`), so six of us never touch the same file:

| file | what |
|---|---|
| `levels/w12/l0n.js` (`fort.js`, `secret.js`, `castle.js`) | the whole level: ground, candles, talk, its toys, its place in the original look |
| `looks/w12/n.js` | the new look of the level (a stub is there) |
| `app/tests/e2e/bahamas-n.route.js`, `bahamas-n.secrets.js`, `bahamas-n.spec.ts` | the robot's way through it, and the test |

`levels/manifest.js` is generated: `node tools/levels-manifest.mjs` (run it once when your level file is there; whoever joins the branches runs it again, never merge it by hand).
Do **not** change `sea/*.js`, `looks/w12.js`, `index.html`, `sw.js`, `levels/registry.js`. Something missing in the core? Do it in your toy; if that cannot work, say so in your report.
Ids: `12-2` slot 2, `12-3` 3, `12-4` 4, `12-fort` 5, `12-5` 6, `12-6` 7, `12-secret` 8, `12-7` 9, `12-8` 10, `12-castle` 11 (a slot is the place of its stop on the map, map/worlds/w12s.js). Themes: 301 302 303 fort 304, 305 306 307 308 (12-5..12-8), castle 309, secret 310.

## Start, look, play
```
node tools/levels-manifest.mjs
node tools/sea-shot.cjs 12-2 <col[,row]> <look 0|1> <phone|small|tablet|upright|laptop> out.png ["down:30 right+down:40 kick:1 jump:1"]
node tools/sea-run.cjs 12-2 app/tests/e2e/bahamas-2.route.js <look 0|1> <port> [folder: a picture every 4 seconds]
```
Both need no server and print page errors. In a browser: `?devtools=1` on localhost, then `__k11.playLevel('12-2')`, `__k11.seaPut(col, row)`, `__k11.sea()`.

## The world in numbers (measured; plan with them)
Tiles are 16 px, rows 0..14 (up to −`up` above). The sea's face is 4 px under the top of the water's first row. All frames are 1/60 s.
- Let go: he floats up (10 rows in 230 frames). ▼: 10 rows down in 70 frames. ▼+▶: 157 px along, 121 down in 80. ◀ ▶: 126 px in 60. JUMP under water: 5 rows up. KICK: 4 rows in 14 frames, wherever he holds (30 frames until the next).
- JUMP at the surface: top of the leap 57 px over the water: he lands on a top at row −3. ▲+KICK from below (a **breach**): 70 to 80 px, a top at row −4.
- Breath: 36 s easy, 24 s medium, 17 s hard, 7 bubbles round his head; out of breath = a bubble brings him to the last air (no heart lost). Never put more than 12 s between two airs.
- Water less than 13 px deep: he wades. A head-first dive from high up and the BUTT SLAM (cannonball) work.
- On land everything is as in the rest of the game (jump: 4 rows up, 6 to 7 columns far with a run).

## A complete small level
```js
/* 12-2 ... : one paragraph what the level is about */
(function () {
  var ground = [], run = function (n, a, b) { for (var i = 0; i < n; i++) ground.push(Math.round((a + (b == null ? 0 : (b - a) * i / (n - 1))) * 2) * 8); };   /* n columns: flat at row a, or a slope from row a to b (1 or 1/2 row a column) */
  run(20, -1); run(9, 0, 8); run(40, 8); run(18, 7.5, -1); run(13, -1);
  KinanLevels.register({
    id: '12-2', world: 12, slot: 2, name: 'THE LITTLE POOL', theme: 301, up: 12, treat: 'duff', heartEvery: 50, maxHearts: 4, cols: ground.length, heights: ground,
    spawn: { col: 3, row: -2 }, goal: { col: 95, row: -2 }, s2checkpoints: [[3, -2]],
    solid: [[44, 0, 45, 4]],                                  /* walls and roofs: [c0, r0, c1, r1] */
    tiles: { shelf: [[10, -4], [11, -4], [12, -4]] },         /* thin ledges; gift, brick, spring, crate ... as in docs/LEVEL-AUTHORING.md */
    foes: [], candles: [[26, 3], [30, 5], [36, 6], [44, 6], [52, 5], [60, 4]],
    goldenCandle: { col: 57, row: 7 },
    secrets: [{ kind: 'hidden', col: 57, row: 7, prize: 'GOLDEN CANDLE' }, { kind: 'visible', col: 11, row: -5, prize: 'heart+candles' }, { kind: 'skill', col: 40, row: -4, prize: 'heart+candles' }],
    talk: [[6, 'KINAN', 'Good morning! Is this the little pool?'], [8, 'ZOE', 'Good morning! It is. The clam is asleep. Knock. Politely.']],
    sea: {
      water: [[20, 0, 86, 14]],                               /* must */
      bubbles: [[34, 7, 240]], grass: [[31, 38, 8]], fish: [[30, 4, 'yellow', 6]], jelly: [[52, 4, 18]], crab: [[88, -2, 20]],
      folk: [[9, -2, 'zoe', { wave: true }]],
      things: [{ at: [15, -1], w: 40, h: 1, m: [20, 80, 30, 0], in: 'back', paint: function (P) { KV_SEA.art.palm(P, 20, 0, 64, 12); } }],
      toys: [['pool-clam', { at: [44, 50], col: 48, row: 7 }]]   /* at: its first and last column (the level check counts it as a toy there) */
    }
  });
  var SEA = typeof self === 'undefined' ? null : self.KV_SEA; if (!SEA) return;   /* the checks in Node read only the data: they have no window and no KV_SEA */
  /* the toy: a clam in the gap under the wall. A kick wakes it, and it lets a pearl go */
  SEA.toy('pool-clam', {
    build: function (d, base, K) { return { x: (base + d.col) * K.T + 8, y: (d.row + 1) * K.T - 8, open: 0, awake: false }; },
    tick: function (o, K) {
      if (!o.awake && K.kicked(o, 26, 18)) { o.awake = true; K.snd.boing(); K.sparks(o.x, o.y, 10, '#ffe08a'); K.candles(5, o.x, o.y); K.toast('Good morning, clam!', 1500); }
      if (o.awake) o.open = Math.min(1, o.open + 0.05);
    },
    mid: function (o, K) {
      if (!K.seen(o.x)) return; var P = K.pen, x = K.X(o.x), y = o.y + 8, up = Math.round(o.open * 8); K.lite || P.glow('#ffe9b8', x, y - 6, 14, 0.3 * o.open);
      P.oval('#3a2a4a', x, y - 4, 13, 5); P.oval('#c88ab8', x, y - 4, 12, 4); P.oval('#fff4ea', x, y - 5, 8, 2); if (up > 2) P.disc('#ffffff', x, y - 7, 3); P.oval('#3a2a4a', x, y - 6 - up, 13, 5); P.oval('#e0a8d0', x, y - 7 - up, 12, 4);
    },
    again: function (o) { },                                  /* he came back at the flag: what must start afresh starts afresh */
    state: function (o) { return { awake: o.awake }; }        /* what a test may ask: __k11.sea().toys['pool-clam'] */
  });
  /* the place in the original look: words for the plain scene, and a painter that adds to it */
  SEA.place(301, { water: 'bright', sun: [300, 30] }, function (scene, A) {
    scene.layers.push({ p: 0.2, w: 700, y: 20, h: 160, paint: function (P, w) { A.sloop(P, 140, 62, 0.6, { stripe: '#2f9a9a' }); A.sloop(P, 420, 66, 0.8, {}); } });
    scene.tile = SEA.mortar(scene.tile, [[44, 0, 45, 4, 'limestone']]);
  });
})();
```

## Level data: `sea: { ... }` (columns and rows; every list may be left out except `water`)
`water [[c0,r0,c1,r1,'tide'?]]` · `air [[c0,r0,c1,r1]]` pockets under a roof · `bubbles [[c,r,every,first]]` big air bubbles from the sand at row r · `currents [[c0,r0,c1,r1,dx,dy,'plain'?]]` (px a frame; −1.45 is hard, −2.6 cannot be swum) ·
`grass [[c0,c1,floorRow,h]]` · `fish [[c,r,'silver|yellow|blue|striped|orange|parrot',n,swimRadius]]` · `jelly [[c,r,upDownPx,phase,hue]]` (from above a soft spring; its threads sting from below) · `puffer [[c,r,runPx]]` (blows up, pushes him away) · `crab [[c,r,runPx]]` (runs off and digs in) ·
`decks [[c,r,tiles,look,floats]]` planks that sink a little · `tide {hi,lo,move,hold,ph}` rows and frames, moves every `water` marked 'tide' · `breath 1.5` more air · `quiet true` no ring · `goggles true` ·
`folk [[c,r,who,{wave,f}]]` r = the row he stands IN; who: `zoe ruth desmond sam grace nia market fisher mom dad annie shad chenoa glitchy` · `hide [[c0,r0,c1,r1]]` blocks that a thing or toy paints itself · `things` · `toys [['name',{at:[c0,c1],...}]]`.
**Things** (pictures at a place, painted once, both looks): `{ at:[c,r], w, h, m:[l,t,r,b], in:'back'|'mid'|'front', float, paint(P,w,h,paper), live(P,t,K,o) }`. (0,0) is the thing's own corner at `at`; `m` is how far the picture reaches out over it (so y may go down to −m[1]). `live` is painted every frame on top. `float`: goes with the water.

## A toy: `KV_SEA.toy('name', { ... })`. Names start with your place (`exuma-pig`), they are global
`build(d, base, K)` → o (add `base` to every column) · `pre(o,K)` before he moves · `move(o,K,left,right,hold)` → true: the toy moves him itself · `tick(o,K)` after · `back` `mid` `front` `over` `hud` `(o,K)` drawing, far to near (mid is behind Kinan) · `cam(o,K,want)` → the picture's y, or null · `again(o,K)` back at the flag · `state(o)` for tests · `lights(o,K)`.
Draw with `K.pen` in picture coordinates: `K.pen.R(c, K.X(o.x), o.y, w, h)`. No timers, no `Math.random` for anything that matters (use `K.hash(a,b)`), nothing kept outside `o`.

**K** · he: `P q` (his body, the swimmer) `cx() cy() under() swim() input` · where: `X(x) seen(x,w) W H camX camY t frame T` · water: `wet(x,y) surf(x) stream(x,y) air() bigBubble(x,y) splash(x,v,big) dent(x,f,r) bubble(x,y,r,vx,vy)` ·
hit: `kicked(o,w,h)` (once a kick: on land, dolphin or party popper; o.x o.y is the middle) `touch2(o,w,h)` `near(o,dx,dy)` `hurt(from)` · carry: `pad(w,{x,y,look,f})` a moving platform (f(m) sets m.x m.y; look 'none': draw it yourself) `deck(x,y,w,look,float)` `on(m)` `push(vx,vy)` every frame it lasts `current(c0,r0,c1,r1,dx,dy)` → s, `s.on=false` ·
blocks: `tile(c,r) solid(c,r) set(c,r,t) wall(c,r0,r1,on)` · gifts: `candles(n,x,y) prize('heart'|'hat'|...,x,y)` · words: `say(WHO,text,secs) toast(html,ms) pop(x,y,text,frames,colour) once(key) key(phoneWord,keyboardWord)` ·
show: `pen ctx pic(id,w,h,paint) person(who,x,feetY,{f,wave,hop,talk}) crab(x,y,walk,colour,size) fishPic(kind,0|1) flip(img,x,y,f) drawBubble(x,y,r) school(x,y,kind,n,run) sparks part lite paper` · sound: `snd.{in,out,breach,stroke,kick,bub,breath,bonk,boing,bell(f),ride,splash,bubble} tone(f,secs,{type,vol,slide,at}) noise(secs,{filter,freq,vol}) haptic(n)` · numbers: `clamp mod ease hash rnd(seed) mix lit fade TAU FEEL`.
A boss is a toy: shut the way on with `K.wall(c,r0,r1,true)`, open it when he is won over; show his state over his head, never a health bar for an animal.

## Paint both looks
The brush **P** is the same in both: `R(c,x,y,w,h) poly(c,[x,y,..]) oval(c,x,y,rx,ry) disc(c,x,y,r) ln(c,x0,y0,x1,y1,w) hang(c,x0,y0,x1,y1,sag,step,at(x,y,k)) fadeV(x,y,w,h,[colours]) glow(c,x,y,r,a) dark(x,y,r,a) box(c,x,y,w,h,outline) round text(s,x,y,c,size) star clip(x,y,w,h,f) lit(c,±f) mix(a,b,f) fade(c,a) rnd(seed)`.
The painting box **A** = `KV_SEA.art`: `cloud(P,x,y,w) sun(P,x,y,r) water(P,w,y0,y1,colours) isle(P,x,y,w,c) palm(P,x,y,h,lean) house(P,x,y,w,h,{wall,roof,door,shut,porch}) sloop(P,x,y,size,{hull,stripe}) dinghy(P,x,y,w,c) post(P,x,y0,y1,wetFromY,c)`; under water `rock(P,x,y,w,h,c) brain(P,x,y,r,c) fan(P,x,y,h,c) stag(P,x,y,h,c) tubes(P,x,y,h,c,n) barrel(P,x,y,w,h,c) table(P,x,y,w,c) conch star(P,x,y,c) reef(P,w,y,h,c,seed) fishes(P,w,y0,y1,n,c)`. x,y is the foot.
- **Original look**: `KV_SEA.place(300+n, words, painter(scene, A))` in the level file. words: `water:'turquoise|bright|deep|dusk|dawn|night|atlantic' sun:[x,y,r,c] stars cloud isle sea:[far,near] sails ground`. scene: `layers` far to near `{ p: 0..1 how fast it passes, w: it repeats after so many px, y, h, drift, paint(P,w,h) }` (y is the picture's y, 0 at the top; the horizon is at y 52 of layer y 20; the last layer must reach y 200), `sea` = `{ pal:[5 colours surface to deep], deep: px, far:[layers behind the water], rays, net, veil:[c,a,aDeep,cDeep], line, lid }`, `tile(P,t,tx,ty,i)` one block (i: u d l r = that side is open, wet, slope), `floor {dry,wet}` under the picture, `deck(P,m,x,y,t)`.
- `SEA.mortar(tile, [[c0,r0,c1,r1,'stones'|'limestone']])`: those blocks are stone, not sand.
- **New look** (`looks/w12/n.js`): `null` = made from your scene (already good). For more: `function (K, A, base) { return Object.assign({}, base, { sky: [[0,'#..'],[0.6,'#..'],[1,'#..']], layers: base.layers.concat([...]), sea: Object.assign({}, base.sea, {...}) }); }`. The new look puts light on top and paper outlines round people by itself; its sky also fills the extra picture above on upright screens.

## Robot and test
`bahamas-n.route.js`: `window.seaRoute = (R, K) => { R.walk(46); R.swim(62, 4); ... return anything; };` The words are at the top of `tools/sea-bot.js` (walk, jump, swim, leap, breach, kick, air, wait, hold, until). It presses the real keys and says where and why it got stuck.
Copy `bahamas-1.spec.ts` and change the numbers: start to finish in both looks, all three secrets, and one test of your own idea (the thing a player could break). Run one browser at a time, with your own port:
`cd app && KVM_PORT=53xx npx playwright test bahamas-2.spec.ts --project=desktop-chromium --trace off` (then `--project=touch-tablet-chromium`), `npx vitest run --testTimeout 90000`, `npx tsc --noEmit -p .`

One unit test stays red until the voices are recorded (`xmas-voices`: it lists every new line of talk). Everything else must be green.

## Traps we fell into
- `heights` are px (row × 16), whole or half rows; a slope climbs 1 or 1/2 row a column. Vertical walls go into `solid`. Every 27 columns want a toy, a foe or a sea creature, flat land no more than 8 columns without one (the unit test says which).
- ▲ on a keyboard is JUMP on land; under water it is only ▲. Explain keys with `K.key('▲ + KICK', '▲ + X')` words, and never need more than two at once.
- Two talk lines within 3 columns are one conversation. A line is at most 140 letters. `'hold'` (5th place) stands him still: only for the one important talk.
- A roof over the water takes his air away: count seconds. A `jelly` right on his way catches a robot (and a child) for good; put it beside it.
- Colours under water: the veil makes everything bluer. Paint sand nearly white and coral too bright, then look at the picture.
- A picture with letters-like light spots, hard bands or a dark strip under the level is a bug. Look at it at phone size (`phone` and `small`), in both looks, and `upright`.
- A picture is cut off at its box: give `m` room for leaves and masts. `A.isle` is half under the line y: paint water over it, or use the plain scene's own islands.
- Decks and things over the water need `float` or a post: nothing hangs in the air.
- A platform you draw yourself needs both `look: 'none'` and `own: true`, or the plain planks lie under your picture.
- Sand that goes down under a platform: he walks in under it, for he is "on the ground" all the way. `walkOn: true` on the pad catches him (12-3's pig bridge; try it running, tapping, creeping and stopping, from both sides). Two platforms side by side that bob: whoever steps from the low one to the high one falls through. One steady pad for all of it.
- `K.push` counts only in a toy's `pre()`: in `tick()` he has moved already.
- A painted wall higher than two screens is painted a strip at a time (`SEA.part`), and what comes next while there is time (`SEA.thingAhead`): painted all at once it stops the game for a moment on a slow phone.
- The three files in `sea/` stand before `levels/registry.js` in index.html: a level file asks for `KV_SEA` while it is read. On a second visit the browser has every file at once.
- `sea-shot` puts him in place; toys that count his way (chair, turtle) start late then. Use `sea-run` with pictures for those.

## Care (from docs/BAHAMAS.md, binding)
Animals are never hurt, coral is never kicked, stood on or broken. The islanders teach Kinan; they speak plain good English, no written accent, and they are funnier than he is. "Good morning" comes before any question. No forts, stairs or jails of the colonial time, no Junkanoo, no steel drums, no rum, pirates, hotels, cruise ships, brands or film names, no folklore monster of the blue holes, no hurricane as fun. A fact only if BAHAMAS.md has its source. Guava duff is the treat. Mom's chair is in every level.

## Done means
Both looks · phone, small phone, tablet, upright, laptop · Low effects (`K.lite`) · robot from start to flag in both looks · three secrets and the golden candle reached · two flags · no page errors · a sentence that made somebody laugh · it feels unlike every other level.
