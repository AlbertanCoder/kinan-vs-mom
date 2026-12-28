/* ============================================================
   KINAN VS MOM: HIS OWN BOSSES (2026-12-24, step 2 of the big editor; docs/BUILDER.md)
   Loaded with builder.js when the Builder opens. He picks parts; this file turns them into a boss for the story's own arenas
   (index.html, "BOSS ARENAS IN AUTHORED TERRAIN"), so his boss warns, rests and makes friends like every other one.

   b.x.boss = { v: 1, name, look: 'b:mom' | 'f:sock', size 0-3, color, hat, float, atk: ['toss' ...] (4 at most), item, help,
                smart 0-2, hearts 1-5, pace 0-2, many 0-2, rest 0-2, angry, beat, say: [start, angry, end],
                bot: { w: tries the robot won, s: the level it tried } }
   the room is a thing in b.x.t: ['boss', left gate's column, top row, both gates and all between, tall]

   WHAT KEEPS A BOSS BEATABLE (tune, below): a warning of 0.6 s at least (the arena forces that too), a rest of 1.5 s at least after
   every round of attacks, and caps on how much it throws and how fast.
   ============================================================ */
'use strict';
window.KV_BOSS = function (G, X) {
const { $, $$, ARENA_KINDS, ARENA_LINES, ARENA_ROLLERS, arenaBotInput, arenaSprites, AudioSys, bIdx, bPanelClose, bUp, clamp, drawArenaBody, drawArenaShot, drawFoe,
  el, escAttr, FOE, GROUND, input, makeFoe, mineSig, playCustom, ROWS, SFX, T, toast, update } = G;

/* ---- the parts ---- */
const SIZES = [['Tiny', 17], ['Normal', 29], ['Big', 41], ['Giant', 54]];   /* how tall, in the game's pixels (Kinan is 16; he jumps about 64) */
const COLORS = [['', 'Its own'], ['#ff3b3b', 'Red'], ['#ff9a2e', 'Orange'], ['#ffd21f', 'Gold'], ['#37c553', 'Green'], ['#2e8dff', 'Blue'], ['#a24bff', 'Purple'], ['#ff5fb0', 'Pink'], ['ice', 'Ice'], ['shadow', 'Shadow'], ['rainbow', 'Rainbow']];
const swatch = (id) => (id === '' ? 'repeating-linear-gradient(45deg,#8a8fb8 0 5px,#c9c9cf 5px 10px)' : id === 'ice' ? 'linear-gradient(#eaf8ff,#6fc0f0)' : id === 'shadow' ? 'linear-gradient(#4a3a80,#1b1230)' : id === 'rainbow' ? 'linear-gradient(90deg,#ff3b3b,#ffd21f,#37c553,#2e8dff,#a24bff)' : id);
const HATS = [['', 'No hat'], ['crown', 'Crown'], ['party', 'Party hat'], ['horns', 'Horns'], ['santa', 'Santa hat'], ['bow', 'Bow']];
const ATK = [
  ['toss', 'Throw', 'It throws things right at you.'],
  ['rain', 'Rain', 'Things fall from the sky. Watch the shadows!'],
  ['roll', 'Roll', 'It rolls something along the floor. Jump it!'],
  ['charge', 'Run at you', 'It runs at you, hits the gate and gets dizzy.'],
  ['slam', 'Big jump', 'It jumps where the red ring is. Two waves run out.'],
  ['wave', 'Floor wave', 'A wave runs out both ways. Jump it!'],
  ['blow', 'Wind', 'It blows you back, and something rolls at you.'],
  ['sweep', 'Spin', 'It spins. Stay out of the ring, or jump!'],
  ['lanes', 'Downpour', 'It pours in some places. Stand between them.'],
  ['bolt', 'Lightning', 'Lightning hits the flashing spots, one by one.'],
  ['swoop', 'Bird dive', 'Birds dive at their shadows.']
];
const ATK_SAID = { toss: 'throw', rain: 'rain', roll: 'roll', charge: 'run', slam: 'big jump', wave: 'floor wave', blow: 'wind', sweep: 'spin', lanes: 'downpour', bolt: 'lightning', swoop: 'bird dive' };
/* what it throws: [id, name, thrown, falling, rolling] */
const ITEMS = [['snow', 'Snowballs', 'xsnow', 'xsnow', 'xsnow'], ['cake', 'Cake', 'cake', 'cake', 'cake'], ['sock', 'Socks', 'sock', 'sock', 'laundry'], ['ball', 'Soccer balls', 'ball', 'ball', 'ball'], ['fire', 'Fire', 'fire', 'fire', 'fire'],
  ['mud', 'Mud and logs', 'clod', 'clod', 'log'], ['plate', 'Dishes', 'plate', 'plate', 'trolley'], ['cone', 'Cones and pipes', 'hardhat', 'cone', 'pipe'], ['gnome', 'Paper and gnomes', 'paper', 'paper', 'gnome'], ['prize', 'Prize balls', 'prize', 'ring', 'prize'],
  ['bell', 'Bells', 'bell', 'bell', 'bell'], ['rocket', 'Fireworks', 'rocket', 'firework', 'pinwheel'], ['bone', 'Bones and gears', 'bone', 'bone', 'gear'], ['slime', 'Slime', 'slimeball', 'slimeball', 'slimesplash'], ['junk', 'Junk and bins', 'junk', 'junk', 'bin'],
  ['bauble', 'Ornaments', 'xbauble', 'xbauble', 'xbauble'], ['coal', 'Coal', 'xcoal', 'xcoal', 'xcoal']];
const SMART = [['Sleepy', 'Slow warnings, simple moves.'], ['Clever', 'It fakes an attack now and then.'], ['Genius', 'It fakes, and it aims where you are GOING.']];
const ANGRY = [['same', 'Stays the same'], ['fast', 'Gets faster'], ['more', 'Learns more attacks'], ['both', 'Faster and more']];
const BEAT = [['stomp', 'Stomp it', 'Wait till it rests, then jump on its head.'], ['lamps', 'Light the lamps', 'When it rests, run to the glowing lamp.'], ['music', 'Music, then stomp', 'Grab the music so it settles down, then stomp.'], ['treasure', 'Give it a treasure', 'When it rests, grab the shiny cap and bring it over.']];
const PACE = ['Slow', 'Normal', 'Fast'], MANY = ['A few', 'Some', 'Lots'], REST = ['Short', 'Normal', 'Long'], WIDE = [[18, 'Small'], [24, 'Medium'], [30, 'Big']];
const SAY = [['When it starts', 'You again? This is MY house!'], ['When it gets angry', 'Hey! Now I am ANGRY!'], ['When you win', 'Okay, okay. Friends?']];
const ROBOT_TRIES = 5;

/* ---- the looks: every story boss he has met, and every enemy as a boss ---- */
const LOOKS = ['mom', 'neighbour', 'principal', 'goalie', 'moose', 'foreman', 'conductor', 'barker', 'bronco', 'chenoa', 'robo-rex', 'magpies', 'banana-slug', 'drizzle', 'octopus', 'raccoon-king', 'hunter-drone', 'xmas-elves', 'xmas-wizard', 'xmas-humbug'];
const LOOK_NAMES = { mom: 'Mom', neighbour: 'Nosy neighbour', principal: 'Principal', goalie: 'Big goalie', moose: 'Moose', foreman: 'Foreman', conductor: 'Conductor', barker: 'Barker', bronco: 'Bronco', chenoa: 'Chenoa', 'robo-rex': 'Robo-Rex', magpies: 'Magpie', 'banana-slug': 'Banana slug', drizzle: 'Storm cloud', octopus: 'Octopus', 'raccoon-king': 'Raccoon King', 'hunter-drone': 'Drone', 'xmas-elves': 'Mr. Tallman', 'xmas-wizard': 'Blizzard Wizard', 'xmas-humbug': 'Humbug' };
const lookName = (l) => (l[0] === 'f' ? X.foeName(l.slice(2)) : LOOK_NAMES[l.slice(2)] || l.slice(2));
const lookOk = (l) => typeof l === 'string' && (l.slice(0, 2) === 'b:' ? LOOKS.indexOf(l.slice(2)) >= 0 && !!ARENA_KINDS[l.slice(2)] : l.slice(0, 2) === 'a:' ? /^a:a\d{1,4}$/.test(l) : l.slice(0, 2) === 'f:' && !!FOE[l.slice(2)]);

/* ---- one boss, whatever was in the save ---- */
const clean = (s, n) => String(s == null ? '' : s).replace(/[<>&"\\]/g, '').replace(/\s+/g, ' ').slice(0, n);
function norm(d) {
  const int = (v, lo, hi, def) => (Number.isInteger(v) ? clamp(v, lo, hi) : def), has = (list, v, def) => (list.some((q) => q[0] === v) ? v : def);
  d = d && typeof d === 'object' ? d : {};
  const atk = (Array.isArray(d.atk) ? d.atk : []).filter((k, i, a) => ATK.some((q) => q[0] === k) && a.indexOf(k) === i).slice(0, 4);
  return { v: 1, name: clean(d.name, 18).trim() || 'My boss', look: lookOk(d.look) ? d.look : 'b:mom', size: int(d.size, 0, 3, 1), color: has(COLORS, d.color, ''), hat: has(HATS, d.hat, ''), float: !!d.float,
    atk: atk.length ? atk : ['toss'], item: has(ITEMS, d.item, 'snow'), help: FOE[d.help] ? d.help : '', smart: int(d.smart, 0, 2, 0), hearts: int(d.hearts, 1, 5, 3), pace: int(d.pace, 0, 2, 1), many: int(d.many, 0, 2, 0), rest: int(d.rest, 0, 2, 1),
    angry: has(ANGRY, d.angry, 'both'), beat: has(BEAT, d.beat, 'stomp'), say: SAY.map((q, k) => clean(d.say && d.say[k] != null ? d.say[k] : q[1], 70)), bot: d.bot && typeof d.bot === 'object' ? { w: int(d.bot.w, 0, ROBOT_TRIES, 0), s: String(d.bot.s) } : null };
}

/* ---- the parts -> numbers. Nothing he picks can go past these limits ---- */
const LIMIT = { windup: 36, rest: 26, tired: 90, speed: 1.6, rain: 4, toss: 3 };
function tune(d) {
  const base = [{ walk: 0.45, windup: 72, rest: 70, tired: 190, speed: 1 }, { walk: 0.7, windup: 56, rest: 54, tired: 155, speed: 1.12 }, { walk: 0.9, windup: 45, rest: 42, tired: 125, speed: 1.24 }][d.smart];
  const faster = d.angry === 'fast' || d.angry === 'both', more = d.angry === 'more' || d.angry === 'both', out = [];
  const list = d.atk.filter((k) => k !== 'charge'), run = d.atk.indexOf('charge') >= 0;   /* a run ends the round (it is dizzy after it), so it comes last */
  for (let k = 0; k < d.hearts; k++) {
    const q = faster ? k : 0, know = more ? Math.min(list.length, Math.ceil(list.length * (k + 1) / Math.max(1, d.hearts))) : list.length;
    let pattern = list.slice(0, Math.max(1, know)); if (run && (!more || k === d.hearts - 1 || !list.length)) pattern = pattern.concat('charge');
    if (pattern.length === 1 && pattern[0] !== 'charge') pattern = pattern.concat(pattern);
    out.push({ walk: base.walk * [0.8, 1, 1.25][d.pace] * (1 + 0.1 * q), windup: Math.max(LIMIT.windup, Math.round(base.windup * [1.2, 1, 0.88][d.pace] * Math.pow(0.92, q))),
      rest: Math.max(LIMIT.rest, Math.round(base.rest * [1.25, 1, 0.8][d.pace] * Math.pow(0.9, q))), tired: Math.max(LIMIT.tired, Math.round(base.tired * [0.7, 1, 1.4][d.rest] * Math.pow(0.95, q))),
      speed: Math.min(LIMIT.speed, base.speed * [0.85, 1, 1.18][d.pace] * (1 + 0.06 * q)), pattern: pattern, n: Math.min(LIMIT.rain, [2, 3, 4][d.many]), throwN: Math.min(LIMIT.toss, [1, 2, 3][d.many]), lanes: [1, 2, 3][d.many], bolts: [1, 2, 3][d.many],
      feint: d.smart > 0 && k > 0, predict: d.smart === 2 && k > 0, minions: d.help && k > 0 ? 1 + (d.many > 0 ? 1 : 0) : 0, calm: d.beat === 'music' ? 1 + (k > 0 ? 1 : 0) : 0 });
  }
  return out;
}

/* ---- the picture of a look: painted by the game's own drawing on a little canvas, then coloured and made bigger ---- */
const FW = 170, FH = 140, FX0 = 85, FY0 = 118;   /* the little canvas, and where its feet stand */
const frames = {}, boxes = {}, foeOf = {};
const canv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const noKinan = { x: FX0 - 60, y: FY0 - 16, w: 10, h: 16, vx: 0, vy: 0, face: 1 };   /* some look at Kinan: in the editor nobody is there */
function onto(c, f) {   /* the game's drawing code draws on the canvas c for a moment */
  const k = { ctx: G.ctx, camX: G.camX, camY: G.camY, viewW: G.viewW, P: G.P }, x = c.getContext('2d');
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, c.width, c.height); x.imageSmoothingEnabled = false; x.save();
  try { G.ctx = x; G.camX = 0; G.camY = 0; G.viewW = c.width; if (!G.P) G.P = noKinan; f(x); } catch (e) { onto.err = e; } finally { G.ctx = k.ctx; G.camX = k.camX; G.camY = k.camY; G.viewW = k.viewW; G.P = k.P; }
  x.restore(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  return x;
}
function lookRaw(c, look, b) {
  const id = look.slice(2);
  onto(c, (x) => {
    if (look[0] === 'a') { x.drawImage(X.art(look), FX0 - 9, FY0 - 17 + (b.state === 'pace' && Math.abs(b.vx) > 0.2 && Math.floor(G.frame / 12) % 2 ? 0 : 1)); return; }   /* his own drawing (builder/makers.js) */
    if (look[0] === 'f') {
      const o = foeOf[id] || (foeOf[id] = makeFoe({ type: id, tx: 0, ty: 0 })), beh = FOE[id].beh;
      Object.assign(o, { alive: true, onGround: false, face: b.face, vx: b.face * (Math.abs(b.vx) > 0.2 ? 0.6 : 0.01), peek: 1, up: true, dead: 0 }); o.x = FX0 - (o.w || 14) / 2; o.y = FY0 - (o.h || 14); o.baseY = o.y; if (beh === 'flyer') o.originX = o.x;
      drawFoe(o);
      return;
    }
    const K = ARENA_KINDS[id], kind = K.base || id, w = K.w, h = K.h, q = Object.assign({}, b, { kind: kind, x: FX0 - w / 2, y: FY0 - h, w: w, h: h, inkTo: 0 }), tired = q.state === 'tired' || q.state === 'dizzy', sp = arenaSprites(kind);
    if (kind === 'goalie' && (tired || q.state === 'charge')) q.state = 'pace';   /* (his dive has its own shape) */
    const A = { kind: kind, K: Object.assign({}, K, { xf: null, lamps: null }), boss: q, floorY: FY0, floorRow: 7, gateL: 0, gateR: 11, c0: 1, n: 10, shots: [], marks: [], lamps: [], flowers: [], spawnQ: [], log: [], state: q.state === 'friend' ? 'friend' : 'fight', calm: 0, stolen: 0, x: null, xf: null, w10: null, ring: null, ink: null, cap: null, said: {} };
    drawArenaBody(A, q, q.x, 0, 1, 1, Math.abs(q.vx) > 0.2 && Math.floor(G.frame / 12) % 2 ? sp[1] : sp[0], tired);
  });
}
function lookBox(look) {   /* how big it really is: the painted part, and where the top of its head is */
  const key = look[0] === 'a' ? look + X.artKey(look) : look; if (boxes[key]) return boxes[key];
  const c = canv(FW, FH), keep = G.frame; lookRaw(c, look, still); G.frame = keep;
  let x0 = FW, x1 = 0, y0 = FH, y1 = 0, top = 0, n = 0; const p = c.getContext('2d').getImageData(0, 0, FW, FH).data;
  for (let y = 0; y < FY0 + 3; y++) for (let x = 0; x < FW; x++) if (p[(y * FW + x) * 4 + 3] > 110) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < x0) { x0 = FX0 - 8; x1 = FX0 + 8; y0 = FY0 - 16; y1 = FY0; }
  for (let y = y0; y < y0 + 3; y++) for (let x = x0; x <= x1; x++) if (p[(y * FW + x) * 4 + 3] > 110) { top += x; n++; }
  return (boxes[key] = { x0: x0, y0: y0, w: x1 - x0 + 1, h: Math.max(8, FY0 - y0), top: n ? top / n : FX0, foot: Math.max(FY0, y1 + 1) });
}
const still = { state: 'wait', t: 0, face: -1, vx: 0, phase: 1, hp: 3, max: 3, cur: null, dir: -1, flash: 0, inv: 0, attackN: 0 };
function paintHat(x, hat, cx, y, k, down) {
  if (!hat) return;
  const R = (c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
  x.save(); x.translate(Math.round(cx), Math.round(y + down * k));   /* worn, not balanced: down over the hair */ x.scale(k, k);
  if (hat === 'crown') { R('#1b1220', -7, -8, 14, 9); R('#f6c445', -6, -3, 12, 3); for (const a of [-6, -1, 4]) R('#f6c445', a, -7, 2, 4); R('#c99a1e', -6, -1, 12, 1); R('#e8364b', -1, -3, 2, 2); R('#6fc8ff', -5, -3, 1, 2); R('#6fc8ff', 4, -3, 1, 2); }
  else if (hat === 'party') { for (let q = 0; q < 10; q++) { const w = 2 + q; R('#1b1220', -w / 2 - 1, -10 + q, w + 2, 1); R(['#ff6fae', '#ff6fae', '#f6c445'][q % 3], -w / 2, -10 + q, w, 1); } R('#7be3a3', -2, -13, 4, 3); }
  else if (hat === 'horns') { for (const s of [-1, 1]) { x.save(); x.scale(s, 1); R('#1b1220', 3, -6, 5, 7); R('#1b1220', 5, -9, 4, 5); R('#e9dcc0', 4, -5, 3, 5); R('#e9dcc0', 6, -8, 2, 4); x.restore(); } }
  else if (hat === 'santa') { R('#1b1220', -8, -10, 14, 11); R('#d8342c', -6, -6, 11, 4); R('#d8342c', -5, -9, 8, 4); R('#d8342c', 3, -8, 4, 3); R('#fff', -7, -2, 14, 3); R('#1b1220', 6, -8, 5, 5); R('#fff', 7, -7, 3, 3); }
  else { R('#1b1220', -8, -7, 16, 8); R('#ff6fae', -7, -6, 5, 6); R('#ff6fae', 2, -6, 5, 6); R('#ffb0d2', -6, -5, 2, 2); R('#ffb0d2', 3, -5, 2, 2); R('#d8427e', -2, -5, 4, 4); }
  x.restore();
}
let work = null, tint = null;
function lookPaint(d, b) {   /* -> a canvas with the boss on it, its feet at FX0, FY0 */
  if (!work) { work = canv(FW, FH); tint = canv(FW, FH); }
  lookRaw(work, d.look, b);
  const x = work.getContext('2d');
  if (d.color) {
    const t = tint.getContext('2d'); t.globalCompositeOperation = 'source-over'; t.globalAlpha = 1; t.clearRect(0, 0, FW, FH); t.drawImage(work, 0, 0);
    const over = (mode, c, a) => { x.globalCompositeOperation = mode; x.globalAlpha = a; x.fillStyle = c; x.fillRect(0, 0, FW, FH); };
    if (d.color === 'ice') { over('color', '#58b8ff', 0.9); over('screen', '#4a8fc8', 0.45); } else if (d.color === 'shadow') { over('color', '#5a3fa0', 0.9); over('multiply', '#4a3a80', 0.75); }
    else { over('color', d.color === 'rainbow' ? 'hsl(' + G.frame * 2 % 360 + ',90%,55%)' : d.color, 0.72); }
    x.globalCompositeOperation = 'destination-in'; x.globalAlpha = 1; x.drawImage(tint, 0, 0); x.globalCompositeOperation = 'source-over';   /* (the colour went over the empty part too: only the boss stays) */
  }
  return work;
}
const scaleOf = (d) => { const B = lookBox(d.look); return SIZES[d.size][1] / Math.max(B.h, B.w * 0.62); };
function bossSize(d) { const B = lookBox(d.look), s = scaleOf(d); return { w: Math.round(clamp(B.w * s * 0.78, 10, 60)), h: Math.round(clamp(B.h * s * 0.96, 10, 56)), s: s }; }
function paintAt(c, d, b, cx, bottom, s, sqX, sqY) {
  const f = lookPaint(d, b), k = c.imageSmoothingEnabled; c.imageSmoothingEnabled = false;
  c.drawImage(f, Math.round(cx - FX0 * s * sqX), Math.round(bottom - FY0 * s * sqY + 1), FW * s * sqX, FH * s * sqY); c.imageSmoothingEnabled = k;
  if (d.hat) { const B = lookBox(d.look), n = clamp(Math.min(B.w, B.h * 1.1) * s / 30, 0.35, 1.5), side = b.face > 0 ? -1 : 1; paintHat(c, d.hat, cx + (B.top - FX0) * s * sqX * side, bottom + 1 - (FY0 - B.y0) * s * sqY, n, d.look[0] === 'b' ? 3.5 : 1.5); }   /* drawn at its own size, so it is sharp on a tiny look too */
}

/* the things only his bosses throw */
function drawOwn(s, sx, sy) {
  const c = G.ctx, R = (q, a, b, w, h) => { c.fillStyle = q; c.fillRect(sx + a, sy + b, w, h); };
  if (s.kind === 'cake') { const w = Math.max(10, s.w | 0); R('#1b1220', -1, 0, w + 2, 11); R('#f7d9a8', 0, 5, w, 5); R('#ff8fc0', 0, 1, w, 4); R('#ffd0e4', 1, 1, w - 2, 1); R('#ff8fc0', 1, 5, 2, 2); R('#ff8fc0', w - 4, 5, 2, 1); R('#e8364b', (w >> 1) - 1, -3, 3, 3); R('#ffb0b8', (w >> 1) - 1, -3, 1, 1); return true; }
  if (s.kind === 'fire') { const f = Math.floor(s.spin / 4) % 2, w = Math.max(9, s.w | 0); R('#b32414', 0, 2, w, 7); R('#ff6a2a', 1, 1 - f, w - 2, 8 + f); R('#ffc23a', 2, 3, w - 4, 5); R('#fff6c8', (w >> 1) - 1, 5, 2, 2); R('#ff6a2a', f ? 2 : w - 4, -2, 2, 3); return true; }
  return false;
}

/* ---- the parts -> a boss for the story's arena (makeArena reads K) ---- */
function kind(raw) {
  const d = norm(raw), N = d.name.toUpperCase(), z = bossSize(d), it = ITEMS.filter((q) => q[0] === d.item)[0], phases = tune(d);
  const line = (id, k) => { const t = d.say[k].trim(); if (!t) return []; ARENA_LINES[id] = [N, t, clamp(t.length / 14 + 1, 2, 6), true]; return [id]; };
  const hi = line('mine_hi', 0), mad = line('mine_mad', 1), bye = line('mine_bye', 2);
  const how = { stomp: 'When ' + N + ' gets tired, jump on top: <b>STOMP!</b>', lamps: 'When ' + N + ' gets tired, run to the <b>glowing lamp!</b>', music: 'Grab the <b>♪ music</b>. When ' + N + ' gets tired, <b>STOMP!</b>', treasure: 'When ' + N + ' gets tired, grab the <b>shiny cap</b> and bring it over!' }[d.beat];
  const mood = '😠 <b>' + N + ' IS ANGRY!</b> ', tell = d.angry === 'same' ? '' : d.angry === 'fast' ? 'Faster now!' : d.angry === 'more' ? 'A new attack!' : 'Faster now, and a new attack!';
  if (!ARENA_ROLLERS.cake) { ARENA_ROLLERS.cake = [14, 11]; ARENA_ROLLERS.fire = [12, 11]; }
  return { mine: true, name: N, who: N, she: 'THEY', w: z.w, h: z.h, scale: 1, draw: 'mine', rowFit: true, shot: it[2], rainShot: it[3], roller: it[4], wave: 'shock', puff: 'shock', minion: d.help || 'sock', sweep: Math.max(52, Math.round(z.w / 2 + 30)),
    hover: d.float ? 44 : 0, lowHover: 0, dive: d.float, soon: 'TOO SOON! WAIT TILL IT GETS TIRED', hint: how, next: phases.map(() => mood), smarter: phases.map(() => tell), bonk: 'BONK!', hugWord: 'FRIENDS!',
    friend: '💖 <b>' + N + ' IS YOUR FRIEND NOW!</b>', lines: { intro: hi, retry: hi, phase: [null, mad[0] || null], first: {}, defeat: bye }, phases: phases,
    lamps: d.beat === 'lamps' ? phases.map((p, k) => k) : null, caps: d.beat === 'treasure' ? [0, 2, 0, 2, 0] : null, capWords: ['A SHINY TREASURE!', 'GOT IT! BRING IT OVER!', 'BRING THE TREASURE OVER!'],
    paint: (A, b, cx, bottom, sqX, sqY) => paintAt(G.ctx, d, b, cx, bottom, z.s, sqX, sqY), drawShot: drawOwn };
}
/* the room in a level: its floor is always whole, whatever was dug there */
const roomOf = (b) => (b && b.x && b.x.boss ? b.x.t.filter((q) => q[0] === 'boss')[0] || null : null);
function arena(b, room, cells, heights) {
  const c0 = room[1], w = room[3], fr = room[2] + room[4], up = bUp(b), K = kind(b.x.boss), n = w - 2;
  for (let x = c0; x < c0 + w; x++) { cells[(fr + up) * b.w + x] = cells[(fr + up) * b.w + x] || 1; heights[x] = fr * T; }
  if (K.lamps) {   /* one lamp a hit, spread over the room: far left, far right, and inwards, so there is always a run to it */
    const m = K.lamps.length, at = K.lamps.map((q, k) => Math.round((k + 1) * n / (m + 1))); K.lamps = at.map((q, k) => (k % 2 ? at[m - 1 - (k >> 1)] : at[k >> 1]));
  }
  let cp = c0 - 3; while (cp > 0 && heights[cp] == null) cp--;
  return { K: K, col: c0 + 1, cols: n, checkpoint: { col: Math.max(0, cp), row: heights[cp] == null ? fr - 1 : Math.round(heights[cp] / T) - 1 } };
}

/* ============================================================
   IN THE EDITOR: the room
   ============================================================ */
const nowB = () => (G.builder ? G.builder.b : null);
function place(t, was) {   /* a tap with the boss tool: the room stands there (or the maker opens, when he taps the room he has) */
  const B = G.builder, b = B.b, old = b.x.t.filter((q) => q[0] === 'boss')[0], up = bUp(b);
  if (old && b.x.boss && t.tx >= old[1] && t.tx < old[1] + old[3] && t.ty >= old[2] && t.ty <= old[2] + old[4]) { setTimeout(maker, 0); return; }
  const w = Math.min((B.roomW || 24) + 2, b.w - 8);
  if (b.w < 40) { toast('This level is too short for a boss room. Make it longer with 📏 <b>Size</b>.', 2600); return; }
  let fr = clamp(t.ty, 5, ROWS - 1);   /* the floor: the ground he tapped, or the first ground under his finger */
  while (fr > 5 && hard(B, t.tx, fr) && hard(B, t.tx, fr - 1)) fr--;
  while (fr < 11 && !hard(B, t.tx, fr)) fr++;
  fr = clamp(fr, 7, 13);
  const x0 = clamp(t.tx - (w >> 1), 4, b.w - 4 - w), top = Math.max(-up, fr - 9);
  const mine = (x) => was && x > was[1] && x < was[1] + was[3] - 1;   /* a wider or smaller room: what he built inside it stays */
  for (let x = x0; x < x0 + w; x++) {
    if (!mine(x)) for (let y = top; y < fr; y++) { const k = bIdx(b, x, y); B.g[k] = 0; delete b.gifts[k]; }
    for (let y = fr; y < ROWS; y++) { const k = bIdx(b, x, y); if (!B.g[k] || B.g[k] >= 6 || y === fr) B.g[k] = 1; delete b.gifts[k]; }
  }
  const inside = (q) => q[0] >= x0 && q[0] < x0 + w && q[1] >= top && q[1] <= fr;
  b.foes = b.foes.filter((q) => !inside(q) || mine(q[0])); b.candles = b.candles.filter((q) => !inside(q) || q[1] < fr && q[0] > x0 && q[0] < x0 + w - 1);
  b.x.t = b.x.t.filter((q) => q !== old && !(q[1] < x0 + w && q[1] + q[3] > x0 && q[2] < fr + 1 && q[2] + q[4] > top && !mine(q[1])));
  let moved = '';
  if (b.boss != null) { const x = Math.min(b.w - 2, b.bossAt + 6); if (!b.goal) b.goal = [x, standAt(B, x, GROUND)]; moved = ' Your boss takes the place of the one from the story. The 🚩 flag is where it was.'; delete b.boss; delete b.bossAt; }
  b.x.t.push(['boss', x0, top, w, fr - top]); if (!b.x.boss) b.x.boss = starter();
  if (b.goal && b.goal[0] >= x0 - 1 && b.goal[0] <= x0 + w) { b.goal = [Math.min(b.w - 2, x0 + w + 2), standAt(B, Math.min(b.w - 2, x0 + w + 2), fr)]; moved += ' The 🚩 flag moved behind the room.'; }
  if (b.start[0] >= x0 - 1 && b.start[0] <= x0 + w) { b.start = [Math.max(0, x0 - 3), standAt(B, Math.max(0, x0 - 3), fr)]; moved += ' Kinan starts in front of it.'; }
  B.changed = true; if (!was) SFX.boss(); const first = !old && !was;
  if (moved) toast(moved.trim(), 2200);
  if (first) setTimeout(() => { if (G.builder === B) maker(); }, 0);
}
const hard = (B, x, y) => { if (y >= ROWS) return true; if (x < 0 || x >= B.b.w || y < -bUp(B.b)) return false; const v = B.g[bIdx(B.b, x, y)]; return v >= 1 && v <= 6 || v >= 10; };
function standAt(B, x, row) { let y = row - 1; while (y > 1 && hard(B, x, y)) y--; while (y < ROWS - 2 && !hard(B, x, y + 1)) y++; if (!hard(B, x, y + 1)) { B.g[bIdx(B.b, x, row)] = 1; y = row - 1; } return y; }
function starter() {
  const met = X.looks(); return norm({ name: 'Boss ' + pickOne(['Boom', 'Grump', 'Wobble', 'Zap', 'Thunder', 'Pickle']), look: met.indexOf('b:moose') >= 0 ? 'b:moose' : met[0] || 'b:mom', size: 2, atk: ['toss', 'slam'], item: 'snow', smart: 0, hearts: 3, angry: 'both', help: '' });
}
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
function dice() {   /* 🎲 everything by chance (his typed lines stay) */
  const d = nowB().x.boss, shuffled = ATK.map((q) => q[0]).sort(() => Math.random() - 0.5);
  return norm({ name: d.name, say: d.say, look: pickOne(X.looks()), size: pickOne([0, 1, 1, 2, 2, 3]), color: pickOne(COLORS)[0], hat: pickOne(HATS)[0], float: Math.random() < 0.2, atk: shuffled.slice(0, pickOne([2, 3, 3, 4])), item: pickOne(ITEMS)[0],
    help: Math.random() < 0.35 ? pickOne(X.foes()) : '', smart: pickOne([0, 1, 1, 2]), hearts: pickOne([2, 3, 3, 4]), pace: pickOne([0, 1, 1, 2]), many: pickOne([0, 1, 1, 2]), rest: pickOne([1, 1, 2]), angry: pickOne(ANGRY)[0], beat: pickOne(['stomp', 'stomp', 'lamps', 'music', 'treasure']) });
}
/* the room in the editor's picture: two gates, the floor, the boss waiting inside */
let drawn = null;
function drawRoom(t, ox) {
  const b = nowB(); if (!b || !b.x.boss) return;
  const c = G.ctx, x = t[1] * T - ox, y = t[2] * T, w = t[3] * T, fy = (t[2] + t[4]) * T; if (x > 2000 || x + w < -100) return;
  const key = JSON.stringify(b.x.boss); if (!drawn || drawn.key !== key) drawn = { key: key, d: norm(b.x.boss) };
  const d = drawn.d, z = bossSize(d);
  c.fillStyle = 'rgba(232,54,75,.10)'; c.fillRect(x, y, w, fy - y);
  for (const gx of [x, x + w - T]) { c.fillStyle = 'rgba(17,19,43,.55)'; c.fillRect(gx, y, T, fy - y); c.fillStyle = '#7a8296'; for (const k of [2, 7, 12]) c.fillRect(gx + k, y, 2, fy - y); c.fillStyle = gx === x ? '#f6c445' : '#e8364b'; c.fillRect(gx - 1, y, T + 2, 3); }
  c.fillStyle = '#e8364b'; for (let k = T; k < w - T; k += 12) c.fillRect(x + k, fy - 1, 6, 2);
  const cx = x + w - 5 * T, hop = Math.sin(G.frame / 26) * (d.float ? 3 : 0), bottom = fy - (d.float ? 44 : 0) + hop;
  c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(cx, fy - 1, z.w * 0.7, 3, 0, 0, 6.284); c.fill();
  paintAt(c, d, still, cx, bottom, z.s, 1, 1);
  c.font = 'bold 8px "Pixelify Sans",monospace'; c.textAlign = 'center'; const s = d.name.toUpperCase(), ty = Math.max(y + 12, bottom - z.h - (d.hat ? 22 : 9));
  c.fillStyle = '#1b1220'; c.fillText(s, cx + 1, ty + 1); c.fillStyle = '#ffd0d6'; c.fillText(s, cx, ty);
}

/* ============================================================
   THE BOSS MAKER: the boss moves on one side, his choices are on the other. Every tap shows at once.
   ============================================================ */
let tab = 'look', show = null, raf = 0;
const chip = (on, attr, label) => '<button type="button" class="bopt mchip' + (on ? ' on' : '') + '" ' + attr + ' aria-pressed="' + on + '">' + label + '</button>';
const row = (label, list, cur, key) => '<div class="mrow"><b>' + label + '</b><div class="mchips">' + list.map((q, k) => chip(k === cur, 'data-set="' + key + ':' + k + '"', q)).join('') + '</div></div>';
function maker(opt) {
  const B = G.builder; if (!B || !B.b.x.boss) return;
  if (typeof opt === 'string') tab = opt;
  B.b.x.boss = norm(B.b.x.boss);
  const p = X.panel(''); p.classList.add('xmore', 'mk'); B.maker = true;
  p.innerHTML = '<div class="mkl"><div class="mkname"><input id="mkName" maxlength="18" aria-label="The name of your boss" value="' + escAttr(B.b.x.boss.name) + '"><button type="button" class="bopt" id="mkDice" aria-label="Surprise me">🎲</button></div>' +
    '<canvas id="mkShow" width="216" height="' + (window.innerHeight > window.innerWidth ? 118 : 164) + '" aria-hidden="true"></canvas><p class="mksay" id="mkSay" role="status"></p>' +
    '<div class="mkgo"><button type="button" class="bopt" id="mkBot">🤖 Can I beat it?</button><button type="button" class="bopt go" id="mkTry">▶ Fight</button><button type="button" class="bopt" id="mkOk">Done</button></div></div>' +
    '<div class="mkr"><div class="mktour" id="mkTour" hidden></div><div class="xtabs" id="mkTabs"></div><div class="xbody" id="mkBody"></div></div>';
  $('#mkName', p).addEventListener('change', (e) => { change((d) => { d.name = clean(e.target.value, 18).trim() || d.name; }); e.target.value = nowB().x.boss.name; });
  $('#mkName', p).addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') e.target.blur(); });
  $('#mkDice', p).addEventListener('click', () => { SFX.gift(); X.push(); nowB().x.boss = dice(); X.commit(); fill(); say('Surprise! Tap 🎲 again, or change any part.'); });
  $('#mkOk', p).addEventListener('click', () => { SFX.click(); close(); });
  $('#mkTry', p).addEventListener('click', () => { SFX.click(); fight(); });
  $('#mkBot', p).addEventListener('click', () => { SFX.click(); robot(); });
  show = { t: 0, k: 0, part: 'idle' }; X.tour();
  fill(); verdictLine();
  cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
}
function close() { cancelAnimationFrame(raf); show = null; if (G.builder) G.builder.maker = false; bPanelClose(); if (G.builder) X.toolbar(); }
const say = (h) => { const q = $('#mkSay'); if (q) q.innerHTML = h; };
function verdictLine() {
  const b = nowB(), d = b.x.boss; if (!d.bot) { say(''); return; }
  say(d.bot.s !== mineSig(b) ? '🤖 You changed something since my last try.' : d.bot.w ? '🤖 I won ' + d.bot.w + ' of ' + ROBOT_TRIES + ' tries.' : '🔥 <b>Super hard!</b> The robot can\'t beat it.');
}
function change(f) { const b = nowB(); X.push(); f(b.x.boss); b.x.boss = norm(b.x.boss); X.commit(); X.tour(); }
const pic = (key, w, h) => '<canvas width="' + w + '" height="' + h + '" data-mk="' + key + '" aria-hidden="true"></canvas>';
function fill() {
  const p = $('#bPanel'), d = nowB().x.boss, body = $('#mkBody', p), keep = body.scrollTop; if (!body) return;
  $('#mkName', p).value = d.name;
  $('#mkTabs', p).innerHTML = [['look', 'Look'], ['atk', 'Attacks'], ['fight', 'Fight'], ['say', 'Talk']].map((q) => '<button type="button" class="bopt' + (tab === q[0] ? ' on' : '') + '" data-mt="' + q[0] + '">' + q[1] + '</button>').join('');
  let h = '';
  if (tab === 'look') {
    const mine = others(), all = X.looks();
    h = row('Size', SIZES.map((q) => q[0]), d.size, 'size') +
      '<div class="mrow"><b>Color</b><div class="mchips">' + COLORS.map((q) => '<button type="button" class="mkcol' + (d.color === q[0] ? ' on' : '') + '" data-col="' + q[0] + '" aria-label="' + q[1] + '" title="' + q[1] + '" style="background:' + swatch(q[0]) + '"></button>').join('') + '</div></div>' +
      '<div class="mrow"><b>Hat</b><div class="mchips">' + HATS.map((q) => chip(d.hat === q[0], 'data-hat="' + q[0] + '"', q[1])).join('') + '</div></div>' +
      '<div class="mrow"><b>Moves</b><div class="mchips">' + chip(!d.float, 'data-float=""', 'Walks') + chip(d.float, 'data-float="1"', 'Floats in the air') + '</div></div>' +
      '<h4>My drawings</h4><div class="xgrid mksm">' + X.drawings().map((a) => '<button type="button" class="xcard' + (d.look === a[0] ? ' on' : '') + '" data-look="' + a[0] + '">' + pic(a[0], 40, 36) + '<b>' + escAttr(a[1]) + '</b></button>').join('') + '<button type="button" class="xcard mnew" data-draw="1"><span class="mplus">✏️</span><b>Draw it</b></button></div>' +
      (mine.length ? '<h4>My bosses</h4><div class="xgrid">' + mine.map((m, k) => '<button type="button" class="xcard" data-mine="' + k + '">' + pic('mine' + k, 52, 44) + '<b>' + escAttr(m.name) + '</b></button>').join('') + '</div>' : '') +
      '<h4>Who is it?</h4><div class="xgrid">' + all.map((l) => '<button type="button" class="xcard' + (d.look === l ? ' on' : '') + '" data-look="' + l + '">' + pic(l, 52, 44) + '<b>' + escAttr(lookName(l)) + '</b></button>').join('') + '</div>';
  } else if (tab === 'atk') {
    h = '<p class="tiny mlead">Pick up to 4. It uses them in this order.</p><div class="xgrid">' + ATK.map((q) => { const n = d.atk.indexOf(q[0]); return '<button type="button" class="xcard' + (n >= 0 ? ' on' : '') + '" data-atk="' + q[0] + '" aria-pressed="' + (n >= 0) + '">' + (n >= 0 ? '<i class="mnum">' + (n + 1) + '</i>' : '') + pic('atk' + q[0], 52, 40) + '<b>' + q[1] + '</b></button>'; }).join('') + '</div>' +
      '<h4>What does it throw?</h4><div class="xgrid mksm">' + ITEMS.map((q) => '<button type="button" class="xcard' + (d.item === q[0] ? ' on' : '') + '" data-item="' + q[0] + '">' + pic('item' + q[0], 44, 24) + '<b>' + q[1] + '</b></button>').join('') + '</div>' +
      row('How much', MANY, d.many, 'many') +
      '<h4>Helpers after each hit</h4><div class="xgrid mksm">' + [''].concat(X.foes()).map((f) => '<button type="button" class="xcard' + (d.help === f ? ' on' : '') + '" data-help="' + f + '">' + (f ? pic('f:' + f, 44, 30) + '<b>' + escAttr(X.foeName(f)) + '</b>' : '<b>Nobody</b>') + '</button>').join('') + '</div>';
  } else if (tab === 'fight') {
    h = row('How smart', SMART.map((q) => q[0]), d.smart, 'smart') + '<p class="tiny mlead">' + SMART[d.smart][1] + '</p>' + row('Hits to win', ['1', '2', '3', '4', '5'], d.hearts - 1, 'hearts') + row('Speed', PACE, d.pace, 'pace') + row('Rests', REST, d.rest, 'rest') +
      row('After a hit', ANGRY.map((q) => q[1]), ANGRY.findIndex((q) => q[0] === d.angry), 'angry') + '<h4>What beats it?</h4>' + BEAT.map((q) => '<button type="button" class="xrow mbeat' + (d.beat === q[0] ? ' on' : '') + '" data-beat="' + q[0] + '" aria-pressed="' + (d.beat === q[0]) + '"><span><b>' + q[1] + '</b><small>' + q[2] + '</small></span></button>').join('') +
      row('Room', WIDE.map((q) => q[1]), Math.max(0, WIDE.findIndex((q) => q[0] === roomOf(nowB())[3] - 2)), 'room');
  } else {
    h = SAY.map((q, k) => '<label class="mline"><b>' + q[0] + '</b><input data-say="' + k + '" maxlength="70" value="' + escAttr(d.say[k]) + '" placeholder="(nothing)"></label>').join('') + '<p class="tiny mlead">The words show under the fight. If voices are on, your device reads them out loud.</p>';
  }
  body.innerHTML = h; body.scrollTop = fill.tab === tab ? keep : 0; fill.tab = tab;
  if (tab === 'atk' && show && show.last !== undefined) show.k = Math.max(0, d.atk.indexOf(show.last));
  pictures(body, d); tourPaint();
  const on = (sel, f) => $$(sel, p).forEach((x) => x.addEventListener('click', () => f(x)));
  on('[data-mt]', (x) => { SFX.click(); tab = x.dataset.mt; fill(); });
  on('#mkBody [data-set]', (x) => {
    const q = x.dataset.set.split(':'), v = Number(q[1]); SFX.click();
    if (q[0] === 'room') { resize(WIDE[v][0]); fill(); return; }
    change((o) => { if (q[0] === 'hearts') o.hearts = v + 1; else if (q[0] === 'angry') o.angry = ANGRY[v][0]; else o[q[0]] = v; }); fill();
  });
  on('[data-col]', (x) => { SFX.click(); change((o) => { o.color = x.dataset.col; }); fill(); });
  on('[data-hat]', (x) => { SFX.click(); change((o) => { o.hat = x.dataset.hat; }); fill(); });
  on('[data-float]', (x) => { SFX.click(); change((o) => { o.float = !!x.dataset.float; }); fill(); });
  on('[data-draw]', () => { SFX.click(); cancelAnimationFrame(raf); show = null; X.paint({ for: 'boss' }); });
  on('[data-look]', (x) => { SFX.pop(); change((o) => { o.look = x.dataset.look; }); fill(); });
  on('[data-mine]', (x) => { SFX.pop(); const m = others()[Number(x.dataset.mine)]; if (m) { X.push(); nowB().x.boss = norm(Object.assign({}, m, { bot: null })); X.commit(); fill(); } });
  on('[data-atk]', (x) => {
    const k = x.dataset.atk, n = d.atk.indexOf(k), info = ATK.filter((q) => q[0] === k)[0];
    if (n >= 0 && d.atk.length === 1) { SFX.pop(); say('It needs one attack at least.'); return; }
    if (n < 0 && d.atk.length >= 4) { SFX.pop(); say('Four is the most. Tap one of its attacks to take it away.'); return; }
    SFX.click(); change((o) => { if (n >= 0) o.atk.splice(n, 1); else o.atk.push(k); });
    if (n < 0) { say('<b>' + info[1] + ':</b> ' + info[2]); if (show) { show.last = k; show.part = 'idle'; show.t = 20; } } else say('');
    fill();
  });
  on('[data-item]', (x) => { SFX.click(); change((o) => { o.item = x.dataset.item; }); if (show) { const a = nowB().x.boss.atk, i = a.findIndex((k) => /toss|rain|roll|blow/.test(k)); if (i >= 0) { show.last = a[i]; show.k = i; show.part = 'idle'; show.t = 20; } else say('Give it <b>Throw</b>, <b>Rain</b> or <b>Roll</b> to use this.'); } fill(); });
  on('[data-help]', (x) => { SFX.click(); change((o) => { o.help = x.dataset.help; }); fill(); });
  on('[data-beat]', (x) => { SFX.click(); change((o) => { o.beat = x.dataset.beat; }); fill(); });
  $$('[data-say]', p).forEach((x) => { x.addEventListener('change', () => change((o) => { o.say[Number(x.dataset.say)] = clean(x.value, 70); })); x.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') x.blur(); }); });
}
function others() {   /* the bosses in his other levels: one tap brings one here */
  const now = nowB(), seen = {}; return (G.progress.builds || []).filter((b) => b !== now && b.x && b.x.boss && String(b.x.boss.look)[0] !== 'a').map((b) => norm(b.x.boss)).filter((d) => { const k = JSON.stringify(Object.assign({}, d, { bot: 0 })); if (seen[k]) return false; seen[k] = 1; return true; }).slice(0, 8);
}
function resize(n) {
  const B = G.builder, b = B.b, t = roomOf(b); if (!t || t[3] === n + 2) return;
  X.push(); B.roomW = n; b.x.t = b.x.t.filter((q) => q !== t); place({ tx: t[1] + (t[3] >> 1), ty: t[2] + t[4] }, t); X.commit();
}

/* little pictures on the cards (a look is painted once) */
const kept = {};
function pictures(root, d) {
  const keep = G.frame; G.frame = 0; const mine = others();
  $$('canvas[data-mk]', root).forEach((c) => {
    const x = c.getContext('2d'), k = c.dataset.mk, w = c.width, h = c.height; x.imageSmoothingEnabled = false;
    const key = /^(b:|f:)/.test(k) ? k + w + 'x' + h : ''; if (key && kept[key]) { x.drawImage(kept[key], 0, 0); return; }
    if (/^atk/.test(k)) { atkPic(x, k.slice(3), d, w, h); return; }
    if (/^item/.test(k)) { const it = ITEMS.filter((q) => q[0] === k.slice(4))[0]; shotPic(x, it[2], 6, 6, 10, 10); const r = ARENA_ROLLERS[it[4]] || [10, 9]; shotPic(x, it[4], 24, 6 + (10 - r[1]) / 2, r[0], r[1]); return; }
    const q = /^mine/.test(k) ? mine[Number(k.slice(4))] : { look: k, color: '', hat: '', size: 1 }; if (!q) return;
    const B = lookBox(q.look), s = Math.min((w - 4) / B.w, (h - 5) / B.h, 2.4); paintAt(x, q, still, w / 2 - (B.x0 + B.w / 2 - FX0) * s, h - 2, s, 1, 1);
    if (key) { const z = kept[key] = canv(w, h); z.getContext('2d').drawImage(c, 0, 0); }
  });
  G.frame = keep;
}
function shotPic(x, k, sx, sy, w, h, spin) { const keep = G.ctx; G.ctx = x; try { const s = { kind: k, w: w, h: h, vx: 1, vy: 1, spin: spin || 0 }; if (!drawOwn(s, sx, sy)) drawArenaShot(s, sx, sy); } catch (e) { /* a picture is only a picture */ } G.ctx = keep; }
function atkPic(x, k, d, w, h) {
  const it = ITEMS.filter((q) => q[0] === d.item)[0], B = lookBox(d.look), s = Math.min(17 / B.h, 18 / B.w), f = h - 5, R = (c, a, b, q, z) => { x.fillStyle = c; x.fillRect(a, b, q, z); };
  const boss = (cx, y) => paintAt(x, d, still, cx - (B.x0 + B.w / 2 - FX0) * s, y, s, 1, 1), shot = (kd, a, b) => shotPic(x, kd, a, b, 10, 9), roll = ARENA_ROLLERS[it[4]] || [10, 9];
  R('#5a8fd0', 0, 0, w, f); R('#8a5a3a', 0, f, w, 5); R('#c98f52', 0, f, w, 1);
  if (k === 'toss') { boss(40, f); shot(it[2], 22, 4); shot(it[2], 5, 13); }
  else if (k === 'rain') { for (const a of [4, 21, 38]) { shot(it[3], a, a === 21 ? 12 : 4); R('rgba(0,0,0,.35)', a, f - 2, 10, 2); } }
  else if (k === 'roll') { boss(41, f); shotPic(x, it[4], 8, f - roll[1], roll[0], roll[1]); R('#fff', 25, f - 4, 5, 1); R('#fff', 26, f - 7, 4, 1); }
  else if (k === 'charge') { boss(17, f); for (const a of [6, 11, 16]) R('#fff', 31, f - a, 14 - a / 2, 1); }
  else if (k === 'slam') { boss(26, f - 12); x.strokeStyle = '#ff3b3b'; x.lineWidth = 2; x.beginPath(); x.ellipse(26, f - 2, 14, 3, 0, 0, 6.284); x.stroke(); R('#fff', 14, f - 14, 1, 7); R('#fff', 38, f - 14, 1, 7); }
  else if (k === 'wave') { boss(26, f); shotPic(x, 'shock', 5, f - 7, 10, 7); shotPic(x, 'shock', 38, f - 7, 10, 7); }
  else if (k === 'blow') { boss(41, f); for (const a of [6, 12, 18]) { R('#e6f5ff', 6 + a % 4 * 2, f - a - 2, 20, 1); R('#e6f5ff', 4 + a % 4 * 2, f - a - 1, 5, 1); } }
  else if (k === 'sweep') { x.strokeStyle = '#ff3b3b'; x.lineWidth = 2; x.beginPath(); x.ellipse(26, f - 3, 22, 5, 0, 0, 6.284); x.stroke(); boss(26, f); }
  else if (k === 'lanes') { for (const a of [6, 34]) { R('rgba(160,215,255,.55)', a, 0, 12, f); for (let q = 0; q < 5; q++) R('#e6f5ff', a + 2 + q * 4 % 10, q * 7, 1, 5); } }
  else if (k === 'bolt') { for (const a of [12, 36]) { R('#fff8c0', a, 0, 3, 11); R('#f6c445', a - 4, 10, 6, 3); R('#fff8c0', a - 4, 12, 3, 11); R('#f6c445', a - 7, 22, 6, 3); R('#fff8c0', a - 7, 24, 2, f - 24); } }
  else { shotPic(x, 'magpie', 6, 6, 12, 8); shotPic(x, 'magpie', 28, 15, 12, 8); for (const a of [8, 30]) R('rgba(0,0,0,.35)', a, f - 2, 12, 2); }
}

/* the moving picture: it stands, warns, attacks, gets tired */
function tick() {
  const c = $('#mkShow'), b = nowB(); if (!show || !c || !b || !b.x.boss) { show = null; return; }
  raf = requestAnimationFrame(tick);
  if (document.hidden || (tick.n = (tick.n || 0) + 1) % 2) return;
  const x = c.getContext('2d'), W0 = c.width, H0 = c.height, d = b.x.boss, z = bossSize(d), f = H0 - 16, it = ITEMS.filter((q) => q[0] === d.item)[0], S = show, R = (q, a, e, w, h) => { x.fillStyle = q; x.fillRect(a, e, w, h); };
  S.t += 2; if (S.k >= d.atk.length) S.k = 0; const k = d.atk[S.k];
  const LEN = { idle: 36, windup: 54, act: 76, tired: 110 }; if (S.t > LEN[S.part]) { S.t = 0; if (S.part === 'idle') S.part = 'windup'; else if (S.part === 'windup') S.part = 'act'; else if (S.part === 'act') { S.k++; S.part = S.k >= d.atk.length ? 'tired' : 'idle'; if (S.k >= d.atk.length) S.k = 0; } else S.part = 'idle'; }
  const u = S.t / LEN[S.part], th = G.L && G.L.th, sky = th && th.sky ? th.sky : ['#2b3a78', '#5a6bb0'], g = x.createLinearGradient(0, 0, 0, f); g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1] || sky[0]); x.imageSmoothingEnabled = false;
  x.globalAlpha = 1; x.fillStyle = g; x.fillRect(0, 0, W0, H0); R(th && th.ground ? th.ground : '#7a4a2e', 0, f, W0, 16); R(th && th.top ? th.top : '#c98f52', 0, f, W0, 3);
  let cx = 152, y = f - (d.float && S.part !== 'tired' ? 34 + Math.sin(G.frame / 14) * 2 : 0), st = S.part === 'idle' ? 'pace' : S.part === 'act' ? 'recover' : S.part, face = -1, sq = [1, 1], vx = S.part === 'idle' ? 0.5 : 0;
  if (S.part === 'windup') { sq = [1.05, 0.93]; cx += S.t % 6 < 3 ? -1 : 1; } if (S.part === 'tired') sq = [1.12, 0.82];
  if (S.part === 'act') {
    if (k === 'charge') { st = 'charge'; const v = u < 0.6 ? u / 0.6 : 1; cx = 152 - 112 * v + (u > 0.6 ? (u - 0.6) / 0.4 * 112 : 0); face = u > 0.6 ? 1 : -1; vx = 2; }
    if (k === 'slam') { st = 'leap'; const v = Math.min(1, u / 0.6); cx = 152 - 60 * v; y = f - Math.sin(v * Math.PI) * 52; if (u > 0.8) cx = 92 + (u - 0.8) / 0.2 * 60; }
    if (k === 'sweep') { st = 'sweep'; face = Math.floor(S.t / 8) % 2 ? 1 : -1; } if (k === 'blow') st = 'blow';
  }
  const mark = (a, w) => { x.fillStyle = 'rgba(0,0,0,.4)'; x.beginPath(); x.ellipse(a, f - 1, w || 8, 3, 0, 0, 6.284); x.fill(); }, ring = (a, w) => { x.strokeStyle = '#ff3b3b'; x.lineWidth = 2; x.beginPath(); x.ellipse(a, f - 2, w, 5, 0, 0, 6.284); x.stroke(); };
  const warn = S.part === 'windup' || S.part === 'act' && u < 0.55, many = [1, 2, 3][d.many];
  if (warn && k === 'rain') for (let q = 0; q <= many; q++) mark(26 + q * 32); if (warn && k === 'swoop') for (let q = 0; q < many; q++) mark(34 + q * 40); if (warn && k === 'slam') ring(92, 24); if (warn && k === 'sweep') ring(152, Math.min(60, z.w / 2 + 28));
  mark(cx, z.w * 0.7);
  paintAt(x, d, Object.assign({}, still, { state: st, t: 30, face: face, vx: vx, cur: k, phase: 1 }), cx, y, z.s, sq[0], sq[1]);
  if (S.part === 'windup') { x.fillStyle = '#ff6b6b'; x.font = 'bold 16px monospace'; x.textAlign = 'center'; x.fillText('!', cx, y - z.h - (d.hat ? 16 : 5)); }
  if (S.part === 'tired') { const by = Math.round(y - z.h * 0.82 - (d.hat ? 22 : 12) + Math.sin(G.frame / 7) * 2); if (d.beat === 'stomp' || d.beat === 'music') { x.fillStyle = '#f6c445'; x.beginPath(); x.moveTo(cx - 7, by - 6); x.lineTo(cx + 7, by - 6); x.lineTo(cx, by + 4); x.fill(); } else { x.font = '13px sans-serif'; x.textAlign = 'center'; x.fillText('💤', cx, by + 2); if (d.beat === 'lamps') { R('#2b2f45', 40, f - 26, 3, 26); x.fillStyle = '#ffe28a'; x.beginPath(); x.arc(41.5, f - 28, 6, 0, 6.284); x.fill(); } else { x.fillStyle = '#f6c445'; x.beginPath(); x.arc(70, f - 9, 6, 0, 6.284); x.fill(); R('#fff3b0', 68, f - 12, 2, 2); } } }
  if (S.part === 'act') {
    const one = (kd, a, e, w, h) => shotPic(x, kd, Math.round(a), Math.round(e), w || 10, h || 10, S.t);
    if (k === 'toss') for (let q = 0; q < many; q++) { const v = Math.min(1, u * 1.3), tx = 60 - q * 26; if (v < 1) one(it[2], lerp(cx, tx, v), lerp(y - z.h, f - 9, v) - Math.sin(v * Math.PI) * 42); }
    if (k === 'rain') for (let q = 0; q <= many; q++) if (u < 0.8) one(it[3], 21 + q * 32, lerp(-10, f - 10, Math.min(1, u * 1.5)));
    if (k === 'roll' || k === 'blow') { const r = ARENA_ROLLERS[it[4]] || [10, 9]; one(it[4], cx - 16 - u * 170, f - r[1], r[0], r[1]); }
    if (k === 'blow') { x.fillStyle = 'rgba(230,245,255,.7)'; for (let q = 0; q < 7; q++) x.fillRect((cx - 30 - (S.t * 4 + q * 37) % 130), f - 14 - q * 8, 16, 1); }
    if (k === 'wave' || k === 'slam' && u > 0.6) { const v = k === 'wave' ? u : (u - 0.6) * 1.6, c0 = k === 'wave' ? cx : 92; for (const s of [-1, 1]) one('shock', c0 - 5 + s * (z.w / 2 + v * 130), f - 7, 10, 7); }
    if (k === 'lanes' || k === 'bolt') for (let q = 0; q < many; q++) { const a = 26 + q * 44; if (k === 'lanes') { x.fillStyle = 'rgba(160,215,255,.5)'; x.fillRect(a - 12, 0, 24, f); x.fillStyle = '#e6f5ff'; for (let e = 0; e < 8; e++) x.fillRect(a - 10 + e * 7 % 20, (S.t * 5 + e * 23) % f, 1, 7); } else if (Math.floor(u * 5) === q + 1) { R('#fff8c0', a, 0, 3, f * 0.4); R('#f6c445', a - 6, f * 0.4, 9, 3); R('#fff8c0', a - 6, f * 0.4, 3, f * 0.6); } else ring(a, 9); }
    if (k === 'swoop') for (let q = 0; q < many; q++) { const v = clamp(u * 1.5 - q * 0.2, 0, 1); if (v > 0 && v < 1) one('magpie', 34 + q * 40 + (0.5 - v) * 150, f - 9 - Math.abs(2 * v - 1) * 100, 12, 8); }
  }
  x.fillStyle = 'rgba(17,19,43,.72)'; const word = S.part === 'tired' ? 'It is tired!' : ATK.filter((q) => q[0] === k)[0][1]; x.font = 'bold 10px "Pixelify Sans",monospace'; x.textAlign = 'left'; const tw = x.measureText(word).width; x.fillRect(4, 4, tw + 10, 15); x.fillStyle = '#ffe9a8'; x.fillText(word, 9, 15);
}
const lerp = (a, b, k) => a + (b - a) * k;

/* ---- ▶ Fight: straight to the boss room ---- */
function fight() {
  const b = nowB(), t = roomOf(b); if (!t) return;
  const B = G.builder; if (B.tour && B.tour.lesson) { X.play(); return; }
  cancelAnimationFrame(raf); show = null; X.commit(); X.saveBuild(b); bPanelClose();
  playCustom(b, { from: X.standBefore(t), safe: !!G.progress.bSafe, editor: true, note: '' });
}

/* ============================================================
   🤖 CAN I BEAT IT? The game's own test robot fights the boss five times, as fast as this device can work it out. It has three hearts
   and sees what a kid sees; from try to try its fingers get a little slower. Then it says how it went, and how to fix what stopped it.
   ============================================================ */
let R = null;
const SLOW = [0, 2, 4, 6, 8];   /* how many pictures late its fingers are, try by try */
function robot() {
  const b = nowB(), t = roomOf(b); if (!t) return;
  const wall = roomTrouble(b, t); cancelAnimationFrame(raf); show = null;
  X.commit(); if (!b.temp) X.saveBuild(b); bPanelClose();
  const B = G.builder, tour = B.tour; if (B.tour) B.tour = null;
  R = { b: b, t: t, n: 0, wins: 0, tries: [], view: { cam: B.cam, camY: B.camY }, on: AudioSys.on, L: null, q: [], wall: wall, tour: tour, heart: 0 };
  AudioSys.on = false; el.stage.classList.add('botrun');
  let bar = $('#botBar'); if (!bar) { bar = document.createElement('div'); bar.id = 'botBar'; bar.className = 'botbar'; el.stage.appendChild(bar); }
  bar.innerHTML = '<span id="botSay" role="status"></span><button type="button" class="bopt" id="botStop">Stop</button>'; bar.hidden = false;
  $('#botStop').addEventListener('click', () => { AudioSys.on = R ? R.on : AudioSys.on; SFX.click(); robotEnd(true); });
  nextTry();
}
function nextTry() {
  const t = R.t; R.f = 0; R.q = []; R.now = { hits: 0, rests: 0, hurt: {}, hp: 3, max: 3, st: '' };
  playCustom(R.b, { from: [t[1] + 1, t[2] + t[4] - 1], editor: true, robot: true });
  $('#bBackBtn').hidden = true; el.pad.hidden = true; R.L = G.L; G.botRun = robotStep;
  $('#botSay').innerHTML = '🤖 Try <b>' + (R.n + 1) + '</b> of ' + ROBOT_TRIES + (R.n ? ' · won ' + R.wins : '');
}
function robotStep() {
  if (!R || G.L !== R.L || G.paused) { robotEnd(true, G.L !== (R && R.L)); return; }
  const t0 = performance.now(), slow = SLOW[R.n] | 0;
  for (let k = 0; k < 30 && performance.now() - t0 < 10; k++) {
    const A = G.L.arena, P = G.P, N = R.now; if (!A) { robotEnd(true); return; }
    if (A.state === 'fight') arenaBotInput(); else { input.left = false; input.right = true; input.jump = false; }
    const want = [input.left, input.right, input.jump, input.jumpBuf, input.fireBuf]; R.q.push(want); const use = R.q.length > slow ? R.q.shift() : [false, false, false, 0, 0];
    input.left = use[0]; input.right = use[1]; input.jump = use[2]; if (use[3] > (input.jumpBuf | 0) || slow) input.jumpBuf = use[3]; input.fireBuf = use[4];
    const hp = G.P.hp; update(1 / 60); R.f++;
    if (G.L !== R.L) { robotEnd(true, true); return; }
    if (P.hp < hp) { const c = blame(A, P); N.hurt[c] = (N.hurt[c] || 0) + 1; }
    const b = A.boss; if (b.state !== N.st) { if ((b.state === 'tired' || b.state === 'dizzy') && N.st !== 'tired' && N.st !== 'dizzy') N.rests++; N.st = b.state; } N.hits = b.max - b.hp;
    const won = A.state === 'friend' || A.state === 'open', lost = !!P.dead || P.hp <= 0 || G.L.cleared;
    if (won || lost || R.f > 60 * 100) {
      N.won = won; N.long = !won && !lost; N.hp = P.hp; N.f = R.f; R.tries.push(N); if (won) R.wins++; R.n++;
      if (R.n >= ROBOT_TRIES) robotEnd(false); else nextTry();
      return;
    }
  }
}
function blame(A, P) {
  const b = A.boss; if (G.foes.some((f) => f.alive && Math.abs(f.x - P.x) < 26 && Math.abs(f.y - P.y) < 26) && !A.shots.some((s) => Math.abs(s.x - P.x) < 24)) return 'help';
  if (b.state === 'pace' && Math.abs(b.x + b.w / 2 - P.x) < b.w / 2 + 16) return 'touch';
  const last = A.log.filter((q) => q.ev === 'attack').pop(); return last ? last.atk : b.cur || 'touch';
}
function robotEnd(stopped, gone) {
  const Q = R; R = null; G.botRun = null; input.left = input.right = input.jump = false; input.jumpBuf = 0; input.fireBuf = 0;
  if (!Q) return;
  AudioSys.on = Q.on; el.stage.classList.remove('botrun'); const bar = $('#botBar'); if (bar) bar.hidden = true;
  if (gone) return;   /* he is somewhere else already */
  const b = Q.b; if (!stopped) b.x.boss.bot = { w: Q.wins, s: '' }, b.x.boss.bot.s = mineSig(b);
  if (!b.temp) X.saveBuild(b);
  X.edit(b, Q.view, Q.tour); if (stopped) { maker(); return; }
  verdict(b, Q);
}
/* what went wrong, in his words, and one button that fixes it */
const FIXES = {
  rest: [(d) => d.rest < 2, (d) => { d.rest++; }, 'Give it a longer rest'], size: [(d) => d.size > 1, (d) => { d.size--; }, 'Make it smaller'], many: [(d) => d.many > 0, (d) => { d.many--; }, 'Let it throw less'],
  pace: [(d) => d.pace > 0, (d) => { d.pace--; }, 'Slow it down'], smart: [(d) => d.smart > 0, (d) => { d.smart--; }, 'Make it less smart'], help: [(d) => !!d.help, (d) => { d.help = ''; }, 'Send the helpers home'],
  hearts: [(d) => d.hearts > 2, (d) => { d.hearts--; }, 'One hit less to win'], float: [(d) => d.float, (d) => { d.float = false; }, 'Let it walk'], beat: [(d) => d.beat !== 'stomp', (d) => { d.beat = 'stomp'; }, 'Beat it with a stomp']
};
function reason(d, Q) {
  const sum = {}, tr = Q.tries; let hits = 0, rests = 0, long = 0; for (const n of tr) { hits += n.hits; rests += n.rests; if (n.long) long++; for (const k in n.hurt) sum[k] = (sum[k] || 0) + n.hurt[k]; }
  const top = Object.keys(sum).sort((a, z) => sum[z] - sum[a])[0], can = (list) => list.filter((k) => FIXES[k][0](d))[0], N = '<b>' + escAttr(d.name) + '</b>';
  if (Q.wall) return { why: Q.wall, fix: null };
  if (!hits && rests > 2 && d.size === 3 && (d.beat === 'stomp' || d.beat === 'music')) return { why: 'I can\'t get up on ' + N + '. It is too tall!', fix: 'size' };
  if (long > 2) return { why: hits ? N + ' has so many hits left that I ran out of time.' : N + ' never gave me a chance.', fix: can(hits ? ['hearts', 'rest', 'beat'] : ['rest', 'beat', 'size']) };
  if (d.rest === 0) return { why: N + ' hardly ever rests, so I can\'t get to it in time.', fix: 'rest' };
  if (top === 'help') return { why: 'The helpers got me ' + sum[top] + ' times.', fix: 'help' };
  if (top === 'touch') return { why: 'I keep bumping into ' + N + '. There is no room to get away.', fix: can(['size', 'pace', 'rest', 'smart']) };
  const w = top ? 'The <b>' + ATK_SAID[top] + '</b> got me ' + sum[top] + ' times.' : N + ' is too much for me.';
  return { why: w, fix: can(/toss|rain|lanes|bolt|swoop/.test(top) ? ['many', 'pace', 'smart', 'rest', 'hearts'] : ['pace', 'smart', 'rest', 'hearts', 'many']) };
}
function verdict(b, Q) {
  const d = b.x.boss, w = Q.wins, r = w < 3 ? reason(d, Q) : null, F = r && r.fix ? FIXES[r.fix] : null, best = Math.min.apply(null, Q.tries.filter((n) => n.won).map((n) => n.f).concat(1e9));
  const head = w === ROBOT_TRIES ? 'I won every time!' : w > 2 ? 'A good fight!' : w ? 'That was tough!' : 'I can\'t beat it!';
  const text = (w ? 'I won <b>' + w + ' of ' + ROBOT_TRIES + '</b> tries' + (best < 1e8 ? '. My best one took ' + Math.round(best / 60) + ' seconds' : '') + '.' : 'I tried ' + ROBOT_TRIES + ' times and lost every one.') + (r ? '<br>' + r.why : w === ROBOT_TRIES ? '<br>Want it harder? Make it smarter, or let it throw more.' : '');
  const pips = Q.tries.map((n) => '<i class="' + (n.won ? 'w' : 'l') + '">' + (n.won ? '★' : '✕') + '</i>').join(''), warn = warnings(b);
  const p = X.panel('<h3>🤖 ' + head + '</h3><p class="mkpips" aria-hidden="true">' + pips + '</p><p>' + text + '</p>' + (w ? '' : '<p class="mkhard">🔥 You can keep it anyway. It gets a <b>super hard</b> badge.</p>') + (warn.length ? '<p class="mkwarn">⚠️ ' + warn[0] + '</p>' : '') +
    '<div class="btnrow">' + (F ? '<button type="button" class="bopt go" id="vFix">' + F[2] + '</button>' : '') + '<button type="button" class="bopt' + (F ? '' : ' go') + '" id="vTry">▶ I\'ll fight it</button><button type="button" class="bopt" id="vBack">' + (w ? 'Change it' : 'Keep it') + '</button></div>');
  p.classList.add('vd'); if (w > 2) SFX.gift(); else SFX.pop();
  const fx = $('#vFix', p); if (fx) fx.addEventListener('click', () => { SFX.click(); change(F[1]); toast('<b>' + F[2] + ':</b> done! Trying again…', 1600); robot(); });
  $('#vTry', p).addEventListener('click', () => { SFX.click(); fight(); });
  $('#vBack', p).addEventListener('click', () => { SFX.click(); maker(); });
  X.tour();
}

/* ---- friendly warnings: things that make a level impossible, said before he finds out ---- */
function roomTrouble(b, t) {   /* blocks that fill the room up to the roof: nobody gets past them */
  const B = G.builder, fr = t[2] + t[4]; if (!B || B.b !== b) return '';
  for (let x = t[1] + 1; x < t[1] + t[3] - 1; x++) { let n = 0; for (let y = fr - 1; y >= fr - 5; y--) if (hard(B, x, y)) n++; else break; if (n > 4) return 'There is a wall in the boss room, and I can\'t get past it.'; }
  return '';
}
function warnings(b) {
  const out = [], t = roomOf(b), W0 = b.w, up = bUp(b), B = G.builder && G.builder.b === b ? G.builder : { b: b, g: X.cells(b) };
  if (!b.goal && b.boss == null) out.push('There is no 🚩 finish flag yet.');
  if (t && b.goal && b.goal[0] < t[1]) out.push('The 🚩 flag stands before the boss room, so nobody has to fight.');
  if (t && b.start[0] > t[1]) out.push('Kinan starts behind the boss room.');
  const jump = b.x && b.x.old ? 5 : 4;
  /* a pit with no way out: a floor more than his jump under both of its edges, and nothing in it that helps him up */
  const top = []; for (let x = 0; x < W0; x++) { let y = -up; while (y < ROWS && !hard(B, x, y)) y++; top.push(y); }   /* the first ground from above */
  const helps = (x0, x1, y0) => b.x && (b.x.mv.wall || b.x.t.some((q) => /^(ladder|vine|rope|pipe|door|draft|water|mover|ring|bars|lava)$/.test(q[0]) && q[1] <= x1 && q[1] + q[3] > x0 && q[2] + q[4] > y0));
  for (let x = 1; x < W0 - 1; x++) {
    if (top[x] >= ROWS || top[x - 1] >= top[x] - jump) continue;
    let e = x; const lip = top[x - 1]; let low = top[x], spring = false; while (e < W0 && top[e] > lip + jump) { if (top[e] < ROWS) low = Math.max(low, top[e]); if (top[e] < ROWS && B.g[bIdx(b, e, top[e])] === 6) spring = true; e++; }
    let shelf = false; for (let q = x; q < e; q++) for (let y = lip; y < Math.min(ROWS, top[q]); y++) if (B.g[bIdx(b, q, y)] === 7) shelf = true;
    let hole = false; for (let q = x; q < e; q++) if (top[q] >= ROWS) hole = true;
    if (e < W0 && !spring && !shelf && !hole && !helps(x, e, lip)) { out.push('There is a deep pit with no way out. Put a ladder in it?'); break; }
    x = Math.max(x, e - 1);
  }
  return out;
}

/* ============================================================
   ⚖ THE WEIGHT METER: how much a device has to draw and work out. Light and Medium levels run on Low on an old phone.
   Only what is near the screen is drawn, so it looks at the fullest stretch of the level (three screens wide), then at the whole.
   ============================================================ */
const HEAVY = { boss: 10, water: 0.05, lava: 0.05, draft: 0.06, mover: 1.5, rope: 1.5, bars: 0.5, belt: 0.5, skate: 0.5 };
function weigh(b) {
  const n = Math.ceil(b.w / 27), slot = new Float32Array(n + 1), kinds = { foes: b.foes.length, things: 0, boss: 0 }, put = (x, v) => { slot[clamp(Math.floor(x / 27), 0, n)] += v; };
  for (const f of b.foes) put(f[0], 1); for (const c of b.candles) put(c[0], 0.12);
  if (b.x) for (const t of b.x.t) { const k = HEAVY[t[0]], v = k == null ? 0.4 : k < 0.1 ? k * t[3] * t[4] : k; if (t[0] === 'boss') { if (b.x.boss) { kinds.boss = v; put(t[1] + t[3] / 2, v); } } else { kinds.things += v; put(t[1], v); } }
  let peak = 0, all = 0; for (let k = 0; k <= n; k++) { all += slot[k]; peak = Math.max(peak, slot[k] + (slot[k - 1] || 0) + (slot[k + 1] || 0)); }
  const score = Math.max(peak / 36, all / 130);   /* 1 = Heavy starts here */
  return { lv: score >= 1 ? 2 : score >= 0.5 ? 1 : 0, score: score, kinds: kinds };
}
const WEIGHTS = ['Light', 'Medium', 'Heavy'];
function weightPanel() {
  const b = nowB(), w = weigh(b), n = b.x ? b.x.t.filter((t) => t[0] !== 'boss').length : 0, p = X.panel('<h3>⚖️ ' + WEIGHTS[w.lv] + '</h3><p>' + ['Runs well on every phone, even a really old one.', 'Still fine on an old phone. There is room for more.', 'This one is huge! Newer phones and laptops are fine. An old phone may ask to play it on Low.'][w.lv] + '</p><p class="tiny">In this level: ' + w.kinds.foes + (w.kinds.foes === 1 ? ' enemy' : ' enemies') + ', ' + b.candles.length + (b.candles.length === 1 ? ' candle' : ' candles') + ', ' + n + (n === 1 ? ' special piece' : ' special pieces') + (w.kinds.boss ? ' and a boss' : '') + '. Ground and bricks weigh nothing. Things close together weigh the most.</p><button type="button" class="bopt go" id="wOk">Got it</button>');
  $('#wOk', p).addEventListener('click', () => { SFX.click(); bPanelClose(); });
}

/* ---- lessons: what the maker says while one runs ---- */
function tourPaint() {
  const q = $('#mkTour'), B = G.builder; if (!q) return; const S = B && B.tour && B.tour.lesson ? X.step() : null;
  q.hidden = !S; if (!S) return; q.innerHTML = '🎓 ' + S.say; $$('.mk .hl').forEach((x) => x.classList.remove('hl')); if (S.in) for (const sel of S.in(tab)) { const n = $(sel, $('#bPanel')); if (n) { n.classList.add('hl'); break; } }
}
const on = (sel) => () => [sel];
const LESSONS = {
  boss: { tool: 'boss', name: 'Boss maker', help: 'Tap your boss in the Builder to change any part of it: its look, its attacks, how smart it is, what beats it and what it says.', w: 60, cam: 15, goal: [52, 10], steps: [
    { say: 'Time to make a boss! <b>Tap here</b> to build its room.', mark: [22, 3, 40, 10], done: () => !!roomOf(nowB()) },
    { say: 'This is your boss. Make it <b>Tiny</b>!', in: (t) => (t === 'look' ? ['[data-set="size:0"]'] : ['[data-mt="look"]']), done: () => nowB().x.boss.size === 0 },
    { say: 'Ha! Now make it throw <b>Cake</b>.', in: (t) => (t === 'atk' ? ['[data-item="cake"]'] : ['[data-mt="atk"]']), done: () => nowB().x.boss.item === 'cake' }
  ], last: 'You made a boss! Press <b>▶ Fight</b>.', lastIn: on('#mkTry'), tip: 'Dodge the cake. When it gets tired, jump on its head!',
    boss: { name: 'Crumbs', look: 'b:moose', size: 3, atk: ['toss'], item: 'snow', smart: 0, hearts: 2, angry: 'fast', say: ['I am the BIGGEST boss ever! Wait...', 'Hey! That was my cake!', 'Okay. Want some cake?'] } },
  robot: { tool: 'boss', name: 'Can I beat it?', help: 'The robot fights your boss five times. If it keeps losing, it tells you what to change.', w: 60, cam: 17, goal: [52, 10], room: [18, 26], steps: [
    { say: 'This boss is much too hard. Open it: <b>tap it</b>.', mark: [18, 3, 43, 10], done: () => !!(G.builder.maker || nowB().x.boss.bot) },
    { say: 'Press <b>🤖 Can I beat it?</b> and watch the robot try.', in: on('#mkBot'), done: () => !!nowB().x.boss.bot },
    { say: 'The robot tells you what to change. <b>Press its button</b> until it wins 3 tries.', in: on('#mkBot'), done: () => !!(nowB().x.boss.bot && nowB().x.boss.bot.w > 2) }
  ], last: 'Fixed! Now it is your turn: press <b>▶ Fight</b>.', lastIn: on('#mkTry'), tip: 'You fixed it. Now beat it!',
    boss: { name: 'Mr. Unfair', look: 'b:robo-rex', size: 3, atk: ['rain', 'toss', 'roll', 'wave'], item: 'fire', smart: 2, hearts: 5, pace: 2, many: 2, rest: 0, angry: 'both', say: ['Nobody can beat ME!', 'HA! Try again!', 'What? You FIXED me?'] } }
};

(function css() {
  const s = document.createElement('style');
  s.textContent = '.bpanel.mk{flex-direction:row;gap:8px;padding:8px}.mkl{flex:0 0 40%;display:flex;flex-direction:column;gap:5px;min-width:0}.mkr{flex:1 1 0;display:flex;flex-direction:column;gap:5px;min-width:0}' +
    '.mkname{display:flex;gap:5px}.mkname input,.mline input{flex:1;min-width:0;width:100%;box-sizing:border-box;background:#0c0e22;color:var(--text);border:2px solid var(--panel2);border-radius:6px;padding:6px 8px;font:inherit;font-size:16px;user-select:text;-webkit-user-select:text}' +
    '.stage .mk canvas{position:static;inset:auto;touch-action:auto;image-rendering:pixelated;display:block;transform:none}.stage .mk canvas#mkShow{width:100%;height:auto;min-height:0;flex:0 1 auto;object-fit:contain;border:2px solid var(--panel2);border-radius:8px;box-sizing:border-box}' +
    '.stage .bpanel .mksay{margin:0;font-size:12px;line-height:1.25;flex:1 1 auto;min-height:15px;overflow:auto}.mkgo{display:flex;gap:5px;flex-wrap:wrap}.mkgo .bopt{flex:1 1 auto;min-height:38px;justify-content:center}' +
    '.mrow{display:flex;align-items:center;gap:8px;margin:0 0 6px}.mrow>b{flex:0 0 74px;font-size:13px}.mchips{display:flex;flex-wrap:wrap;gap:4px}.stage .mchip{min-height:34px;padding:0 10px}.mkcol{width:34px;height:34px;border-radius:8px;border:3px solid #11132b;outline:2px solid var(--panel2);cursor:pointer;padding:0}.mkcol.on{outline-color:var(--gold);outline-width:3px}' +
    '.mk .xcard canvas{width:60px;height:auto}.mk .mksm .xcard{min-height:54px}.mk .mksm .xcard canvas{width:52px}.mnum{position:absolute;left:4px;top:4px;width:18px;height:18px;border-radius:50%;background:var(--gold);color:#1b1220;font:700 12px/18px sans-serif}' +
    '.stage .bpanel .mlead{margin:0 0 6px;color:var(--dim)}.xrow.mbeat.on{border-color:var(--gold);background:#2b2d5a}.mline{display:block;margin:0 0 8px;font-size:13px}.mline b{display:block;margin-bottom:3px}' +
    '.mktour{background:var(--gold);color:#1b1220;border-radius:6px;padding:6px 9px;font-size:14px;line-height:1.25;flex:none}.mktour[hidden]{display:none}.mk .hl{box-shadow:0 0 0 3px var(--gold);animation:mkhl 1s infinite alternate}@keyframes mkhl{to{box-shadow:0 0 0 6px rgba(246,196,69,.55)}}' +
    '.stage .bpanel.vd{left:50%;right:auto;transform:translateX(-50%);width:min(400px,92%);top:auto;bottom:62px;text-align:center;font-size:15px;gap:8px;padding:12px 14px}.vd h3{font-size:20px}.vd .btnrow{justify-content:center;flex-wrap:wrap}.vd .bopt{min-height:40px}.mkpips{display:flex;gap:5px;justify-content:center}.mkpips i{width:26px;height:26px;border-radius:50%;font:700 15px/26px sans-serif;text-align:center;background:#e8364b;color:#fff}.mkpips i.w{background:var(--mint);color:#11331f}' +
    '.stage.botrun .toast,.stage.botrun .pad,.stage.botrun #pad{visibility:hidden}.botbar{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);display:flex;align-items:center;gap:10px;background:rgba(17,19,43,.92);border:2px solid var(--gold);border-radius:10px;padding:6px 8px 6px 14px;z-index:30;white-space:nowrap}.botbar[hidden]{display:none}' +
    '.bweigh{padding:2px 9px;border-radius:13px;border:2px solid #44c55a;background:rgba(17,19,43,.82);color:#c8f5d4;font:inherit;font-size:12px;cursor:pointer;pointer-events:auto}.bweigh.w1{border-color:#f6c445;color:#ffe9a8}.bweigh.w2{border-color:#e8364b;color:#ffc4cc}' +
    '@media (orientation:portrait) and (max-width:700px){.bpanel.mk{flex-direction:column}.mkl{flex:none}.stage .bpanel.vd{position:fixed;z-index:60;top:auto;bottom:24vh}.stage .bpanel .mksay{flex:none}.mkr{min-height:0}}' +
    '@media (max-height:420px){.mkgo .bopt{min-height:34px;padding:0 8px;font-size:13px}.mk .xcard canvas{width:52px}}@media (prefers-reduced-motion:reduce){.mk .hl{animation:none}}';
  document.head.appendChild(s);
})();

function icon(c) { paintAt(c, { look: 'b:moose', hat: 'crown', color: '', size: 1 }, still, 25, 43, 0.95 * 29 / lookBox('b:moose').h, 1, 1); }
return { swatch, shotPic, lookPaint, FX0, FY0, forget: () => { drawn = null; }, arena, dice, firstTab: () => { tab = 'look'; }, icon, kind, norm, tune, place, drawRoom, maker, robot, roomOf, weigh, weightPanel, warnings, WEIGHTS, LESSONS, SIZES, ATK, ITEMS, COLORS, HATS, BEAT, LOOKS, lookName, lookBox, paintAt, still, bossSize, running: () => !!R, lookErr: () => onto.err, FIXES, fight };
};
