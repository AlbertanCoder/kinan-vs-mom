/* THE LAST LAP (2026-12-26): the story of Family Kart. Robin's car has been under a tarp at the farm for years; Kinan helps, and part by part they rebuild it.
   This file: the races, who drives in them, what lies on the road, the garage, the coins and the talk. Its look in 3D is fx/paper-lap.js, its opening film/last-lap-opening.js.
   Fetched when the story is opened (lapThen in index.html); G is what it may use of the game. Everything it adds to the game's own lists is hidden from Object.keys,
   so the Builder's and the menus' lists stay as they were. */
window.KV_LAP = function (G) {
'use strict';
const { $, $$, el, AudioSys, SFX, Music, VO, KART_DRIVERS: DR, KMOVER, KDECO, KART_THEMES, KART_SPECIALS, KSHOT, KART_MODELS, SP, clamp, escAttr, kWrap } = G;
const TAU = Math.PI * 2, hide = (o, k, v) => Object.defineProperty(o, k, { value: v, enumerable: false, configurable: true, writable: true }), rnd = (a, b) => a + Math.random() * (b - a), any = (L) => L[Math.floor(Math.random() * L.length)];
const tone = (f, d, o) => { try { AudioSys.tone(f, d, o); } catch (e) { /* no sound */ } };

/* ============================================================
   WHAT IS SAVED: progress.lap. Everything in it is looked at here before it is used, so an old or a damaged save can't stop the story
   ============================================================ */
const RACES = window.KV_LAP2 ? (window.KV_LAP3 ? (window.KV_LAP4 ? 12 : 10) : 6) : 3, PART_IDS = ['engine', 'tires', 'boost', 'body'];
function S() {
  let q = G.progress.lap; if (!q || typeof q !== 'object') q = G.progress.lap = {}; const n = (v, d, m) => (Number.isFinite(+v) && v !== null ? clamp(Math.floor(+v), 0, m) : d), obj = (k) => { if (!q[k] || typeof q[k] !== 'object' || Array.isArray(q[k])) q[k] = {}; };
  q.v = 1; q.coins = n(q.coins, 0, 99999); obj('race'); obj('tries'); obj('parts'); obj('seen'); for (const k of PART_IDS) q.parts[k] = n(q.parts[k], 0, 3);
  if (!Array.isArray(q.own)) q.own = []; if (!Array.isArray(q.cars)) q.cars = []; if (!PAINTS.some((p) => p.id === q.paint && !p.secret)) q.paint = ''; if (!STRIPES.some((p) => p.id === q.stripe)) q.stripe = ''; if (!CARS.some((c) => c.id === q.car) || q.car !== 'lapcar' && q.cars.indexOf(q.car) < 0) q.car = 'lapcar';
  return q;
}
function keep() { const q = S(); q.score = Object.keys(q.race).length * 100 + PART_IDS.reduce((a, k) => a + q.parts[k], 0) * 10 + q.own.length + q.cars.length; G.save(); }
const placeOf = (n) => (S().race[n] || {}).place || 0, isDone = (n) => !!(S().race[n] || {}).ok, isOpen = (n) => n === 1 || (n <= RACES && isDone(n - 1)), chapterDone = () => isDone(3), CH = [{ n: 1, name: 'Under the Tarp', races: [1, 2, 3], film: 'lap' }].concat(RACES > 3 ? [{ n: 2, name: 'Back on the Road', races: [4, 5, 6], film: 'lap2' }] : []).concat(RACES > 6 ? [{ n: 3, name: 'The Big Rally', races: [7, 8, 9, 10], film: 'lap3' }] : []).concat(RACES > 10 ? [{ n: 4, name: 'The Last Lap', races: [11, 12], film: 'lap4' }] : []), lastOf = (c) => c.races[c.races.length - 1];

/* ============================================================
   THE PARTS. Each one changes how the car really drives, and how it looks
   ============================================================ */
const PARTS = {
  engine: { name: 'Engine', does: 'Speed and pick-up', word: 'Speed', tiers: [['Borrowed mower engine', 'Smells like fresh grass'], ['The old engine', 'Minus one mouse nest'], ['Tuned engine', 'Robin even smiled at it'], ['The BIG engine', 'The barn doors shake']] },
  tires: { name: 'Tires', does: 'Steering and drifting', word: 'Steering', tiers: [['3 tires and a wheelbarrow', 'It squeaks on the left'], ['Real tires', 'They even match'], ['Rally tires', 'They bite into the dirt'], ['Wide slicks', 'Sticky like syrup']] },
  boost: { name: 'Boosters', does: 'Every boost lasts longer', word: 'Boost', tiers: [['Shaken root beer', 'Point it away from Mom'], ['Exhaust pipes', 'Vroom, but shiny'], ['Side pipes', 'Twice the vroom'], ['Glitchy on board', 'He says he is ready']] },
  body: { name: 'Body', does: 'Harder to push around', word: 'Tough', tiers: [['A kitchen door for a hood', 'Knock before you open'], ['A real hood', 'You can see your teeth in it'], ['Scoop and wing', 'It breathes now'], ['Rally kit', 'Ready for anything']] }
};
const PRICE = [0, 80, 170, 320];
const PAINTS = [{ id: 'red', name: 'Fire truck red', c: '#d8283c' }, { id: 'blue', name: 'Prairie sky blue', c: '#2f7fd6' }, { id: 'green', name: 'Garden gnome green', c: '#2f9a55' }, { id: 'yellow', name: 'Mustard yellow', c: '#f0b429' }, { id: 'orange', name: 'Shad orange', c: '#f07a2a' }, { id: 'purple', name: 'Grape soda', c: '#7a4fc0' }, { id: 'white', name: 'Snow day white', c: '#eef1f4' }, { id: 'black', name: 'Midnight black', c: '#2c2a36' }, { id: 'pink', name: 'Bubble gum', c: '#f06fa8' }, { id: 'true', name: 'Just like it was', c: '', secret: true }];
const STRIPES = [{ id: '', name: 'No stripes', c: '' }, { id: 'w', name: 'White stripes', c: '#f7f3ea' }, { id: 'k', name: 'Black stripes', c: '#23202b' }, { id: 'g', name: 'Gold stripes', c: '#f6c445' }];
const PAINT_COST = 40;
const CARS = [{ id: 'lapcar', name: "Dad's car", say: 'The one from under the tarp', cost: 0, need: 0 }, { id: 'lapmower', name: 'Lawn mower', say: 'Slow, but it turns on a dime', cost: 120, need: 2, like: 'lapneigh' }, { id: 'lapzam', name: 'Ice machine', say: 'Heavy. Nobody pushes it around', cost: 200, need: 3, like: 'lapaiden' }];
let trying = null;   /* what he is only looking at: on the car in the garage, not bought (and never in a race) */
function cfgOf(q = S(), more = trying) {
  const p = Object.assign({}, q.parts, more && more.parts), id = more && more.paint != null ? more.paint : q.paint, st = more && more.stripe != null ? more.stripe : q.stripe, paint = PAINTS.find((a) => a.id === id);
  return { paint: paint ? paint.c : '', stripe: paint && st ? (STRIPES.find((a) => a.id === st) || {}).c || '' : '', rust: paint ? 0 : [0.7, 0.5, 0.3, 0.2][p.body], tape: p.body < 1, hood: Math.min(2, p.body), lamps: p.body ? 2 : 1, chrome: p.body > 0, wing: p.body > 1 ? p.body : 0, wide: p.body > 2 || p.tires > 2, wheels: ['odd', 'steel', 'rally', 'slick'][p.tires], pipes: p.boost, glow: p.boost > 2 };
}
/* how it drives. Tuned with the computer at the wheel (tools: the simulation in the tests), so that each race can be won with what you can have by then */
function statsOf(parts) {
  const { engine: e, tires: t, boost: b, body: o } = parts;
  return { top: 3.06 + [0, 0.075, 0.15, 0.24][e], accel: 0.058 + e * 0.009, grip: 0.041 + t * 0.0045, weight: 2 + o * 0.5, burn: 1 / [1, 1.12, 1.26, 1.42][b] };
}

/* ============================================================
   WHO DRIVES
   ============================================================ */
const faceOf = (get, back, mine) => { let k = null; return () => { if (k) return k; const a = get(), one = (id, im) => G.paperPic(id, im.width, im.height, () => { const c = G.paperCtx(); c.drawImage(G.outlined(im), -1, -1); }).c; const id = 'lap' + (++faceN); k = { id, c: one(id, a), back: back ? one(id + 'b', back()) : null }; return k; }; }; let faceN = 0;
const rowsPic = (F) => G.bakeMap(F.rows, F.map);
const kinanPic = (mine) => DRV.pic ? DRV.pic(mine) : G.driverPicOf('kinan', mine); const DRV = {};
hide(DR, 'lapcar', Object.assign({ name: 'Kinan', ride: "Dad's old car", color: '#ff6b7a', own: true, sp: 'kinan', pic: kinanPic }, statsOf({ engine: 0, tires: 0, boost: 0, body: 0 })));
hide(DR, 'lapmower', { name: 'Kinan', ride: 'Lawn mower', color: '#ff6b7a', own: true, sp: 'kinan', pic: kinanPic, top: 3.1, accel: 0.1, grip: 0.056, weight: 1, burn: 1 });
hide(DR, 'lapzam', { name: 'Kinan', ride: 'Ice machine', color: '#ff6b7a', own: true, sp: 'kinan', pic: kinanPic, top: 3.3, accel: 0.056, grip: 0.044, weight: 5, burn: 0.9 });
hide(DR, 'lapneigh', { name: 'Nosy Neighbour', ride: 'Ride-on mower', color: '#8fd06a', own: true, sp: 'chenoa', pic: faceOf(() => SP.nStand), top: 3.2, accel: 0.075, grip: 0.049, weight: 2 });
hide(DR, 'lapprin', { name: 'The Principal', ride: 'The desk, on wheels', color: '#8fa8d8', own: true, sp: 'shad', pic: faceOf(() => G.arenaSprites('principal')[0]), top: 3.3, accel: 0.06, grip: 0.044, weight: 3 });
hide(DR, 'lapkid', { name: 'Big Kid', ride: 'Dodgeball cart', color: '#ff7a5a', own: true, sp: 'chenoa', pic: faceOf(() => SP.bStand), top: 3.26, accel: 0.068, grip: 0.046, weight: 3 });
hide(DR, 'lapaiden', { name: 'Aiden', ride: 'Ice machine', color: '#6fa8ff', own: true, sp: 'mom', pic: faceOf(() => rowsPic(G.END_FRIENDS.aiden)), top: 3.24, accel: 0.06, grip: 0.046, weight: 4 });
hide(KART_SPECIALS, 'lapcar', { name: 'Root Beer Rocket', short: 'ROCKET', icon: '🎉', does: 'a turbo; nothing hurts him' }); hide(KART_SPECIALS, 'lapmower', KART_SPECIALS.lapcar); hide(KART_SPECIALS, 'lapzam', KART_SPECIALS.lapcar);
hide(KART_SPECIALS, 'lapneigh', { name: 'Gnome Delivery', icon: '🎁', shot: 'gnome', does: 'three gnomes' }); hide(KART_SPECIALS, 'lapkid', { name: 'Dodgeball!', icon: '🏐', shot: 'dodge', does: 'three dodgeballs' });
hide(KART_SPECIALS, 'lapprin', { name: 'First Bell', short: 'BELL', icon: '🔔', does: 'jumps, and all close by spin' }); hide(KART_SPECIALS, 'lapaiden', { name: 'Slap Shot', icon: '🏒', shot: 'puck', does: 'a puck that finds you' });
KSHOT.gnome = { like: 'plate', text: 'GNOME!', pic: (x) => { x.fillStyle = '#e8364b'; x.beginPath(); x.moveTo(-7, -2); x.lineTo(0, -14); x.lineTo(7, -2); x.fill(); x.fillStyle = '#f2c4a0'; x.fillRect(-5, -2, 10, 4); x.fillStyle = '#fff'; x.fillRect(-5, 1, 10, 5); x.fillStyle = '#3f8fe8'; x.fillRect(-6, 6, 12, 7); } };
KSHOT.dodge = { like: 'plate', text: 'OUT!', pic: (x) => { x.fillStyle = '#d8283c'; x.beginPath(); x.arc(0, 0, 9, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.4)'; x.beginPath(); x.arc(-3, -3, 3, 0, 7); x.fill(); } };
KSHOT.puck = { like: 'laundry', text: 'HE SCORES!', pic: (x) => { x.fillStyle = '#17141d'; x.fillRect(-10, -4, 20, 8); x.fillStyle = '#4a4656'; x.fillRect(-10, -4, 20, 3); } };

/* the rides built of blocks, for the look without 3D (y runs forwards) */
hide(KART_MODELS, 'lapcar', (b) => {
  const c = cfgOf(), M = c.paint || '#8f939a', D = '#26232d', GL = '#2a3a58', CH = c.chrome ? '#e6ebf2' : '#8d94a0', R = (x, y, z) => { if (!(c.rust > 0)) return M; const q = Math.sin(Math.floor(y / 3) * 2.7 + (x < 6 ? 1 : 4)) * 0.5 + 0.5; return z <= 2 + Math.round(q * 2.2 * c.rust) || (z > 5 && q > 1.12 - c.rust * 0.32 && x % 5 < 3) ? '#a8562c' : M; };
  for (let y = 0; y < 30; y++) for (let x = 0; x <= 11; x++) for (let z = 2; z <= 6; z++) if (!(z === 6 && (y === 29 || y === 0)) && !((x === 0 || x === 11) && z === 2)) b.set(x, y, z, z === 2 ? D : R(x, y, z));
  for (let y = 3; y <= 17; y++) { const h = y < 9 ? 7 + Math.floor((y - 3) / 3) : y > 15 ? 8 : 9; for (let x = 1; x <= 10; x++) for (let z = 7; z <= h; z++) b.set(x, y, z, z === h && y > 7 && y < 15 ? R(x, y, z) : GL); }
  if (!c.hood) { b.box(1, 18, 7, 10, 27, 7, '#7da7a0'); b.box(0, 20, 3, 11, 20, 7, '#d9b36a'); } else if (c.hood > 1) b.box(4, 19, 7, 7, 24, 8, M);
  if (c.stripe) for (const x of [4, 7]) b.box(x, 18, c.hood > 1 ? 8 : 6, x, 28, c.hood > 1 ? 8 : 6, c.stripe);
  b.box(1, 29, 3, 10, 29, 5, D); b.box(0, 30, 3, 11, 30, 3, CH); b.box(1, 29, 4, 2, 30, 5, '#fff3c4'); b.box(9, 29, 4, 10, 30, 5, c.lamps > 1 ? '#fff3c4' : D); b.box(0, 0, 4, 3, 0, 5, '#d8283c'); b.box(8, 0, 4, 11, 0, 5, '#d8283c'); if (c.chrome) b.box(0, -1, 3, 11, -1, 3, CH);
  if (c.wing) { b.box(1, 0, 7, 1, 1, 8, D); b.box(10, 0, 7, 10, 1, 8, D); b.box(0, 0, 9, 11, 2, 9, M); }
  b.box(4, 10, 10, 7, 13, 12, '#d9a27a'); b.box(4, 10, 12, 7, 13, 13, '#5b3620'); b.box(4, 10, 11, 7, 10, 13, '#5b3620'); b.box(3, 10, 9, 8, 13, 9, '#c2414f');
  const hub = c.wheels === 'slick' ? '#f6c445' : '#c3c9d3'; for (const y of [5, 23]) { b.wheel(-1, 0, y, 2.4, 2.8, D, hub); b.wheel(11, 12, y, c.wheels === 'odd' && y > 9 ? 1.8 : 2.4, c.wheels === 'odd' && y > 9 ? 2 : 2.8, D, c.wheels === 'odd' && y > 9 ? '#9a6a3e' : hub); }
});
const mower = (skin, shirt, hair) => (b) => { const M = '#3f9a4a', D = '#2f7a3a', K = '#26232d', Y = '#f6c445'; b.box(1, 1, 3, 9, 9, 5, M); b.box(2, 12, 3, 8, 21, 8, M); b.box(2, 12, 8, 8, 20, 8, D); b.box(3, 21, 4, 7, 21, 7, K); b.box(2, 21, 6, 2, 21, 7, '#fff3c4'); b.box(8, 21, 6, 8, 21, 7, '#fff3c4'); b.box(0, 8, 1, 10, 15, 2, Y); b.box(2, 2, 6, 8, 2, 9, Y); b.box(1, -4, 3, 9, 0, 9, '#c9b48c'); b.box(3, 4, 6, 7, 7, 10, shirt); b.box(3, 4, 11, 7, 7, 14, skin); b.box(3, 4, 14, 7, 7, 15, hair); b.box(3, 4, 11, 7, 4, 15, hair); b.box(4, 11, 9, 6, 11, 10, K); b.wheel(0, 1, 4, 2.8, 3.2, K, Y); b.wheel(9, 10, 4, 2.8, 3.2, K, Y); b.wheel(0, 1, 18, 1.8, 2, K, Y); b.wheel(9, 10, 18, 1.8, 2, K, Y); };
hide(KART_MODELS, 'lapneigh', mower('#e9b893', '#4f7a5a', '#c9c9cf')); hide(KART_MODELS, 'lapmower', mower('#d9a27a', '#c2414f', '#5b3620'));
hide(KART_MODELS, 'lapprin', (b) => { const W = '#8a5a34', D = '#6b4326', K = '#26232d'; b.box(0, 8, 2, 12, 20, 8, W); b.box(0, 20, 3, 12, 20, 7, D); b.box(-1, 7, 9, 13, 21, 9, '#a8794f'); b.box(1, 17, 10, 4, 19, 10, '#f4f1e8'); b.box(9, 17, 10, 10, 18, 11, '#e8364b'); b.box(6, 17, 10, 7, 18, 12, '#f6c445'); b.box(2, 0, 2, 10, 7, 4, K); b.box(3, 0, 5, 9, 1, 12, '#7a2f2a'); b.box(4, 2, 5, 8, 5, 11, '#2b2f45'); b.box(4, 2, 12, 8, 5, 15, '#e9b893'); b.box(4, 2, 15, 8, 5, 16, '#9a9aa6'); b.box(4, 2, 12, 8, 2, 16, '#9a9aa6'); for (const y of [2, 18]) { b.wheel(-1, 0, y, 2, 2.3, K, '#c9ced6'); b.wheel(12, 13, y, 2, 2.3, K, '#c9ced6'); } });
hide(KART_MODELS, 'lapkid', (b) => { const O = '#ff8a3d', G1 = '#8d94a0', K = '#26232d'; b.box(0, 0, 2, 11, 21, 3, O); for (const x of [0, 11]) for (let y = 0; y <= 12; y += 3) b.box(x, y, 4, x, y, 11, G1); for (const z of [7, 11]) { b.box(0, 0, z, 0, 12, z, G1); b.box(11, 0, z, 11, 12, z, G1); b.box(0, 0, z, 11, 0, z, G1); } for (const [x, y, z, c] of [[3, 3, 6, '#e8364b'], [8, 4, 6, '#3f8fe8'], [4, 9, 6, '#f6c445'], [8, 9, 6, '#e8364b'], [5, 5, 10, '#5be37a']]) b.ball(x, y, z, 2.3, c); b.box(3, 14, 4, 8, 17, 9, '#e8364b'); b.box(4, 14, 10, 7, 17, 13, '#d9a27a'); b.box(4, 14, 13, 7, 17, 14, '#7a3f26'); b.box(4, 14, 10, 7, 14, 14, '#7a3f26'); b.box(2, 21, 4, 9, 22, 6, '#c2414f'); for (const y of [3, 18]) { b.wheel(-1, 0, y, 2, 2.4, K, O); b.wheel(11, 12, y, 2, 2.4, K, O); } });
const zam = (skin, shirt, hair) => (b) => { const W = '#eef2f6', B = '#2f6ae0', K = '#26232d'; b.box(0, 0, 2, 12, 22, 7, W); b.box(0, 0, 4, 12, 22, 5, B); b.box(0, 13, 8, 12, 22, 13, W); b.box(1, 14, 13, 11, 21, 13, '#bfe4ff'); b.box(0, 22, 8, 12, 22, 9, B); b.box(-1, -2, 1, 13, 1, 3, '#8d94a0'); b.box(4, 4, 8, 8, 8, 11, shirt); b.box(4, 4, 12, 8, 7, 15, skin); b.box(4, 4, 15, 8, 8, 16, hair); b.box(4, 4, 12, 8, 4, 16, hair); b.box(1, 22, 5, 2, 23, 6, '#fff3c4'); b.box(10, 22, 5, 11, 23, 6, '#fff3c4'); for (const y of [4, 18]) { b.wheel(-1, 0, y, 2.2, 2.6, K, W); b.wheel(12, 13, y, 2.2, 2.6, K, W); } };
hide(KART_MODELS, 'lapaiden', zam('#c98d63', '#2f6ae0', '#2f6ae0')); hide(KART_MODELS, 'lapzam', zam('#d9a27a', '#c2414f', '#5b3620'));

/* ============================================================
   WHAT IS ON THE ROAD
   ============================================================ */
const pic = (k, w, h, draw) => hide(KDECO, k, { w, h, draw }), BOX = (x, c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h); }, BALL = (x, c, a, b, r) => { x.fillStyle = c; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); };
pic('lapbale', 20, 20, (x) => { BALL(x, '#c9952e', 10, 10, 10); BALL(x, '#e2b64a', 10, 10, 8.4); x.strokeStyle = '#b07f22'; x.lineWidth = 1; for (const r of [6.4, 4.2, 2]) { x.beginPath(); x.arc(10, 10, r, 0, 7); x.stroke(); } });
pic('lapgopher', 14, 16, (x) => { BALL(x, '#8a6238', 7, 15, 7); BOX(x, '#b9834e', 4, 3, 6, 11); BALL(x, '#b9834e', 7, 5, 4); BOX(x, '#1b1220', 5, 4, 1.4, 1.6); BOX(x, '#1b1220', 8, 4, 1.4, 1.6); BOX(x, '#fff', 6, 7, 2, 2); });
pic('laptractor', 30, 26, (x) => { BOX(x, '#d8342c', 6, 4, 18, 12); BOX(x, '#9fd3f5', 9, 1, 12, 7); BOX(x, '#e2b64a', 2, 9, 26, 9); BALL(x, '#26232d', 7, 19, 7); BALL(x, '#26232d', 23, 19, 7); BALL(x, '#f6c445', 7, 19, 3); BALL(x, '#f6c445', 23, 19, 3); });
pic('lapgnome', 11, 18, (x) => { x.fillStyle = '#e8364b'; x.beginPath(); x.moveTo(1, 8); x.lineTo(5.5, 0); x.lineTo(10, 8); x.fill(); BOX(x, '#f2c4a0', 2, 8, 7, 3); BOX(x, '#ffffff', 2, 10, 7, 4); BOX(x, '#3f8fe8', 1, 13, 9, 4); BOX(x, '#6b4423', 2, 16, 7, 2); });
pic('lapplane', 22, 10, (x) => { x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(0, 0); x.lineTo(22, 4); x.lineTo(8, 9); x.fill(); x.fillStyle = '#c9d6ea'; x.beginPath(); x.moveTo(0, 0); x.lineTo(22, 4); x.lineTo(5, 5); x.fill(); });
pic('lapsock', 13, 15, (x) => { BOX(x, '#ff6fae', 2, 0, 6, 10); BOX(x, '#ffffff', 2, 3, 6, 2); BOX(x, '#ffffff', 2, 7, 6, 2); BOX(x, '#ff6fae', 2, 9, 10, 5); BOX(x, '#ffffff', 10, 9, 3, 5); });
pic('laploaf', 20, 12, (x) => { x.fillStyle = '#8a5426'; x.beginPath(); x.ellipse(10, 7, 10, 6, 0, 0, 7); x.fill(); x.fillStyle = '#b97a3c'; x.beginPath(); x.ellipse(10, 6, 8.6, 4.6, 0, 0, 7); x.fill(); for (const a of [5, 9, 13]) BOX(x, '#f0d9a8', a, 3, 1.6, 5); });
pic('lappencil', 34, 8, (x) => { BOX(x, '#f6c445', 5, 1, 23, 6); BOX(x, '#e0a52a', 5, 3, 23, 2); BOX(x, '#ff8fb0', 0, 1, 4, 6); BOX(x, '#c3c9d3', 4, 1, 2, 6); x.fillStyle = '#f2d6a8'; x.beginPath(); x.moveTo(28, 1); x.lineTo(34, 4); x.lineTo(28, 7); x.fill(); BOX(x, '#26232d', 32, 3.4, 2, 1.4); });
pic('lapball', 16, 16, (x) => { BALL(x, '#d8283c', 8, 8, 8); x.strokeStyle = '#ffffff'; x.lineWidth = 1.4; x.beginPath(); x.arc(8, 8, 5, 0.4, 2.4); x.stroke(); BALL(x, 'rgba(255,255,255,.5)', 5, 5, 2); });
pic('lapbox', 18, 26, (x) => { BOX(x, '#6b4423', 8, 10, 2.4, 16); BOX(x, '#c9ced6', 2, 2, 14, 9); BOX(x, '#8d94a0', 2, 9, 14, 2); BOX(x, '#e8364b', 14, 0, 2, 6); });
pic('lapbush', 24, 16, (x) => { for (const [a, b, r] of [[7, 10, 6], [16, 10, 7], [11, 6, 6]]) BALL(x, '#3f9a4a', a, b, r); BALL(x, '#ff9cc6', 6, 7, 1.6); BALL(x, '#ff9cc6', 15, 5, 1.6); BALL(x, '#fff', 18, 11, 1.4); });
pic('lapsun', 16, 34, (x) => { BOX(x, '#3f8a3a', 7, 12, 2, 22); BOX(x, '#4fa545', 2, 20, 6, 3); for (let k = 0; k < 10; k++) BALL(x, '#f6c445', 8 + Math.cos(k * 0.63) * 6, 8 + Math.sin(k * 0.63) * 6, 2.6); BALL(x, '#6b4423', 8, 8, 4.4); });
pic('lapcrow', 26, 34, (x) => { BOX(x, '#8a6238', 12, 10, 2, 24); BOX(x, '#8a6238', 2, 14, 22, 2); BOX(x, '#3f6fae', 8, 13, 10, 11); BOX(x, '#d9a441', 3, 13, 5, 3); BOX(x, '#d9a441', 18, 13, 5, 3); BALL(x, '#e8c98a', 13, 8, 5); BOX(x, '#c99a3a', 6, 3, 14, 2); BOX(x, '#c99a3a', 9, 0, 8, 4); });
pic('lapcrate', 20, 16, (x) => { BOX(x, '#a8794f', 0, 2, 20, 14); BOX(x, '#7a4e2c', 0, 8, 20, 1.6); BALL(x, '#e8364b', 5, 3, 3); BALL(x, '#e8364b', 11, 2, 3); BALL(x, '#5bab3c', 16, 3, 3); });
pic('lapapple', 18, 20, (x) => { BALL(x, '#e8364b', 6, 12, 6); BALL(x, '#e8364b', 12, 12, 6); BOX(x, '#6b4423', 8, 2, 2, 6); BOX(x, '#4fa545', 10, 3, 5, 3); });
pic('lapbook', 24, 18, (x) => { [['#c2414f', 0], ['#2f6fb8', 6], ['#3f9a4a', 12]].forEach(([c, y], k) => { BOX(x, c, k, 12 - y, 22 - k * 2, 6); BOX(x, '#f4f1e8', k + 2, 13.4 - y, 20 - k * 2, 3); }); });

/* something that lies on the road: bump it and it rolls ahead of you; whoever it hits spins. (a bale, a gnome, a loaf, a ball) */
function kickStep(m, K) {
  const def = KMOVER[m.kind], path = K.path, w = K.track.width / 2;
  if (!m.home) { const q = G.kartPointAt(path, m.s0, (m.n % 2 ? 1 : -1) * w * (0.2 + (m.n * 0.37 + m.ph * 0.21) % 0.45)); m.home = { x: q.x, y: q.y }; m.x = q.x; m.y = q.y; m.vx = m.vy = m.vz = 0; m.idx = -1; m.turn = 0; m.hot = 0; m.rest = 0; m.away = def.thrown ? 1e9 : 0; }
  if (m.away > 0) { m.x = m.y = -9999; m.lat = 9999; if (--m.away > 0) return; m.x = m.home.x; m.y = m.home.y; m.idx = -1; m.z = 70; m.vz = 0; m.vx = m.vy = 0; m.by = null; }
  if (m.fly) {   /* thrown: it sails to where it was aimed */
    const F = m.fly, t = ++F.t / F.d; m.x = F.x0 + (F.x1 - F.x0) * t; m.y = F.y0 + (F.y1 - F.y0) * t; m.z = 14 * (1 - t) + 34 * 4 * t * (1 - t); m.turn += 0.2; m.idx = -1; G.kartLocate(path, m);
    if (t >= 1) { m.fly = null; m.z = 0; m.vz = 1.2; m.vx = (F.x1 - F.x0) / F.d * 0.25; m.vy = (F.y1 - F.y0) / F.d * 0.25; m.hot = 24; m.by = F.by; dust(K, m.x, m.y, ['#e8d9b8', '#b97a3c']); near(m) && SFX.thud(); } else return;
  }
  m.x += m.vx; m.y += m.vy; const sp = Math.hypot(m.vx, m.vy), f = m.z > 0.5 ? 0.995 : def.free || 0.984; m.vx *= f; m.vy *= f;
  if (m.z > 0 || m.vz > 0) { m.vz -= 0.22; m.z += m.vz; if (m.z <= 0) { m.z = 0; m.vz = m.vz < -0.9 ? -m.vz * (def.bounce1 || 0.4) : 0; } }
  G.kartLocate(path, m); m.turn += sp / def.r * (m.vx * Math.cos(m.ta) + m.vy * Math.sin(m.ta) < 0 ? -1 : 1); if (m.hot > 0) m.hot--;
  if (Math.abs(m.lat) > w + 44) { const a = m.ta, sd = Math.sign(m.lat), nx = Math.sin(a) * sd, ny = -Math.cos(a) * sd, d = m.vx * nx + m.vy * ny; if (d < 0) { m.vx -= 1.5 * d * nx; m.vy -= 1.5 * d * ny; } m.x += nx; m.y += ny; }   /* off the fence */
  const lost = Math.hypot(m.x - m.home.x, m.y - m.home.y) > 60; m.rest = sp < 0.25 && lost ? m.rest + 1 : 0; if (m.rest > (def.thrown ? 540 : Math.abs(m.lat) > w ? 90 : 420)) { dust(K, m.x, m.y, def.cols); m.rest = 0; m.away = def.thrown ? 1e9 : 30; return; }
  for (const k of K.karts) {
    const dx = m.x - k.x, dy = m.y - k.y, dd = Math.hypot(dx, dy) || 1; if (k.remote || dd > k.r + def.r || Math.abs(k.z - m.z) > def.h) continue;
    const kvx = Math.cos(k.a - k.slide) * k.v, kvy = Math.sin(k.a - k.slide) * k.v, come = (m.vx - kvx) * dx + (m.vy - kvy) * dy;
    if (m.hot > 0 && m.by && m.by !== k && come < 0 && Math.hypot(m.vx - kvx, m.vy - kvy) > 0.8) {   /* it was on its way, and somebody was in the way */
      if (!(k.starT > 0) && !k.spinT && !(k.safeT > K.t)) { G.kartSpin(k, m.by); K.floats.push({ k, x: k.x, y: k.y, z: 34, text: def.bonk || 'BONK!', t: 60, col: '#f6c445' }); dust(K, m.x, m.y, def.cols); if (m.by === G.kartMe() && k !== m.by) { K.bonks = (K.bonks || 0) + 1; SFX.stomp && SFX.stomp(); K.floats.push({ k: m.by, x: m.by.x, y: m.by.y, z: 30, text: '+5 COINS', t: 60, col: '#ffe9a8' }); say(K, 'bonk'); } }
      m.vx *= 0.35; m.vy *= 0.35; m.hot = 0; continue;
    }
    const h = Math.cos(k.a), v = Math.sin(k.a), ux = dx / dd * 0.45 + h * 0.75, uy = dy / dd * 0.45 + v * 0.75, u = Math.hypot(ux, uy) || 1, go = Math.max(Math.abs(k.v) * 1.62 + 0.4, 1.2);
    m.vx = ux / u * go; m.vy = uy / u * go; m.x = k.x + dx / dd * (k.r + def.r + 1); m.y = k.y + dy / dd * (k.r + def.r + 1); m.vz = def.pop || 0.8; m.z = Math.max(m.z, 0.1); m.by = k; m.hot = 130;
    if (!(k.starT > 0) && K.t - (k.kickT || -99) > 20) { k.v *= def.slow || 0.86; k.kickT = K.t; if (k === G.kartMe()) { SFX.thud(); G.buzz(20); say(K, def.say); } }
  }
}
const near = (m) => { const me = G.kartMe(); return me && Math.hypot(m.x - me.x, m.y - me.y) < 420; };
function dust(K, x, y, cols) { for (let n = 0; n < 12; n++) { const a = n / 12 * TAU; K.parts.push({ x, y, z: 4, vx: Math.cos(a) * rnd(0.6, 1.6), vy: Math.sin(a) * rnd(0.6, 1.6), vz: rnd(0.8, 2), life: 30, col: (cols || ['#e8d9b8'])[n % (cols || [1]).length], sz: 3 }); } }
const still = (m) => m.lat;
const slowed = (text, k0, id) => (k, m, K) => { if (K.t - (k.kickT || -99) < 40) return; k.kickT = K.t; k.v *= k0; K.floats.push({ k, x: k.x, y: k.y, z: 26, text, t: 45, col: '#ffe9a8' }); m.duck = K.t; if (k === G.kartMe()) { SFX.boing ? SFX.boing() : SFX.thud(); G.buzz(20); say(K, id); } };
const mov = (k, d) => hide(KMOVER, k, d);
mov('lapbale', { r: 11, h: 20, img: 'lapbale', roll: true, step: kickStep, lat: still, cols: ['#e2b64a', '#f2d684', '#c9952e'], slow: 0.84, say: 'bale' });
mov('lapgnome', { r: 6, h: 16, img: 'lapgnome', step: kickStep, lat: still, cols: ['#e8364b', '#3f8fe8', '#ffffff'], slow: 0.92, pop: 1.9, say: 'gnome', bonk: 'GNOMED!' });
mov('laploaf', { r: 9, h: 14, img: 'laploaf', roll: true, step: kickStep, lat: still, thrown: true, cols: ['#b97a3c', '#f0d9a8'], slow: 0.85, say: 'loaf', bonk: 'SOURDOUGH!' });
mov('lapball', { r: 8, h: 18, img: 'lapball', roll: true, step: kickStep, lat: still, cols: ['#d8283c', '#ffffff'], slow: 0.95, pop: 2.4, bounce1: 0.74, free: 0.993, say: 'ball', bonk: "YOU'RE OUT!" });
/* gophers: up, a good look round, and down again. Nobody gets hurt: they duck, and you only bump over the mound */
const up = (m, t) => { const q = ((t + m.ph * 90) % 330 + 330) % 330; return q < 190 ? 1 : 0; };
mov('lapgopher', { r: 7, h: 9, img: 'lapgopher', lat: (m, t, w) => Math.sin(m.ph * 5 + Math.floor((t + m.ph * 90) / 330) * 2.1) * (w / 2 - 14), high: (m, t) => (up(m, t) && !(m.duck > (G.kart ? G.kart.t : 0) - 90) ? 0 : -14), hit: slowed('EEP!', 0.72, 'gopher') });
mov('laptractor', { r: 21, h: 26, img: 'laptractor', along: 1.3, push: true });
mov('lapplane', { r: 9, h: 11, img: 'lapplane', sp: 0.019, high: (m, t) => 9 + Math.sin(t * 0.05 + m.ph) * 5, hit: slowed('PAPER CUT!', 0.8, 'plane') });
mov('lapsock', { r: 6, h: 12, img: 'lapsock', sp: 0.021, bounce: 18 });
mov('lappencil', { r: 9, h: 9, img: 'lappencil', sp: 0.02, roll: true });

/* ============================================================
   THE THREE PLACES
   ============================================================ */
const theme = (k, o) => hide(KART_THEMES, k, o);
const cloudsOn = (x, w, r, c) => { for (let k = 0; k < 9; k++) { const a = r() * w, y = -30 + r() * 60; x.fillStyle = c; x.beginPath(); x.ellipse(a, y, 30, 7, 0, 0, 7); x.ellipse(a + 18, y - 5, 17, 7, 0, 0, 7); x.fill(); } };
theme('lapfarm', { ground: ['#cfae52', '#c39f44', '#dcc068', '#b9b04c'], gkind: 'sand', shoulder: null, road: ['#a9805a', '#9d7550', '#b58c66'], curb: ['#f4f1e8', '#c2414f'], lane: '#d9bb92', groove: '#8a6644', wall: ['#f4f1e8', '#d9cdb4'], deco: ['lapbale', 'lapsun', 'lapcrate', 'lapcrow'], sky: 'lapfarm',
  skyPic(x, w, h, r, rect, grad) { grad('#f2a65a', '#ffe9b8'); BALL(x, '#fff3c8', 420, h - 46, 16); cloudsOn(x, w, r, 'rgba(255,240,220,.8)'); for (let k = 0; k < 14; k++) rect(k % 2 ? '#d9b64e' : '#c9a23e', k * w / 14, h - 14 + k % 3, w / 14 + 1, 16);
    for (const a of [160, 900, 1420]) { rect('#b5342c', a, h - 44, 54, 34); x.fillStyle = '#7a2420'; x.beginPath(); x.moveTo(a - 4, h - 44); x.lineTo(a + 14, h - 62); x.lineTo(a + 40, h - 62); x.lineTo(a + 58, h - 44); x.fill(); rect('#f4f1e8', a + 18, h - 30, 18, 20); rect('#c9ced6', a + 66, h - 62, 16, 52); BALL(x, '#dfe5ec', a + 74, h - 62, 8); }
    for (const a of [560, 1180]) { rect('#e8dcc4', a, h - 74, 26, 64); rect('#e8dcc4', a + 26, h - 46, 34, 36); rect('#8a5a3a', a - 2, h - 78, 30, 6); } for (let k = 0; k < 24; k++) rect('#5a3f2a', k * 70, h - 30, 2, 20); } });
theme('lapstreet', { ground: ['#6fb84f', '#64ab46', '#7cc45c', '#c9c4bb'], gkind: 'grass', shoulder: null, road: ['#5f6470', '#585d69', '#686d79'], curb: ['#e8e4da', '#c9c4bb'], lane: '#f6c445', groove: null, wall: ['#ffffff', '#e8e4da'], deco: ['lapbox', 'lapbush', 'tree', 'lapbush'], sky: 'lapstreet',
  skyPic(x, w, h, r, rect, grad) { grad('#4fa8f0', '#d8f0ff'); cloudsOn(x, w, r, 'rgba(255,255,255,.9)'); for (let k = 0; k < 18; k++) { const a = k * w / 18 + 6, hh = 26 + r() * 10, c = ['#c2414f', '#3f6fae', '#d9a441', '#5a8f6a', '#e8e0cc'][k % 5]; rect(c, a, h - hh, 62, hh); x.fillStyle = '#5a3b4a'; x.beginPath(); x.moveTo(a - 5, h - hh); x.lineTo(a + 31, h - hh - 20); x.lineTo(a + 67, h - hh); x.fill(); rect('#ffe9b0', a + 8, h - hh + 8, 13, 10); rect('#ffe9b0', a + 42, h - hh + 8, 13, 10); rect('#6b3f26', a + 26, h - 18, 11, 18); } for (let k = 0; k < 30; k++) BALL(x, ['#3f9a4a', '#4cb15a'][k % 2], r() * w, h - 10, 8 + r() * 6); } });
theme('lapschool', { ground: ['#77bd58', '#6cb04e', '#84c965', '#d8c08a'], gkind: 'sand', shoulder: null, road: ['#c4694e', '#b85e44', '#cf775c'], curb: ['#ffffff', '#3f8fe8'], lane: '#ffffff', groove: null, wall: ['#f6c445', '#e8364b', '#3f8fe8', '#5be37a'], deco: ['lapapple', 'lapbook', 'tree', 'ball'], sky: 'lapschool',
  skyPic(x, w, h, r, rect, grad) { grad('#7fc4f0', '#fff0d0'); cloudsOn(x, w, r, 'rgba(255,255,255,.9)'); for (const a of [140, 1000]) { rect('#b5523b', a, h - 60, 280, 52); rect('#8f3f2d', a - 6, h - 66, 292, 8); rect('#b5523b', a + 110, h - 84, 60, 24); BALL(x, '#f4f1e8', a + 140, h - 72, 9); rect('#1b1220', a + 139, h - 78, 2, 7); for (let y = h - 52; y < h - 18; y += 15) for (let q = a + 12; q < a + 270; q += 24) rect('#9fd3f5', q, y, 13, 9); rect('#f6c445', a + 320, h - 30, 90, 22); rect('#26232d', a + 326, h - 26, 70, 8); } for (let k = 0; k < 30; k++) BALL(x, ['#3f9a4a', '#4cb15a', '#e08a2e'][k % 3], r() * w, h - 12, 9 + r() * 7); } });

/* ============================================================
   THE WORDS. [who, what, about how many seconds]. Each has a recording (audio/talk): said word for word
   ============================================================ */
const N1 = 'THE NOSY NEIGHBOUR', N2 = 'THE PRINCIPAL', N3 = 'BIG KID', N4 = 'AIDEN';
const LINES = {
  /* the opening in five bubbles, for a device that cannot show the film (film/last-lap-opening.js; the same recordings) */
  o1: ['KINAN', 'That is NOT hay.', 1.6], o2: ['DAD', 'I was going to fix it. When I...', 3], o3: ['MOM', '...HAVE TIME!', 1.4], o4: ['GRANDPA', '...have time.', 1.5], o5: ['KINAN', 'I have time.', 1.5],
  g1: ['DAD', "So this is her. She hasn't moved since before you were born, bud.", 4], g2: ['KINAN', "What's wrong with it?", 1.6], g3: ['DAD', "Easier question: what's RIGHT with it? ...The horn.", 4], g4: ['GRANDPA', 'A car needs three things. An engine, four wheels, and somebody who has time.', 5.4], g5: ['MOM', 'And a SEAT BELT. Sit.', 2.4], g6: ['GLITCHY', "I'm your co-driver! I'm very good at left. And the OTHER left.", 4.2],
  a1: ['GRANDPA', 'Once around the farm. Then two more times, because you will like it.', 4.4], a2: ['SHAD', 'Loser carries the hay, bud.', 2], a3: ['CHENOA', 'I brought the bus. It was all I could park.', 2.8],
  b1: ['CHENOA', 'First coat of paint is on me, little bro. Pick a colour!', 3.4], b2: ['DAD', 'You know why the car was so tired? It had four of them. ...Well. Three.', 5.4],
  b3: ['DAD', "Last? That's fine, bud. I've been last for eleven years. I never even left the barn.", 5.6],
  c1: [N1, 'Is that... MY lawn mower engine?', 2.6], c2: ['KINAN', "No! It's... its cousin.", 2.4], c3: ['MOM', "Nobody drives hungry! I baked sourdough. It's only three weeks old.", 4.4],
  d1: ['MOM', 'I was only FEEDING people, sweetie.', 2.6], d2: ['DAD', 'I ordered a book about that bread. It has a very hard cover.', 4.2],
  e1: [N2, 'School rule number one. Nobody drives before the first bell.', 4], e2: [N3, "My cart is full of dodgeballs. Just saying.", 2.8], e3: [N4, 'I brought the ice machine. It has two speeds. Slow, and shiny.', 4],
  f1: ['DAD', "Listen to that. She's running, bud. She's really running.", 4.2], f2: ['GRANDPA', 'Then look under the seat. I put something there. A long, long time ago.', 4.8], f3: ['KINAN', "It's a map! There's a race on it. And one lap isn't coloured in.", 4.6], f4: ['DAD', "The Dust Rally. We never finished it. I always said I'd do it when I...", 5], f5: ['MOM', '...HAVE TIME.', 1.4], f6: ['KINAN', 'Dad. I have time.', 2.2],
  p_engine: ['DAD', "I'd tell you a joke about the engine, but it's exhausting.", 3.8], p_tires: ['DAD', 'New tires! This is where the rubber meets the... Kinan, get off the road.', 4.8], p_boost: ['DAD', "This one's a real blast. Stand back. No. More back.", 4], p_body: ['DAD', 'I gave her a new hood. She was tired of being a door.', 3.8], p_glove: ['GLITCHY', "I live in the glovebox now. There are NO gloves. I checked.", 4], p_poor: ['DAD', "Can't afford that yet, bud. Welcome to owning a car.", 3.4],
  p_paint: ['CHENOA', "Ooh. That's a glow-up.", 2], p_true: ['DAD', "The real colour? I'll tell you when I... when I have a minute.", 4], p_car: ['GRANDPA', "It's no muscle car. But it starts.", 2.8],
  bale: ['GRANDPA', "That's tomorrow's breakfast for the cows!", 2.6], gopher: ['GLITCHY', 'He was here FIRST!', 1.6], bonk: ['KINAN', 'BONK! Sorry! Not sorry!', 2.4], gnome: [N1, 'NOT THE GNOMES!', 1.6], loaf: ['MOM', "That's good bread, mister!", 2], plane: ['GLITCHY', 'Air mail!', 1.2], ball: [N3, "Hey! That's MY ball!", 1.8],
  throw1: ['MOM', 'Breakfast is READY!', 1.8], throw2: ['MOM', 'Eat something, sweetie!', 1.8], tractor: ['GRANDPA', "Go around, son! I've got all day!", 2.8],
  last: ['GLITCHY', 'LAST LAP! Go go go go!', 2.2], first: ['GRANDPA', "First place! Don't look back. The mirror fell off anyway.", 4], behind: ['DAD', "Don't rush, bud. Actually, no. RUSH.", 3.4], bell: [N2, 'You may begin.', 1.4], win1: ['KINAN', 'We did it! It only lost ONE piece!', 3], win2: ['KINAN', 'We won! Quick, before Mom packs me lunch!', 2.8], win3: ['KINAN', "First! And school hasn't even started!", 2.8], early: [N2, 'I SAW that. Patience, young man.', 2.6], home: ['DAD', "She made it home. That's a first.", 2.8]
};
const clipOf = (id) => { const d = LINES[id]; return d ? G.lineClip([d[0], d[1]]) : null; };
const NAME = { DAD: 'Dad', KINAN: 'Kinan', MOM: 'Mom', SHAD: 'Shad', CHENOA: 'Chenoa', GRANDPA: 'Grandpa', GLITCHY: 'Glitchy', [N1]: 'Nosy Neighbour', [N2]: 'The Principal', [N3]: 'Big Kid', [N4]: 'Aiden' };
/* said while they drive: one at a time, never two close together, and each only once a race */
function say(K, id, must) {
  const d = LINES[id]; if (!d || !K || K.state === 'over' || K.lap && K.lap.free) return false; const T = K.told || (K.told = {}); if (T[id] || !must && K.t - (K.saidAt || -999) < 260) return false;
  T[id] = 1; K.saidAt = K.t; const s = G.lineSecs([d[0], d[1], d[2]]); K.itemNote = { id, text: NAME[d[0]] + ': ' + d[1], t: Math.round(s * 60) + 20 }; K.line = must ? K.itemNote : null; VO.playFile(clipOf(id), { html: '<b>' + d[0] + ':</b> ' + escAttr(d[1]), who: G.whoOfVoice(d[0]) }); return true;
}
const warm = (ids) => VO.warm(ids.map(clipOf));

/* ============================================================
   THE THREE RACES
   ============================================================ */
const R = {
  1: { name: 'The Farm Lane', banner: 'THE FARM LANE', theme: 'lapfarm', tune: 'w03', tempo: 1.12, width: 118, hills: 0.8, ramps: 1, pace: 0.985, cuts: [], movers: [['lapbale', 6, [0.1, 0.29, 0.36, 0.55, 0.7, 0.9]], ['lapgopher', 4, [0.16, 0.45, 0.66, 0.82]], ['laptractor', 1, [0.5]]], rivals: [['shad', 0.93], ['chenoa', 0.9]], set: { boxAt: [0.2, 0.6] },
    after: ['b2', 'b1'], place: 'The farm, late afternoon', what: 'Bump a hay bale into somebody!', talk: ['a1', 'a2', 'a3'], shout: ['bale', 'gopher', 'bonk', 'tractor', 'last', 'first', 'behind', 'home', 'win1'],
    pts: [[300, 1290], [720, 1330], [1130, 1300], [1330, 1130], [1270, 920], [1030, 850], [960, 690], [1120, 520], [1230, 330], [1040, 210], [790, 260], [700, 450], [560, 600], [330, 560], [210, 740], [290, 930], [200, 1110]] },
  2: { name: 'Our Street', banner: 'OUR STREET', theme: 'lapstreet', tune: 'w01', tempo: 1.18, width: 114, hills: 0.35, ramps: 2, pace: 0.985, cuts: [], movers: [['lapgnome', 6, [0.09, 0.27, 0.4, 0.58, 0.74, 0.91]], ['lapplane', 2, [0.33, 0.68]], ['lapsock', 2, [0.17, 0.51]], ['laploaf', 3]], rivals: [['lapneigh', 0.95], ['mom', 0.93], ['shad', 0.91]], set: { boxAt: [0.22, 0.63] },
    after: ['d1', 'd2'], place: 'Saskatoon, breakfast time', what: 'Duck! Flying sourdough!', talk: ['c1', 'c2', 'c3'], shout: ['gnome', 'loaf', 'plane', 'bonk', 'throw1', 'throw2', 'last', 'first', 'behind', 'home', 'win2'],
    pts: [[280, 1270], [760, 1290], [1240, 1270], [1310, 1050], [1090, 950], [860, 1000], [690, 890], [710, 690], [960, 640], [1240, 630], [1320, 430], [1200, 240], [860, 225], [560, 240], [300, 260], [230, 470], [400, 640], [380, 830], [230, 960], [200, 1120]] },
  3: { name: 'School Run', banner: 'SCHOOL RUN', theme: 'lapschool', tune: 'w02', tempo: 1.06, width: 112, hills: 0.7, ramps: 2, size: 2048, pace: 1, cuts: [], movers: [['lapball', 6, [0.08, 0.24, 0.39, 0.56, 0.72, 0.88]], ['lappencil', 4, [0.15, 0.33, 0.61, 0.8]]], rivals: [['lapprin', 0.975], ['lapkid', 0.95], ['lapaiden', 0.93]], set: { boxAt: [0.21, 0.52, 0.84] },
    after: ['f1', 'f2', 'f3', 'f4', 'f5', 'f6'], place: 'School, 8:59', what: 'Wait for the bell. Then GO!', talk: ['e1', 'e2', 'e3'], shout: ['ball', 'bonk', 'bell', 'last', 'first', 'behind', 'home', 'win3', 'early'], light: bellLight, wait: 'Wait for the bell!', goText: 'DRIIING!',
    pts: [[380, 1800], [900, 1840], [1400, 1800], [1780, 1690], [1840, 1400], [1600, 1240], [1330, 1330], [1080, 1240], [1120, 980], [1420, 900], [1760, 860], [1840, 560], [1600, 300], [1200, 250], [980, 440], [860, 700], [600, 620], [420, 360], [230, 520], [250, 860], [480, 1040], [640, 1240], [440, 1440], [240, 1580]] }
};
const TR = {};
function track(id) { const n = +String(id).slice(4), q = R[n]; if (!q) return null; return TR[n] || (TR[n] = Object.assign({ stage: 5, lap: { n }, laps: 3 }, q, q.set, { step: raceStep })); }
/* the first bell: the hand of the clock ticks, and then it rings for the whole street */
function bellLight(K) {
  if (K.count === 180 || K.count === 120) { tone(1300, 0.04, { type: 'square', vol: 0.1 }); setTimeout(() => tone(900, 0.04, { type: 'square', vol: 0.08 }), 260); }
  /* the gas held down all along until it rings: the Principal has seen it */
  const me = G.kartMe(); K.held = me && me.input.gas && !me.auto ? (K.held || 0) + 1 : 0;
  if (K.count === 60) tone(1500, 0.05, { type: 'square', vol: 0.12 }); if (K.count === 2) for (let k = 0; k < 14; k++) setTimeout(() => { if (G.kart) { tone(k % 2 ? 1568 : 1318, 0.07, { type: 'square', vol: 0.09 }); } }, k * 65);
  return true;
}
function schoolStep(K, me) {
    if (K.raceT <= 1 && !K.rang) { K.rang = 1; K.early = K.held > 72 ? 44 : 0; if (K.early) { K.msg = null; me.rev = 0; K.floats.push({ k: me, x: me.x, y: me.y, z: 30, text: 'TOO EARLY!', t: 80, col: '#ff8a8a' }); } say(K, K.early ? 'early' : 'bell', true); }
    if (K.early > 0) { K.early--; me.v = 0; me.input.gas = false; me.rev = 0; }   /* not even a second: a joke, not a punishment */
}
/* every step of a story race */
function raceStep(K) {
  if (G.paused || !K.lap) return; const me = G.kartMe(), n = K.lap.n; if (!me) return;
  const q = R[n]; if (q.before) q.before(K, me); if (K.state === 'countdown') return; if (n === 3) schoolStep(K, me);
  if (K.line && K.line.t > 0 && K.itemNote !== K.line) K.itemNote = K.line;   /* (a present picked up does not wipe a line of the story off the screen) */
  if (q.step) q.step(K, me);
  if (me.done) { if (!K.told || !K.told.over) { (K.told = K.told || {}).over = 1; say(K, me.place === 1 ? 'win' + n : q.home || 'home', true); } return; } if (K.quit) return;   /* (the last scene has its own words) */
  if (me.place > 1 && K.itemNote && K.itemNote.id === 'first') K.itemNote = null;   /* (not first any more: it is not said on) */
  if (me.lap === K.laps && K.laps > 1) { if (!(K.told || {}).last) say(K, 'last', true); }
  if (K.raceT > 700) { if (me.place === 1) { K.firstT = (K.firstT || 0) + 1; if (K.firstT > 240) say(K, 'first'); } else K.firstT = 0; if (me.place === K.karts.length && K.raceT > 1200) say(K, 'behind'); }
  if (n === 1) { const t = K.movers.find((m) => m.kind === 'laptractor'); if (t) { const d = kWrap(t.s - me.s, K.path.len); if (d > 20 && d < 130) say(K, 'tractor'); } }
  if (n === 2) {   /* breakfast: Mom throws a loaf ahead of whoever is leading her, or in front of you */
    const mom = K.karts.find((k) => k.who === 'mom'); if (!mom || mom.done || K.raceT < 420 || (K.breadT = (K.breadT || 0) + 1) < 430) return;
    const m = K.movers.find((q) => q.kind === 'laploaf' && q.away > 1000); if (!m) return; const d = kWrap(me.s - mom.s, K.path.len); if (Math.abs(d) > 620) return;   /* (only where he can see it coming) */
    K.breadT = 0; const s1 = me.s + 230 + Math.max(0, me.v) * 52, q = G.kartPointAt(K.path, s1, clamp(me.lat + rnd(-34, 34), -40, 40)); m.away = 0; m.home = { x: q.x, y: q.y }; m.vx = m.vy = m.vz = 0; m.fly = { x0: mom.x, y0: mom.y, x1: q.x, y1: q.y, t: 0, d: 58, by: mom }; tone(520, 0.25, { type: 'triangle', vol: 0.12 }); say(K, K.throwN++ % 2 ? 'throw2' : 'throw1'); K.throwN = K.throwN || 1;
  }
}
/* who the Dust Devil is: nobody says it before the last race is done */
const known = () => { const s = S(); if (DR.lapdust) { const k = isDone(12) || s.seen.lap4; DR.lapdust.name = k ? 'Grandma' : '???'; DR.lapdust.ride = k ? 'The Dust Devil' : 'Nobody knows'; } };
const PAY = [100, 70, 50, 40, 30], FIRST = 60;
/* A RACE HE WAS IN THE MIDDLE OF (2026-12-29: the page loaded again, a phone that ran out, and the whole race was gone). Every second and a half, and when the page goes away, the
   race is written down in a place of its own (not in his save): who is where, the laps, the time, what he holds. The garage then offers "Carry on". One day old at most; done, left
   or begun again: gone. Not in the last push of race 12 (K.quit): there the last note from before it counts */
const MID = 'kinan-lap-mid', forget = () => { try { localStorage.removeItem(MID); } catch (e) {} };
const KEPT = ['s', 'lat', 'prog', 'lap', 'v', 'candles', 'got', 'item', 'itemN', 'meter', 'place', 'finishT', 'soft'];
function mark(K) {
  const me = K && K.karts[K.me]; if (!K || !K.lap || K.lap.free || K.quit || K.online || K.state !== 'race' || K.raceT < 180 || me.done || K.endT > 0) return;
  try { localStorage.setItem(MID, JSON.stringify({ v: 1, n: K.lap.n, at: Date.now(), t: K.raceT, laps: K.lapT, fin: K.finished, bonks: K.bonks || 0, k: K.karts.map((k) => Object.assign({ who: k.who, done: k.done ? 1 : 0 }, ...KEPT.map((q) => ({ [q]: typeof k[q] === 'number' ? Math.round(k[q] * 1000) / 1000 : k[q] || null })))) })); } catch (e) {}
}
function mid(n) {
  try { const q = JSON.parse(localStorage.getItem(MID)); if (!q || q.v !== 1 || !R[q.n] || !isOpen(q.n) || n && q.n !== n || !(Date.now() - q.at < 864e5) || !(q.t > 0) || !Array.isArray(q.laps) || !Array.isArray(q.fin)) return null;
    const L = R[q.n].rivals; return Array.isArray(q.k) && q.k.length === L.length + 1 && L.every(([w], i) => q.k[i + 1].who === w) && q.k.every((k) => ['s', 'lat', 'prog', 'lap'].every((p) => Number.isFinite(k[p]))) ? q : null; } catch (e) { return null; }
}
function putBack(K, q) {
  K.karts.forEach((k, i) => {
    const o = q.k[i], p = G.kartPointAt(K.path, o.s, clamp(o.lat, -K.track.width / 2, K.track.width / 2)); k.x = p.x; k.y = p.y; k.a = p.a; k.idx = -1; G.kartLocate(K.path, k); k.prog = o.prog; k.lap = clamp(Math.round(o.lap), 1, K.laps);
    for (const f of ['candles', 'got', 'itemN', 'meter', 'soft', 'place', 'finishT']) if (Number.isFinite(o[f])) k[f] = o[f]; if (typeof o.item === 'string' && ITEMS.indexOf(o.item) >= 0) k.item = o.item; k.done = !!o.done;
  });
  K.raceT = q.t; K.lapT = q.laps.filter(Number.isFinite); K.finished = q.fin.filter((x) => K.karts[x] && K.karts[x].done); K.bonks = +q.bonks || 0; K.back = true; G.kartCamera(true);
}
const ITEMS = ['cake', 'cake3', 'balloon', 'popper', 'frosting', 'banana', 'star', 'candles'];
addEventListener('pagehide', () => mark(G.kart)); document.addEventListener('visibilitychange', () => { if (document.hidden) mark(G.kart); });
function go(n, back) {
  if (!back) forget();
  known(); const q = R[n], s = S(), lv = G.KART_LEVELS[G.kartLevelNow()], ease = { easy: 0.9, normal: 0.96, hard: 0.98 }[G.kartLevelNow()] || 1; s.seen.hello = 1; trying = null; dress(); shut(); warm(q.shout.concat(['bonk']));
  G.playKart({ players: [{ who: s.car }].concat(q.rivals.map(([who, k]) => ({ who, cpu: true, skill: k * ease }))), track: 'lap:' + n, mirror: false }); if (back && G.kart) putBack(G.kart, back); void lv;
}
/* home: the coins, and what it opened */
function done(K, rows0) {
  forget(); const n = K.lap.n, s = S(), me = K.karts[K.me], rows = rows0.map((r) => ({ k: K.karts[r[0]], t: r[1], done: !!r[2] })); if (n === 12 && me.done) { rows.sort((a, b) => (b.k === me) - (a.k === me)); rows.forEach((r, i) => { r.t = Math.max(r.t, me.finishT + i * 20); }); }   /* (they push him over the line: nobody is before him) */
  const place = n === 12 && me.done ? 1 : rows.findIndex((r) => r.k === me) + 1, was = isDone(n), shutBefore = n < RACES && !isOpen(n + 1);
  s.tries[n] = (s.tries[n] || 0) + 1; const o = s.race[n] || (s.race[n] = { place, t: me.finishT }), beat = place < rows.length || s.tries[n] >= 2 || n === 12 && me.done; if (place < o.place) o.place = place; if (me.done && (!o.t || me.finishT < o.t)) o.t = me.finishT; if (beat) o.ok = 1;
  const ch = CH.find((c) => c.races.indexOf(n) >= 0) || CH[0], pay = (PAY[place - 1] || 30) + (ch.n - 1) * 20, whole = beat && !was && n === lastOf(ch) ? 200 : 0, first = beat && !was ? FIRST : 0, picked = Math.floor(me.got / 2), bonk = (K.bonks || 0) * 5, sum = pay + first + whole + picked + bonk; s.coins += sum;
  G.progress.wallet = (G.progress.wallet || 0) + me.got; const opened = shutBefore && isOpen(n + 1); if (beat && !was) s.next = 'after' + n; else if (!beat && !s.next) s.next = 'again'; keep(); G.endKart(); G.refreshMenuCounters(); Music.play('title');
  if (n === 12 && beat && !was) { garage(); return; }   /* over the line for the first time: straight on into the last film, no table of numbers in between */
  const medal = ['🥇', '🥈', '🥉', '4th', '5th'], part = (a, b) => (a ? '<span>' + b + ' <b>+' + a + '</b></span>' : '');
  G.showScreen(G.partyOver('The Last Lap · Race ' + n + ' · ' + R[n].name, place === 1 ? 'You won!' : ['', '', '2nd', '3rd', '4th', '5th'][place] + ' place', G.imgOf(G.kartRideSprites(me.who).frames[6], 1),
    rows.map((r, i) => [medal[i], escAttr(r.k.name), DR[r.k.who].color, DR[r.k.who].ride, r.done ? G.kTime(r.t) : '~' + G.kTime(r.t), r.k === me]),
    '<div class="lappay" id="lapPay"><b class="lapsum">' + COIN + '+' + sum + '</b><div>' + part(pay, place === 1 ? 'Winning' : 'Coming home') + part(first, 'First time') + part(whole, 'Chapter ' + ch.n + ' done') + part(picked, 'Picked up') + part(bonk, 'Bonks') + '</div></div>' + (beat ? '' : '<p class="wrapnote">Beat one of them, or just try once more, and ' + (n < RACES ? 'the next race opens' : 'the story goes on') + '.</p>')) +
    '<div class="btnrow"><button class="btn go" id="lapHome" type="button">🔧 To the garage</button><button class="btn" id="lapAgain" type="button">Race again</button></div>');
  if (place === 1) G.confetti(); if (opened) G.toast('🔓 <b>New race!</b> ' + R[n + 1].name, 3600);
  $('#lapHome').addEventListener('click', () => { SFX.click(); garage(); }); $('#lapAgain').addEventListener('click', () => { SFX.click(); go(n); });
}
const COIN = '<i class="lapcoin"></i>';

const DUST = [], GPA = [], HOME = [], FACES = {}, TOLD = { lap2: DUST, lap3: GPA, lap4: HOME };   /* the films of chapters 2, 3 and 4 in bubbles; who else talks */
const X = { R, LINES, NAME, FACES, DUST, GPA, HOME, CARS, BOX, BALL, TAU, hide, rnd, any, tone, faceOf, rowsPic, pic, mov, still, slowed, kickStep, near, dust, theme, cloudsOn, say, S, isDone };
if (window.KV_LAP2) { window.KV_LAP2(G, X); if (window.KV_LAP3) { window.KV_LAP3(G, X); if (window.KV_LAP4) window.KV_LAP4(G, X); } }

/* ============================================================
   THE GARAGE
   ============================================================ */
let open = null, tab = 'race';   /* open: { view (3D) or raf (flat), talk } while the garage is on the screen */
function dress() {   /* the car as it is now (or as it would be with `more`), in both looks */
  const s = S(); Object.assign(DR.lapcar, statsOf(s.parts)); delete G.KRIDES.lapcar; const P = G.paper; if (P) P.lap.carSet(cfgOf(s)); return cfgOf(s);
}
function shut() { const o = open; open = null; if (!o) return; if (o.view) o.view.end(); cancelAnimationFrame(o.raf || 0); clearTimeout(o.tt); window.removeEventListener('resize', fit); VO.playFile(null); }
let told = 0;   /* 1: no film here, so the garage begins with its story in bubbles */
function watch(k = 'lap') { shut(); G.xfilmPlay(k, (how) => { const s = S(), id = k === 'lap' ? 'film' : k; if (how === 'failed' && !s.seen[id]) told = k; s.seen[id] = 1; keep(); garage(); }); }
function enter() {
  const s = S(); if (s.seen.film) { garage(); return; }
  if (!G.paper && !G.paperSoon) { s.seen.film = 1; told = 'lap'; keep(); garage(); return; } watch();
}
const nextRace = () => { let n = 1; while (n < RACES && isDone(n) && isOpen(n + 1)) n++; return n; };
const people = () => ({ dad: () => SP.dStand, kinan: () => SP.stand || SP.kStand, grandpa: () => { G.gpNeed(); return SP.gpSit; } });
function garage(at) {
  if (at) tab = at; shut(); G.paperWarm(); const s = S(); for (const c of CH) if (c.n > 1 && s.next === 'after' + lastOf(c) && !s.seen[c.film]) { if (G.paper || G.paperSoon) { watch(c.film); return; } s.seen[c.film] = 1; told = c.film; } dress(); Music.play('title');
  if (!s.seen.hello) tab = 'race';
  G.showScreen(G.scrHead('lapBack', "Robin's Garage", '<span class="lappurse" id="lapPurse">' + COIN + '<b>' + s.coins + '</b></span>') + '<div class="lapg" id="lapG"><div class="lapv" id="lapV"><div class="laphost" id="lapHost"></div><div class="lapsay" id="lapSay" hidden></div></div><div class="lapp"><div class="laptabs" role="tablist">' +
    [['race', '🏁', 'Races'], ['parts', '🔧', 'Parts'], ['paint', '🎨', 'Paint'], ['cars', '🚗', 'Cars']].map(([k, i, n]) => '<button type="button" role="tab" class="laptab" data-lap="' + k + '"><i>' + i + '</i>' + n + '</button>').join('') + '</div><div class="lapbody" id="lapBody"></div></div></div>');
  open = { raf: 0 }; const me = open; want = ''; trying = null; dress(); el.stageLbl.textContent = 'THE LAST LAP'; $('#lapBack').addEventListener('click', () => { SFX.click(); shut(); G.kartMenu(); });
  $$('[data-lap]', el.screen).forEach((b) => b.addEventListener('click', () => { SFX.click(); tab = b.dataset.lap; want = ''; trying = null; showCar(); body(); }));
  fit(); window.addEventListener('resize', fit); body(); stage(); if (open !== me) return;
  /* what there is to say when he comes in */
  const nx = s.next || '', nr = nx.slice(0, 5) === 'after' ? +nx.slice(5) : 0; let L = null;
  if (!s.seen.hello) { L = (told === 'lap' ? ['o1', 'o2', 'o3', 'o4', 'o5'] : []).concat(['g1', 'g2', 'g3', 'g4', 'g5', 'g6']); told = 0; } else if (nr && R[nr]) { L = (TOLD[told] || []).concat(R[nr].after); told = 0; } else if (nx === 'again') L = [nextRace() > 3 ? any(['b3', 'b4']) : 'b3']; else if (RACES > 3 && isDone(3) && !s.seen.two) L = R[4].hello; else if (RACES > 6 && isDone(6) && !s.seen.three) L = R[7].hello; else if (RACES > 10 && isDone(10) && !s.seen.four) L = R[11].hello;
  if (nx === 'after1') { if (!s.seen.free) { s.seen.free = 1; s.free = 1; } tab = 'paint'; body(); } keep();
  /* (it counts as said only when it has been said to the end: he may close the garage in the middle of it) */
  if (L) { warm(L); talk(L, () => { if (L === (R[4] || {}).hello) s.seen.two = 1; if (L === (R[7] || {}).hello) s.seen.three = 1; if (L === (R[11] || {}).hello) s.seen.four = 1; s.seen.hello = 1; const map = CH.some((c) => nx === 'after' + lastOf(c)); if (!map && s.next === nx) s.next = ''; keep(); if (map) ending(); }); }
}
function fit() { const v = $('.scrv', el.screen), g = $('#lapG'); if (!v || !g) return; const c = getComputedStyle(g.parentNode), h = v.clientHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom) - 2; g.style.height = Math.max(220, h) + 'px'; g.classList.toggle('tall', v.clientWidth < h * 1.05); }
/* the car on its turning floor: the paper barn, or without 3D the car built of blocks */
function stage() {
  const host = $('#lapHost'), P = G.paper; if (!host || !open) return; if (open.view) { open.view.end(); open.view = null; } cancelAnimationFrame(open.raf); host.innerHTML = '';
  if (P && P.lap.garage) { try { open.view = P.lap.garage(host, { pics: garagePics(), still: G.reduced, who: onFloor(), fixed: !!S().seen.lap4 }); } catch (e) { console.warn('garage without 3D: ' + e); open.view = null; } if (open.view) return; }
  const c = document.createElement('canvas'), x = c.getContext('2d'), me = open; c.className = 'lapflat'; host.appendChild(c); let a = 6; const Q = garagePics();
  const draw = () => {   /* drawn to the shape it has: wide on a phone held sideways, tall on a tablet */
    const asp = clamp((host.clientWidth || 216) / (host.clientHeight || 150), 0.6, 3.2), W = Math.round(asp > 1.25 ? (asp > 1.9 ? 128 : 150) * asp : 188), H = Math.round(W / asp), m = Math.round(W / 2), f = asp > 1.9 ? H - 34 : Math.round(H * 0.7), top = f - 112; if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } x.imageSmoothingEnabled = false;
    const rc = (q, X, Y, w, h) => { x.fillStyle = q; x.fillRect(Math.round(X), Math.round(Y), w, h); }; rc('#5a3320', 0, 0, W, H); for (let k = 0; k * 14 < W; k++) rc(k % 2 ? '#7a4530' : '#6f3e2a', k * 14, 0, 13, f); rc('#54301f', 0, top - 4, W, 6);
    /* the big door, and the farm behind it */
    rc('#f4ead6', m - 45, f - 92, 90, 92); rc('#8fc0e0', m - 40, f - 87, 80, 87); rc('#f7b77a', m - 40, f - 62, 80, 30); rc('#ffe6a8', m - 40, f - 48, 80, 20); x.fillStyle = '#fff3c8'; x.beginPath(); x.arc(m + 22, f - 46, 8, 0, 7); x.fill(); rc('#8f3b2e', m - 32, f - 64, 10, 34); rc('#8f3b2e', m - 29, f - 70, 5, 6); rc('#a8463a', m - 22, f - 46, 8, 16); for (let k = 0; k < 4; k++) rc(k % 2 ? '#e2b64a' : '#cf9f38', m - 40, f - 30 + k * 8, 80, 8); rc('#5a7a3a', m - 6, f - 34, 44, 5);
    /* tools on the left, the calendar on the right */
    if (W > 170) { const l = Math.max(6, m - 102); rc('#c9a06a', l, f - 84, 44, 30); for (let k = 0; k < 5; k++) { rc('#dfe5ec', l + 5 + k * 8, f - 80, 2, 10 + k * 3); rc('#dfe5ec', l + 4 + k * 8, f - 81, 4, 3); } } { const l = m + 52, u = f - 88; rc('#1b1220', l - 1, u - 1, 38, 46); rc('#f7f1e2', l, u, 36, 44); rc('#d8342c', l, u, 36, 9); x.fillStyle = '#1b1220'; x.font = 'bold 11px "Pixelify Sans",monospace'; x.textAlign = 'center'; ['FIX', 'THE', 'CAR'].forEach((s, i) => x.fillText(s, l + 18, u + 20 + i * 10)); if (S().seen.lap4) for (const i of [0, 1, 2]) rc('#e8364b', l + 5, u + 15 + i * 10, 26, 2); }
    rc('#8a6a4a', 0, f, W, H - f); for (let y = f + 5; y < H; y += 9) rc('#7d5f42', 0, y, W, 1); const cy = Math.min(H - 14, f + 18); x.fillStyle = '#6b4d34'; x.beginPath(); x.ellipse(m, cy + 2, 62, 15, 0, 0, 7); x.fill(); x.fillStyle = '#c49a64'; x.beginPath(); x.ellipse(m, cy, 62, 14, 0, 0, 7); x.fill();
    const stand = (im, X, Y, h) => { if (!im) return; const k = h / im.height, w = im.width * k; x.fillStyle = 'rgba(20,10,20,.3)'; x.beginPath(); x.ellipse(X, Y, w * 0.42, 3, 0, 0, 7); x.fill(); x.drawImage(im, Math.round(X - w / 2), Math.round(Y - h), w, h); }; stand(Q.grandpa, m + 40, f + 6, 38); if (Q.glitchy) x.drawImage(Q.glitchy, m - 52, f - 78 + Math.sin(a * 0.5) * 2, 22, 22 * Q.glitchy.height / Q.glitchy.width);
    const F = G.kartRideSprites(onFloor()).frames, p = F[Math.floor(a) % F.length], k = Math.min(112 / p.width, 76 / p.height); x.drawImage(p, m - p.width * k / 2, cy + 9 - p.height * k, p.width * k, p.height * k); stand(Q.dad, m - 72, f + 16, 46); stand(Q.kinan, m + 76, f + 16, 40);
  }; let t0 = 0; const run = (t) => { if (open !== me || !c.isConnected) return; if (t - t0 > 140) { t0 = t; if (!G.reduced) a += 1; draw(); } me.raf = requestAnimationFrame(run); }; draw(); me.raf = requestAnimationFrame(run); me.flat = draw;
}
const cut = (im) => im;
function garagePics() { G.gpNeed(); return { dad: cut(SP.dStand), kinan: cut(G.kinanNow()), grandpa: cut(SP.gpSit || SP.gpStand), glitchy: G.glitchyPic ? G.glitchyPic() : null }; }
/* which car stands on the floor: in Parts and Paint always Dad's, in Cars the one he is looking at */
const onFloor = () => (tab === 'parts' || tab === 'paint' ? 'lapcar' : tab === 'cars' && want ? want : S().car);
function showCar() { const c = dress(); if (!open) return; if (open.view) open.view.set(onFloor()); else if (open.flat) open.flat(); return c; }
/* for the opening film: the car as it was found, and who has a small picture */
function film(k) {   /* the opening shows it as it was found; every later film shows HIS car, with his parts and his paint */
  const q = garagePics(), s = S(); return { car: k && k !== 'lap' ? cfgOf(s, null) : cfgOf(Object.assign({}, s, { parts: { engine: 0, tires: 0, boost: 0, body: 0 }, paint: '', stripe: '' }), null), pics: { grandpa: q.grandpa, glitchy: q.glitchy, crew: k === 'lap4' && X.crew ? X.crew(q) : null } }; }
function dressed() { if (G.paper) { const q = garagePics(); G.paper.lap.pics = { grandpa: q.grandpa, grandpa2: q.grandpa, grandma: cut(SP.goStand) }; } if (!lapOn()) return; dress(); stage(); }
const lapOn = () => !!(open && $('#lapHost'));

/* somebody says something: a bubble over the car, one after the other; a tap goes on */
function talk(ids, then, side) {   /* side: a word about what he just did. It waits for the story, or is left out while the story talks */
  const box = $('#lapSay'), me = open; if (!box || !me) { then && then(); return; } if (me.talking) { if (!side) (me.after = me.after || []).push([ids, then]); return; } const L = ids.slice(); me.talking = true;
  const next = () => {
    clearTimeout(me.tt); if (open !== me) return; const id = L.shift(); if (!id) { box.hidden = true; me.talking = false; if (me.view && me.view.talk) me.view.talk(''); VO.playFile(null); then && then(); const nxt = open === me && me.after && me.after.shift(); if (nxt) talk(nxt[0], nxt[1]); return; }
    const d = LINES[id]; box.hidden = false; box.innerHTML = '<button type="button" class="lapbub" aria-live="polite"><img alt="" src="' + facePic(d[0]) + '"><span><b>' + NAME[d[0]] + '</b>' + escAttr(d[1]) + '</span><em>▶</em></button>'; box.firstChild.addEventListener('click', (e) => { e.stopPropagation(); next(); });
    if (me.view && me.view.talk) me.view.talk(d[0]); VO.playFile(clipOf(id), { html: '<b>' + d[0] + ':</b> ' + escAttr(d[1]), who: G.whoOfVoice(d[0]) }); me.tt = setTimeout(next, G.lineSecs([d[0], d[1], d[2]]) * 1000 + 700);
  }; next();
}
const faces = {};
function facePic(who) {
  if (faces[who]) return faces[who]; let im = { DAD: () => SP.dStand, KINAN: () => G.kinanNow(), MOM: () => SP.mStand, SHAD: () => SP.sStand, CHENOA: () => SP.cStand, GRANDPA: () => { G.gpNeed(); return SP.gpStand; }, GLITCHY: () => G.glitchyPic(), [N1]: () => SP.nStand, [N2]: () => G.arenaSprites('principal')[0], [N3]: () => SP.bStand, [N4]: () => rowsPic(G.END_FRIENDS.aiden), ...FACES }[who]; if (im) im = im(); if (!im) return '';   /* (a face that is missing must never stop the talk) */
  const c = document.createElement('canvas'); c.width = 16; c.height = 13; c.getContext('2d').drawImage(im, 0, who === 'GRANDPA' ? 0 : 0); return (faces[who] = c.toDataURL());
}
const rideFace = (who) => { const p = DR[who].pic ? DR[who].pic(false) : G.driverPicOf(who, false), c = document.createElement('canvas'), W = p.c.width, D = p.c.getContext('2d').getImageData(0, 0, W, p.c.height).data; let x0 = W, x1 = 0, y0 = p.c.height;
  for (let i = 3; i < D.length; i += 4) if (D[i] > 40) { const x = (i >> 2) % W, y = Math.floor((i >> 2) / W); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; }
  const wide = x1 - x0 + 1, whole = DR[who].whole; if (whole) { c.height = whole; c.width = Math.max(wide + 2, Math.round(whole * 18 / 14)); c.getContext('2d').drawImage(p.c, Math.round((c.width - wide) / 2) - x0, 1 - y0); } else if (wide > 22) { c.width = wide + 2; c.height = Math.round(c.width * 14 / 18); c.getContext('2d').drawImage(p.c, 1 - x0, 1 - y0); } else { c.width = 18; c.height = 14; c.getContext('2d').drawImage(p.c, -15, -19); } return c.toDataURL(); };   /* (antlers and the like: all of it) */

/* the panel beside the car */
function body() {
  const s = S(), b = $('#lapBody'); if (!b) return; $$('[data-lap]', el.screen).forEach((q) => { q.classList.toggle('on', q.dataset.lap === tab); q.setAttribute('aria-selected', q.dataset.lap === tab); }); const purse = $('#lapPurse b'); if (purse) purse.textContent = s.coins; ({ race: raceTab, parts: partsTab, paint: paintTab, cars: carsTab })[tab](b, s);
}
/* on a small screen the faces stand beside the name of the race: the name keeps clear of them, however many they are and however long it is */
function tight(b) {
  const h = $('.laprace h2', b), v = $('.lapriv', b); if (!h || !v || getComputedStyle(v).position !== 'absolute') return; const w = $('.laprace', b).clientWidth, im = $$('img', v);
  if (im.length > 3) for (const i of im) { i.style.width = Math.min(30, w * 0.105) + 'px'; i.style.height = 'auto'; }
  h.style.whiteSpace = 'nowrap'; h.style.paddingRight = v.offsetWidth + 6 + 'px'; for (let f = parseFloat(getComputedStyle(h).fontSize); f > 12 && over(h, v); f--) h.style.fontSize = f - 1 + 'px';
}
const over = (h, v) => { const r = document.createRange(); r.selectNodeContents(h); return r.getBoundingClientRect().right > v.getBoundingClientRect().left - 3; };
let picked = 0;
const LV = { easy: 'Easy', normal: 'Normal', hard: 'Hard' };
function raceTab(b, s) {
  const some = mid(), n = picked && isOpen(picked) ? picked : some ? some.n : nextRace(), was = mid(n), q = R[n], o = s.race[n], ch = CH.find((c) => c.races.indexOf(n) >= 0), more = CH[ch.n], film = (G.paper || G.paperSoon) && (ch.n === 1 || s.seen[ch.film]), arrow = (c, sign, word) => (CH.length < 2 || !chapterDone() ? '' : '<button type="button" class="lapto" ' + (c && isOpen(c.races[0]) ? 'data-ch="' + c.n + '"' : 'disabled') + ' aria-label="' + word + '">' + sign + '</button>');
  b.innerHTML = '<p class="lapch"><b>Chapter ' + ch.n + '</b> ' + ch.name + '</p><div class="lapnums">' + arrow(CH[ch.n - 2], '◀', 'The chapter before') + ch.races.map((k) => '<button type="button" class="lapnum' + (k === n ? ' on' : '') + '" data-n="' + k + '"' + (isOpen(k) ? '' : ' disabled') + ' aria-label="Race ' + k + ': ' + (isOpen(k) ? R[k].name : 'locked') + '">' + (isOpen(k) ? k : '🔒') + (isDone(k) ? '<i>' + (['', '🥇', '🥈', '🥉'][placeOf(k)] || '✓') + '</i>' : '') + '</button>').join('') + '<span class="lapmore">' + (isDone(lastOf(ch)) ? (more ? 'Next: ' + more.name : ch.n > 3 ? 'The end. Race any of them again!' : 'Chapter ' + (ch.n + 1) + ' is being built…') : ch.n > 3 ? 'Almost home…' : ch.n > 2 ? 'One lap left…' : ch.n > 1 ? 'Something is coming…' : 'Then: the Dust Rally…') + '</span><button type="button" class="lapnum" id="lapFilm" aria-label="Watch the film again"' + (film ? '' : ' hidden') + '>🎬</button>' + (chapterDone() ? '<button type="button" class="lapnum" id="lapMap" aria-label="The old rally map">🗺️</button>' : '') + arrow(more, '▶', 'The next chapter') + '</div>' +
    '<div class="laprace"><small><span>Race ' + n + ' · </span>' + q.place + '</small><h2>' + q.name + '</h2><p>' + q.what + '</p><div class="lapriv"><span>Against</span>' + q.rivals.map(([w]) => '<figure><img alt="" src="' + rideFace(w) + '"><figcaption>' + (w === 'lapdust' && s.seen.lap4 ? 'Grandma' : DR[w].name).replace('The ', '').replace('Nosy ', '') + '</figcaption></figure>').join('') + '</div>' + (o && o.t ? '<p class="lapbest">Your best: ' + G.kTime(o.t) + '</p>' : '') + '</div><div class="lapend">' + (was ? '<button type="button" class="btn laplvl" id="lapNew">Start<br>over</button><button type="button" class="btn go lapgo" id="lapOn">CARRY ON<small>Lap ' + was.k[0].lap + ' of ' + (R[n].laps || 3) + '</small></button>' : '<button type="button" class="btn laplvl" id="lapLvl" aria-label="How hard: ' + LV[G.kartLevelNow()] + '. Tap to change"><small>How hard?</small>' + LV[G.kartLevelNow()] + '</button><button type="button" class="btn go lapgo" id="lapGo">🏁 RACE!</button>') + '</div>';
  tight(b);
  $$('[data-n]', b).forEach((q) => q.addEventListener('click', () => { SFX.click(); picked = +q.dataset.n; body(); }));
  $$('[data-ch]', b).forEach((q) => q.addEventListener('click', () => { SFX.click(); const L = CH[q.dataset.ch - 1].races.filter(isOpen); picked = L.find((k) => !isDone(k)) || L[L.length - 1]; body(); }));
  if ($('#lapMap')) $('#lapMap').addEventListener('click', () => { SFX.click(); if (!(open && open.talking)) ending(); });
  if ($('#lapFilm')) $('#lapFilm').addEventListener('click', () => { SFX.click(); watch(ch.film); });
  if (was) { $('#lapOn').addEventListener('click', () => { AudioSys.init(); SFX.click(); go(n, was); }); $('#lapNew').addEventListener('click', () => { SFX.click(); forget(); picked = n; body(); }); return; }
  $('#lapLvl').addEventListener('click', () => { SFX.click(); const L = Object.keys(LV); G.progress.kartLevel = L[(L.indexOf(G.kartLevelNow()) + 1) % 3]; keep(); const w = LV[G.kartLevelNow()], b = $('#lapLvl'); b.lastChild.textContent = w; b.setAttribute('aria-label', 'How hard: ' + w + '. Tap to change'); });
  $('#lapGo').addEventListener('click', () => { AudioSys.init(); SFX.click(); const start = () => go(n); if (open && open.talking && (open.rt === n || s.seen['r' + n])) { start(); return; } if (!s.seen['r' + n]) { if (open) { open.rt = n; if (open.talking) { clearTimeout(open.tt); open.talking = false; open.after = []; } }   /* (a second tap skips the talk of the race; not a first one while somebody chats) */ s.seen['r' + n] = 1; keep(); warm(q.talk); talk(q.talk, start); $('#lapGo').textContent = '🏁 GO!'; } else start(); });
}
const BARS = [['Speed', 'top', 3, 3.34], ['Pick-up', 'accel', 0.045, 0.09], ['Steering', 'grip', 0.034, 0.056], ['Boost', 'burn', 1.12, 0.66]];
const bars = (st, nx) => '<div class="lapbars">' + BARS.map(([n, k, a, z]) => { const f = (v) => clamp((v - a) / (z - a), 0.04, 1) * 100; return '<span>' + n + '<i><b style="width:' + f(st[k]) + '%"></b>' + (nx && Math.abs(nx[k] - st[k]) > 1e-6 ? '<u style="left:' + f(st[k]) + '%;width:' + (f(nx[k]) - f(st[k])) + '%"></u>' : '') + '</i></span>'; }).join('') + '</div>';
/* Parts, paint and cars alike: the first tap only shows it (on the car, and in the bars), the second one, on a button that now says so, pays */
let want = '';
const pop = (a, c) => { const v = $('#lapV'); if (!v) return; const o = $('.lapnew', v); if (o) o.remove(); const d = document.createElement('div'); d.className = 'lapnew'; d.innerHTML = '<b>' + a + '</b>' + c; v.appendChild(d); setTimeout(() => d.remove(), 4200); };
const poor = (n) => { SFX.click(); pop('Not yet', n + ' more coins: race again!'); talk(['p_poor'], null, 1); };
function partsTab(b, s) {
  const st = statsOf(s.parts), nx = Object.assign({}, s.parts); if (want) nx[want]++; b.innerHTML = bars(st, want ? statsOf(nx) : null) + '<div class="lapparts">' + PART_IDS.map((k) => { const p = PARTS[k], t = s.parts[k], n = t + 1, lock = n === 3 && !chapterDone(), full = t >= 3, on = want === k; return '<div class="lappart' + (on ? ' on' : '') + '" data-p="' + k + '"><div><small>' + p.name + ' <span>' + '●'.repeat(t + 1) + '○'.repeat(3 - t) + '</span></small><b>' + (full ? p.tiers[t][0] : p.tiers[n][0]) + '</b><em>' + (full ? p.tiers[t][1] : lock ? 'Finish race 3 first' : p.does) + '</em><u>' + (lock ? 'After race 3' : p.word) + '</u></div>' + (full ? '<span class="lapfull">✓</span>' : '<button type="button" class="btn lapbuy' + (s.coins >= PRICE[n] && !lock ? ' go' : '') + (on ? ' sure' : '') + '" data-buy="' + k + '"' + (lock ? ' disabled' : '') + ' aria-label="' + p.tiers[n][0] + ', ' + PRICE[n] + ' coins' + (on ? ': buy it' : ': look at it') + '">' + (lock ? '🔒' : (on ? 'Buy ' : '') + COIN + PRICE[n]) + '</button>') + '</div>'; }).join('') + '</div>';
  const look = (k) => { const n = s.parts[k] + 1; if (n > 3 || n === 3 && !chapterDone()) return; want = k; trying = { parts: { [k]: n } }; showCar(); body(); };
  $$('.lappart', b).forEach((q) => q.addEventListener('click', (e) => { const k = q.dataset.p; if (e.target.closest('[data-buy]')) return; if (want !== k) { SFX.click(); look(k); } }));
  $$('[data-buy]', b).forEach((q) => q.addEventListener('click', () => { const k = q.dataset.buy, n = s.parts[k] + 1, c = PRICE[n]; if (want !== k) { SFX.click(); look(k); return; } if (s.coins < c) { poor(c - s.coins); return; } s.coins -= c; s.parts[k] = n; want = ''; trying = null; keep(); fixed(); showCar(); body(); pop(PARTS[k].tiers[n][0], PARTS[k].tiers[n][1]); talk(k === 'boost' && n === 3 ? ['p_glove'] : ['p_' + k], null, 1); }));
}
function fixed() { for (let k = 0; k < 5; k++) setTimeout(() => tone(700 + k % 2 * 260, 0.05, { type: 'square', vol: 0.08 }), k * 80); setTimeout(() => { SFX.gift ? SFX.gift() : SFX.click(); }, 420); if (open && open.view && open.view.fix) open.view.fix(); }
function paintTab(b, s) {
  if (!isDone(1)) { b.innerHTML = '<div class="laplock"><b>🎨 Chenoa brings the paint</b><p>Finish race 1, and the first colour is free.</p></div>'; return; }
  const has = (id) => !id || s.own.indexOf(id) >= 0, isS = want[0] === 's' && want[1] === ':', wid = want.slice(2), wp = want && (isS ? STRIPES : PAINTS).find((p) => p.id === wid), free = !!s.free && !isS;
  const dab = (p, kind, cur, own) => '<button type="button" class="lapdab' + (cur ? ' on' : '') + (wp === p ? ' try' : '') + '" data-' + kind + '="' + p.id + '" title="' + p.name + '" aria-label="' + p.name + '" style="--c:' + (p.c || '#5a5566') + '"' + (kind === 's' && !s.paint ? ' disabled' : '') + '>' + (p.secret ? '?' : kind === 's' && !p.id ? '✕' : own ? '' : '<small>' + COIN + (kind === 'c' && s.free ? 0 : PAINT_COST) + '</small>') + '</button>';
  b.innerHTML = '<div class="lappick">' + (wp ? '<p class="lapch"><b>' + wp.name + '</b><span> How does it look?</span></p><button type="button" class="btn go" id="lapPaint">' + (free ? 'Paint it: FREE' : 'Paint it ' + COIN + PAINT_COST) + '</button>' : '<p class="lapch"><b>' + (s.free ? 'Your first colour is FREE!' : s.paint ? PAINTS.find((p) => p.id === s.paint).name : 'Grey primer and rust') + '</b> ' + (s.free ? 'Try them all.' : 'Tap a colour to try it.') + '</p>') + '</div><div class="lapdabs">' + PAINTS.map((p) => dab(p, 'c', s.paint === p.id, has(p.id))).join('') + '</div><p class="lapch"><b>Stripes</b></p><div class="lapdabs str">' + STRIPES.map((p) => dab(p, 's', s.stripe === p.id, has(p.id && 's' + p.id))).join('') + '</div>';
  const put = (id, stripe) => { if (stripe) s.stripe = id; else { s.paint = id; s.car = 'lapcar'; } want = ''; trying = null; keep(); showCar(); body(); };
  $$('[data-c]', b).forEach((q) => q.addEventListener('click', () => { SFX.click(); const id = q.dataset.c, p = PAINTS.find((a) => a.id === id); if (p.secret) { talk(['p_true'], null, 1); return; } if (has(id)) { put(id); return; } want = 'c:' + id; trying = { paint: id }; showCar(); body(); }));
  $$('[data-s]', b).forEach((q) => q.addEventListener('click', () => { SFX.click(); const id = q.dataset.s; if (!s.paint) return; if (has(id && 's' + id)) { put(id, 1); return; } want = 's:' + id; trying = { stripe: id }; showCar(); body(); }));
  if ($('#lapPaint')) $('#lapPaint').addEventListener('click', () => { if (free) s.free = 0; else { if (s.coins < PAINT_COST) { poor(PAINT_COST - s.coins); return; } s.coins -= PAINT_COST; } s.own.push(isS ? 's' + wid : wid); put(wid, isS); fixed(); talk(['p_paint'], null, 1); });
}
let carPg = -1;   /* on a phone: four cars at a time */
function carsTab(b, s) {
  const per = innerHeight < 500 || innerWidth <= 500 ? 4 : 99, pages = Math.ceil(CARS.length / per); if (want || carPg < 0) carPg = Math.floor(Math.max(0, CARS.findIndex((c) => c.id === (want || s.car))) / per); carPg = Math.min(carPg, pages - 1);
  b.innerHTML = '<div class="lapcars">' + CARS.slice(carPg * per, carPg * per + per).map((c) => { const mine = c.id === 'lapcar' || s.cars.indexOf(c.id) >= 0, lock = !mine && !isDone(c.need), on = want === c.id; return '<div class="lapcar' + (s.car === c.id ? ' on' : '') + (on ? ' try' : '') + '">' + G.imgOf(G.kartRideSprites(c.id).frames[6], 1) + '<div><b>' + c.name + '</b><em>' + (lock ? 'Finish race ' + c.need + ' first' : c.say) + '</em><u>' + (lock ? 'After race ' + c.need : (c.tag || ['All-round', 'Sharp turns', 'Strong'][CARS.indexOf(c)])) + '</u></div><button type="button" class="btn' + (s.car === c.id ? '' : ' go') + (on ? ' sure' : '') + '" data-car="' + c.id + '"' + (lock || s.car === c.id ? ' disabled' : '') + '>' + (s.car === c.id ? 'Driving' : mine ? 'Drive it' : lock ? '🔒' : (on ? 'Buy ' : '') + COIN + c.cost) + '</button></div>'; }).join('') + '</div>' + (pages > 1 ? '<div class="lappg"><button type="button" class="lapto" data-pg="-1" aria-label="The cars before"' + (carPg ? '' : ' disabled') + '>◀</button><span>Cars ' + (carPg + 1) + ' of ' + pages + '</span><button type="button" class="lapto" data-pg="1" aria-label="More cars"' + (carPg < pages - 1 ? '' : ' disabled') + '>▶</button></div>' : '<p class="lapsmall">Parts and paint are for Dad\'s car.</p>');
  $$('[data-pg]', b).forEach((q) => q.addEventListener('click', () => { SFX.click(); carPg += +q.dataset.pg; if (want) { want = ''; showCar(); } body(); }));
  $$('.lapcar', b).forEach((q) => q.addEventListener('click', (e) => { const k = $('[data-car]', q); if (e.target !== k && !k.contains(e.target) && !k.disabled) k.click(); }));   /* (the whole card, not only its button: on a small phone that one is low) */
  $$('[data-car]', b).forEach((q) => q.addEventListener('click', () => { SFX.click(); const c = CARS.find((a) => a.id === q.dataset.car), mine = c.id === 'lapcar' || s.cars.indexOf(c.id) >= 0; if (!mine) { if (want !== c.id) { want = c.id; showCar(); body(); return; } if (s.coins < c.cost) { poor(c.cost - s.coins); return; } s.coins -= c.cost; s.cars.push(c.id); fixed(); talk(['p_car'], null, 1); } want = ''; s.car = c.id; keep(); showCar(); body(); }));
}
/* ============================================================
   THE OLD RALLY MAP: the end of chapter 1. Three stages were driven long ago, one never was. With 3D it lies open over the hood of the car
   ============================================================ */
function mapArt(c, u) {   /* u 0..1: how far the road has drawn itself */
  const x = c.getContext('2d'), w = c.width, h = c.height, k = w / 640; x.save(); x.scale(k, h / 400); const INK = '#3a2418', r = (() => { let a = 7; return () => (a = a * 16807 % 2147483647) / 2147483647; })(), poly = (q, f) => { x.fillStyle = f; x.beginPath(); q.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); x.fill(); };
  x.fillStyle = '#efdcae'; x.fillRect(0, 0, 640, 400); for (let i = 0; i < 260; i++) { x.fillStyle = i % 2 ? 'rgba(150,105,55,.07)' : 'rgba(255,250,230,.16)'; x.fillRect(r() * 640, r() * 400, 6 + r() * 26, 3 + r() * 9); }
  poly([[0, 250], [120, 222], [250, 262], [400, 232], [640, 270], [640, 400], [0, 400]], '#e3bf6c'); poly([[0, 310], [160, 290], [330, 326], [640, 300], [640, 400], [0, 400]], '#d6a94e');
  poly([[402, 0], [640, 0], [640, 190], [560, 170], [500, 196], [420, 150]], '#d79a6a'); for (const [a, b, s] of [[446, 128, 44], [506, 150, 56], [590, 136, 50]]) { poly([[a - s, b + 26], [a - s * 0.5, b - s * 0.5], [a + s * 0.2, b - s * 0.6], [a + s, b + 26]], '#b9653f'); poly([[a - s * 0.72, b], [a - s * 0.6, b - s * 0.26], [a + s * 0.44, b - s * 0.26], [a + s * 0.62, b]], '#e0a070'); }   /* the badlands */
  x.strokeStyle = '#7fb6d8'; x.lineWidth = 15; x.lineCap = 'round'; x.beginPath(); x.moveTo(-10, 120); x.bezierCurveTo(120, 60, 200, 190, 300, 130); x.bezierCurveTo(360, 96, 350, 20, 380, -10); x.stroke(); x.strokeStyle = '#a9d2e8'; x.lineWidth = 4; x.stroke();
  for (let i = 0; i < 26; i++) { const a = 20 + r() * 600, b = 300 + r() * 80; x.fillStyle = '#c08a34'; x.fillRect(a, b, 2, 9); x.fillStyle = '#f3d27a'; x.fillRect(a - 2, b - 4, 6, 6); } for (const [a, b] of [[196, 128], [226, 142], [170, 146], [130, 186], [60, 196]]) { x.fillStyle = '#6b4a2a'; x.fillRect(a - 2, b, 4, 14); poly([[a - 13, b + 4], [a, b - 24], [a + 13, b + 4]], '#5c8f52'); }
  /* the places: Grandpa drew them himself */
  const barn = (a, b) => { poly([[a - 24, b], [a - 24, b - 24], [a - 15, b - 40], [a + 15, b - 40], [a + 24, b - 24], [a + 24, b]], '#c23a30'); x.fillStyle = '#f7ecd6'; x.fillRect(a - 8, b - 20, 16, 20); x.fillStyle = '#5a2018'; x.fillRect(a - 5, b - 17, 10, 17); }, house = (a, b, c1) => { x.fillStyle = c1; x.fillRect(a - 13, b - 20, 26, 20); poly([[a - 18, b - 20], [a, b - 36], [a + 18, b - 20]], '#6b4a5a'); x.fillStyle = '#fff3c0'; x.fillRect(a - 7, b - 14, 6, 6); }; barn(66, 330); house(196, 226, '#6fa8c8'); house(226, 234, '#e8b45a'); x.fillStyle = '#b5523b'; x.fillRect(336, 254, 60, 26); poly([[354, 254], [366, 236], [378, 254]], '#8f3f2d'); x.fillStyle = '#f7ecd6'; for (let i = 0; i < 4; i++) x.fillRect(341 + i * 14, 261, 7, 9);
  /* the road: driven in red, and the last lap only pencilled in */
  const P1 = [[66, 340], [110, 372], [170, 330], [186, 262], [246, 250], [300, 300], [364, 300], [420, 268], [430, 214]], P2 = [[430, 214], [446, 250], [500, 262], [552, 238], [606, 256], [616, 204], [572, 178], [512, 198], [456, 168], [430, 128], [466, 88], [520, 116], [580, 128], [612, 94], [576, 60], [592, 44]], curve = (p) => { x.beginPath(); x.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) x.quadraticCurveTo(p[i][0], p[i][1], i === p.length - 2 ? p[i + 1][0] : (p[i][0] + p[i + 1][0]) / 2, i === p.length - 2 ? p[i + 1][1] : (p[i][1] + p[i + 1][1]) / 2); };
  const part = (p, v, len, col, wd, dash) => { if (v <= 0) return; x.lineCap = 'round'; x.lineJoin = 'round'; x.save(); if (dash) { x.setLineDash(dash); } else x.setLineDash([len * v, 2000]); curve(p); x.strokeStyle = col; x.lineWidth = wd; x.stroke(); x.restore(); }; const LN = (() => { const L = []; let n = 0, q = P2[0]; for (let i = 1; i < P2.length - 1; i++) { const a = i === 1 ? P2[0] : [(P2[i - 1][0] + P2[i][0]) / 2, (P2[i - 1][1] + P2[i][1]) / 2], b = P2[i], e = i === P2.length - 2 ? P2[i + 1] : [(P2[i][0] + P2[i + 1][0]) / 2, (P2[i][1] + P2[i + 1][1]) / 2]; for (let j = 1; j <= 12; j++) { const t = j / 12, p = [0, 1].map((d) => (1 - t) * (1 - t) * a[d] + 2 * t * (1 - t) * b[d] + t * t * e[d]); n += Math.hypot(p[0] - q[0], p[1] - q[1]); L.push([p[0], p[1], n]); q = p; } } return L; })(), len2 = LN[LN.length - 1][2], onRoad = (f) => LN.find((p) => p[2] >= f * len2) || LN[LN.length - 1], AT = { 4: 0.09, 5: 0.24, 6: 0.38, 7: 0.49, 8: 0.62, 9: 0.75, 10: 0.86, 11: 0.94, 12: 1 }, got = [4, 5, 6, 7, 8, 9, 10, 11, 12].reduce((a, n) => (isDone(n) ? n : a), 3), far = AT[got] || 0; const a1 = Math.min(1, u / 0.55), a2 = Math.max(0, Math.min(1, (u - 0.55) / 0.45));
  part(P1, a1, 560, '#fff6de', 17); part(P1, a1, 560, '#c9302c', 9);
  if (a2 > 0) { x.save(); x.beginPath(); x.rect(400, 260 - 260 * a2, 240, 260 * a2 + 20); x.clip(); part(P2, 1, 0, '#fff6de', 15, []); part(P2, 1, 0, '#6b4a36', 5, [3, 13]); x.restore(); if (far) { part(P2, far * a2, len2, '#fff6de', 17); part(P2, far * a2, len2, '#c9302c', 9); } }
  const flag = (a, b, n) => { x.fillStyle = INK; x.fillRect(a - 1.5, b - 34, 3, 34); for (let i = 0; i < 4; i++) for (let q = 0; q < 3; q++) { x.fillStyle = (i + q) % 2 ? '#fff' : '#1b1220'; x.fillRect(a + 1 + i * 6, b - 34 + q * 6, 6, 6); } if (n) { x.fillStyle = '#1b1220'; } }; flag(592, 44);
  const say = (t, a, b, s, c1, al) => { x.font = 'bold ' + s + 'px "Pixelify Sans",monospace'; x.textAlign = al || 'center'; x.fillStyle = c1 || INK; x.fillText(t, a, b); };
  [[118, 352, 1], [216, 256, 2], [366, 300, 3]].forEach(([a, b, n], i) => { if (a1 < [0.2, 0.55, 0.9][i]) return; x.fillStyle = '#fff6de'; x.beginPath(); x.arc(a, b, 14, 0, 7); x.fill(); x.fillStyle = '#2f9a55'; x.beginPath(); x.arc(a, b, 11.5, 0, 7); x.fill(); say(String(n), a, b + 6, 17, '#fff'); });
  [4, 5, 6, 7, 8, 9, 10, 11, 12].forEach((n) => { if (a2 < 0.99 || !isDone(n)) return; const [a, b] = onRoad(AT[n]); x.fillStyle = '#fff6de'; x.beginPath(); x.arc(a, b, 14, 0, 7); x.fill(); x.fillStyle = '#2f9a55'; x.beginPath(); x.arc(a, b, 11.5, 0, 7); x.fill(); say(String(n), a, b + 6, 17, '#fff'); });
  if (a2 > 0.99 && got > 11) { x.save(); x.translate(500, 330); x.rotate(-0.06); say('FINISHED!', 0, 7, 32, '#2f9a55'); x.strokeStyle = '#2f9a55'; x.lineWidth = 4; x.strokeRect(-90, -24, 180, 42); say('and not alone', 0, 42, 15, INK); x.restore(); } else if (a2 > 0.99) { x.fillStyle = '#fff6de'; x.beginPath(); const [qx, qy] = onRoad(AT[got + 1]); x.arc(qx, qy, 17, 0, 7); x.fill(); x.fillStyle = '#c9302c'; x.beginPath(); x.arc(qx, qy, 14, 0, 7); x.fill(); say('?', qx, qy + 8, 22, '#fff'); x.save(); x.translate(500, 330); x.rotate(-0.06); say('NEVER FINISHED', 14, 4, 23, '#c9302c'); x.strokeStyle = '#c9302c'; x.lineWidth = 3; x.strokeRect(-90, -19, 208, 32); x.restore(); }
  say('THE DUST RALLY', 26, 42, 34, INK, 'left'); say('drawn by Grandpa, co-driver', 28, 62, 14, '#7a5230', 'left');
  x.save(); x.translate(330, 60); x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.arc(0, 0, 20, 0, 7); x.stroke(); poly([[0, -26], [5, 0], [-5, 0]], '#c9302c'); poly([[0, 26], [5, 0], [-5, 0]], INK); say('N', 0, -30, 13); x.restore(); x.strokeStyle = 'rgba(122,72,30,.3)'; x.lineWidth = 5; x.beginPath(); x.arc(282, 356, 25, 0.4, 6.1); x.stroke();   /* his coffee stood here */
  for (const a of [213, 427]) { const g = x.createLinearGradient(a - 16, 0, a + 16, 0); g.addColorStop(0, 'rgba(90,50,20,0)'); g.addColorStop(0.48, 'rgba(90,50,20,.2)'); g.addColorStop(0.52, 'rgba(255,250,235,.4)'); g.addColorStop(1, 'rgba(255,250,235,0)'); x.fillStyle = g; x.fillRect(a - 16, 0, 32, 400); } x.strokeStyle = '#b98f55'; x.lineWidth = 8; x.strokeRect(4, 4, 632, 392); x.restore();
}
function ending() {
  const v = $('#lapV'), g = $('#lapG'); if (!v || !open || $('.lapmap', v)) return; const me = open, d = document.createElement('div'), c = document.createElement('canvas'), three = !!(me.view && me.view.map); c.width = 960; c.height = 600; mapArt(c, 0); g.classList.add('mapon'); d.className = 'lapmap' + (three ? ' three' : ''); d.innerHTML = '<p>' + (isDone(12) ? '<b>THE END.</b> The whole Dust Rally, driven to the line. Every race is still open!' : '<b>' + (isDone(10) ? 'One race, then THE LAST LAP.' : isDone(6) ? 'Halfway there.' : 'Back on the road!') + '</b> To be continued!') + '</p><button type="button" class="btn go">Back to work</button>'; if (three) me.view.map(c); else d.insertBefore(c, d.firstChild); v.appendChild(d);
  let t0 = 0, u = 0; const run = (t) => { if (open !== me || !d.isConnected) return; if (!t0) t0 = t; u = G.reduced ? 1 : clamp((t - t0 - 900) / 4600, 0, 1); mapArt(c, u); if (three) me.view.map(c); if (u < 1) requestAnimationFrame(run); else { const s = S(); if (/^after/.test(s.next || '')) s.next = ''; s.seen.map = 1; keep(); } }; requestAnimationFrame(run);
  d.querySelector('button').addEventListener('click', () => { SFX.click(); const s = S(); if (/^after/.test(s.next || '')) s.next = ''; s.seen.map = 1; keep(); if (me.view && me.view.map) me.view.map(null); d.remove(); g.classList.remove('mapon'); body(); fit(); }); SFX.gift ? SFX.gift() : SFX.click(); G.confetti();
}
return { enter, film, garage, track, done, dressed, S, LINES, RACES: R, cfgOf, statsOf, face: facePic, go, mark, mid, forget, shut, tab: () => tab };
};
