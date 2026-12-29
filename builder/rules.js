/* ============================================================
   KINAN VS MOM: RULES, GOALS AND STORY (2026-12-25, step 4 of the big editor; docs/BUILDER.md)
   Loaded with builder.js when the Builder opens.

   b.x.rules [{ w: { k, ... }, i: { k, ... }, d: [{ k, ... }, up to 3] }]     WHEN, IF, DO. The other letters are what the piece asks for:
             s a spot (0-7) · f an enemy ('' any, 'e1', or a story enemy) · n a number · c a counter ('n1') · p who talks · t what they say
             u a power-up · g gravity · y weather · v wind · o on or off · m add or take away
   b.x.goal  { k: 'flag' | 'boss' | 'candles' | 'foes' | 'clock' | 'alive', s: seconds }       not there: the flag
   b.x.nums  [{ id: 'n1', name }]     his own counters
   b.x.scene { a: [{ p, t }], z: [{ p, t }] }     what they say before and after
   A spot is a thing in b.x.t: ['spot', col, row, w, h, letter 0-7].
   Everything goes through norm() before it is used. At most 24 rules, 12 of them in one moment, 24 enemies from rules at a time.
   ============================================================ */
'use strict';
window.KV_RULES = function (G, X) {
const { $, $$, addCandle, bIdx, bPanelClose, customGoal, el, escAttr, flashScreen, FOE, giveItem, killFoe, makeFoe, playCustom, pop, portraitFor, ROWS, s2CamSnap, say, SFX, solid, sparks, T, toast, updHud } = G;
const MK = X.MK;
const MAX = { rules: 24, nums: 4, lines: 6, doing: 3 }, LET = 'ABCDEFGH';
const WHO = [['KINAN', 'Kinan', 'k'], ['MOM', 'Mom', 'm'], ['DAD', 'Dad', 'd'], ['SHAD', 'Shad', 's'], ['CHENOA', 'Chenoa', 'c'], ['ANNIE', 'Annie', 'a'], ['GLITCHY', 'Glitchy', 'mech'], ['BOSS', 'My boss', 'm']];
const clean = (s, n) => String(s == null ? '' : s).replace(/[<>&"\\]/g, '').replace(/\s+/g, ' ').slice(0, n);

/* ---- the pieces. say: how it reads in the sentence, {x} is a chip he can change; open: there from the first day ---- */
const WHEN = [
  ['start', 'the level starts', '🏁', true], ['spot', 'Kinan gets to {s}', '📍', true], ['foe', '{f} is beaten', '👾', true], ['foes', 'all the enemies are beaten', '💥'], ['candles', 'Kinan has {n} candles', '🕯️', true], ['hurt', 'Kinan gets hurt', '💔', true],
  ['gift', 'a gift block opens', '🎁'], ['power', 'Kinan gets a power-up', '✨'], ['time', '{n} seconds have passed', '⏰'], ['every', '{n} seconds pass, again and again', '🔁'], ['boss', 'the boss is beaten', '👑'], ['num', '{c} gets to {n}', '🔢']];
const IF = [['', 'always', '✅', true], ['once', 'only the first time', '1️⃣', true], ['coin', 'half of the time', '🪙'], ['last', 'Kinan has 1 heart left', '❤️'], ['full', 'Kinan has all his hearts', '💖'], ['has', 'Kinan has a power-up', '✨'], ['candles', 'Kinan has {n} candles or more', '🕯️'], ['num', '{c} is {n} or more', '🔢'], ['alone', 'no enemies are left', '👻']];
const DO = [
  ['say', '{p} says {t}', '💬', true], ['open', 'the blocks in {s} vanish', '🚪', true], ['close', 'the blocks in {s} come back', '🧱', true], ['candles', 'Kinan gets 5 candles', '🕯️', true], ['heart', 'Kinan gets a heart', '❤️', true], ['party', 'confetti!', '🎉', true],
  ['power', 'Kinan gets {u}', '✨'], ['foe', '{f} appears in {s}', '👾'], ['go', 'Kinan flies to {s}', '🌀'], ['num', '{m} {c}', '🔢'], ['slow', 'the enemies go slowly for 5 seconds', '🐌'], ['clear', 'all the enemies go poof', '💨'],
  ['grav', 'the gravity is {g}', '🌙'], ['sky', 'the weather is {y}', '🌧️'], ['wind', 'the wind is {v}', '🍃'], ['light', 'the lights go {o}', '💡'], ['win', 'Kinan wins!', '🏆']];
const GOALS = [['flag', 'Get to the flag', '🚩', 'Touch the flag and you win.'], ['candles', 'Get every candle', '🕯️', 'Take the last candle and you win. No flag needed.'], ['foes', 'Beat all the enemies', '👾', 'Beat the last enemy and you win. No flag needed.'], ['boss', 'Beat the boss', '👑', 'You win when the boss is beaten. No flag needed.'],
  ['clock', 'Beat the clock', '⏱️', 'Get to the flag before the time is up!'], ['alive', 'Stay alive', '🛡️', 'Stay alive until the time is up and you win. No flag needed.']];
const SECS = [15, 30, 45, 60, 90, 120], N_OF = { candles: [1, 5, 10, 20, 50], time: [5, 10, 20, 30, 60], every: [3, 5, 10, 20], num: [1, 2, 3, 5, 10] };
const PARTS = { w: WHEN, i: IF, d: DO }, info = (part, k) => PARTS[part].filter((q) => q[0] === k)[0];
const asks = (part, k) => { const q = info(part, k), out = []; if (q) q[1].replace(/\{(\w)\}/g, (a, c) => out.push(c)); return out; };

/* ---- what can stand in a chip, in this level: [value, how it reads, short for the card] ---- */
const spots = (b) => b.x.t.filter((t) => t[0] === 'spot').map((t) => t[5] | 0).sort((p, q) => p - q);
const numsOf = (b) => (Array.isArray(b.x.nums) ? b.x.nums : []).filter((q) => q && typeof q.id === 'string').slice(0, MAX.nums).map((q) => [q.id, clean(q.name, 12) || 'Points']);
function choices(b, c, k) {
  if (c === 's') return spots(b).map((n) => [n, 'spot ' + LET[n]]);
  if (c === 'n') return (N_OF[k] || N_OF.num).map((n) => [n, String(n)]);
  if (c === 'c') return numsOf(b);
  if (c === 'p') return WHO.filter((q) => q[0] !== 'BOSS' || b.x.boss).map((q) => [q[0], q[1]]);
  if (c === 'f') return (k === 'any' ? [['', 'any enemy']] : []).concat((b.x.foes || []).map((q) => [q.id, clean(q.name, 16) || '?']), X.metFoes().map((q) => [q, 'the ' + X.foeName(q)]));
  if (c === 'u') return (b.x.pows || []).map((q) => ['p:' + q.id, clean(q.name, 16) || '?']).concat([['popper', 'a Party Popper'], ['toque', 'a warm toque'], ['tree', 'the spinning tree'], ['boots', 'jumping boots'], ['lasso', 'the candle rope']]);
  if (c === 'g') return [[0, 'Moon gravity'], [1, 'light'], [2, 'normal'], [3, 'heavy']];
  if (c === 'y') return [['', 'clear'], ['rain', 'rain'], ['snow', 'snow'], ['leaves', 'leaves'], ['confetti', 'confetti'], ['glow', 'fireflies'], ['bubbles', 'bubbles']];
  if (c === 'v') return [[0, 'gone'], [1, 'a breeze ◀'], [2, 'a breeze ▶'], [3, 'a storm ◀'], [4, 'a storm ▶']];
  if (c === 'o') return [[0, 'out'], [1, 'on']];
  if (c === 'm') return [[1, 'add 1 to'], [-1, 'take 1 from'], [0, 'make 0 of']];
  return [];
}
const foeKind = (part) => (part === 'w' ? 'any' : 'one');
/* a rule out of any save -> one that works, or null */
function normPiece(b, part, q) {
  q = q && typeof q === 'object' ? q : {}; const I = info(part, q.k); if (!I) return null; const o = { k: q.k };
  for (const c of asks(part, q.k)) {
    if (c === 't') { o.t = clean(q.t, 70) || 'Hello!'; continue; }
    if (c === 'f' && typeof q.f === 'string' && FOE[q.f]) { o.f = q.f; continue; }   /* (also one he has not met: a copied level) */
    const list = choices(b, c, c === 'f' ? foeKind(part) : q.k), hit = list.filter((z) => z[0] === q[c])[0]; o[c] = hit ? q[c] : list.length ? list[0][0] : null;
  }
  return o;
}
function norm(b, r) {
  r = r && typeof r === 'object' ? r : {}; const w = normPiece(b, 'w', r.w), d = (Array.isArray(r.d) ? r.d : []).map((q) => normPiece(b, 'd', q)).filter(Boolean).slice(0, MAX.doing); if (!w) return null;
  return { w: w, i: normPiece(b, 'i', r.i) || { k: '' }, d: d };
}
const rulesOf = (b) => (Array.isArray(b.x.rules) ? b.x.rules : []).slice(0, MAX.rules).map((r) => norm(b, r)).filter(Boolean);
function goalOf(b) { const g = b && b.x && b.x.goal; return g && typeof g === 'object' && GOALS.some((q) => q[0] === g.k) ? { k: g.k, s: SECS.indexOf(g.s) >= 0 ? g.s : 60 } : { k: 'flag', s: 60 }; }
const needsFlag = (b) => /^(flag|clock)$/.test(goalOf(b).k);
const sceneOf = (b, k) => { const s = b && b.x && b.x.scene && b.x.scene[k]; return (Array.isArray(s) ? s : []).filter((q) => q && typeof q === 'object' && clean(q.t, 90).trim()).slice(0, MAX.lines).map((q) => ({ p: WHO.some((z) => z[0] === q.p) ? q.p : 'KINAN', t: clean(q.t, 90).trim() })); };
const bossName = (b) => (b.x.boss ? X.BO.norm(b.x.boss).name : 'BOSS');
const lineOf = (b, q) => '<b>' + escAttr(q.p === 'BOSS' ? bossName(b).toUpperCase() : q.p) + ':</b> ' + escAttr(q.t);

/* ============================================================
   IN THE GAME
   ============================================================ */
let R = null, seen = '';   /* the level being played; the scene he has already seen while building */
function begin(b, opts) {
  R = null; hudOff(); if (G.botRun) return;
  const rules = rulesOf(b), g = goalOf(b); 
  R = { L: G.L, b: b, opts: opts || {}, rules: rules, goal: g, t: 0, clock: 0, queue: [['start']], hp: G.P.hp, nums: {}, fired: [], wall: {}, words: [], wordT: 0, had: 0, over: false, on: rules.length > 0 || g.k !== 'flag' };
  for (const q of numsOf(b)) R.nums[q[0]] = 0;
  const A = sceneOf(b, 'a'), key = JSON.stringify([b.id, A]);
  if (A.length && !R.opts.from && !(R.opts.editor && seen === key)) { seen = key; R.talking = true; talk(b, A).then(() => { if (!R || R.b !== b || G.L !== R.L) return; R.talking = false; G.paused = false; if (R.hello) R.hello(); }); }
}
const later = (f) => { if (!R || !R.talking) return false; R.hello = f; return true; };   /* the hint waits till they have finished */
async function talk(b, lines) {
  const me = G.L, back = $('#bBackBtn'), was = back.hidden; back.hidden = true; el.toast.hidden = true;
  for (const q of lines) { if (G.L !== me) return; await say(lineOf(b, q), WHO.filter((z) => z[0] === q.p)[0][2]); } if (G.L === me && !G.builder) back.hidden = was;
}
/* after the last flag: the scene, and then the "You beat it!" screen */
function after(b, go) { const Z = sceneOf(b, 'z'); hudOff(); if (!Z.length || b.temp) return false; const me = G.L; talk(b, Z).then(() => { if (G.L === me && !G.builder) go(); }); return true; }
const mine = () => (R && R.L === G.L ? R : null);
const flag = () => { const r = mine(); return r ? needsFlag(r.b) : true; };   /* does touching the flag win? */
const bossOut = () => { const r = mine(); event('boss'); return !!r && /^(candles|foes|alive)$/.test(r.goal.k); };   /* the boss of a copied stage is beaten: true if that is not how this level is won */
function event(k, v) { const r = mine(); if (r && r.on && r.queue.length < 40) r.queue.push([k, v]); }
const alive = () => G.foes.filter((f) => f.alive);
const left = () => G.candles.filter((c) => !c.got).length;
const spotBox = (b, n) => b.x.t.filter((t) => t[0] === 'spot' && (t[5] | 0) === n)[0] || null;
const power = () => { const P = G.P; return !!(P.mine || P.power || P.lasso || P.boots || P.hat || P.toque || P.rush > 0 || P.orb > 0); };

function tick() {   /* every step of the game, his level only. true: the level is over */
  const r = mine(); if (!r || !r.on || r.over || G.botRun) return false; const P = G.P, q = r.queue;
  r.t++; if (!P.dead) r.clock++;
  for (const f of G.foes) if (!f.alive && !f.rl) { f.rl = 1; if (!f.poof) q.push(['foe', f]); r.beat = 1; }
  if (P.hp < r.hp) q.push(['hurt']); r.hp = P.hp;
  if (r.t % 60 === 0) q.push(['sec', r.t / 60]);
  const n = alive().length; if (r.beat && !n && !r.none) { r.none = 1; q.push(['foes']); } if (n) r.none = 0;
  const A = G.L.arena; if (A && !r.won && (A.state === 'friend' || A.state === 'open')) { r.won = 1; q.push(['boss']); }
  for (let i = 0; i < r.rules.length; i++) { const w = r.rules[i].w; if (w.k === 'spot') { const s = spotBox(r.b, w.s), f = r.fired[i] || (r.fired[i] = {}), inn = !!s && P.x + P.w > s[1] * T && P.x < (s[1] + s[3]) * T && P.y + P.h > s[2] * T && P.y < (s[2] + s[4]) * T && !P.dead; if (inn && !f.in) fire(i); f.in = inn; } else if (w.k === 'candles') cross(i, G.got >= w.n); else if (w.k === 'num') cross(i, (r.nums[w.c] | 0) >= w.n); }
  let max = 12; while (q.length && max-- > 0) { const e = q.shift(); for (let i = 0; i < r.rules.length; i++) if (match(r.rules[i].w, e)) fire(i); if (r.over) return true; }
  walls(r); words(r); if (r.over) return true;
  /* the goal */
  const g = r.goal, dead = !!P.dead;
  if (g.k === 'alive' && dead) { r.clock = 0; } 
  if (!dead) {
    if (g.k === 'candles' && G.candles.length && !left() || g.k === 'foes' && r.b.foes.length && !n && r.beat || g.k === 'boss' && A && A.state === 'open' || g.k === 'alive' && r.clock >= g.s * 60) return win();
    if (g.k === 'clock' && r.clock >= g.s * 60) return late();
  }
  if (r.t % 6 === 1) hud(r); return false;
}
function cross(i, now) { const f = R.fired[i] || (R.fired[i] = {}); if (now && !f.up) fire(i); f.up = now; }   /* once each time the number is reached */
function match(w, e) {
  if (w.k === 'foe') return e[0] === 'foe' && (!w.f || (e[1].d && e[1].d.id ? e[1].d.id === w.f : (e[1].type || kindOf(e[1])) === w.f));
  if (w.k === 'time') return e[0] === 'sec' && e[1] === w.n; if (w.k === 'every') return e[0] === 'sec' && e[1] % w.n === 0;
  return w.k === e[0] && !/^(spot|candles|num)$/.test(w.k);
}
const kindOf = (f) => { const d = f.def; if (d && d.mine) return String(d.d.look).slice(2); for (const k in FOE) if (FOE[k] === d) return k; return ''; };
function holds(i, q) {
  const P = G.P, f = R.fired[i] || (R.fired[i] = {});
  return q.k === 'once' ? !f.n : q.k === 'coin' ? Math.random() < 0.5 : q.k === 'last' ? P.hp === 1 : q.k === 'full' ? P.hp >= P.max : q.k === 'has' ? power() : q.k === 'candles' ? G.got >= q.n : q.k === 'num' ? (R.nums[q.c] | 0) >= q.n : q.k === 'alone' ? !alive().length : true;
}
function fire(i) { const q = R.rules[i]; if (!holds(i, q.i)) return; R.fired[i] = Object.assign(R.fired[i] || {}, { n: 1 }); R.log = (R.log | 0) + 1; for (const d of q.d) if (!R.over) act(d); }
function act(d) {
  const P = G.P, r = R, b = r.b, s = d.s != null ? spotBox(b, d.s) : null;
  if (d.k === 'say') { if (r.words.length < 4) r.words.push(lineOf(b, d)); }
  else if (d.k === 'open' || d.k === 'close') { if (s) r.wall[d.s] = { s: s, open: d.k === 'open', todo: true, kept: (r.wall[d.s] || {}).kept || {} }; }
  else if (d.k === 'candles') { addCandle(5); SFX.candle(); pop(P.x, P.y - 14, '+5', 40, '#f6c445'); }
  else if (d.k === 'heart') { P.max = Math.min(5, Math.max(P.max, P.hp + 1)); P.hp = Math.min(P.max, P.hp + 1); r.hp = P.hp; SFX.heart(); sparks(P.x + 5, P.y, 12, ['#ff6fae', '#fff']); updHud(); }
  else if (d.k === 'party') { SFX.win(); flashScreen(); for (let k = 0; k < 4; k++) sparks(P.x - 50 + k * 34, P.y - 40 - (k % 2) * 16, 12, ['#ff6fae', '#f6c445', '#6fc8ff', '#7be3a3']); }
  else if (d.k === 'power') { if (d.u) giveItem(d.u); }
  else if (d.k === 'foe') { if (s && d.f && alive().length < 24) bringFoe(b, d.f, s); }
  else if (d.k === 'go') { if (s) fly(s); }
  else if (d.k === 'num') { if (d.c != null) { r.nums[d.c] = d.m ? Math.max(0, Math.min(999, (r.nums[d.c] | 0) + d.m)) : 0; hud(r); } }
  else if (d.k === 'slow') r.slow = 300;
  else if (d.k === 'clear') { for (const f of alive()) { f.poof = 1; killFoe(f, 'POOF'); } }
  else if (d.k === 'grav' || d.k === 'sky' || d.k === 'wind') { MK.setPlace(d.k, d.k === 'grav' ? d.g : d.k === 'sky' ? d.y : d.v); SFX.power(); }
  else if (d.k === 'light') { if (G.L.s2) { G.L.s2.dark = d.o ? [] : [[0, G.L.w * T]]; SFX.pop(); } }
  else if (d.k === 'win') win();
}
function bringFoe(b, id, s) {
  const own = (b.x.foes || []).filter((q) => q.id === id)[0], look = own ? String(own.look) : '', type = own ? (look.slice(0, 2) === 'f:' && FOE[look.slice(2)] ? look.slice(2) : 'sock') : id; if (!FOE[type]) return;
  const f = [0, 0, type].concat(own ? [id] : []), P = G.P; let c = s[1] + Math.floor(s[3] / 2), y = s[2] + s[4] - 1; while (y > s[2] && solid(c, y)) y--; if (solid(c, y)) return;
  if (Math.abs(c * T + 8 - P.x - 5) < 26 && Math.abs(y * T - P.y) < 30) c = P.x + 5 < c * T + 8 ? Math.min(s[1] + s[3] - 1, c + 2) : Math.max(s[1], c - 2);   /* never right on top of him */
  const o = makeFoe({ type: type, d: MK.foeOf(b, f), tx: c, ty: y }); o.type = type; G.foes.push(o); sparks(c * T + 8, y * T + 6, 12, ['#c9a4ff', '#fff', '#8a4fe0']); SFX.pop();
}
function fly(s) {
  const P = G.P; let c = s[1] + Math.floor(s[3] / 2), y = s[2] + s[4] - 1; while (y > s[2] && (solid(c, y) || solid(c, y - 1))) y--; if (solid(c, y)) return;
  sparks(P.x + 5, P.y + 8, 14, ['#8fe0ff', '#fff']); P.x = c * T + 3; P.y = (y + 1) * T - P.h; P.vx = 0; P.vy = 0; P.s2climb = null; P.s2ledge = null; P.s2rope = null; P.s2bar = null; P.rideM = null; P.inv = Math.max(P.inv, 40); R.hp = P.hp;
  G.camX = Math.max(0, Math.min(G.L.w * T - G.viewW, Math.round(P.x - G.viewW * 0.42))); s2CamSnap(); sparks(P.x + 5, P.y + 8, 14, ['#8fe0ff', '#fff']); SFX.power(); flashScreen();
  for (let i = 0; i < R.rules.length; i++) if (R.rules[i].w.k === 'spot' && R.rules[i].w.s === (s[5] | 0)) (R.fired[i] || (R.fired[i] = {})).in = true;   /* landing there is not "getting there": no going round in circles */
}
/* the blocks of a spot go and come back; a block never comes back on top of him */
function walls(r) {
  for (const n in r.wall) {
    const w = r.wall[n], s = w.s, L = G.L, P = G.P; if (!w.todo) continue; let wait = false, did = false;
    for (let y = s[2]; y < s[2] + s[4]; y++) for (let x = s[1]; x < s[1] + s[3]; x++) {
      const k = (y + (L.up | 0)) * L.w + x, sets = [['boards', L.boards], ['slabs', L.slabs], ['iceBlk', L.iceBlk]];
      if (w.open) { if (!L.g[k]) continue; const o = { v: L.g[k] }; for (const q of sets) if (q[1] && q[1].has(k)) { o[q[0]] = q[1].get ? q[1].get(k) : true; q[1].delete(k); } w.kept[k] = o; L.g[k] = 0; did = true; if ((x + y) % 2) sparks(x * T + 8, y * T + 8, 3, ['#fff', '#f6c445']); }
      else if (w.kept[k]) { if (P.x + P.w > x * T - 1 && P.x < (x + 1) * T + 1 && P.y + P.h > y * T && P.y < (y + 1) * T) { wait = true; continue; } const o = w.kept[k]; L.g[k] = o.v; for (const q of sets) if (o[q[0]] !== undefined && q[1]) { if (q[1].set) q[1].set(k, o[q[0]]); else q[1].add(k); } delete w.kept[k]; did = true; }
    }
    w.todo = wait; if (did) SFX.stomp();
  }
  if (r.slow > 0) { r.slow--; G.P.slow = 59; if (!r.slow) G.P.slow = 0; }
}
function words(r) { if (r.wordT > 0) { r.wordT--; return; } const h = r.words.shift(); if (!h) return; const ms = Math.max(2200, Math.min(5200, 1300 + h.length * 55)); r.wordT = Math.round(ms * 0.06); box(h, ms); }
/* what somebody says while he plays: small, low, and the game goes on */
function box(h, ms) { let q = $('#rlSay'); if (!q) { q = document.createElement('div'); q.id = 'rlSay'; q.setAttribute('role', 'status'); el.stage.appendChild(q); } q.innerHTML = h; q.hidden = false; clearTimeout(box.t); box.t = setTimeout(() => { q.hidden = true; }, ms); }
function win() { const r = mine(); if (!r || r.over) return true; r.over = true; hudOff(); customGoal(); return true; }
function late() {
  const r = R; r.over = true; G.paused = true; SFX.hurt(); hudOff(); toast('⏱️ <b>Time\'s up!</b> Once more, a little faster!', 2000); const b = r.b, o = r.opts, me = G.L;
  setTimeout(() => { if (G.L === me && !G.builder) playCustom(b, Object.assign({}, o, { note: '' })); }, 1500); return true;
}
const mmss = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
function hud(r) {
  const g = r.goal, out = [], s = Math.max(0, Math.ceil(g.s - r.clock / 60)); if (g.k === 'candles') out.push('🕯️ ' + left() + ' to go'); if (g.k === 'foes') out.push('👾 ' + alive().length + ' to go'); if (g.k === 'clock') out.push('⏱️ ' + mmss(s)); if (g.k === 'alive') out.push('🛡️ ' + mmss(s)); if (g.k === 'boss') out.push('👑 Beat the boss');
  for (const q of numsOf(r.b)) out.push(escAttr(q[1]) + ' ' + (r.nums[q[0]] | 0)); const h = out.map((q) => '<span>' + q + '</span>').join(''); let e = $('#rlHud'); if (!h) { if (e) e.hidden = true; return; }
  if (!e) { e = document.createElement('div'); e.id = 'rlHud'; el.stage.appendChild(e); } if (e.last !== h) { e.innerHTML = h; e.last = h; } e.classList.toggle('hot', /^(clock|alive)$/.test(g.k) && s <= 10); e.hidden = false;
}
function hudOff() { for (const id of ['#rlHud', '#rlSay']) { const e = $(id); if (e) e.hidden = true; } }
const aim = (b) => { const g = goalOf(b); return g.k === 'flag' ? '' : { candles: 'get every candle!', foes: 'beat all the enemies!', boss: 'beat the boss!', clock: 'get to the 🚩 in ' + g.s + ' seconds!', alive: 'stay alive for ' + g.s + ' seconds!' }[g.k]; };
/* before he plays: what can't work */
function warn(b) {
  const g = goalOf(b); if (g.k === 'candles' && !b.candles.length) return 'The goal is every candle, but there are no candles yet.'; if (g.k === 'foes' && !b.foes.length) return 'The goal is to beat all the enemies, but there are none yet.'; if (g.k === 'boss' && b.boss == null && !(b.x.boss && b.x.t.some((t) => t[0] === 'boss'))) return 'The goal is to beat the boss, but there is no boss yet.';
  for (const r of rulesOf(b)) if ([r.w].concat(r.d).some((q) => q.s === null)) return 'A rule needs a spot 📍. Open 📜 Rules and pick one.'; return '';
}

/* ============================================================
   IN THE EDITOR: the Rules panel. One rule is one sentence: WHEN ... IF ... DO ...; every coloured word is a button
   ============================================================ */
const nowB = () => G.builder.b; let tab = 'rules', at = -1, wait = null;
const isOpen = (part, k) => X.open('allrules') || info(part, k)[3];
const raw = (b) => { if (!Array.isArray(b.x.rules)) b.x.rules = []; return b.x.rules; };
const edit = (f) => { X.push(); f(nowB()); const b = nowB(); if (b.x.rules && !b.x.rules.length) delete b.x.rules; X.commit(); X.tour(); X.paintTour(); };
function word(b, part, q, c, live, where) {
  if (c === 't') return live ? '<input class="rtxt" maxlength="70" data-txt="' + where + '" value="' + escAttr(q.t) + '" aria-label="What they say">' : '"' + escAttr(q.t) + '"';
  const list = choices(b, c, c === 'f' ? foeKind(part) : q.k), hit = list.filter((z) => z[0] === q[c])[0], h = hit ? escAttr(hit[1]) : c === 'f' && FOE[q.f] ? 'the ' + escAttr(X.foeName(q.f)) : c === 's' ? 'a spot' : c === 'c' ? 'a counter' : '?';
  return live ? '<button type="button" class="rchip' + (hit || c === 'f' && FOE[q.f] ? '' : ' need') + '" data-chip="' + where + ':' + c + '">' + (c === 's' ? '📍 ' : '') + h + '</button>' : '<u>' + h + '</u>';
}
function sentence(b, part, q, live, where) {
  const I = info(part, q.k); let h = I[1].replace(/\{(\w)\}|([^{]+)/g, (a, c, txt) => (c ? '\u0001' + c : (live ? '\u0002' + txt + '\u0003' : txt)));
  h = h.replace(/\u0001(\w)/g, (a, c) => word(b, part, q, c, live, where)); const btn = (s) => '<button type="button" class="rword r' + part + '" data-pick="' + where + '">' + s + '</button>'; let first = true;
  h = h.replace(/\u0002([^\u0003]*)\u0003/g, (a, s) => { if (!s.trim()) return ' '; if (first) { first = false; return btn(I[2] + ' ' + s.trim()); } return '<span class="rmid">' + s + '</span>'; });
  if (live && first) h = btn(I[2]) + h; return h;
}
const plain = (b, r) => '<b class="rw">WHEN</b> ' + sentence(b, 'w', r.w) + (r.i.k ? ' <b class="ri">IF</b> ' + sentence(b, 'i', r.i) : '') + ' <b class="rd">DO</b> ' + (r.d.length ? r.d.map((d) => sentence(b, 'd', d)).join(' <b class="rd">and</b> ') : '<i>nothing yet</i>');
const READY = [['A door that opens', { w: { k: 'foes' }, d: [{ k: 'open' }, { k: 'say', p: 'KINAN', t: 'The way is open!' }] }], ['Mom says hi', { w: { k: 'spot' }, i: { k: 'once' }, d: [{ k: 'say', p: 'MOM', t: 'Did you brush your teeth?' }] }], ['A trap!', { w: { k: 'spot' }, i: { k: 'once' }, d: [{ k: 'foe' }, { k: 'say', p: 'GLITCHY', t: 'Surprise!' }] }], ['A treat for 10 candles', { w: { k: 'candles', n: 10 }, d: [{ k: 'heart' }, { k: 'party' }] }], ['Moon time', { w: { k: 'spot' }, d: [{ k: 'grav', g: 0 }] }], ['Help when he is hurt', { w: { k: 'hurt' }, i: { k: 'last' }, d: [{ k: 'heart' }, { k: 'say', p: 'DAD', t: 'Hang in there, buddy!' }] }], ['Enemies keep coming', { w: { k: 'every', n: 5 }, d: [{ k: 'foe' }] }]];
const early = (r) => isOpen('w', r.w.k) && (!r.i || isOpen('i', r.i.k)) && r.d.every((d) => isOpen('d', d.k));
function shell(body, back) {
  const S = X.touring(), was = [opened, at], p = X.panel('<div class="mkhead">' + (back ? '<button type="button" class="bopt" id="rlBack">◀ Back</button><h3></h3>' : '<div class="xtabs">' + [['rules', '📜 Rules'], ['goal', '🏆 Goal'], ['story', '🎬 Story']].map((q) => '<button type="button" class="bopt' + (tab === q[0] ? ' on' : '') + '" data-rt="' + q[0] + '">' + q[1] + '</button>').join('') + '</div><span class="rgap"></span>') + (S || back ? '' : '<button type="button" class="bopt" id="rlLs">🎓</button>') + '<button type="button" class="bopt go" id="cdOk">Done</button></div><div class="mktour" id="mkTour" hidden></div><p class="xsay" id="xSay" role="status"></p><div class="xbody" id="rlBody">' + body + '</div>');
  opened = was[0]; at = was[1];   /* (a new panel closes the old one, which forgets them) */
  p.classList.add('xmore', 'rl'); on(p, '#cdOk', () => { SFX.click(); leave(p); done(); }); on(p, '[data-rt]', (x) => { SFX.click(); leave(p); tab = x.dataset.rt; panel(); }); on(p, '#rlLs', () => { SFX.click(); leave(p); X.lesson(tab === 'goal' ? 'goal' : tab === 'story' ? 'story' : 'rules'); }); return p;
}
const on = (p, s, f) => $$(s, p).forEach((x) => x.addEventListener('click', () => f(x)));
const leave = (p) => { const a = document.activeElement; if (a && p.contains(a) && a.blur) a.blur(); };   /* what he was typing is kept */
const locked = (p, h) => { SFX.pop(); const s = $('#xSay', p); s.textContent = '🔒 ' + h; s.classList.add('show'); };
function done() { opened = ''; at = -1; bPanelClose(); X.toolbar(); X.tour(); }
let opened = '';
function panel(t) {
  if (t) tab = t; at = -1; opened = tab; const b = nowB(); let p;
  if (tab === 'goal') {
    const g = goalOf(b); p = shell('<p class="tiny">How do you win this level?</p><div class="xgrid rgoal">' + GOALS.map((q) => '<button type="button" class="xcard' + (g.k === q[0] ? ' on' : '') + '" data-goal="' + q[0] + '" aria-pressed="' + (g.k === q[0]) + '"><span class="mkico">' + q[2] + '</span><b>' + q[1] + '</b></button>').join('') + '</div><p class="rtell">' + GOALS.filter((q) => q[0] === g.k)[0][3] + '</p>' +
      (/^(clock|alive)$/.test(g.k) ? '<div class="mrow"><b>How long</b><div class="mchips">' + SECS.map((s) => '<button type="button" class="bopt mchip' + (g.s === s ? ' on' : '') + '" data-secs="' + s + '">' + (s < 60 ? s + ' seconds' : s === 60 ? '1 minute' : s === 90 ? '1½ minutes' : '2 minutes') + '</button>').join('') + '</div></div>' : ''));
    const set = (o) => { edit((q) => { const n = Object.assign({}, g, o); if (n.k === 'flag') delete q.x.goal; else q.x.goal = n; }); SFX.click(); panel(); };
    on(p, '[data-goal]', (x) => set({ k: x.dataset.goal })); on(p, '[data-secs]', (x) => set({ s: Number(x.dataset.secs) }));
  } else if (tab === 'story') {
    const part = (k, name, tip) => { const L = lines(b, k); return '<section><h4>' + name + '</h4>' + (L.length ? '' : '<p class="tiny">' + tip + '</p>') + L.map((q, i) => '<div class="rline"><button type="button" class="rface" data-who="' + k + ':' + i + '" aria-label="Who talks: ' + escAttr(q.p) + '"><img src="' + face(q.p) + '" alt=""><i>' + (q.p === 'BOSS' ? 'Boss' : WHO.filter((z) => z[0] === q.p)[0][1]) + '</i></button><input class="rtxt" maxlength="90" data-line="' + k + ':' + i + '" placeholder="What do they say?" value="' + escAttr(q.t) + '" aria-label="What they say"><button type="button" class="bopt" data-cut="' + k + ':' + i + '" aria-label="Take this line away">✕</button></div>').join('') + (L.length < MAX.lines ? '<button type="button" class="bopt" data-add="' + k + '">+ Add a line</button>' : '') + '</section>'; };
    p = shell(part('a', '🎬 Before the level', 'What do they say when it starts?') + part('z', '🎉 After you win', 'And what do they say at the end?')); const spl = (s) => { const q = s.split(':'); return [q[0], Number(q[1])]; }, mod = (k, f) => { edit((q) => { const S = Object.assign({}, q.x.scene), L = lines(q, k); f(L); S[k] = L; if (!(S.a || []).length && !(S.z || []).length) delete q.x.scene; else q.x.scene = S; }); };
    on(p, '[data-add]', (x) => { SFX.click(); const k = x.dataset.add; leave(p); mod(k, (L) => L.push({ p: L.length ? (L[L.length - 1].p === 'KINAN' ? 'MOM' : 'KINAN') : 'MOM', t: '' })); keepY(() => panel()); const i = $$('[data-line^="' + k + '"]'); if (i.length && !X.touring()) i[i.length - 1].focus(); });
    on(p, '[data-cut]', (x) => { SFX.pop(); leave(p); const q = spl(x.dataset.cut); mod(q[0], (L) => L.splice(q[1], 1)); keepY(() => panel()); });
    on(p, '[data-who]', (x) => { SFX.click(); leave(p); const q = spl(x.dataset.who); pick('Who talks?', choices(b, 'p').map((z) => [z[0], z[1], '<img src="' + face(z[0]) + '" alt="">']), lines(nowB(), q[0])[q[1]].p, (v) => { mod(q[0], (L) => { L[q[1]] = { p: v, t: L[q[1]].t }; }); panel(); }, () => panel()); });
    $$('[data-line]', p).forEach((x) => { typing(x); x.addEventListener('change', () => { const q = spl(x.dataset.line); mod(q[0], (L) => { if (L[q[1]]) L[q[1]] = { p: L[q[1]].p, t: clean(x.value, 90).trim() }; }); }); });
  } else {
    const list = raw(b).map((r, i) => [norm(b, r), i]).filter((q) => q[0]), N = numsOf(b);
    p = shell((list.length ? '' : '<p class="tiny">A rule makes your level do things. <b>WHEN</b> something happens, <b>DO</b> something!</p>') + '<div class="rlist">' + list.map((q) => '<button type="button" class="rrow" data-rule="' + q[1] + '">' + plain(b, q[0]) + '</button>').join('') + '</div><div class="btnrow"><button type="button" class="bopt go" id="rlNew">+ New rule</button></div>' +
      (N.length ? '<h4>My counters</h4><div class="rnums">' + N.map((q) => '<span class="rnum"><input class="rtxt" maxlength="12" data-num="' + q[0] + '" value="' + escAttr(q[1]) + '" aria-label="The counter\'s name"><button type="button" class="bopt" data-numx="' + q[0] + '" aria-label="Take this counter away">✕</button></span>').join('') + '</div>' : '') +
      (X.touring() ? '' : '<h4>Ready-made: tap one, then change it</h4><div class="xgrid rready">' + READY.map((q, i) => '<button type="button" class="xcard' + (early(q[1]) ? '' : ' locked') + '" data-ready="' + i + '"><span class="mkico">' + ['🚪', '💬', '👾', '🕯️', '🌙', '❤️', '🔁'][i] + '</span><b>' + q[0] + '</b>' + (early(q[1]) ? '' : '<i class="xlock" aria-hidden="true">🔒</i>') + '</button>').join('') + '</div>'));
    on(p, '[data-rule]', (x) => { SFX.click(); one(Number(x.dataset.rule)); }); on(p, '#rlNew', () => add({ w: { k: 'spot' }, i: { k: '' }, d: [] })); on(p, '[data-ready]', (x) => { const q = READY[Number(x.dataset.ready)][1]; if (!early(q)) { locked(p, X.hint('allrules')); return; } add(q); });
    $$('[data-num]', p).forEach((x) => { typing(x); x.addEventListener('change', () => edit((q) => { q.x.nums = q.x.nums.map((n) => (n.id === x.dataset.num ? { id: n.id, name: clean(x.value, 12).trim() || 'Points' } : n)); })); });
    on(p, '[data-numx]', (x) => { SFX.pop(); leave(p); edit((q) => { q.x.nums = q.x.nums.filter((n) => n.id !== x.dataset.numx); if (!q.x.nums.length) delete q.x.nums; }); keepY(() => panel()); });
  }
  X.tour(); X.paintTour();
}
const lines = (b, k) => { const s = b.x.scene && b.x.scene[k]; return (Array.isArray(s) ? s : []).slice(0, MAX.lines).map((q) => ({ p: q && WHO.some((z) => z[0] === q.p) ? q.p : 'KINAN', t: clean(q && q.t, 90) })); };
const face = (p) => portraitFor(WHO.filter((z) => z[0] === p)[0][2], 'n');
const typing = (x) => { x.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') x.blur(); }); };
const keepY = (f) => { const y = ($('#rlBody') || {}).scrollTop || 0; f(); const e = $('#rlBody'); if (e) e.scrollTop = y; };
function add(r) { const b = nowB(); if (raw(b).length >= MAX.rules) { SFX.pop(); toast('That\'s ' + MAX.rules + ' rules already, the most for one level.', 2000); return; } SFX.click(); edit((q) => { q.x.rules = raw(q).concat(JSON.parse(JSON.stringify(norm(q, r)))); }); one(raw(nowB()).length - 1); }

/* one rule, big */
function one(i) {
  const b = nowB(), r = norm(b, raw(b)[i]); if (!r) { panel('rules'); return; } at = i; opened = 'rule'; tab = 'rules';
  const p = shell('<div class="rpart rw"><b>WHEN</b><div>' + sentence(b, 'w', r.w, true, 'w') + '</div></div><div class="rpart ri"><b>IF</b><div>' + sentence(b, 'i', r.i, true, 'i') + '</div></div>' + r.d.map((d, k) => '<div class="rpart rd"><b>' + (k ? 'AND' : 'DO') + '</b><div>' + sentence(b, 'd', d, true, 'd' + k) + '</div><button type="button" class="bopt" data-off="' + k + '" aria-label="Take this away">✕</button></div>').join('') +
    (r.d.length < MAX.doing ? '<div class="rpart rd"><b>' + (r.d.length ? 'AND' : 'DO') + '</b><div><button type="button" class="rword rnew" data-pick="d' + r.d.length + '">+ ' + (r.d.length ? 'something else' : 'pick what happens') + '</button></div></div>' : '') + '<div class="btnrow"><button type="button" class="bopt" id="rlDel">🧽 Take this rule away</button><button type="button" class="bopt" id="rlTwo">⧉ Make another like it</button></div>', true);
  if (X.touring()) $('#rlDel', p).parentNode.hidden = true;
  on(p, '#rlBack', () => { SFX.click(); leave(p); panel('rules'); }); on(p, '#rlDel', () => { SFX.pop(); edit((q) => { q.x.rules = raw(q).filter((z, k) => k !== i); }); panel('rules'); }); on(p, '#rlTwo', () => { leave(p); add(raw(nowB())[i]); });
  on(p, '[data-off]', (x) => { SFX.pop(); leave(p); set(i, (q) => q.d.splice(Number(x.dataset.off), 1)); one(i); });
  on(p, '[data-pick]', (x) => { SFX.click(); leave(p); pickPiece(i, x.dataset.pick); }); on(p, '[data-chip]', (x) => { SFX.click(); leave(p); const q = x.dataset.chip.split(':'); pickChip(i, q[0], q[1]); });
  $$('[data-txt]', p).forEach((x) => { typing(x); x.addEventListener('change', () => set(i, (q) => { q.d[Number(x.dataset.txt.slice(1))].t = clean(x.value, 70).trim() || 'Hello!'; })); });
  X.tour(); X.paintTour();
}
const set = (i, f) => edit((b) => { const q = norm(b, raw(b)[i]); if (!q) return; f(q); b.x.rules = raw(b).map((z, k) => (k === i ? norm(b, q) || z : z)); });
const pieceAt = (r, where) => (where[0] === 'd' ? r.d[Number(where.slice(1))] : r[where]);
/* a page of cards to pick one from */
function pick(title, list, cur, take, back) {
  opened = 'pick'; const p = shell('<h4>' + title + '</h4><div class="xgrid rpick">' + list.map((q, k) => '<button type="button" class="xcard' + (q[0] === cur ? ' on' : '') + (q[3] ? ' locked' : '') + '" data-one="' + k + '" data-id="' + escAttr(q[0]) + '">' + (q[2] || '') + '<b>' + escAttr(q[1]) + '</b>' + (q[3] ? '<i class="xlock" aria-hidden="true">🔒</i>' : '') + '</button>').join('') + '</div>', true);
  X.icons(p); MK.paint(p); on(p, '#rlBack', () => { SFX.click(); back(); }); on(p, '[data-one]', (x) => { const q = list[Number(x.dataset.one)]; if (q[3]) { locked(p, X.hint('allrules')); return; } SFX.click(); take(q[0]); }); X.paintTour();
}
const bare = (s) => s.replace('{s}', 'a spot').replace('{f}', 'an enemy').replace('{n}', '...').replace('{c}', 'a counter').replace('{p} says {t}', 'Somebody says...').replace('{u}', 'a power-up').replace('{g}', '...').replace('{y}', '...').replace('{v}', '...').replace('the lights go {o}', 'lights on or off').replace('{m} a counter', 'Count something');
function pickPiece(i, where) {
  const part = where[0], b = nowB(), r = norm(b, raw(b)[i]), q = pieceAt(r, where);
  pick({ w: 'WHEN does it happen?', i: 'IF: only when...', d: 'What happens? DO...' }[part], PARTS[part].map((z) => { const s = bare(z[1]); return [z[0], s[0].toUpperCase() + s.slice(1), '<span class="mkico">' + z[2] + '</span>', !isOpen(part, z[0])]; }), q ? q.k : null, (k) => {
    if (asks(part, k).indexOf('c') >= 0 && !numsOf(nowB()).length) newNum();
    set(i, (z) => { const n = Object.assign({}, k === (q || {}).k ? q : {}, { k: k }); if (part === 'd') z.d[Number(where.slice(1))] = n; else z[part] = n; }); const now = pieceAt(norm(nowB(), raw(nowB())[i]), where);
    if (now && now.s === null) { pickChip(i, where, 's'); return; } one(i);
  }, () => one(i));
}
function newNum() { edit((b) => { const N = Array.isArray(b.x.nums) ? b.x.nums : []; let n = 1; while (N.some((q) => q.id === 'n' + n)) n++; b.x.nums = N.concat({ id: 'n' + n, name: ['Points', 'Keys', 'Stars', 'Coins'][N.length % 4] }); }); return numsOf(nowB()).slice(-1)[0][0]; }
function pickChip(i, where, c) {
  const part = where[0], b = nowB(), q = pieceAt(norm(b, raw(b)[i]), where), put = (v) => { set(i, (z) => { pieceAt(z, where)[c] = v; }); one(i); };
  let list = choices(b, c, c === 'f' ? foeKind(part) : q.k);
  if (c === 'p') list = list.map((z) => [z[0], z[1], '<img src="' + face(z[0]) + '" alt="">']); else if (c === 'f') list = list.map((z) => [z[0], z[1].replace(/^the /, ''), !z[0] ? '<span class="mkico">👾</span>' : (b.x.foes || []).some((o) => o.id === z[0]) ? '<canvas width="44" height="38" data-mm="foes:' + z[0] + '"></canvas>' : '<canvas width="44" height="38" data-mm="look:f:' + escAttr(z[0]) + '"></canvas>']);
  else if (c === 's') list = list.map((z) => [z[0], z[1][0].toUpperCase() + z[1].slice(1), '<span class="mkico">📍</span>']).concat(spots(b).length < 8 ? [['new', 'Draw a new spot', '<span class="mkico">✏️</span>']] : []); else if (c === 'c') list = list.concat(numsOf(b).length < MAX.nums ? [['new', '+ A new counter']] : []);
  pick({ s: 'Which spot?', f: 'Which enemy?', n: 'How many?', c: 'Which counter?', p: 'Who talks?', u: 'Which power-up?', g: 'Gravity', y: 'Weather', v: 'Wind', o: 'The lights go...', m: 'What with it?' }[c], list, q[c], (v) => {
    if (v === 'new' && c === 's') { wait = { i: i, where: where }; opened = ''; bPanelClose(); G.builder.tool = 'spot'; X.toolbar(); toast('📍 Drag a box where the spot is.', 2400); X.tour(); return; } put(v === 'new' && c === 'c' ? newNum() : v);
  }, () => one(i));
}
/* he has drawn a spot: it takes the first free letter, and the rule that asked for it gets it */
function spotPlaced(t) {
  const b = nowB(), used = b.x.t.filter((q) => q[0] === 'spot' && q !== t).map((q) => q[5] | 0); let n = 0; while (used.indexOf(n) >= 0) n++;
  if (n > 7) { b.x.t.splice(b.x.t.indexOf(t), 1); toast('Eight spots is the most.', 1600); return; } t.length = 5; t[5] = n; if (!wait) { toast('This is <b>spot ' + LET[n] + '</b>. Use it in 📜 Rules.', 2000); return; }
  const w = wait; wait = null; setTimeout(() => { if (!G.builder || G.builder.b !== b || !raw(b)[w.i]) return; set(w.i, (z) => { const q = pieceAt(z, w.where); if (q) q.s = n; }); if (X.power()) G.builder.tool = 'point'; X.toolbar(); one(w.i); }, 60);
}
function drawSpot(t, ox, c) {
  const x = t[1] * T - ox, y = t[2] * T, w = t[3] * T, h = t[4] * T; c.fillStyle = 'rgba(255,111,174,.16)'; c.fillRect(x, y, w, h); c.strokeStyle = '#ff6fae'; c.lineWidth = 1.5; c.setLineDash([4, 3]); c.strokeRect(x + 0.75, y + 0.75, w - 1.5, h - 1.5); c.setLineDash([]);
  c.fillStyle = '#ff6fae'; c.fillRect(x + 1, y + 1, 11, 11); c.fillStyle = '#1b1220'; c.font = 'bold 9px "Pixelify Sans",monospace'; c.textAlign = 'center'; c.fillText(LET[t[5] | 0] || '?', x + 6.5, y + 10);
}
/* from a card: a rule about this very thing */
const about = (w) => { add({ w: w, i: { k: w.k === 'spot' ? 'once' : '' }, d: [] }); };

const ruleN = (f) => { const r = raw(nowB())[0]; return !!r && f(norm(nowB(), r)); }, sel = (s) => () => [s];
const LESSONS = {
  rules: { tool: 'rules', name: 'Rules', power: true, help: 'WHEN something happens, DO something. Tap any coloured word in a rule to change it. Spots 📍 are places in your level.', cam: 9, lay: (F) => { F(24, 0, 25, 10, 2); }, things: () => ({ foes: [[18, 10, 'sock']] }), extra: (b) => b.x.t.push(['spot', 24, 5, 2, 6, 0]), steps: [
    { say: 'A wall! Let\'s make a rule that opens it. Press <b>📜 Rules</b>.', hl: '#pwRules', done: () => !!opened }, { say: 'Press <b>+ New rule</b>.', in: sel('#rlNew'), done: () => raw(nowB()).length > 0 },
    { say: '<b>WHEN</b> what? Tap the gold words and pick <b>An enemy is beaten</b>.', in: () => ['[data-id="foe"]', '.rword.rw'], done: () => ruleN((r) => r.w.k === 'foe') }, { say: 'Now <b>DO</b>: pick <b>The blocks in a spot vanish</b>.', in: () => ['[data-id="open"]', '.rword.rnew'], done: () => ruleN((r) => r.d.some((d) => d.k === 'open')) }], last: 'Read it out loud! Then press <b>Done</b> and <b>▶ Play</b>.', lastIn: sel('#cdOk'), tip: 'Beat the sock and the wall opens!' },
  goal: { tool: 'rules', name: 'Goals', power: true, help: 'Pick how you win: the flag, every candle, all the enemies, the boss, the clock, or staying alive.', cam: 8, things: () => ({ candles: [[14, 10], [18, 8], [22, 10]] }), steps: [
    { say: 'This level is only about candles. Press <b>📜 Rules</b>.', hl: '#pwRules', done: () => !!opened }, { say: 'Open <b>🏆 Goal</b>.', in: sel('[data-rt=goal]'), done: () => opened === 'goal' }, { say: 'Pick <b>Get every candle</b>.', in: sel('[data-goal=candles]'), done: () => goalOf(nowB()).k === 'candles' }], last: 'Press <b>Done</b>, then <b>▶ Play</b>.', lastIn: sel('#cdOk'), tip: 'Three candles and you win!' },
  story: { tool: 'rules', name: 'Story', power: true, help: 'Write what they say before your level starts and after somebody wins.', cam: 8, steps: [
    { say: 'Every good level has a story. Press <b>📜 Rules</b>.', hl: '#pwRules', done: () => !!opened }, { say: 'Open <b>🎬 Story</b>.', in: sel('[data-rt=story]'), done: () => opened === 'story' }, { say: 'Press <b>+ Add a line</b>.', in: sel('[data-add=a]'), done: () => lines(nowB(), 'a').length > 0 }, { say: 'What does Mom say? <b>Type it</b>!', in: sel('[data-line="a:0"]'), done: () => sceneOf(nowB(), 'a').length > 0 }], last: 'Press <b>Done</b>, then <b>▶ Play</b> to hear it.', lastIn: sel('#cdOk'), tip: 'Now get to the flag!' }
};
(function css() {
  const s = document.createElement('style');
  s.textContent = '.rl .mkhead{gap:5px}.rgap{flex:1}.rl .xbody{padding-right:2px}.rlist{display:flex;flex-direction:column;gap:6px;margin:2px 0 8px}.stage .rrow{display:block;text-align:left;font:600 14px/1.55 inherit;font-family:inherit;color:#f4f1e8;background:#1d2145;border:2px solid var(--panel2);border-radius:10px;padding:8px 10px;cursor:pointer}.rrow u{color:#ff9fd0;text-decoration:none}.rrow b,.rpart>b{font-size:12px;padding:1px 6px;border-radius:6px;color:#1b1220}.rrow b.rw,.rpart.rw>b{background:#f6c445}.rrow b.ri,.rpart.ri>b{background:#8fe0ff}.rrow b.rd,.rpart.rd>b{background:#7be3a3}' +
    '.rpart{display:flex;align-items:center;gap:8px;margin:0 0 8px;padding:7px 8px;border-radius:12px;background:#1a1d3d}.rpart>b{flex:0 0 46px;text-align:center;padding:4px 0}.rpart>div{flex:1 1 auto;display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0}.stage .rword,.stage .rchip{min-height:38px;padding:4px 11px;border-radius:10px;font:700 14px/1.2 inherit;font-family:inherit;cursor:pointer;color:#f4f1e8;background:#2b2f5c;border:2px solid #f6c445}.stage .rword.ri{border-color:#8fe0ff}.stage .rword.rd,.stage .rword.rnew{border-color:#7be3a3}.stage .rword.rnew{border-style:dashed}.stage .rchip{border-color:#ff6fae}.stage .rchip.need{border-style:dashed;color:#ff9fd0}.rmid{font-size:14px}' +
    '.stage input.rtxt{flex:1 1 150px;min-width:0;min-height:38px;box-sizing:border-box;border-radius:9px;border:2px solid var(--panel2);background:#0c0e22;color:#f4f1e8;font:600 16px/1.2 inherit;font-family:inherit;padding:4px 9px}.rline{display:flex;gap:6px;align-items:center;margin:0 0 6px}.stage .rface{flex:0 0 52px;display:flex;flex-direction:column;align-items:center;background:#2b2f5c;border:2px solid #ff6fae;border-radius:9px;padding:2px;color:#f4f1e8;cursor:pointer}.rface img,.rpick .xcard img{width:32px;height:32px;image-rendering:pixelated;object-fit:contain}.rface i{font:600 10px/1.1 sans-serif}.rnums{display:flex;flex-wrap:wrap;gap:6px}.rnum{display:flex;gap:4px;flex:0 1 210px}.rl section+section{margin-top:18px}.rtell{margin:12px 0;font-weight:700;color:var(--gold)}.rl .xgrid{grid-template-columns:repeat(auto-fill,minmax(98px,1fr))}.rl h4{margin:8px 0 5px}' +
    '#rlHud{position:absolute;right:8px;top:calc(var(--rltop,44px) + env(safe-area-inset-top,0px));display:flex;flex-direction:column;align-items:flex-end;gap:4px;z-index:6;pointer-events:none}#rlHud[hidden],#rlSay[hidden]{display:none}#rlHud span{background:rgba(17,19,43,.86);border:2px solid var(--gold);border-radius:12px;padding:3px 9px;font-weight:700;font-size:14px;color:#f4f1e8}#rlHud.hot span:first-child{border-color:#ff6b6b;color:#ff9f9f}#rlSay{position:absolute;left:50%;transform:translateX(-50%);top:24%;max-width:min(76%,460px);z-index:6;pointer-events:none;background:rgba(17,19,43,.92);border:2px solid #f4f1e8;border-radius:12px;padding:7px 13px;font-weight:700;font-size:15px;line-height:1.35;color:#f4f1e8;text-align:center}#rlSay b{color:var(--gold)}';
  document.head.appendChild(s);
})();
const peek = () => (R ? { t: R.t, clock: R.clock, goal: R.goal.k, nums: Object.assign({}, R.nums), log: R.log | 0, over: R.over, left: left(), foes: alive().length, at: alive().map((f) => Math.round(f.x)), dark: !!(G.L.s2 && G.L.s2.dark.length), hp: G.P.hp, got: G.got } : null);
return { begin, bossOut, later, after, tick, event, flag, aim, warn, needsFlag, goalOf, rulesOf, norm, panel, one, add, about, spotPlaced, drawSpot, peek, late, opened: () => opened, close: () => { opened = ''; at = -1; }, forget: () => { wait = null; }, hudOff, LESSONS, WHEN, IF, DO, GOALS, READY, MAX, LET };
};
