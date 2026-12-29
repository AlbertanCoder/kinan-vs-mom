/* ============================================================
   KINAN VS MOM: THE POWER VIEW AND ITS MAKERS (2026-12-25, step 3 of the big editor; docs/BUILDER.md)
   Loaded with builder.js when the Builder opens. Two halves:
   IN THE GAME: his own enemies, his own power-ups and how his level behaves (index.html calls these only when a level is his: L.mine).
   IN THE EDITOR: tap anything and its card opens; the enemy maker, the power-up maker, the pixel paint, and the World panel.

   b.x.foes  [{ id: 'e1', name, look: 'f:sock' | 'b:moose' | 'a:a1', size 0-3, speed 0-3, move, color, wings, item, stomp, touch }]
   b.x.pows  [{ id: 'p1', name, look: 'k:cake' | 'a:a1', does: [one or two], time 0-3, catch }]
   b.x.art   [{ id: 'a1', name, px }]       16 by 16; px is 256 signs: a colour 0-f, or . for nothing
   b.x.place { grav 0-3, bounce 0-2, ice, wind 0-4, dark, sky, hearts }
   A part left at '' keeps what the story's enemy does by itself. Everything goes through a norm function before it is used, so a broken
   save can never give more than what the buttons give.
   ============================================================ */
'use strict';
window.KV_MAKERS = function (G, X) {
const { $, $$, bIdx, bPanelClose, bRows, bUp, clamp, cv, drawFoe, drawPickup, escAttr, feel, flashScreen, FOE, FX, GROUND, hurt, input, killFoe, LV, makeFoe, moveX, part, playCustom, pop, ROWS, SFX, solid, SP, sparks, T, tileAt, toast, updHud, W } = G;
const BO = X.BO;

/* ---- the parts ---- */
const SIZE = ['Tiny', 'Normal', 'Big', 'Giant'], SCALE = [0.6, 1, 1.7, 2.5];
const SPEED = ['Slow', 'Normal', 'Fast', 'Super fast'], PACE = [0.5, 1, 1.8, 2.7];
const MOVE = [['', 'Its own way', 'It does what it always does.'], ['walk', 'Walks', 'It walks up and down and turns at the edge.'], ['hop', 'Hops', 'It hops along.'], ['fly', 'Flies', 'It flies up and down in the air.'], ['follow', 'Follows you', 'It comes after Kinan.'],
  ['charge', 'Runs at you', 'It sees Kinan, warns with a !, and runs.'], ['throw', 'Throws', 'It stands still and throws things.'], ['hide', 'Pops up', 'It hides, then pops up.'], ['stand', 'Stands still', 'It guards one spot.']];
const BEH = { walk: 'walker', hop: 'hopper', fly: 'flyer', follow: 'walker', charge: 'charger', throw: 'thrower', hide: 'peeker', stand: 'walker' };
const STOMP = [['', 'Its own way', 'What this enemy always does.'], ['gone', 'It is gone', 'One stomp and it is gone.'], ['split', 'It splits', 'Two little ones run out!'], ['angry', 'It gets angry', 'The first stomp makes it red and fast.'], ['three', 'Three stomps', 'It takes three.'],
  ['bounce', 'You bounce', 'You bounce up high. Kick it first to beat it.'], ['spiky', 'Ouch, spikes!', 'You can\'t stomp it. Kick it first!'], ['prize', 'It drops candles', 'Five candles for a stomp.']];
const TOUCH = [['', 'Its own way'], ['hurt', 'Hurts'], ['push', 'Pushes you'], ['nice', 'Friendly']];
const DOES = [['float', 'Float', 'He falls slowly, like a feather.'], ['high', 'Jump high', 'His jumps go much higher.'], ['fast', 'Run fast', 'He runs like the wind.'], ['twice', 'Jump twice', 'Press JUMP again in the air.'], ['shoot', 'Shoot confetti', 'Tap POW to shoot.'],
  ['star', 'Unstoppable', 'He bonks everybody he touches.'], ['slow', 'Slow time', 'Everybody else goes slowly.'], ['magnet', 'Candle magnet', 'Candles fly to him.'], ['shield', 'Shield', 'It takes one hit for him.'], ['orbit', 'Spinning stars', 'Four of them fly around him and bonk enemies.']];
const CATCH = [['', 'No catch', 'Only good things.'], ['slow', 'Slow feet', 'He runs slowly.'], ['low', 'Small jumps', 'He can\'t jump high.'], ['slip', 'Slippery feet', 'Everything feels like ice.'], ['flip', 'Mixed-up feet', 'Left is right, and right is left!']];
const TIME = [['5 seconds', 300], ['10 seconds', 600], ['20 seconds', 1200], ['Till he gets hurt', 1e9]];
const GRAV = [['Moon', 0.42, 3.6], ['Light', 0.7, 6], ['Normal', 1, 0], ['Heavy', 1.35, 0]], BOUNCE = ['Normal', 'Bouncy', 'Super bouncy'], WIND = [['No wind', 0], ['◀ Breeze', -0.35], ['Breeze ▶', 0.35], ['◀ Storm', -0.8], ['Storm ▶', 0.8]];
const SKY = [['', 'Nothing'], ['rain', 'Rain'], ['snow', 'Snow'], ['leaves', 'Leaves'], ['confetti', 'Confetti'], ['glow', 'Fireflies'], ['bubbles', 'Bubbles']], HEARTS = [['', 'As usual'], [1, '1'], [3, '3'], [5, '5']];
const PICKS = ['cake', 'heart', 'popper', 'umbrella', 'lasso', 'hat', 'boots', 'mug', 'watch', 'toque', 'tree', 'star', 'balloon', 'lolly'];
const PICK_NAMES = { cake: 'Cake', heart: 'Heart', popper: 'Popper', umbrella: 'Umbrella', lasso: 'Rope', hat: 'Hard hat', boots: 'Boots', mug: 'Cocoa', watch: 'Stopwatch', toque: 'Toque', tree: 'Little tree', star: 'Star', balloon: 'Balloon', lolly: 'Lollipop' };
const INK = ['#1b1220', '#ffffff', '#a9b2c3', '#5a6178', '#e8364b', '#ff8a3d', '#f6c445', '#a8e05f', '#37a553', '#8fe0ff', '#2e7de0', '#8a4fe0', '#ff7fbf', '#ffd2a8', '#b9753f', '#6b4024'];
const INK_NAMES = ['Black', 'White', 'Grey', 'Dark grey', 'Red', 'Orange', 'Gold', 'Lime', 'Green', 'Sky blue', 'Blue', 'Purple', 'Pink', 'Skin', 'Brown', 'Dark brown'];
const MAX = { foes: 16, pows: 12, art: 16 };

/* ---- one of each, whatever was in the save ---- */
const has = (list, v, def) => (list.some((q) => q[0] === v) ? v : def), int = (v, hi, def) => (Number.isInteger(v) && v >= 0 && v <= hi ? v : def);
const clean = (s, n) => String(s == null ? '' : s).replace(/[<>&"\\]/g, '').replace(/\s+/g, ' ').slice(0, n);
const ART = /^a:a\d{1,4}$/, artOk = (px) => typeof px === 'string' && /^[0-9a-f.]{256}$/.test(px);
const lookOk = (l) => typeof l === 'string' && (l.slice(0, 2) === 'f:' ? !!FOE[l.slice(2)] : l.slice(0, 2) === 'b:' ? BO.LOOKS.indexOf(l.slice(2)) >= 0 : ART.test(l));
function normFoe(d) {
  d = d && typeof d === 'object' ? d : {};
  const look = lookOk(d.look) ? d.look : 'f:sock', own = look[0] === 'f', o = { name: clean(d.name, 16).trim() || (own ? X.foeName(look.slice(2)) : 'My enemy'), look: look, size: int(d.size, 3, 1), speed: int(d.speed, 3, 1), move: has(MOVE, d.move, ''), color: has(BO.COLORS, d.color, ''), wings: !!d.wings,
    item: has(BO.ITEMS, d.item, ''), stomp: has(STOMP, d.stomp, ''), touch: has(TOUCH, d.touch, '') };
  if (!own) { o.move = o.move || 'walk'; o.stomp = o.stomp || 'gone'; o.touch = o.touch || 'hurt'; }   /* a boss's or his own picture has no way of its own */
  if (o.move === 'throw' && !o.item) o.item = 'snow';
  if (d.id) o.id = String(d.id);
  return o;
}
function normPow(d) {
  d = d && typeof d === 'object' ? d : {}; const does = (Array.isArray(d.does) ? d.does : []).filter((k, i, a) => has(DOES, k, null) && a.indexOf(k) === i).slice(0, 2);
  const look = typeof d.look === 'string' && (ART.test(d.look) || d.look.slice(0, 2) === 'k:' && PICKS.indexOf(d.look.slice(2)) >= 0) ? d.look : 'k:cake';
  return { id: String(d.id || ''), name: clean(d.name, 16).trim() || 'My power-up', look: look, does: does.length ? does : ['float'], time: int(d.time, 3, 1), catch: has(CATCH, d.catch, '') };
}
function normPlace(d) {
  d = d && typeof d === 'object' ? d : {};
  return { grav: int(d.grav, 3, 2), bounce: int(d.bounce, 2, 0), ice: !!d.ice, wind: int(d.wind, 4, 0), dark: !!d.dark, sky: has(SKY, d.sky, ''), hearts: has(HEARTS, d.hearts, '') };
}
/* the level we are in: the one being built, or the one being played */
const level = () => (G.builder ? G.builder.b : G.L && G.L.src) || null;
const list = (k) => { const b = level(); return b && b.x && Array.isArray(b.x[k]) ? b.x[k] : []; };
const byId = (k, id) => list(k).filter((q) => q.id === id)[0] || null;
const artPx = (look) => { if (look[0] !== 'a') return null; const a = byId('art', look.slice(2)); return a && artOk(a.px) ? a.px : null; };
const withPx = (o) => { if (o.look[0] === 'a') o.px = artPx(o.look) || BLOB; return o; };
/* an enemy in b.foes -> its design (null: a plain story enemy) */
function foeOf(b, f) {
  const q = f[3]; if (!q) return undefined;
  if (typeof q === 'string') { const d = (b.x && b.x.foes || []).filter((o) => o.id === q)[0]; return d ? withPx(normFoe(d)) : undefined; }
  return typeof q === 'object' ? withPx(normFoe(Object.assign({}, q, { look: q.look || 'f:' + (FOE[f[2]] ? f[2] : 'sock') }))) : undefined;
}

/* ============================================================
   IN THE GAME: his enemies
   ============================================================ */
const defs = new Map(), pics = new Map(), canv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const keep = (map, key, make, n) => { let v = map.get(key); if (!v) { if (map.size > (n || 120)) map.clear(); v = make(); map.set(key, v); } return v; };
function artBox(px) { let x0 = 16, x1 = -1, y0 = 16, y1 = -1; for (let k = 0; k < 256; k++) if (px[k] !== '.') { const x = k % 16, y = k >> 4; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return x1 < 0 ? { x: 4, y: 4, w: 8, h: 12 } : { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 }; }
function artPic(px) {   /* 18 by 18: the drawing with a dark line round it, so it stands out on every ground */
  return keep(pics, 'art' + px, () => {
    const c = canv(18, 18), x = c.getContext('2d'), at = (a, b) => a >= 0 && a < 16 && b >= 0 && b < 16 && px[b * 16 + a] !== '.';
    for (let b = -1; b < 17; b++) for (let a = -1; a < 17; a++) { if (at(a, b)) x.fillStyle = INK[parseInt(px[b * 16 + a], 16)]; else if (at(a - 1, b) || at(a + 1, b) || at(a, b - 1) || at(a, b + 1)) x.fillStyle = '#1b1220'; else continue; x.fillRect(a + 1, b + 1, 1, 1); }
    return c;
  });
}
function foeDef(d) {
  return keep(defs, JSON.stringify(d), () => {
    const own = d.look[0] === 'f', base = own ? FOE[d.look.slice(2)] : {}, q = Object.assign({}, base, { mine: true, d: d, kind: base.kind || 'mine', color: base.color, item: '' });
    if (d.move) { q.beh = BEH[d.move]; q.follow = d.move === 'follow'; q.stand = d.move === 'stand'; for (const k of ['drone', 'scan', 'chase', 'swim', 'drips', 'seek']) delete q[k]; if (d.move !== 'walk') q.spd = 0.6; }
    if (d.stomp) { q.tough = false; q.umbrella = false; q.split = d.stomp === 'split'; }
    if (d.touch) q.thief = false;
    if (d.item) { q.item = d.item; q.throwType = BO.ITEMS.filter((o) => o[0] === d.item)[0][2]; }
    q.tell = 36; q.dash = [2, 2.8, 3.6, 4.2][d.speed]; q.every = [190, 130, 95, 70][d.speed];
    if (own) { q.bw = 13; q.bh = q.beh === 'thrower' && base.beh === 'thrower' ? 17 : 13; q.s = 1; }
    else if (d.px) { const B = artBox(d.px); q.box = B; q.bw = clamp(B.w - 1, 6, 15); q.bh = clamp(B.h, 6, 16); q.s = 1; }
    else { const B = BO.lookBox(d.look); q.s = 17 / Math.max(B.h, B.w * 0.62); q.bw = Math.round(clamp(B.w * q.s * 0.8, 9, 22)); q.bh = Math.round(B.h * q.s * 0.96); }
    return q;
  });
}
function foeMake(o, f) {   /* makeFoe has made a story enemy of it: now its own size, speed and place */
  const q = o.def, d = q.d, k = SCALE[d.size] * (o.mini ? 0.62 : 1), cx = o.x + o.w / 2, bottom = f.y != null && !o.mini ? f.y + 13 : o.mini ? o.y + 9 : (f.ty + 1) * T - 2;
  o.d = d; o.w = Math.max(6, Math.round(q.bw * k)); o.h = Math.max(6, Math.round(q.bh * k)); o.x = cx - o.w / 2; o.y = bottom - o.h; o.k = k;
  if (f.vx == null) o.vx *= PACE[d.speed]; if (q.stand || q.beh === 'thrower' || q.beh === 'peeker') o.vx = 0;
  if (q.beh === 'flyer') { o.baseY = o.y; o.originX = o.x; }
  o.go = Math.abs(o.vx); o.wings = d.wings; o.hp = d.stomp === 'three' ? 3 : 1;
  if (G.L && G.L.g && !G.builder && o.w > 13) {   /* a big one never starts inside a wall */
    const free = (x) => { for (let ty = Math.floor(o.y / T); ty <= Math.floor((o.y + o.h - 4) / T); ty++) for (let tx = Math.floor(x / T); tx <= Math.floor((x + o.w - 1) / T); tx++) if (solid(tx, ty)) return false; return true; };
    for (const m of [0, 8, -8, 16, -16, 24, -24, 32, -32]) if (free(o.x + m)) { o.x += m; o.originX = o.x; break; }
  }
}
function foeTick(f) {
  const q = f.def, P = G.P, dx = P.x + P.w / 2 - (f.x + f.w / 2), near = Math.abs(dx) < 170;
  if (f.safe > 0) f.safe--;
  if (q.follow && f.onGround && f.t % 24 === 0 && near && Math.abs(dx) > 10) { f.vx = Math.sign(dx) * (f.mad ? 2 : 1) * (f.go || 0.6); f.perchVx = 0; }
  if (q.stand) f.face = dx < 0 ? -1 : 1;
  if (q.beh === 'hopper' && q.d.speed > 1 && f.onGround && f.t % 95 === 48) f.vy = -4.9;
  if (f.wings && q.beh !== 'flyer') { if (f.onGround && f.t % 46 === 0) f.vy = -4.4; else if (f.vy > 0.9) f.vy = 0.9; }
  if (f.mad && f.t % 12 === 0) part(f.x + f.w / 2, f.y, { vx: 0, vy: -0.6, life: 20, size: 2, color: '#ff6b4a', g: -0.01 });
}
function hop(f, k) { const P = G.P, F = feel(); P.vy = (input.jump || G.padIn.jump ? F.STOMP_HIGH : F.STOMP_LOW) * (k || 1); P.squash = 4; P.y = f.y - P.h + 1; P.cuttable = false; f.safe = 14; SFX.stomp(); }
function foeTouch(f, stomp) {   /* true: it is settled here; false: the game goes on as with any enemy */
  const P = G.P, d = f.def.d; if (f.safe > 0) return true;
  if (stomp) {
    if (f.wings) { f.wings = false; f.vy = 0; hop(f); pop(f.x - 2, f.y - 10, 'NO MORE WINGS!', 34, '#c9e4ff'); sparks(f.x + f.w / 2, f.y + 4, 8, ['#fff', '#c9e4ff']); return true; }
    if (d.stomp === 'angry' && !f.mad) { f.mad = 1; f.vx *= 2; f.go *= 2; if (f.baseVx) f.baseVx *= 2; f.hurtT = 8; hop(f); pop(f.x, f.y - 10, 'GRRR!', 34, '#ff6b4a'); return true; }
    if (d.stomp === 'three' && --f.hp > 0) { f.hurtT = 8; hop(f); pop(f.x - 4, f.y - 10, f.hp === 2 ? '2 MORE!' : '1 MORE!', 30, '#f6c445'); return true; }
    if (d.stomp === 'bounce') { hop(f, 1.3); SFX.jump(); pop(f.x, f.y - 10, 'BOING!', 26, '#6fc8ff'); return true; }
    if (d.stomp === 'spiky') { hurt(f.x); return true; }
    return false;
  }
  if (!d.touch) return false;
  if (d.touch === 'hurt') hurt(f.x);
  else if (d.touch === 'push') { const s = P.x + P.w / 2 < f.x + f.w / 2 ? -1 : 1; P.vx = s * 3.6; P.vy = Math.min(P.vy, -2.8); P.cuttable = false; f.safe = 30; SFX.thud(); pop(f.x, f.y - 8, 'OUT OF MY WAY!', 30, '#f6c445'); }
  else { f.safe = 70; pop(f.x - 2, f.y - 10, G.frame % 2 ? 'HI!' : 'HELLO!', 34, '#ff9fd0'); part(f.x + f.w / 2, f.y - 2, { vx: 0, vy: -0.7, life: 30, size: 3, color: '#ff6fae', g: -0.01 }); }
  return true;
}
function foeGone(f) { if (f.def.d.stomp === 'prize' && !f.mini) G.items.push({ x: f.x + f.w / 2 - 6, y: f.y - 4, w: 12, h: 12, kind: 'candles', rise: 0, drop: 2, got: false }); }
/* its picture. A story enemy with nothing painted on it is drawn by the game itself (it knows every move); the rest are small pictures,
   four steps of each, painted once */
function foePic(d, face, step) {
  return keep(pics, d.look + '|' + d.color + '|' + (d.px || '') + '|' + face + step + (d.color === 'rainbow' ? Math.floor(G.frame / 10) % 18 : ''), () => {
    const k = G.frame; if (d.color !== 'rainbow') G.frame = step * 7; else G.frame = Math.floor(k / 10) % 18 * 10;
    const B = d.px ? { x0: BO.FX0 - 9, y0: BO.FY0 - 17, w: 18, h: 18 } : BO.lookBox(d.look), src = BO.lookPaint({ look: d.look, color: d.color }, Object.assign({}, BO.still, { state: 'pace', face: face, vx: face * 0.7 })), m = 12;
    const c = canv(B.w + 2 * m, B.h + 2 * m), x0 = face > 0 ? 2 * BO.FX0 - B.x0 - B.w : B.x0; c.getContext('2d').drawImage(src, Math.round(m - x0), m - B.y0); c.ax = BO.FX0 - x0 + m; c.ay = BO.FY0 - B.y0 + m; G.frame = k; return c;
  }, 260);
}
function foeDraw(f) {
  const q = f.def, d = q.d, c = G.ctx, cx = Math.round(f.x + f.w / 2 - G.camX), by = Math.round(f.y + f.h); if (cx < -60 || cx > G.viewW + 60) return;
  if (q.beh === 'peeker' && d.look[0] !== 'f' && f.hidden) return;
  const k = f.k || 1, wing = (s) => { const u = f.alive ? Math.sin(G.frame / 4) * 0.5 : 0; c.save(); c.translate(cx + s * f.w * 0.42, by - f.h * 0.62); c.scale(s * k, k); c.rotate(-0.35 - u); c.fillStyle = '#1b1220'; c.beginPath(); c.ellipse(5, -2, 7, 4, 0, 0, 6.284); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(5, -2, 6, 3, 0, 0, 6.284); c.fill(); c.fillStyle = '#c9e4ff'; c.fillRect(2, -1, 7, 1); c.restore(); };
  c.save(); if (!f.alive) c.globalAlpha = Math.max(0, 1 - f.dead / 14);
  if (f.wings) { wing(-1); wing(1); }
  if (d.look[0] === 'f' && !d.color) {
    const o = { w: f.w, h: f.h, x: f.x, y: f.y }; f.w = q.bw; f.h = q.bh; f.x = G.camX + cx - q.bw / 2; f.y = by - q.bh; f.def = FOE[d.look.slice(2)];
    c.translate(cx, by); c.scale(k, k); c.translate(-cx, -by);
    try { drawFoe(f); } finally { Object.assign(f, o); f.def = q; }
  } else {
    if (f.onGround) { c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(cx, by, Math.max(4, f.w * 0.5), 2, 0, 0, 6.284); c.fill(); }
    const s = q.s * k, moving = Math.abs(f.vx) > 0.05 || q.beh === 'flyer', im = foePic(d, d.px ? 1 : f.face < 0 ? -1 : 1, moving ? Math.floor((f.t || G.frame) / 7) % 4 : 0), bob = d.px && moving && f.onGround ? Math.abs(Math.sin(f.t / 7)) * 1.5 * k : 0;
    c.imageSmoothingEnabled = false; c.translate(cx, by - bob); if (d.px && f.face > 0) c.scale(-1, 1); if (!f.alive) { const z = 1 + f.dead / 22; c.scale(z, z); }
    if (d.px) c.drawImage(im, -(im.ay - 16 + q.box.x + q.box.w / 2) * s, -(q.box.y + q.box.h + im.ay - 16) * s + 0.5, im.width * s, im.height * s); else c.drawImage(im, -im.ax * s, -im.ay * s, im.width * s, im.height * s);
  }
  c.restore();
  if (d.stomp === 'spiky' && f.alive) { const n = Math.max(3, Math.round(f.w / 5)), w = f.w / n, h = Math.max(3, 4 * k); for (let i = 0; i < n; i++) { const x = cx - f.w / 2 + i * w; c.fillStyle = '#1b1220'; c.beginPath(); c.moveTo(x - 0.5, by - f.h + 2); c.lineTo(x + w / 2, by - f.h - h - 1); c.lineTo(x + w + 0.5, by - f.h + 2); c.fill(); c.fillStyle = '#e6ecf5'; c.beginPath(); c.moveTo(x + 1, by - f.h + 1); c.lineTo(x + w / 2, by - f.h - h + 1); c.lineTo(x + w - 1, by - f.h + 1); c.fill(); } }
  if (f.mad && f.alive) { c.fillStyle = '#ff3b3b'; const a = cx + f.w / 2 - 1, b = by - f.h - 3; c.fillRect(a, b, 2, 5); c.fillRect(a - 2, b + 1, 6, 2); }
  if (f.alive && (f.tele > 0)) { c.font = 'bold ' + Math.round(10 + 2 * k) + 'px monospace'; c.textAlign = 'center'; c.fillStyle = '#1b1220'; c.fillText('!', cx + 1, by - f.h - 4); c.fillStyle = '#ff6b6b'; c.fillText('!', cx, by - f.h - 5); }
}
function shotDraw(s, sx, sy) { BO.shotPic(G.ctx, s.kind, sx - 1, sy - 1, 10, 9, s.life); }

/* ============================================================
   IN THE GAME: how his level behaves, and his power-ups
   ============================================================ */
let now = null;   /* the level being played: { L, place, plain } */
const mk = { grav: 1, fall: 9, run: 1, jump: 1, ice: false, flip: false, wind: 0, bounce: 0 };
function begin(b) {
  const p = normPlace(b.x.place); now = { L: G.L, place: p, plain: p.grav === 2 && !p.bounce && !p.ice && !p.wind };
  if (p.hearts) { G.P.max = G.P.hp = p.hearts; updHud(); }
}
const place = () => { if (now && now.L === G.L) return now; now = null; return null; };
function feel1() {   /* how Kinan moves right now; null: as in the story */
  const N = place(), q = G.P.mine; if (!N || N.plain && !q) return null;
  const p = N.place, d = q ? q.d : null, on = (k) => !!d && d.does.indexOf(k) >= 0, F = feel(), g = GRAV[p.grav];
  mk.grav = g[1]; mk.fall = g[2] || F.MAX_FALL; mk.run = 1; mk.jump = 1; mk.ice = p.ice; mk.flip = false; mk.wind = WIND[p.wind][1]; mk.bounce = [0, 0.55, 0.86][p.bounce];
  if (d) {
    if (on('float') && G.P.vy > 0) { mk.grav *= 0.6; mk.fall = Math.min(mk.fall, 1.1); } if (on('high')) mk.jump = 1.3; if (on('fast')) mk.run = 1.5;
    if (d.catch === 'slow') mk.run *= 0.55; if (d.catch === 'low') mk.jump *= 0.76; if (d.catch === 'slip') mk.ice = true; if (d.catch === 'flip') mk.flip = true;
  }
  return mk;
}
function landed(m, wasGround, fallVy) {
  const P = G.P; if (P.dead) return;
  if (m.bounce && !wasGround && P.onGround && P.landTile !== 6 && !P.slam && !input.down && fallVy > 2.2) { P.vy = -Math.min(9.5, Math.max(fallVy, m.bounce > 0.7 ? 6 : 3.4) * m.bounce); P.onGround = false; P.cuttable = false; P.coyote = 6; P.squash = 5; P.squashImpact = 0.7; if (G.frame % 2) SFX.pop(); }
  if (m.wind && !P.s2climb && !P.rideM && !P.s2warp && !(G.L.arena && G.L.arena.state === 'fight')) {   /* it carries him, a little on the ground and more in the air; never off an edge he stands on */
    const s = Math.sign(m.wind), v = m.wind * (P.onGround ? 1 : 1.7), bx = Math.floor((P.x + (s > 0 ? P.w + 2 : -2)) / T), fy = Math.floor((P.y + P.h + 2) / T), fl = (y) => solid(bx, y) || tileAt(bx, y) === 7 || tileAt(bx, y) >= 10;
    if (!P.onGround || fl(fy) || fl(fy - 1)) { const k = P.vx; P.vx = v; moveX(P); P.vx = k; }
  }
}
function powerOn(id) {
  const raw = byId('pows', id); if (!raw) { SFX.power(); return; }
  const d = withPx(normPow(raw)), P = G.P; if (P.mine) powerOff(true);
  P.mine = { d: d, t: TIME[d.time][1], all: TIME[d.time][1], inv: P.inv, had: { power: P.power, lasso: P.lasso, boots: P.boots } };
  if (d.does.indexOf('shield') >= 0) P.toque = true;
  SFX.power(); flashScreen(); sparks(P.x + 5, P.y + 6, 18, ['#f6c445', '#fff', '#ff6fae']);
  const c = CATCH.filter((q) => q[0] === d.catch)[0]; toast('✨ <b>' + escAttr(d.name.toUpperCase()) + '!</b> ' + d.does.map((k) => DOES.filter((q) => q[0] === k)[0][1]).join(' and ') + (d.catch ? '. But... ' + c[1].toLowerCase() + '!' : '!'), 2600);
  powerTick();
}
function powerOff(quiet) {
  const P = G.P, q = P.mine; if (!q) return; P.mine = null; const on = (k) => q.d.does.indexOf(k) >= 0;
  if (on('shoot') && P.power === 'popper') P.power = q.had.power === 'popper' ? 'popper' : null; if (on('magnet')) P.lasso = q.had.lasso; if (on('twice')) P.boots = q.had.boots; if (on('star')) P.rush = 0; if (on('slow')) P.slow = 0; if (on('orbit')) P.orb = 0; if (on('shield')) P.toque = false;
  updHud(); if (!quiet) { SFX.pop(); pop(P.x - 6, P.y - 14, 'ALL DONE!', 34, '#c9c9cf'); }
}
function powerTick() {
  const P = G.P, q = P.mine; if (!q) return; const on = (k) => q.d.does.indexOf(k) >= 0;
  if (P.dead) { powerOff(true); return; }
  const hit = P.inv > q.inv + 10; q.inv = P.inv;
  if (hit && (q.all > 1e8 || on('shoot') || on('shield'))) { powerOff(); return; }
  if (q.all < 1e8 && --q.t <= 0) { powerOff(); return; }
  if (on('shoot')) P.power = 'popper'; if (on('magnet')) P.lasso = true; if (on('twice')) { if (!P.boots) { P.boots = true; if (!P.onGround) P.airJumps = 1; } } if (on('star')) P.rush = 3; if (on('slow')) P.slow = 59; if (on('orbit')) P.orb = 200;
  if (on('float') && !P.onGround && P.vy > 0.5 && G.frame % 6 === 0) part(P.x + 5, P.y + P.h, { vx: 0, vy: 0.2, life: 20, size: 2, color: '#ffd0ec', g: 0 });
  if ((on('fast') || on('high')) && G.frame % 5 === 0 && Math.abs(P.vx) > 0.6) part(P.x + 5, P.y + P.h - 2, { vx: -P.face * 0.5, vy: -0.2, life: 14, size: 2, color: on('fast') ? '#f6c445' : '#7be3a3', g: 0 });
}
function tick() { powerTick(); }
function powerBar(sx, sy) {   /* the picture and the time that is left, over his head */
  const q = G.P.mine; if (!q) return false;
  const c = G.ctx, y = sy - (G.P.toque ? 18 : 10); if (q.t < 120 && q.t % 16 > 9) return true;
  if (q.all < 1e8) { c.fillStyle = '#1b1220'; c.fillRect(sx - 3, y, 22, 4); c.fillStyle = q.d.catch ? '#ff9fd0' : '#7be3a3'; c.fillRect(sx - 2, y + 1, Math.ceil(20 * q.t / q.all), 2); }
  c.save(); c.translate(sx + 8, y - 2); c.scale(0.62, 0.62); powDraw(q.d, -6, -13); c.restore();
  return true;
}
function powDraw(d, sx, sy) { if (d.px) { const B = artBox(d.px); G.ctx.drawImage(artPic(d.px), Math.round(sx + 6 - B.x - B.w / 2 - 1), Math.round(sy + 13 - B.y - B.h - 1)); } else if (d.look[0] === 'k') drawPickup(d.look.slice(2), sx, sy, 0); }
function powerDraw(id, sx, sy) { const d = byId('pows', id); if (d) powDraw(withPx(normPow(d)), sx, sy); }
/* rain, snow and the rest; and ground that is ice, or bouncy, looks like it. scr: the editor's picture (nothing is moved up or down there) */
function weather(b, scr) {
  const p = b ? normPlace(b.x.place) : place() && now.place; if (!p) return;
  const c = G.ctx, t = G.frame, W0 = scr ? cv.width : W, H = scr ? cv.height : 240, y0 = scr ? 0 : Math.round(G.camY), n = [14, 34, 64][clamp(FX.lv | 0, 0, 2)];
  if (!scr && (p.ice || p.bounce)) shine(p);
  if (p.wind) { const v = WIND[p.wind][1], big = Math.abs(v) > 0.5, m = Math.round(n * (big ? 0.7 : 0.35)); c.fillStyle = 'rgba(240,248,255,.5)'; for (let k = 0; k < m; k++) { const x = ((k * 97 + t * v * (big ? 11 : 9)) % (W0 + 60) + W0 + 60) % (W0 + 60) - 40; c.fillRect(Math.round(x), y0 + 10 + (k * 53) % (H - 60), 16 + k % 3 * 8, 1); } }
  if (!p.sky) return; const push = WIND[p.wind][1] * 3;
  const at = (k, sp, sway) => [((k * 71 + push * t + (sway ? Math.sin((t + k * 31) / 26) * sway : 0) - G.camX * 0.3) % (W0 + 20) + W0 + 20) % (W0 + 20) - 10, y0 + ((k * 47 + t * sp * (0.7 + k % 5 * 0.12)) % (H + 20) + H + 20) % (H + 20) - 10];
  if (p.sky === 'rain') { c.fillStyle = 'rgba(170,205,255,.55)'; for (let k = 0; k < n * 1.5; k++) { const q = at(k, 7); c.fillRect(Math.round(q[0]), Math.round(q[1]), 1, 8); } }
  else if (p.sky === 'snow') { c.fillStyle = '#fff'; for (let k = 0; k < n; k++) { const q = at(k, 0.8, 9), z = 1 + k % 3; c.fillRect(Math.round(q[0]), Math.round(q[1]), z, z); } }
  else if (p.sky === 'leaves') for (let k = 0; k < n * 0.6; k++) { const q = at(k, 1.1, 16); c.fillStyle = ['#e8822e', '#d8a83a', '#b8442a'][k % 3]; const f = Math.floor((t + k * 9) / 8) % 2; c.fillRect(Math.round(q[0]), Math.round(q[1]), f ? 5 : 3, f ? 2 : 4); }
  else if (p.sky === 'confetti') for (let k = 0; k < n; k++) { const q = at(k, 1.4, 7); c.fillStyle = ['#ff6fae', '#f6c445', '#6fc8ff', '#7be3a3', '#ff8a3d'][k % 5]; c.fillRect(Math.round(q[0]), Math.round(q[1]), Math.floor((t + k * 7) / 6) % 2 ? 3 : 1, 3); }
  else if (p.sky === 'glow') for (let k = 0; k < n * 0.5; k++) { const q = at(k, 0.12, 24), a = 0.5 + 0.5 * Math.sin((t + k * 23) / 17); c.globalAlpha = a * 0.35; c.fillStyle = '#e8ff8a'; c.fillRect(Math.round(q[0]) - 2, Math.round(q[1]) - 2, 6, 6); c.globalAlpha = a; c.fillStyle = '#fbffd0'; c.fillRect(Math.round(q[0]), Math.round(q[1]), 2, 2); c.globalAlpha = 1; }
  else { c.strokeStyle = 'rgba(214,242,255,.8)'; c.lineWidth = 1; for (let k = 0; k < n * 0.5; k++) { const q = at(k, -0.7, 8); c.beginPath(); c.arc(q[0], q[1], 2 + k % 4, 0, 6.284); c.stroke(); } }
}
function shine(p) {
  const L = G.L, c = G.ctx, x0 = Math.floor(G.camX / T), y0 = Math.max(-(L.up | 0), Math.floor(G.camY / T)); c.fillStyle = p.ice ? '#d6f2ff' : '#ffb0dc';
  for (let x = x0; x <= x0 + Math.ceil(G.viewW / T) + 1; x++) for (let y = y0; y < Math.min(ROWS, y0 + 17); y++) if (x >= 0 && x < L.w && solid(x, y) && !solid(x, y - 1)) c.fillRect(Math.round(x * T - G.camX), y * T, T, p.ice ? 2 : 1 + Math.round((Math.sin(G.frame / 9 + x) + 1) * 0.6));
}

/* ============================================================
   IN THE EDITOR: what he tapped (the Power view)
   ============================================================ */
const nowB = () => G.builder.b;
const fresh = (k, c) => { let n = 1; while (list(k).some((q) => q.id === c + n)) n++; return c + n; };
function designOf(f) { return foeOf(nowB(), f) || normFoe({ look: 'f:' + (FOE[f[2]] ? f[2] : 'sock') }); }
function foeBox(f) { const d = foeOf(nowB(), f); if (!d) return [f[0], f[1], f[0], f[1]]; const q = foeDef(d), w = q.bw * SCALE[d.size], h = q.bh * SCALE[d.size], m = (w - 13) / 2 / T; return [Math.floor(f[0] - m + 0.1), Math.floor(f[1] + 1 - h / T + 0.15), Math.floor(f[0] + m + 0.9), f[1]]; }
function hitAt(t) {
  const B = G.builder, b = B.b, is = (p, m) => p && Math.abs(p[0] - t.tx) <= m && Math.abs(p[1] - t.ty) <= m, last = (a, f) => { for (let k = a.length - 1; k >= 0; k--) if (f(a[k])) return k; return -1; };
  if (t.tx < 0 || t.tx >= b.w || t.ty >= ROWS) return { k: 'sky' };
  const idx = bIdx(b, t.tx, t.ty), v = B.g[idx];
  for (const m of [0, 1]) {   /* right on it, and then right beside it: a finger is wide */
    if (m && v) break;
    let i = last(b.foes, (f) => { const q = foeBox(f); return t.tx >= q[0] - m && t.tx <= q[2] + m && t.ty >= q[1] - m && t.ty <= q[3] + m; }); if (i >= 0) return { k: 'foe', i: i };
    i = last(b.candles, (c) => is(c, m)); if (i >= 0) return { k: 'candle', i: i };
    if (is(b.start, m)) return { k: 'start' }; if (b.goal && t.tx >= b.goal[0] - m && t.tx <= b.goal[0] + 1 && t.ty <= b.goal[1] && t.ty >= b.goal[1] - 2) return { k: 'goal' };
    i = last(b.x.t, (q) => q[0] !== 'boss' && q[0] !== 'spot' && t.tx >= q[1] - m && t.tx < q[1] + q[3] + m && t.ty >= q[2] - m && t.ty < q[2] + q[4] + m); if (i >= 0) return { k: 'thing', i: i };
    if (b.checkpoint && !v && Math.abs(t.tx - b.checkpoint[0]) <= m && t.ty < b.checkpoint[1] && t.ty >= b.checkpoint[1] - 2) return { k: 'checkpoint' };   /* (these two: a copied stage's own) */
    if (b.boss != null && !v && Math.abs(t.tx - b.bossAt - 13) <= 3 && t.ty >= GROUND - 6 && t.ty < GROUND) return { k: 'old' };
    if (v === 3) return { k: 'gift', idx: idx, tx: t.tx, ty: t.ty };
    i = v || m ? -1 : last(b.x.t, (q) => q[0] === 'spot' && t.tx >= q[1] && t.tx < q[1] + q[3] && t.ty >= q[2] && t.ty < q[2] + q[4]); if (i >= 0) return { k: 'thing', i: i };
    const R = BO.roomOf(b); if (!m && !v && R && t.tx >= R[1] && t.tx < R[1] + R[3] && t.ty >= R[2] && t.ty < R[2] + R[4]) return { k: 'boss' };
  }
  return v ? { k: 'block', idx: idx, tx: t.tx, ty: t.ty } : { k: 'sky' };
}
function pointDown(t) { const B = G.builder; closeCard(); B.pt = { hit: hitAt(t), x: t.tx, y: t.ty, lx: t.lx, ly: t.ly, cam: B.cam, camY: B.camY, moved: false }; B.pick = B.pt.hit.k === 'sky' ? null : B.pt.hit; }
function pointMove(t) {
  const B = G.builder, p = B.pt, b = B.b; if (!p) return; const h = p.hit;
  if (/^(sky|block|gift|boss|old)$/.test(h.k)) { if (p.moved || Math.hypot(t.lx - p.lx, t.ly - p.ly) > 7) { p.moved = true; B.pick = null; B.cam = p.cam - (t.lx - p.lx) / B.zoom; B.camY = p.camY - (t.ly - p.ly) / B.zoom; X.clampCam(); } return; }
  const dx = t.tx - p.x, dy = t.ty - p.y; if (!dx && !dy) return;
  const free = (x, y) => x >= 0 && x < b.w && y >= 1 - bUp(b) && y < ROWS && !B.g[bIdx(b, x, y)], go = (q) => [q[0] + dx, q[1] + dy].concat(q.slice(2));
  const step = (f) => { if (!p.moved) { X.push(); p.moved = true; } f(); p.x = t.tx; p.y = t.ty; };
  if (h.k === 'foe' || h.k === 'candle') { const a = h.k === 'foe' ? b.foes : b.candles, q = go(a[h.i]); if (free(q[0], q[1]) && !a.some((o, i) => i !== h.i && o[0] === q[0] && o[1] === q[1])) step(() => { a[h.i] = q; }); }
  else if (h.k === 'start' || h.k === 'goal' || h.k === 'checkpoint') { const q = go(b[h.k]); if (free(q[0], q[1])) step(() => { b[h.k] = q; }); }
  else { const o = b.x.t[h.i], q = X.shift(o, dx, dy); if (q[1] >= 0 && q[1] + q[3] <= b.w && q[2] >= -bUp(b) && q[2] + q[4] <= ROWS) step(() => { X.moveThing(o, dx, dy); X.sync(); }); }
}
function pointUp() {
  const B = G.builder, p = B.pt; B.pt = null; if (!p) return;
  if (p.moved) { if (p.hit.k !== 'sky' && B.pick) { X.commit(); SFX.click(); X.toolbar(); } B.pick = null; return; }
  SFX.click(); openCard(p.hit); X.tour();
}
/* the box round what he tapped */
function drawPick(box) {
  const B = G.builder, h = B.pick, b = B.b; if (!h) return; let q = null;
  if (h.k === 'foe' && b.foes[h.i]) { const f = b.foes[h.i], d = foeOf(b, f), v = d ? foeDef(d) : null, m = v ? v.bw * SCALE[d.size] / T + 0.3 : 1, u = v ? v.bh * SCALE[d.size] / T + 0.25 : 1; q = [f[0] + 0.5 - m / 2, f[1] + 1 - u, f[0] - 0.5 + m / 2, f[1]]; } else if (h.k === 'candle' && b.candles[h.i]) q = b.candles[h.i].slice(0, 2).concat(b.candles[h.i].slice(0, 2)); else if (h.k === 'start') q = [b.start[0], b.start[1], b.start[0], b.start[1]]; else if (h.k === 'goal' && b.goal) q = [b.goal[0], b.goal[1] - 2, b.goal[0], b.goal[1]]; else if (h.k === 'checkpoint' && b.checkpoint) q = [b.checkpoint[0], b.checkpoint[1] - 2, b.checkpoint[0], b.checkpoint[1] - 1];
  else if (h.k === 'thing' && b.x.t[h.i]) { const t = b.x.t[h.i]; q = [t[1], t[2], t[1] + t[3] - 1, t[2] + t[4] - 1]; } else if (h.k === 'gift' || h.k === 'block') q = [h.tx, h.ty, h.tx, h.ty];
  if (q) box(q[0], q[1], q[2], q[3], '#f6c445', 'rgba(246,196,69,.12)');
}

/* ---- the cards ---- */
const chip = (on, attr, label) => '<button type="button" class="bopt mchip' + (on ? ' on' : '') + '" ' + attr + ' aria-pressed="' + on + '">' + label + '</button>';
const row = (label, key, items, cur) => '<div class="mrow"><b>' + label + '</b><div class="mchips">' + items.map((q, k) => chip(q[0] === cur, 'data-k="' + key + '" data-v="' + k + '"', q[1])).join('') + '</div></div>';
const nums = (a) => a.map((n, k) => [k, n]);
const colors = (cur) => '<div class="mrow"><b>Paint</b><div class="mchips">' + BO.COLORS.map((q, k) => '<button type="button" class="mkcol' + (cur === q[0] ? ' on' : '') + '" data-k="color" data-v="' + k + '" aria-label="' + q[1] + '" title="' + q[1] + '" style="background:' + BO.swatch(q[0]) + '"></button>').join('') + '</div></div>';
const cards = (key, items, cur, pic, small) => '<div class="xgrid' + (small ? ' mksm' : '') + '">' + items.map((q, k) => '<button type="button" class="xcard' + ((Array.isArray(cur) ? cur.indexOf(q[0]) >= 0 : cur === q[0]) ? ' on' : '') + '" data-k="' + key + '" data-v="' + k + '" aria-pressed="' + (Array.isArray(cur) ? cur.indexOf(q[0]) >= 0 : cur === q[0]) + '">' + (pic ? pic(q) : '') + '<b>' + q[1] + '</b></button>').join('') + '</div>';
const VALUES = { size: nums(SIZE), speed: nums(SPEED), move: MOVE, stomp: STOMP, touch: TOUCH, time: nums(TIME.map((q) => q[0])), catch: CATCH, grav: nums(GRAV.map((q) => q[0])), bounce: nums(BOUNCE), wind: nums(WIND.map((q) => q[0])), sky: SKY, hearts: HEARTS, ice: [[false, 'Normal'], [true, 'Slippery']], dark: [[false, 'Bright'], [true, 'Dark, with a lamp']], wings: [[false, 'No'], [true, 'Yes']] };
const SHORT = { move: [1, 2, 3, 4, 5, 6, 8], stomp: [1, 2, 3, 4, 6, 7] };
const picTag = (key, w, h) => '<canvas width="' + w + '" height="' + h + '" data-mm="' + escAttr(key) + '" aria-hidden="true"></canvas>';
let open = null;   /* what the open panel is about */
function closeCard() { if (open || $('#bPanel') && !$('#bPanel').hidden) { stop(); open = null; bPanelClose(); } if (G.builder) G.builder.maker = false; }
function done() { closeCard(); if (G.builder) { G.builder.pick = null; X.toolbar(); } X.tour(); }
function shell(html, cls) { const o = open, p = X.panel(html); open = o;   /* (a new panel closes the old one, and with it what it was about) */ p.classList.add.apply(p.classList, cls.split(' ')); return p; }
function onSide(p) {   /* the card stands on the other side of what he tapped */
  const B = G.builder, h = B.pick; let x = null; const b = B.b;
  if (h) x = h.k === 'foe' ? b.foes[h.i][0] : h.k === 'candle' ? b.candles[h.i][0] : h.k === 'thing' ? b.x.t[h.i][1] : h.k === 'start' ? b.start[0] : h.k === 'goal' ? b.goal[0] : h.tx;
  p.classList.toggle('lft', x != null && (x * T - B.cam) * B.zoom > cv.width * 0.5);
}
const lockLine = (key) => '<p class="tiny mlock">🔒 ' + X.hint(key) + '</p>';
function card(title, body, foot) {
  const p = shell('<div class="mkhead"><h3>' + title + '</h3><button type="button" class="bopt go" id="cdOk">Done</button></div><div class="mktour" id="mkTour" hidden></div><div class="xbody" id="cdBody">' + body + '</div>' + (foot ? '<div class="mkgo">' + foot + '</div>' : ''), 'card'); onSide(p);
  $('#cdOk', p).addEventListener('click', () => { SFX.click(); done(); });
  paint(p); tourPaint(); return p;
}
const on = (p, sel, f) => $$(sel, p).forEach((x) => x.addEventListener('click', () => f(x)));
const ruleBtn = (s) => (X.touring() ? '' : '<button type="button" class="bopt" id="cdRule">📜 ' + s + '</button>');
const ruleOn = (p, w) => { const q = $('#cdRule', p); if (q) q.addEventListener('click', () => { closeCard(); G.builder.pick = null; X.rule(w); }); };
function openCard(h) {
  const B = G.builder, b = B.b; B.pick = h; open = { k: h.k }; const keepY = ($('#cdBody') || {}).scrollTop || 0;
  const gone = (f) => { X.push(); f(); X.commit(); X.sync(); SFX.pop(); done(); }, del = '<button type="button" class="bopt" id="cdDel">🧽 Take it away</button>';
  const wire = (p, f) => { const q = $('#cdDel', p); if (q) q.addEventListener('click', () => gone(f)); const y = $('#cdBody', p); if (y) y.scrollTop = keepY; };
  if (h.k === 'boss') { B.pick = null; open = null; if (X.open('boss')) BO.maker(); return; }
  if (h.k === 'sky') { worldPanel(); return; }
  if (h.k === 'foe') {
    const f = b.foes[h.i], d = designOf(f), all = X.open('foemaker'), id = typeof f[3] === 'string' ? f[3] : '', same = id ? b.foes.filter((q) => q[3] === id).length : 0;
    const p = card(picTag('foe:' + h.i, 34, 30) + ' ' + escAttr(d.name), row('Size', 'size', VALUES.size, d.size) + (/^(throw|stand|hide)$/.test(d.move) && d.move !== 'throw' ? '' : row('Speed', 'speed', VALUES.speed, d.speed)) +
      (all ? row('Moves', 'move', pickOf('move', d), d.move) + (d.move === 'throw' ? itemRow(d) : '') + row('Stomp', 'stomp', pickOf('stomp', d), d.stomp) + row('Wings', 'wings', VALUES.wings, d.wings) + colors(d.color) : lockLine('foemaker')) +
      (id && same > 1 ? '<p class="tiny">There are ' + same + ' of these. A change here is only for this one.</p>' : ''), (all ? '<button type="button" class="bopt" id="cdMake">🛠 ' + (id ? 'Change them all' : 'Make it my own') + '</button>' : '') + ruleBtn('When it is beaten...') + del);
    const set = (k, v) => { X.push(); const o = designOf(f), q = Object.assign({}, o, { [k]: v }); delete q.id; delete q.px; if (k === 'item') q.move = 'throw'; b.foes[h.i] = [f[0], f[1], f[2], q]; X.commit(); SFX.click(); openCard(h); X.tour(); };
    values(p, set); wire(p, () => b.foes.splice(h.i, 1)); ruleOn(p, { k: 'foe', f: id || f[2] });
    const m = $('#cdMake', p); if (m) m.addEventListener('click', () => { SFX.click(); if (id) { foeMaker(id); return; } if (full('foes')) return; X.push(); const q = Object.assign({}, designOf(f), { id: fresh('foes', 'e') }); delete q.px; put('foes', q); b.foes[h.i] = [f[0], f[1], f[2], q.id]; X.commit(); foeMaker(q.id); });
    return;
  }
  if (h.k === 'gift') {
    const cur = b.gifts[h.idx] || 'candle', mine = list('pows').map(normPow), kinds = X.gifts().map((k) => [k, X.giftName(k)]);
    const p = card('🎁 Gift block', '<h4>What is inside?</h4>' + cards('in', kinds, cur, (q) => picTag('gift:' + q[0], 26, 24), true) + (mine.length ? '<h4>My power-ups</h4>' + cards('mine', mine.map((q) => ['p:' + q.id, escAttr(q.name)]), cur, (q) => picTag('gift:' + q[0], 26, 24), true) : '') + (X.open('powmaker') ? '' : lockLine('powmaker')),
      (X.open('powmaker') ? '<button type="button" class="bopt" id="cdMake">✨ ' + (cur.slice(0, 2) === 'p:' ? 'Change this one' : 'Make a power-up') + '</button>' : '') + del);
    const set = (k, i) => { X.push(); b.gifts[h.idx] = k === 'in' ? kinds[i][0] : 'p:' + mine[i].id; X.commit(); SFX.gift(); openCard(h); X.tour(); };
    on(p, '[data-k]', (x) => set(x.dataset.k, Number(x.dataset.v))); wire(p, () => { B.g[h.idx] = 0; delete b.gifts[h.idx]; });
    const m = $('#cdMake', p); if (m) m.addEventListener('click', () => { SFX.click(); if (cur.slice(0, 2) === 'p:') powMaker(cur.slice(2)); else powMaker(null, h.idx); });
    return;
  }
  if (h.k === 'block') {
    const v = B.g[h.idx], T0 = X.blocks(), t = T0.filter((q) => q.tile === v)[0];
    const p = card('🧱 ' + (t ? t.name : v >= 10 && v <= 13 ? 'Hill' : 'Block'), '<h4>Turn it into</h4>' + cards('to', T0.map((q) => [q.tile, q.name]), v, (q) => { const z = T0.filter((o) => o.tile === q[0])[0]; return z.icon ? '<span class="mkico">' + z.icon + '</span>' : X.iconTag(z.id); }, true), '<button type="button" class="bopt" id="cdAll">🪣 And all that touch it</button>' + del);
    X.icons(p); let last = null;
    const to = (idx, n) => { B.g[idx] = n; if (n === 3) b.gifts[idx] = b.gifts[idx] || 'candle'; else delete b.gifts[idx]; };
    on(p, '[data-k]', (x) => { const n = T0[Number(x.dataset.v)].tile; X.push(); to(h.idx, n); last = n; X.commit(); SFX.stomp(); openCard(h); });
    $('#cdAll', p).addEventListener('click', () => {   /* every block that touches it and is the same as it was before his last change here */
      const w = b.w, from = openCard.from != null && openCard.fromIdx === h.idx ? openCard.from : v, seen = new Set([h.idx]), todo = [h.idx]; let n = 0; X.push();
      while (todo.length && n < 900) { const k = todo.pop(); if (k !== h.idx) to(k, v); n++; const x = k % w; for (const q of [x > 0 ? k - 1 : -1, x < w - 1 ? k + 1 : -1, k - w, k + w]) if (q >= 0 && q < B.g.length && !seen.has(q) && B.g[q] === from) { seen.add(q); todo.push(q); } }
      X.commit(); SFX.stomp(); toast(n > 1 ? n + ' blocks changed!' : 'Pick what it should be first.', 1300); openCard(h);
    });
    if (openCard.fromIdx !== h.idx || !B.pick) { openCard.fromIdx = h.idx; openCard.from = v; }
    wire(p, () => { B.g[h.idx] = 0; delete b.gifts[h.idx]; }); return;
  }
  if (h.k === 'candle') { wire(card('<i class="candle-ico"></i> Candle', '<p>Drag it to move it.</p>', del), () => b.candles.splice(h.i, 1)); return; }
  if (h.k === 'checkpoint') { wire(card('🚩 Checkpoint', '<p>When you lose all your hearts, you come back here. Drag it to move it.</p>', del), () => { delete b.checkpoint; }); return; }
  if (h.k === 'old') {   /* the boss that came along with a copied stage */
    const p = card('👑 ' + escAttr(LV[b.boss].boss.title), '<p>It came along from the story. Beat it and you win the level.</p><p class="tiny">Do you want your own boss? Take this one away, or put your boss room down: it takes its place.</p>', (X.open('boss') ? '<button type="button" class="bopt" id="cdMake">🛠 Make my own boss</button>' : '') + del);
    wire(p, () => { if (!b.goal) b.goal = [Math.min(b.w - 4, b.bossAt + 13), GROUND - 1]; delete b.boss; delete b.bossAt; toast('Boss gone! A 🚩 finish flag is there now: move it anywhere.', 2400); });
    const m = $('#cdMake', p); if (m) m.addEventListener('click', () => { SFX.click(); start('boss'); }); return;
  }
  if (h.k === 'goal') { card('🚩 Finish flag', '<p>Touch it and you win. Drag it to move it.</p>'); return; }
  if (h.k === 'start') {
    const p = card('🧒 Kinan', '<p class="tiny">Drag him to start somewhere else. What can he do in this level?</p>' + X.moveRows());
    X.bindMoves(p, () => openCard(h)); wire(p, () => {}); return;
  }
  const t = b.x.t[h.i], tool = X.tool(t[0]), box = tool.how === 'box', set = (f) => { X.push(); const q = t.slice(); f(q); b.x.t[h.i] = q; X.commit(); X.sync(); SFX.click(); openCard(h); };
  let body = '<p class="tiny">Drag it to move it.</p>'; const step = (label, k) => '<div class="mrow"><b>' + label + '</b><div class="mchips">' + chip(false, 'data-len="' + k + ':-1"', '−') + '<span class="mnumb">' + t[k] + '</span>' + chip(false, 'data-len="' + k + ':1"', '+') + '</div></div>';
  if (box && tool.dir !== 'v') body += step(t[0] === 'mover' ? 'How far' : 'Wide', 3); if (box && tool.dir !== 'h') body += step(tool.dir === 'v' ? 'Long' : 'Tall', 4);
  const sp = t[0] === 'mover' ? (Number.isInteger(t[5]) ? t[5] : 1) : Number.isInteger(t[6]) ? t[6] : 1;
  if (t[0] === 'mover' || t[0] === 'belt') body += row('Speed', 'sp', nums(['Slow', 'Normal', 'Fast']), sp);
  if (t[0] === 'belt') body += row('Goes', 'dir', [[-1, '◀ Left'], [1, 'Right ▶']], t[5] < 0 ? -1 : 1);
  const p = card(X.iconTag(t[0]) + ' ' + tool.name + (t[0] === 'spot' ? ' ' + 'ABCDEFGH'[t[5] | 0] : ''), body, (t[0] === 'spot' ? ruleBtn('When Kinan gets here...') : '') + del); X.icons(p); if (t[0] === 'spot') ruleOn(p, { k: 'spot', s: t[5] | 0 });
  on(p, '[data-len]', (x) => { const q = x.dataset.len.split(':'), i = Number(q[0]), v = t[i] + Number(q[1]), end = (i === 3 ? t[1] : t[2]) + v; if (v < (t[0] === 'mover' ? 3 : 1) || end > (i === 3 ? b.w : ROWS)) { SFX.pop(); return; } set((o) => { o[i] = v; }); });
  on(p, '[data-k]', (x) => { const i = Number(x.dataset.v); set((o) => { if (x.dataset.k === 'dir') o[5] = i ? 1 : -1; else if (t[0] === 'mover') o[5] = i; else { if (o.length < 6) o[5] = 1; o[6] = i; } }); });
  wire(p, () => X.dropThing(b.x.t[h.i]));
}
const pickOf = (k, d) => VALUES[k].filter((q, i) => SHORT[k].indexOf(i) >= 0 || q[0] === d[k] || i === 0 && d.look[0] === 'f');
const itemRow = (d) => '<div class="mrow"><b>Throws</b><div class="mchips mitems">' + BO.ITEMS.map((q, k) => '<button type="button" class="bopt mkitem' + (d.item === q[0] ? ' on' : '') + '" data-k="item" data-v="' + k + '" aria-label="' + q[1] + '" title="' + q[1] + '">' + picTag('item:' + q[0], 16, 16) + '</button>').join('') + '</div></div>';
const valueOf = (k, i, d) => (k === 'color' ? BO.COLORS[i][0] : k === 'item' ? BO.ITEMS[i][0] : k === 'move*' ? 0 : VALUES[k][i][0]);
function values(p, set, full1) { $$('[data-k]', p).forEach((x) => x.addEventListener('click', () => { const k = x.dataset.k, row1 = full1 ? null : /^(move|stomp)$/.test(k) ? pickOf(k, designOf(nowB().foes[G.builder.pick.i])) : null, i = Number(x.dataset.v); set(k, row1 ? row1[i][0] : valueOf(k, i)); })); }
const put = (k, q) => { const b = nowB(); b.x[k] = list(k).filter((o) => o.id !== q.id); b.x[k] = b.x[k].concat(q); };
const swap = (k, q) => { const b = nowB(); b.x[k] = list(k).map((o) => (o.id === q.id ? q : o)); };
const full = (k) => { if (list(k).length < MAX[k]) return false; SFX.pop(); toast('That\'s ' + MAX[k] + ' already, the most for one level. Take one away first.', 2200); return true; };

/* ---- 🌍 the World panel: how this whole level behaves ---- */
const PLACE_SAY = { grav: ['On the Moon you jump sky high and float down.', 'A bit lighter: longer, higher jumps.', 'Just like the story.', 'Heavy! Small jumps, quick falls.'], bounce: ['The ground is just ground.', 'You bounce when you land. Hold ▼ to stay down.', 'BOING! The whole floor is a trampoline. Hold ▼ to stay down.'], wind: ['The air is still.', 'A breeze pushes Kinan to the left.', 'A breeze pushes Kinan to the right.', 'A storm! It pushes hard to the left.', 'A storm! It pushes hard to the right.'],
  ice: { false: 'Normal ground.', true: 'Everything is ice. Whoa!' }, dark: { false: 'You can see everything.', true: 'It is dark, and Kinan has a lamp.' } };
function worldPanel(say) {
  const b = nowB(), d = normPlace(b.x.place), y = ($('#wdBody') || {}).scrollTop || 0; open = { k: 'world' }; stop();
  const L = (label, k) => row(label, k, VALUES[k], d[k]);
  const p = shell('<div class="mkhead"><h3>🌍 This world</h3><span class="bgap"></span>' + (X.learned('place') ? '<button type="button" class="bopt" id="wdLs">🎓</button>' : '<button type="button" class="bopt hl" id="wdLs">🎓<span class="wide">&nbsp;Show me</span></button>') + '<button type="button" class="bopt" id="wdLook">🎨 Look and music</button><button type="button" class="bopt go" id="cdOk">Done</button></div><div class="mktour" id="mkTour" hidden></div><p class="mksay" id="mkSay" role="status">' + (say || 'Change how everything works in this level.') + '</p><div class="xbody" id="wdBody">' +
    L('Gravity', 'grav') + L('Floor', 'bounce') + L('Ground', 'ice') + L('Wind', 'wind') + L('Light', 'dark') + L('Weather', 'sky') + L('Hearts', 'hearts') + '</div>', 'xmore wd');
  if (G.builder.tour) $('#wdLs', p).hidden = true;
  $('#wdBody', p).scrollTop = y;
  on(p, '[data-k]', (x) => { const k = x.dataset.k, v = VALUES[k][Number(x.dataset.v)][0]; X.push(); const q = Object.assign({}, d, { [k]: v }), plain = JSON.stringify(q) === JSON.stringify(normPlace({})); if (plain) delete b.x.place; else b.x.place = q; X.commit(); SFX.click(); worldPanel(PLACE_SAY[k] ? PLACE_SAY[k][v] : ''); X.tour(); });
  $('#cdOk', p).addEventListener('click', () => { SFX.click(); done(); }); $('#wdLook', p).addEventListener('click', () => { SFX.click(); open = null; X.look(); }); $('#wdLs', p).addEventListener('click', () => { SFX.click(); X.lesson('place'); });
  tourPaint();
}

/* ---- 🛠 the Makers panel: everything he has made, and a new one of each ---- */
const KINDS = [['foes', 'foemaker', 'My enemies', 'New enemy'], ['pows', 'powmaker', 'My power-ups', 'New power-up'], ['art', 'paint', 'My drawings', 'New drawing']];
function makersPanel() {
  const b = nowB(); open = { k: 'makers' }; stop();
  const mine = (k) => list(k).map((q) => '<button type="button" class="xcard" data-own="' + k + ':' + q.id + '">' + picTag(k + ':' + q.id, 44, 38) + '<b>' + escAttr(clean(q.name, 16) || '?') + '</b></button>').join(''), R = BO.roomOf(b);
  const plus = (key, id, label) => { const ok = X.open(key); return '<button type="button" class="xcard mnew' + (ok ? '' : ' locked') + '" data-new="' + id + '">' + (id === 'boss' ? X.iconTag('boss') : '<span class="mplus">+</span>') + '<b>' + label.replace('power-up', '<span class="nb">power-up</span>') + '</b>' + (ok ? '' : '<i class="xlock" aria-hidden="true">🔒</i>') + '</button>'; };
  const far = X.touring() ? [] : [['boss', 'boss']].concat(KINDS).filter((q) => X.open(q[1])).reduce((a, q) => a.concat(elsewhere(q[0])), []);
  const p = shell('<div class="mkhead"><h3>🛠 Makers</h3><button type="button" class="bopt go" id="cdOk">Close</button></div><p class="xsay" id="xSay" role="status"></p><div class="xbody mkall"><section><h4>My boss</h4><div class="xgrid">' + plus('boss', 'boss', b.x.boss ? (R ? 'Change ' : 'Put down ') + escAttr(BO.norm(b.x.boss).name) : 'New boss') + '</div></section>' +
    KINDS.map((q) => '<section><h4>' + q[2] + '</h4><div class="xgrid">' + mine(q[0]) + plus(q[1], q[0], q[3]) + '</div></section>').join('') +
    (far.length ? '<section class="mfar"><h4>From my other levels: tap one to use it here</h4><div class="xgrid">' + farCards(far) + '</div></section>' : '') + '</div>', 'xmore');
  X.icons(p); paint(p); on(p, '[data-far]', (x) => useFar(far[Number(x.dataset.far)])); $('#cdOk', p).addEventListener('click', () => { SFX.click(); done(); });
  on(p, '[data-own]', (x) => { const q = x.dataset.own.split(':'); SFX.click(); ({ foes: foeMaker, pows: powMaker, art: painter })[q[0]](q[1]); });
  on(p, '[data-new]', (x) => { const k = x.dataset.new, key = k === 'boss' ? 'boss' : KINDS.filter((q) => q[0] === k)[0][1]; if (!X.open(key)) { SFX.pop(); const s = $('#xSay', p); s.textContent = '🔒 ' + X.hint(key); s.classList.add('show'); return; } SFX.click(); start(key); });
}
/* what he made in his other levels, with its picture (2026-12-25: in a second level this page looked empty, as if all he had made was gone) */
const farCards = (far) => { farNow = far; return far.map((e, i) => '<button type="button" class="xcard" data-far="' + i + '">' + picTag('far:' + i, 44, 38) + '<b>' + escAttr(clean(e.q.name, 16) || '?') + '</b></button>').join(''); };
let farNow = [];
function useFar(e) {   /* one tap: a copy of it is in this level, and he can put it down */
  X.push(); const id = bring(e.k, e, e.k[0] === 'f' ? 'e' : e.k[0]); X.commit(); if (!id) return; SFX.pop();
  if (e.k === 'foes') useFoe(id); else if (e.k === 'pows') usePow(id); else if (e.k === 'art') painter(id); else if (BO.roomOf(nowB())) BO.maker('look'); else { G.builder.tool = 'boss'; done(); toast('Tap where the room of <b>' + escAttr(BO.norm(nowB().x.boss).name) + '</b> goes.', 2000); }
}
function start(key) {   /* a new one, from the shelf of pieces or the Makers panel */
  if (key === 'boss') { if (BO.roomOf(nowB())) BO.maker(); else { G.builder.tool = 'boss'; done(); toast('Tap where the boss room goes.', 1800); } } else if (key === 'foemaker') foeMaker(); else if (key === 'powmaker') powMaker(); else painter();
}

/* ---- little pictures on the cards ---- */
const fit = (x, w, h, bw, bh, f) => { const s = Math.min((w - 2) / bw, (h - 2) / bh, 2.5); x.save(); x.translate(w / 2, h - 1); x.scale(s, s); f(); x.restore(); };
function drawOn(x, f) { const k = { ctx: G.ctx, camX: G.camX, camY: G.camY, viewW: G.viewW, P: G.P }; G.ctx = x; G.camX = 0; G.camY = 0; G.viewW = 400; if (!G.P) G.P = { x: 0, y: 0, w: 10, h: 16, vx: 0, vy: 0, face: 1 }; x.imageSmoothingEnabled = false; try { f(); } catch (e) { drawOn.err = e; } finally { G.ctx = k.ctx; G.camX = k.camX; G.camY = k.camY; G.viewW = k.viewW; G.P = k.P; } }
function farPic(x, e, w, h) {
  const q = e.q, px = e.k === 'art' ? q.px : artOf(e.b, q.look);
  if (e.k === 'art' || e.k === 'boss' && px) x.drawImage(artPic(px), Math.round(w / 2 - 18), 1, 36, 36);
  else if (e.k === 'boss') { const d = BO.norm(q), B = BO.lookBox(d.look), s = Math.min((w - 4) / B.w, (h - 5) / B.h, 2.4); BO.paintAt(x, d, BO.still, w / 2 - (B.x0 + B.w / 2 - BO.FX0) * s, h - 2, s, 1, 1); }
  else if (e.k === 'pows') { const d = normPow(q); if (d.look[0] === 'a') d.px = px || BLOB; x.save(); x.translate(w / 2 - 15, 4); x.scale(2.3, 2.3); powDraw(d, 0, 0); x.restore(); }
  else { const d = Object.assign(normFoe(q), { size: 1 }); if (d.look[0] === 'a') d.px = px || BLOB; const z = foeDef(d); fit(x, w, h, Math.max(z.bw + (d.wings ? 16 : 6), 15), z.bh + 5 + (d.stomp === 'spiky' ? 5 : 0), () => foeOn(d, { cx: 0, by: 0 })); }
}
const dummy = new Map();
function foeOn(d, o) { const f = keep(dummy, JSON.stringify(d), () => makeFoe({ type: 'sock', d: d, tx: 0, ty: 0 }), 60); f.k = SCALE[d.size]; const q = f.def; f.w = Math.round(q.bw * f.k); f.h = Math.round(q.bh * f.k); Object.assign(f, { alive: true, dead: 0, onGround: true, face: -1, peek: 1, up: true, hidden: false, hurtT: 0, tele: 0, mad: 0, wings: d.wings, vx: 0, t: G.frame }, o); f.x = o.cx - f.w / 2; f.y = o.by - f.h; f.baseY = f.y; f.originX = f.x; foeDraw(f); return f; }
function paint(root) {
  $$('canvas[data-mm]', root).forEach((c) => {
    const x = c.getContext('2d'), k = c.dataset.mm.split(':'), w = c.width, h = c.height; x.clearRect(0, 0, w, h); x.imageSmoothingEnabled = false;
    drawOn(x, () => {
      if (k[0] === 'foe' || k[0] === 'foes' || k[0] === 'look') {
        const d = k[0] === 'foe' ? designOf(nowB().foes[Number(k[1])]) : k[0] === 'foes' ? withPx(normFoe(byId('foes', k[1]))) : withPx(normFoe({ look: k[1] + ':' + k[2] })), n = Object.assign({}, d, { size: 1 }), q = foeDef(n), sp = n.stomp === 'spiky' ? 5 : 0; fit(x, w, h, Math.max(q.bw + (n.wings ? 16 : 6), 15), q.bh + 5 + sp, () => foeOn(n, { cx: 0, by: 0 }));
      } else if (k[0] === 'gift') { if (k[1] === 'candle') x.drawImage(SP.litCandle[0], w / 2 - 4, 6); else if (k[1] === 'p') { x.save(); x.translate(w / 2 - 9, 3); x.scale(1.4, 1.4); powerDraw(k[2], 0, 0); x.restore(); } else { x.save(); x.translate(w / 2 - 9, 3); x.scale(1.4, 1.4); drawPickup(k[1], 0, 1, 0); x.restore(); } }
      else if (k[0] === 'pows') { x.save(); x.translate(w / 2 - 15, 4); x.scale(2.3, 2.3); powerDraw(k[1], 0, 0); x.restore(); }
      else if (k[0] === 'pick') { x.save(); x.translate(w / 2 - 12, 5); x.scale(2, 2); if (k[1] === 'k') drawPickup(k[2], 0, 0, 0); else powDraw({ look: 'a:' + k[2], px: artPx('a:' + k[2]) || BLOB }, 0, 0); x.restore(); }
      else if (k[0] === 'art') { const a = byId('art', k[1]); if (a && artOk(a.px)) x.drawImage(artPic(a.px), Math.round(w / 2 - 18), 1, 36, 36); }
      else if (k[0] === 'far') { const e = farNow[Number(k[1])]; if (e) farPic(x, e, w, h); }
      else if (k[0] === 'item') BO.shotPic(x, BO.ITEMS.filter((q) => q[0] === k[1])[0][2], 3, 4, 10, 9);
    });
  });
}

/* ============================================================
   THE ENEMY MAKER, THE POWER-UP MAKER: it moves on one side, his choices are on the other
   ============================================================ */
let raf = 0, show = null, tab = 'look';
function stop() { cancelAnimationFrame(raf); show = null; }
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
const NAMES = ['Zap', 'Wobble', 'Gloop', 'Spike', 'Bonk', 'Fuzz', 'Pickles', 'Dizzy', 'Crumb', 'Bolt'];
function stageOf(html, tabs, ok, name) {   /* the two halves; ok: the button that uses it */
  const p = shell('<div class="mkl"><div class="mkname"><input id="mkName" maxlength="16" aria-label="Its name" value="' + escAttr(name) + '"><button type="button" class="bopt" id="mkDice" aria-label="Surprise me">🎲</button></div><canvas id="mkShow" width="216" height="' + (window.innerHeight > window.innerWidth ? 118 : 164) + '" aria-hidden="true"></canvas><p class="mksay" id="mkSay" role="status"></p>' +
    '<div class="mkgo"><button type="button" class="bopt go" id="mkPut">' + ok + '</button><button type="button" class="bopt" id="mkBin" aria-label="Throw it away">🗑</button><button type="button" class="bopt" id="mkOk">Done</button></div></div><div class="mkr"><div class="mktour" id="mkTour" hidden></div><div class="xtabs" id="mkTabs"></div><div class="xbody" id="mkBody"></div></div>', 'xmore mk');
  $('#mkName', p).addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') e.target.blur(); });
  $('#mkOk', p).addEventListener('click', () => { SFX.click(); done(); });
  if (G.builder.tour) $('#mkBin', p).hidden = true;
  G.builder.maker = true; return p;
}
const say = (h) => { const q = $('#mkSay'); if (q) q.innerHTML = h || ''; };
const tabBar = (tabs) => { $('#mkTabs').innerHTML = tabs.map((q) => '<button type="button" class="bopt' + (tab === q[0] ? ' on' : '') + '" data-mt="' + q[0] + '">' + q[1] + '</button>').join(''); };
/* the ones in his other levels: one tap brings a copy here, with its drawing */
const artOf = (b, look) => { if (typeof look !== 'string' || look[0] !== 'a') return ''; const a = (b.x && Array.isArray(b.x.art) ? b.x.art : []).filter((o) => 'a:' + o.id === look)[0]; return a && artOk(a.px) ? a.px : ''; };
function elsewhere(k) {   /* the same thing is shown once; two "Drawing 1" that look different are two things */
  const b = nowB(), all = (o) => (!o.x ? [] : k === 'boss' ? (o.x.boss ? [o.x.boss] : []) : Array.isArray(o.x[k]) ? o.x[k] : []), sig = (q, o) => (k === 'art' ? q.px : JSON.stringify([Object.assign((k === 'foes' ? normFoe : k === 'pows' ? normPow : BO.norm)(q), { id: 0, bot: 0, look: 0 }), artOf(o, q.look) || q.look]));
  const seen = new Set(all(b).map((q) => sig(q, b))), out = [];
  for (const o of (G.progress.builds || []).slice().sort((x, y) => (y.at || 0) - (x.at || 0))) if (o !== b) for (const q of all(o)) { if (!q || k === 'art' && (!artOk(q.px) || !/[^.]/.test(q.px))) continue; const n = sig(q, o); if (!seen.has(n) && out.length < 12) { seen.add(n); out.push({ k: k, q: q, b: o }); } }
  return out;
}
function bring(k, e, c) {
  if (k !== 'boss' && full(k)) return null; const q = JSON.parse(JSON.stringify(e.q));
  if (typeof q.look === 'string' && q.look[0] === 'a') { const a = (e.b.x.art || []).filter((o) => 'a:' + o.id === q.look)[0]; if (a && artOk(a.px)) { const same = list('art').filter((o) => o.px === a.px)[0]; if (same) q.look = 'a:' + same.id; else { if (full('art')) return null; const n = { id: fresh('art', 'a'), name: a.name, px: a.px }; put('art', n); q.look = 'a:' + n.id; } } }
  if (k === 'boss') { nowB().x.boss = BO.norm(Object.assign(q, { bot: null })); return 'boss'; }
  q.id = fresh(k, c); put(k, q); return q.id;
}

function foeMaker(id, first) {
  if (!id) { if (full('foes')) return; X.push(); const n = normFoe(first || { look: 'f:' + (FOE.snowman && X.met('snowman') ? 'snowman' : pickOne(X.metFoes())), name: pickOne(NAMES), size: 1, stomp: '', move: '' }); n.id = fresh('foes', 'e'); put('foes', n); X.commit(); id = n.id; tab = 'look'; }
  if (!byId('foes', id)) return; if (['look', 'moves', 'stomp'].indexOf(tab) < 0) tab = 'look'; G.builder.pick = null;
  const cur = () => normFoe(byId('foes', id)), p = stageOf('', null, 'Put it in my level', cur().name); open = { k: 'foemaker', id: id };
  const change = (f) => { X.push(); const o = cur(); f(o); const n = normFoe(o); n.id = id; swap('foes', n); X.commit(); X.tour(); };
  $('#mkName', p).addEventListener('change', (e) => { change((o) => { o.name = e.target.value; }); e.target.value = cur().name; });
  $('#mkDice', p).addEventListener('click', () => { SFX.gift(); change((o) => { o.look = Math.random() < 0.75 ? 'f:' + pickOne(X.metFoes()) : 'b:' + pickOne(BO.LOOKS); o.size = pickOne([0, 1, 1, 2, 3]); o.speed = pickOne([0, 1, 1, 2, 2]); o.move = pickOne(MOVE.slice(1))[0]; o.color = pickOne(BO.COLORS)[0]; o.wings = Math.random() < 0.25; o.item = pickOne(BO.ITEMS)[0]; o.stomp = pickOne(STOMP.slice(1))[0]; o.touch = Math.random() < 0.8 ? 'hurt' : pickOne(['push', 'nice']); }); fill(); say('Surprise! Tap 🎲 again, or change any part.'); });
  $('#mkPut', p).addEventListener('click', () => { SFX.click(); useFoe(id); });
  $('#mkBin', p).addEventListener('click', (e) => X.sure(e.currentTarget, () => { X.push(); const b = nowB(); b.x.foes = list('foes').filter((q) => q.id !== id); b.foes = b.foes.filter((f) => f[3] !== id); if (G.builder.foe === 'd:' + id) G.builder.foe = 'sock'; X.commit(); SFX.pop(); done(); }));
  function fill() {
    const d = cur(), body = $('#mkBody', p), y = fill.tab === tab ? body.scrollTop : 0; fill.tab = tab; $('#mkName', p).value = d.name; tabBar([['look', 'Look'], ['moves', 'Moves'], ['stomp', 'Stomp']]); let h = '', far = [];
    if (tab === 'look') {
      far = elsewhere('foes'); const art = list('art'), who = X.metFoes().map((k) => ['f:' + k, escAttr(X.foeName(k))]).concat(BO.LOOKS.map((k) => ['b:' + k, escAttr(BO.lookName('b:' + k))]));
      h = row('Size', 'size', VALUES.size, d.size) + colors(d.color) + row('Wings', 'wings', VALUES.wings, d.wings) + '<h4>My drawings</h4><div class="xgrid mksm">' + art.map((a) => '<button type="button" class="xcard' + (d.look === 'a:' + a.id ? ' on' : '') + '" data-look="a:' + a.id + '">' + picTag('art:' + a.id, 38, 38) + '<b>' + escAttr(clean(a.name, 16)) + '</b></button>').join('') + '<button type="button" class="xcard mnew" data-draw="1"><span class="mplus">✏️</span><b>Draw it</b></button></div>' +
        (far.length ? '<h4>From my other levels</h4><div class="xgrid mksm">' + farCards(far) + '</div>' : '') +
        '<h4>Who is it?</h4><div class="xgrid">' + who.map((q) => '<button type="button" class="xcard' + (d.look === q[0] ? ' on' : '') + '" data-look="' + q[0] + '">' + picTag('look:' + q[0], 44, 38) + '<b>' + q[1] + '</b></button>').join('') + '</div>';
    } else if (tab === 'moves') {
      const m = d.look[0] === 'f' ? MOVE : MOVE.slice(1); h = cards('move', m.map((q) => [q[0], q[1]]), d.move) + '<div class="mgap"></div>' + row('Speed', 'speed', VALUES.speed, d.speed) + (d.move === 'throw' ? itemRow(d) : '');
    } else { const m = d.look[0] === 'f' ? STOMP : STOMP.slice(1), t = d.look[0] === 'f' ? TOUCH : TOUCH.slice(1); h = '<h4>When Kinan stomps it</h4>' + cards('stomp', m.map((q) => [q[0], q[1]]), d.stomp) + '<h4>When it bumps into Kinan</h4>' + cards('touch', t.map((q) => [q[0], q[1]]), d.touch); }
    body.innerHTML = h; body.scrollTop = y; paint(body); tourPaint();
    on(p, '[data-mt]', (x) => { SFX.click(); tab = x.dataset.mt; if (show) show.t = 0; fill(); });
    on(body, '[data-k]', (x) => {
      const k = x.dataset.k, i = Number(x.dataset.v), off = d.look[0] === 'f' ? 0 : 1; SFX.click(); let v = valueOf(k, i);
      if (k === 'move' || k === 'stomp' || k === 'touch') v = VALUES[k][i + off][0];
      change((o) => { o[k] = v; }); const inf = k === 'move' ? MOVE : k === 'stomp' ? STOMP : null; say(inf ? inf[i + off][2] : k === 'wings' && v ? 'It flaps along. The first stomp takes the wings off.' : ''); if (show) show.t = 0; fill();
    });
    on(body, '[data-look]', (x) => { SFX.pop(); change((o) => { o.look = x.dataset.look; }); fill(); });
    on(body, '[data-draw]', () => { SFX.click(); painter(null, { for: 'foe', id: id, from: d.look[0] === 'a' ? null : d }); });
    on(body, '[data-far]', (x) => { X.push(); const n = bring('foes', far[Number(x.dataset.far)], 'e'); X.commit(); if (n) { SFX.pop(); foeMaker(n); } });
  }
  fill(); X.tour(); show = { t: 0, f: () => withPx(cur()), draw: foeShow }; cancelAnimationFrame(raf); raf = requestAnimationFrame(run1);
}
function useFoe(id) { const B = G.builder; B.foe = 'd:' + id; B.recent = ['d:' + id].concat(B.recent.filter((q) => q !== 'd:' + id)).slice(0, 6); B.tool = 'foe'; done(); toast('Tap where <b>' + escAttr(normFoe(byId('foes', id)).name) + '</b> goes!', 1800); }

function usePow(id) { const B = G.builder; B.giftIn = 'p:' + id; B.tool = 'gift'; done(); toast('Tap where the 🎁 gift block goes. <b>' + escAttr(normPow(byId('pows', id)).name) + '</b> is inside!', 2200); }
function powMaker(id, giftIdx) {
  const b = nowB();
  if (!id) { if (full('pows')) return; X.push(); const lk = G.builder.tour ? 'cake' : pickOne(['cake', 'star', 'lolly', 'balloon']), n = normPow({ name: 'Magic ' + PICK_NAMES[lk].toLowerCase(), look: 'k:' + lk, does: ['float'], time: 1 }); n.id = fresh('pows', 'p'); put('pows', n); if (giftIdx != null) b.gifts[giftIdx] = 'p:' + n.id; X.commit(); id = n.id; tab = 'does'; }
  if (!byId('pows', id)) return; if (['does', 'catch', 'plook'].indexOf(tab) < 0) tab = 'does'; G.builder.pick = null;
  const cur = () => normPow(byId('pows', id)), p = stageOf('', null, giftIdx != null ? 'It is in the gift!' : 'Put it in a gift block', cur().name); open = { k: 'powmaker', id: id };
  const change = (f) => { X.push(); const o = cur(); f(o); const n = normPow(o); n.id = id; swap('pows', n); X.commit(); X.tour(); };
  $('#mkName', p).addEventListener('change', (e) => { change((o) => { o.name = e.target.value; }); e.target.value = cur().name; });
  $('#mkDice', p).addEventListener('click', () => { SFX.gift(); change((o) => { const m = DOES.map((q) => q[0]).sort(() => Math.random() - 0.5); o.does = m.slice(0, pickOne([1, 1, 2])); o.time = pickOne([0, 1, 1, 2, 3]); o.catch = pickOne(CATCH)[0]; o.look = 'k:' + pickOne(PICKS); }); fill(); say('Surprise! Tap 🎲 again, or change any part.'); });
  $('#mkPut', p).addEventListener('click', () => { SFX.click(); if (giftIdx != null) done(); else usePow(id); });
  $('#mkBin', p).addEventListener('click', (e) => X.sure(e.currentTarget, () => { X.push(); b.x.pows = list('pows').filter((q) => q.id !== id); for (const k in b.gifts) if (b.gifts[k] === 'p:' + id) b.gifts[k] = 'candle'; if (G.builder.giftIn === 'p:' + id) G.builder.giftIn = null; X.commit(); SFX.pop(); done(); }));
  function fill() {
    const d = cur(), body = $('#mkBody', p), y = fill.tab === tab ? body.scrollTop : 0, art = list('art'), far = elsewhere('pows'); fill.tab = tab; $('#mkName', p).value = d.name; tabBar([['does', 'What it does'], ['catch', 'The catch'], ['plook', 'Look']]); let h = '';
    if (tab === 'does') h = '<p class="tiny mlead">Pick one or two.</p>' + cards('does', DOES.map((q) => [q[0], q[1]]), d.does) + '<div class="mgap"></div>' + row('How long', 'time', VALUES.time, d.time) + (far.length ? '<h4>From my other levels</h4><div class="xgrid mksm">' + farCards(far) + '</div>' : '');
    else if (tab === 'catch') h = '<p class="tiny mlead">Too good? Give it a catch.</p>' + cards('catch', CATCH.map((q) => [q[0], q[1]]), d.catch);
    else h = '<h4>My drawings</h4><div class="xgrid mksm">' + art.map((a) => '<button type="button" class="xcard' + (d.look === 'a:' + a.id ? ' on' : '') + '" data-look="a:' + a.id + '">' + picTag('art:' + a.id, 38, 38) + '<b>' + escAttr(clean(a.name, 16)) + '</b></button>').join('') + '<button type="button" class="xcard mnew" data-draw="1"><span class="mplus">✏️</span><b>Draw it</b></button></div><h4>Or one of these</h4><div class="xgrid mksm">' + PICKS.map((k) => '<button type="button" class="xcard' + (d.look === 'k:' + k ? ' on' : '') + '" data-look="k:' + k + '">' + picTag('pick:k:' + k, 38, 36) + '<b>' + PICK_NAMES[k] + '</b></button>').join('') + '</div>';
    body.innerHTML = h; body.scrollTop = y; paint(body); tourPaint();
    on(p, '[data-mt]', (x) => { SFX.click(); tab = x.dataset.mt; fill(); });
    on(body, '[data-k]', (x) => {
      const k = x.dataset.k, i = Number(x.dataset.v);
      if (k === 'does') { const v = DOES[i], n = d.does.indexOf(v[0]); if (n >= 0 && d.does.length < 2) { SFX.pop(); say('It has to do something. Pick another one first.'); return; } SFX.click(); change((o) => { if (n >= 0) o.does.splice(n, 1); else { o.does.push(v[0]); if (o.does.length > 2) o.does.shift(); } }); say(n < 0 ? v[2] : ''); }
      else { SFX.click(); change((o) => { o[k] = VALUES[k][i][0]; }); say(k === 'catch' ? CATCH[i][2] : ''); }
      if (show) show.t = 0; fill();
    });
    on(body, '[data-look]', (x) => { SFX.pop(); change((o) => { o.look = x.dataset.look; }); fill(); });
    on(body, '[data-draw]', () => { SFX.click(); painter(null, { for: 'pow', id: id, gift: giftIdx }); });
    on(body, '[data-far]', (x) => { X.push(); const n = bring('pows', far[Number(x.dataset.far)], 'p'); X.commit(); if (n) { SFX.pop(); powMaker(n, giftIdx); } });
  }
  fill(); X.tour(); show = { t: 0, f: () => withPx(cur()), draw: powShow }; cancelAnimationFrame(raf); raf = requestAnimationFrame(run1);
}

/* ---- the moving pictures ---- */
function run1() {
  const c = $('#mkShow'); if (!show || !c || !G.builder) { show = null; return; } raf = requestAnimationFrame(run1); if (document.hidden || (run1.n = (run1.n || 0) + 1) % 2) return;
  show.t += 2; const x = c.getContext('2d'), z = c.height < 130 ? 1.42 : 2, w = c.width / z, h = c.height / z, gy = h - 10, th = G.L && G.L.th, sky = th && th.sky ? th.sky : ['#2b3a78', '#5a6bb0'], g = x.createLinearGradient(0, 0, 0, gy); g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1] || sky[0]);
  x.setTransform(z, 0, 0, z, 0, 0); x.imageSmoothingEnabled = false; x.globalAlpha = 1; x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = th && th.ground ? th.ground : '#7a4a2e'; x.fillRect(0, gy, w, 10); x.fillStyle = th && th.top ? th.top : '#c98f52'; x.fillRect(0, gy, w, 2);
  drawOn(x, () => show.draw(x, show.f(), show.t, w, gy));
}
const kid = (x, img, px, by, face) => { x.save(); x.translate(Math.round(px), Math.round(by)); if (face < 0) x.scale(-1, 1); x.drawImage(img, -Math.round(img.width / 2), -img.height); x.restore(); };
const word = (x, s, a, b, c) => { x.font = 'bold 8px "Pixelify Sans",monospace'; x.textAlign = 'center'; x.fillStyle = '#1b1220'; x.fillText(s, a + 0.7, b + 0.7); x.fillStyle = c; x.fillText(s, a, b); x.textAlign = 'left'; };
function foeShow(x, d, t, w, gy) {
  const q = foeDef(d), k = SCALE[d.size], hgt = q.bh * k, v = PACE[d.speed], own = d.look[0] === 'f' ? (FOE[d.look.slice(2)].beh) : '', mv = d.move || { walker: 'walk', hopper: 'hop', flyer: 'fly', thrower: 'throw', charger: 'charge', peeker: 'hide' }[own];
  const tri = (n) => { const u = (n % 2 + 2) % 2; return u < 1 ? u : 2 - u; }, u = t * v / 130, o = { cx: 78, by: gy, t: t, vx: 0.6 };
  if (tab === 'stomp') {   /* Kinan jumps on it, again and again */
    const c = t % 190, hit = 46, ty = gy - hgt, kx = c < hit ? 18 + (o.cx - 18) * c / hit : o.cx, ky = c < hit ? gy - Math.sin(Math.min(1, c / hit) * 2.3) * (hgt + 22) : 0, dt = c - hit; let y = c < hit ? Math.max(ky < gy ? Math.min(ky, gy) : gy, 0) : 0, sx = kx, img = SP.kJump;
    o.vx = 0; if (c < hit) { const z = c / hit; y = gy + (ty - gy) * z - Math.sin(z * Math.PI) * 26; } else { const up = d.stomp === 'bounce' ? 46 : 20, z = Math.min(1, dt / 40); sx = o.cx - 46 * z; y = ty + (gy - ty) * z - Math.sin(z * Math.PI) * up; if (z >= 1) img = SP.kStand; }
    const s = d.stomp || (q.split ? 'split' : q.tough ? 'bounce' : 'gone');
    if (dt >= 0) {
      if (d.wings && s !== 'spiky') { o.wings = false; word(x, 'NO MORE WINGS!', o.cx - 12, ty - 14, '#c9e4ff'); }
      else if (s === 'gone' || s === 'prize') { o.alive = dt < 2; o.dead = Math.min(14, dt / 2); if (s === 'prize') for (let i = 0; i < 5; i++) { const z = Math.min(1, dt / 30); x.drawImage(SP.litCandle[0], Math.round(o.cx - 4 + (i - 2) * 11 * z), Math.round(gy - 12 - Math.sin(z * Math.PI) * 26)); } else if (dt < 40) word(x, 'BONK', o.cx, ty - 8, '#f6c445'); }
      else if (s === 'split') { if (dt > 1) { const n = Object.assign({}, d, { size: 0, wings: false }); for (const e of [-1, 1]) foeOn(n, { cx: o.cx + e * Math.min(24, 5 + dt / 3), by: gy, face: e, t: t, vx: 1 }); o.skip = 1; } }
      else if (s === 'angry') { o.mad = 1; o.cx += Math.sin(t / 3) * 12; if (dt < 50) word(x, 'GRRR!', 78, ty - 9, '#ff6b4a'); }
      else if (s === 'three') { o.hurtT = dt < 8 ? 4 : 0; word(x, '2 MORE!', o.cx, ty - 9, '#f6c445'); }
      else if (s === 'bounce') { if (dt < 50) word(x, 'BOING!', o.cx, ty - 9, '#6fc8ff'); }
      else if (s === 'spiky') { if (dt < 60) word(x, 'OUCH!', sx, y - 20, '#ff6b6b'); if (dt < 60 && dt % 8 < 4) img = null; }
    }
    if (!o.skip) foeOn(d, o); if (img) kid(x, img, sx, y, 1); return;
  }
  if (mv === 'walk') { o.cx = 38 + tri(u) * 48; o.face = u % 2 < 1 ? 1 : -1; } else if (mv === 'hop') { o.cx = 38 + tri(u / 1.4) * 48; o.face = u / 1.4 % 2 < 1 ? 1 : -1; const h = t % 62; o.by = gy - (h < 34 ? Math.sin(h / 34 * Math.PI) * 22 : 0); }
  else if (mv === 'fly') { o.cx = 40 + tri(u) * 42; o.face = u % 2 < 1 ? 1 : -1; o.by = gy - 24 + Math.sin(t / 22) * 9; o.onGround = false; } else if (mv === 'follow') { const c = tri(t / 170); o.cx = 34 + c * 48; o.face = t / 170 % 2 < 1 ? 1 : -1; kid(x, SP.kStand, o.cx + o.face * (20 + hgt / 2), gy, o.face); }
  else if (mv === 'charge') { const c = t % 190; o.face = -1; o.cx = c < 60 ? 84 : c < 60 + 40 / v ? 84 - (c - 60) * 1.3 * v : 32 + Math.min(52, (c - 60 - 40 / v) * 0.6); if (c > 28 && c < 60) word(x, '!', o.cx, gy - hgt - 6, '#ff6b6b'); }
  else if (mv === 'throw') { const c = t % Math.round(150 / Math.max(0.7, v * 0.8)); o.cx = 82; o.vx = 0; if (c > 34 && c < 60) o.tele = 9; if (c >= 60) { const z = (c - 60) / 44; if (z < 1) BO.shotPic(x, d.item ? q.throwType : 'paper', 74 - z * 62, gy - hgt - Math.sin(z * Math.PI) * 26 + z * (hgt - 8) - 4, 10, 9, t); } }
  else if (mv === 'hide') { o.hidden = t % 110 < 46; o.vx = 0; if (o.hidden) { x.fillStyle = '#1b1220'; x.beginPath(); x.ellipse(78, gy, 9, 2.5, 0, 0, 6.284); x.fill(); } } else o.vx = 0;
  if (d.wings && mv !== 'fly') { const h = t % 50; o.by = gy - (h < 44 ? Math.sin(h / 44 * Math.PI) * 18 : 0); }
  if (mv !== 'follow') kid(x, SP.kStand, 14, gy, 1); if (!o.hidden) foeOn(d, o);
}
function powShow(x, d, t, w, gy) {
  const c = t % 260, has1 = (k) => d.does.indexOf(k) >= 0, C = d.catch;
  if (c < 50) { kid(x, c < 38 ? SP.kStand : SP.kJump, 20 + c * 0.6, gy - (c > 30 ? 8 : 0), 1); x.save(); x.translate(52, gy - 32 + Math.sin(t / 9) * 2); x.scale(1.6, 1.6); powDraw(d, 0, 0); x.restore(); return; }
  const n = c - 50, len = 105, z = (n % len) / len, back = C === 'flip', high = has1('high') ? 46 : C === 'low' ? 13 : 28, floaty = has1('float'), sp = (has1('fast') ? 1.5 : 1) * (C === 'slow' ? 0.5 : 1);
  const u = floaty ? (z < 0.25 ? z / 0.25 * 0.5 : 0.5 + (z - 0.25) / 0.75 * 0.5) : Math.min(1, z * 1.5); let hgt = Math.sin(u * Math.PI) * high; if (has1('twice') && z > 0.3 && z < 0.66) hgt += Math.sin((z - 0.3) / 0.36 * Math.PI) * 18;
  const dir = back ? -1 : 1, span = 74 * Math.min(1, sp), px = 54 + dir * (-span / 2 + span * (z * sp % 1)) + (C === 'slip' ? Math.sin(n / 9) * 5 : 0), y = gy - hgt;
  if (has1('star')) { x.globalAlpha = 0.6; x.fillStyle = ['#f6c445', '#ff6fae', '#6fc8ff'][Math.floor(t / 6) % 3]; x.beginPath(); x.arc(px, y - 8, 13, 0, 6.284); x.fill(); x.globalAlpha = 1; }
  if (has1('fast')) { x.fillStyle = '#f6c445'; for (let i = 1; i < 4; i++) x.fillRect(px - dir * (8 + i * 6), y - 4 * i, 5, 1); }
  kid(x, hgt > 2 ? SP.kJump : Math.floor(t / 8) % 2 ? SP.kWalk : SP.kStand, px, y, dir);
  if (has1('shield')) { x.strokeStyle = 'rgba(143,224,255,.9)'; x.lineWidth = 1.5; x.beginPath(); x.ellipse(px, y - 8, 12, 13, 0, 0, 6.284); x.stroke(); }
  if (has1('orbit')) for (let i = 0; i < 4; i++) { const a = t / 11 + i * 1.571; x.fillStyle = ['#e8364b', '#f6c445', '#6fc8ff', '#ff6fae'][i]; x.beginPath(); x.arc(px + Math.cos(a) * 18, y - 8 + Math.sin(a) * 13, 3, 0, 6.284); x.fill(); }
  if (has1('shoot')) for (let i = 0; i < 3; i++) { x.fillStyle = ['#ff6fae', '#f6c445', '#6fc8ff'][i]; x.fillRect(px + dir * (10 + (t * 2.4 + i * 14) % 46), y - 9 + i, 4, 4); }
  if (has1('magnet')) for (let i = 0; i < 3; i++) { const m = (t / 40 + i / 3) % 1; x.drawImage(SP.litCandle[0], Math.round(px + (1 - m) * [44, -40, 30][i] - 4), Math.round(y - 10 - (1 - m) * [20, 26, 40][i])); }
  if (has1('slow')) { x.fillStyle = '#fff'; x.beginPath(); x.arc(w - 13, 13, 8, 0, 6.284); x.fill(); x.strokeStyle = '#e8364b'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(w - 13, 13); x.lineTo(w - 13 + Math.sin(t / 30) * 6, 13 - Math.cos(t / 30) * 6); x.stroke(); }
  if (C) word(x, C === 'flip' ? 'HUH?' : C === 'slip' ? 'WHOOPS!' : C === 'slow' ? 'SO SLOW...' : 'ONLY THIS HIGH?', w - 34, gy + 8, '#ff9fd0');
}

/* ============================================================
   ✏️ THE PIXEL PAINT: 16 by 16. One finger paints; the mirror paints both halves at once
   ============================================================ */
const BLOB = (() => { let s = ''; for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.hypot(x - 7.5, (y - 8.5) * 1.02); s += y > 1 && d < 7 ? (y < 6 && x < 7 && d < 5.4 ? '7' : '8') : '.'; } return s; })();
function painter(id, o) {   /* o: what it is for (an enemy or a power-up in the making), and a picture to begin with */
  o = o || {}; stop();
  if (!id) { if (full('art')) return; X.push(); const n = { id: fresh('art', 'a'), name: 'Drawing ' + (list('art').length + 1), px: o.from ? fromLook(o.from) : o.px || '.'.repeat(256) }; put('art', n); X.commit(); id = n.id; }
  if (!byId('art', id)) return; open = { k: 'paint', id: id }; G.builder.pick = null; G.builder.maker = true;
  let px = (artOk(byId('art', id).px) ? byId('art', id).px : '.'.repeat(256)).split(''), ink = painter.ink == null ? 4 : painter.ink, tool = 'pen', mirror = !!painter.mirror, past = [];
  const p = shell('<div class="pxl"><canvas id="pxPad" width="256" height="256" aria-label="Paint here"></canvas></div><div class="mkr"><div class="mktour" id="mkTour" hidden></div><div class="mkname"><input id="mkName" maxlength="16" aria-label="The name of your drawing" value="' + escAttr(byId('art', id).name) + '"><button type="button" class="bopt go" id="mkOk">' + (o.for ? 'Use it' : 'Done') + '</button></div><div class="pxbar" id="pxBar"></div><div class="pxink" id="pxInk"></div><p class="mksay" id="mkSay" role="status"></p><div class="mkgo" id="pxGo"></div></div>', 'xmore mk pxp');
  const pad = $('#pxPad', p), x = pad.getContext('2d');
  const store = () => { swap('art', { id: id, name: clean($('#mkName', p).value, 16).trim() || 'Drawing', px: px.join('') }); X.commit(); BO.forget(); X.tour(); };
  const draw = () => { for (let k = 0; k < 256; k++) { const a = k % 16, b = k >> 4; x.fillStyle = px[k] === '.' ? ((a + b) % 2 ? '#23264d' : '#2b2f5c') : INK[parseInt(px[k], 16)]; x.fillRect(a * 16, b * 16, 16, 16); } x.fillStyle = 'rgba(255,255,255,.07)'; for (let k = 1; k < 16; k++) { x.fillRect(k * 16, 0, 1, 256); x.fillRect(0, k * 16, 256, 1); } if (mirror) { x.fillStyle = '#f6c445'; x.fillRect(127, 0, 2, 256); } const S = X.touring() && X.step(); if (S && S.cells) { x.strokeStyle = '#f6c445'; x.lineWidth = 3; for (const q of S.cells) x.strokeRect(q[0] * 16 + 1, q[1] * 16 + 1, 16 * q[2] - 2, 16 * q[3] - 2); } };
  const bar = () => {
    $('#pxBar', p).innerHTML = [['pen', '✏️ Pen'], ['fill', '🪣 Fill'], ['rub', '🧽 Rub out']].map((q) => chip(tool === q[0], 'data-pt="' + q[0] + '"', q[1])).join('') + chip(mirror, 'data-pm="1"', '🦋 Mirror') + '<button type="button" class="bopt" id="pxUndo" aria-label="Undo"' + (past.length ? '' : ' disabled') + '>↩</button>';
    $('#pxInk', p).innerHTML = INK.map((c, k) => '<button type="button" class="mkcol' + (ink === k && tool !== 'rub' ? ' on' : '') + '" data-ink="' + k + '" aria-label="' + INK_NAMES[k] + '" title="' + INK_NAMES[k] + '" style="background:' + c + '"></button>').join('');
    $('#pxGo', p).innerHTML = (X.touring() ? '' : '<button type="button" class="bopt" id="pxFrom">Start from a picture</button>' + (o.for ? '' : (X.open('foemaker') ? '<button type="button" class="bopt" id="pxFoe">👾 Make it an enemy</button>' : '') + (X.open('powmaker') ? '<button type="button" class="bopt" id="pxPow">✨ Make it a power-up</button>' : '')) + '<button type="button" class="bopt" id="pxBin" aria-label="Throw it away">🗑</button>');
    if (X.touring() && !o.for) $('#pxGo', p).innerHTML = '<button type="button" class="bopt" id="pxFoe">👾 Make it an enemy</button>';
    on(p, '[data-pt]', (q) => { SFX.click(); tool = q.dataset.pt; bar(); }); on(p, '[data-pm]', () => { SFX.click(); mirror = painter.mirror = !mirror; bar(); draw(); }); on(p, '[data-ink]', (q) => { SFX.click(); ink = painter.ink = Number(q.dataset.ink); if (tool === 'rub') tool = 'pen'; bar(); X.tour(); });
    on(p, '#pxUndo', () => { px = past.pop(); SFX.pop(); store(); bar(); draw(); });
    on(p, '#pxFrom', () => { SFX.click(); fromList(); });
    on(p, '#pxFoe', () => { SFX.click(); store(); foeMaker(null, { look: 'a:' + id, name: byId('art', id).name, move: 'walk' }); });
    on(p, '#pxPow', () => { SFX.click(); store(); X.push(); const n = normPow({ look: 'a:' + id, name: byId('art', id).name }); if (full('pows')) return; n.id = fresh('pows', 'p'); put('pows', n); X.commit(); tab = 'does'; powMaker(n.id); });
    on(p, '#pxBin', (q) => X.sure(q, () => { X.push(); const b = nowB(), l = 'a:' + id; b.x.art = list('art').filter((a) => a.id !== id); for (const k of ['foes', 'pows']) if (b.x[k]) b.x[k] = b.x[k].map((a) => (a.look === l ? Object.assign({}, a, { look: k === 'foes' ? 'f:sock' : 'k:cake' }) : a)); if (b.x.boss && b.x.boss.look === l) b.x.boss = Object.assign({}, b.x.boss, { look: 'b:mom' }); X.commit(); SFX.pop(); done(); }));
    tourPaint();
  };
  const fromList = () => {
    const box = $('#pxGo', p), who = X.metFoes().slice(0, 200); const q = document.createElement('div'); q.className = 'pxfrom'; q.innerHTML = '<div class="mkhead"><h3>Start from</h3><button type="button" class="bopt" id="pxNo">Back</button></div><div class="xbody"><div class="xgrid mksm">' + who.map((k) => '<button type="button" class="xcard" data-from="' + k + '">' + picTag('look:f:' + k, 40, 34) + '<b>' + escAttr(X.foeName(k)) + '</b></button>').join('') + '</div></div>'; p.appendChild(q); paint(q);
    on(q, '#pxNo', () => { SFX.click(); q.remove(); }); on(q, '[data-from]', (e) => { SFX.pop(); past.push(px.slice()); px = fromLook(normFoe({ look: 'f:' + e.dataset.from })).split(''); store(); q.remove(); bar(); draw(); say('Now change it any way you like.'); });
  };
  const at = (e) => { const r = pad.getBoundingClientRect(); return [Math.floor((e.clientX - r.left) / r.width * 16), Math.floor((e.clientY - r.top) / r.height * 16)]; };
  const dot = (a, b) => { if (a < 0 || a > 15 || b < 0 || b > 15) return; const v = tool === 'rub' ? '.' : ink.toString(16); px[b * 16 + a] = v; if (mirror) px[b * 16 + 15 - a] = v; };
  const flood = (a, b) => { const from = px[b * 16 + a], v = ink.toString(16); if (from === v) return; const todo = [b * 16 + a]; while (todo.length) { const k = todo.pop(); if (px[k] !== from) continue; px[k] = v; const c = k % 16; if (c) todo.push(k - 1); if (c < 15) todo.push(k + 1); if (k > 15) todo.push(k - 16); if (k < 240) todo.push(k + 16); } };
  let from = null;
  pad.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); try { pad.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ } const q = at(e); past.push(px.slice()); if (past.length > 40) past.shift(); if (tool === 'fill') { flood(q[0], q[1]); if (mirror) flood(15 - q[0], q[1]); from = null; draw(); store(); bar(); return; } from = q; dot(q[0], q[1]); draw(); });
  pad.addEventListener('pointermove', (e) => { if (!from) return; e.preventDefault(); const q = at(e), n = Math.max(Math.abs(q[0] - from[0]), Math.abs(q[1] - from[1])); for (let k = 1; k <= n; k++) dot(Math.round(from[0] + (q[0] - from[0]) * k / n), Math.round(from[1] + (q[1] - from[1]) * k / n)); if (n) { from = q; draw(); } });
  const up = () => { if (!from) return; from = null; store(); bar(); }; pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up);
  $('#mkName', p).addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') e.target.blur(); }); $('#mkName', p).addEventListener('change', store);
  $('#mkOk', p).addEventListener('click', () => {
    SFX.click(); store(); if (o.for === 'foe') { const f = byId('foes', o.id); swap('foes', Object.assign(normFoe(Object.assign({}, f, { look: 'a:' + id })), { id: o.id })); X.commit(); foeMaker(o.id); } else if (o.for === 'pow') { const f = byId('pows', o.id); swap('pows', Object.assign(normPow(Object.assign({}, f, { look: 'a:' + id })), { id: o.id })); X.commit(); tab = 'plook'; powMaker(o.id, o.gift); } else if (o.for === 'boss') { nowB().x.boss.look = 'a:' + id; X.commit(); BO.maker('look'); } else done();
  });
  bar(); draw(); painter.redraw = draw; X.tour();
}
/* a story enemy's picture as a drawing: every pixel takes the nearest of the sixteen colours */
const RGB = INK.map((c) => [1, 3, 5].map((k) => parseInt(c.slice(k, k + 2), 16)));
function fromLook(d) {
  const big = canv(64, 64), y = big.getContext('2d'), n = normFoe(Object.assign({}, d, { size: 1, wings: false, stomp: d.look[0] === 'f' ? '' : 'gone' })), c = canv(16, 16), x = c.getContext('2d', { willReadFrequently: true });
  drawOn(y, () => foeOn(n, { cx: 32, by: 48, onGround: false }));
  const q = y.getImageData(0, 0, 64, 64).data; let x0 = 64, x1 = 0, y0 = 64, y1 = 0; for (let k = 0; k < 4096; k++) if (q[k * 4 + 3] > 120) { const a = k % 64, b = k >> 6; x0 = Math.min(x0, a); x1 = Math.max(x1, a + 1); y0 = Math.min(y0, b); y1 = Math.max(y1, b + 1); }   /* all of it, hat and ears too */
  const w = Math.max(1, x1 - x0), h = Math.max(1, y1 - y0), s = Math.min(1, 16 / w, 16 / h), W1 = Math.max(1, Math.round(w * s)), H1 = Math.max(1, Math.round(h * s)); x.imageSmoothingEnabled = false; x.drawImage(big, x0, y0, w, h, Math.floor((16 - W1) / 2), 16 - H1, W1, H1);
  const p = x.getImageData(0, 0, 16, 16).data; let out = '';
  for (let k = 0; k < 256; k++) { if (p[k * 4 + 3] < 120) { out += '.'; continue; } let b = 0, m = 1e9; RGB.forEach((r, i) => { const e = Math.pow(r[0] - p[k * 4], 2) + Math.pow(r[1] - p[k * 4 + 1], 2) * 1.4 + Math.pow(r[2] - p[k * 4 + 2], 2); if (e < m) { m = e; b = i; } }); out += b.toString(16); }
  return out;
}

/* ============================================================
   THE LESSONS
   ============================================================ */
function tourPaint() {
  const p = $('#bPanel'), q = $('#mkTour', p); if (!q) return; const S = X.touring() ? X.step() : null; q.hidden = !S; $$('.hl', p).forEach((x) => { if (S) x.classList.remove('hl'); }); if (!S) return;
  q.innerHTML = '🎓 ' + S.say; if (S.in) for (const sel of S.in(tab)) { const n = $(sel, p); if (n) { n.classList.add('hl'); if (n.scrollIntoView) n.scrollIntoView({ block: 'nearest' }); break; } }
}
const F0 = (k) => nowB().foes[k], size0 = () => { const f = F0(0); return f && f[3] ? designOf(f) : null; }, at = (sel, t) => (k) => (!t || k === t ? [sel] : ['[data-mt="' + t + '"]']);
const FACE = (() => { const s = BLOB.split(''); return s.join(''); })();
const inked = (cells) => { const a = list('art')[0]; return !!a && cells.every((c) => { for (let y = c[1]; y < c[1] + c[3]; y++) for (let x = c[0]; x < c[0] + c[2]; x++) if (a.px[y * 16 + x] !== BLOB[y * 16 + x]) return true; return false; }); };
const EYES = [[4, 6, 2, 2], [10, 6, 2, 2]];
const LESSONS = {
  point: { tool: 'point', name: 'Tap to change', power: true, help: 'In Power view, tap anything in your level and its card opens. Drag a thing to move it.', cam: 7, lay: (F) => { F(20, 0, 21, 7, 1); }, things: () => ({ foes: [[20, 10, 'snowman', { look: 'f:snowman', size: 3, speed: 0, name: 'Big Bob', move: 'stand', stomp: 'bounce' }]] }), steps: [
    { say: 'Help! Big Bob blocks the way. <b>Tap him</b>.', mark: [19, 8, 21, 10], done: () => !!open && open.k === 'foe' }, { say: 'This is his card. Make him <b>Tiny</b>!', in: at('[data-k=size][data-v="0"]'), done: () => size0() && size0().size === 0 }], last: 'So small! Press <b>Done</b>, then <b>▶ Play</b>.', lastIn: at('#cdOk'), tip: 'Hop over Tiny Bob!' },
  place: { tool: 'point', name: 'World', power: true, help: 'The World button changes how a whole level works: gravity, bounce, ice, wind, light and weather.', cam: 9, lay: (F) => { F(15, 11, 27, 14, 0); }, steps: [
    { say: 'Much too far to jump! Press <b>🌍 World</b>.', hl: '#pwWorld', done: () => !!open && open.k === 'world' }, { say: 'Take this level to the <b>Moon</b>.', in: at('[data-k=grav][data-v="0"]'), done: () => normPlace(nowB().x.place).grav === 0 }], last: 'Press <b>Done</b>, then <b>▶ Play</b>. One small step...', lastIn: at('#cdOk'), tip: 'Run and hold JUMP. You are on the Moon!' },
  foemaker: { tool: 'foemaker', name: 'Enemy maker', help: 'Make your own enemy: its look, its size, how it moves, and what happens when you stomp it. Then put it in your level as often as you like.', things: () => ({ foes: [] }), begin: () => { tab = 'look'; foeMaker(null, { look: 'f:snowman', name: 'Snowy' }); }, steps: [
    { say: 'This is Snowy. Make it <b>Tiny</b>.', in: at('[data-k=size][data-v="0"]', 'look'), done: () => list('foes')[0] && list('foes')[0].size === 0 }, { say: 'Now make it <b>throw</b>.', in: at('[data-k=move][data-v="6"]', 'moves'), done: () => list('foes')[0].move === 'throw' },
    { say: 'Snowballs? No. <b>Cake!</b>', in: at('[data-k=item][data-v="1"]', 'moves'), done: () => list('foes')[0].item === 'cake' }, { say: 'Ha! Now <b>put it in your level</b>.', in: at('#mkPut'), done: () => !open && G.builder.tool === 'foe' }, { say: '<b>Tap here</b> to put Snowy down.', mark: [22, 10, 22, 10], done: () => nowB().foes.length > 0 }], tip: 'Dodge the cake, then stomp Snowy!' },
  powmaker: { tool: 'powmaker', name: 'Power-up maker', help: 'Pick what your power-up does, how long it lasts and one catch. It goes inside a gift block.', cam: 7, lay: (F) => { F(20, 11, 28, 14, 0); }, goal: [36, 10], begin: () => { tab = 'does'; powMaker(); }, steps: [
    { say: 'A magic snack! Let it make you <b>jump high</b> too.', in: at('[data-k=does][data-v="1"]', 'does'), done: () => list('pows')[0] && list('pows')[0].does.indexOf('high') >= 0 }, { say: 'Every good snack has a catch. Pick <b>Slow feet</b>.', in: at('[data-k=catch][data-v="1"]', 'catch'), done: () => list('pows')[0].catch === 'slow' },
    { say: 'Now put it in a <b>gift block</b>.', in: at('#mkPut'), done: () => !open && G.builder.tool === 'gift' }, { say: '<b>Tap here</b>, over Kinan\'s head.', mark: [12, 7, 12, 7], done: () => Object.keys(nowB().gifts).some((k) => nowB().gifts[k].slice(0, 2) === 'p:') }], tip: 'Bump the gift, eat the snack, then float over the hole!' },
  paint: { tool: 'paint', name: 'Pixel paint', help: 'Draw with one finger on 16 by 16 squares. Your drawing can be an enemy, a boss or a power-up.', begin: () => { painter.ink = 0; painter.mirror = true; painter(null, { px: FACE }); }, steps: [
    { say: 'It has no eyes! <b>Paint two eyes</b> where the gold boxes are.', cells: EYES, done: () => inked([EYES[0]]) && inked([EYES[1]]) }, { say: 'Hello! Now <b>make it an enemy</b>.', in: at('#pxFoe'), done: () => list('foes').length > 0 }, { say: 'It lives! <b>Put it in your level</b>.', in: at('#mkPut'), done: () => !open && G.builder.tool === 'foe' }, { say: '<b>Tap here</b>.', mark: [22, 10, 22, 10], done: () => nowB().foes.length > 0 }], tip: 'There goes your drawing!' }
};

(function css() {
  const s = document.createElement('style');
  s.textContent = '.stage .bpanel.card{width:min(340px,64%);top:6px;max-height:calc(100% - 12px);overflow:hidden;background:#11132b;gap:5px}.stage .bpanel.card.lft{right:auto;left:6px}.mkhead{display:flex;align-items:center;gap:6px;flex:none}.mkhead h3{flex:1 1 auto;margin:0;font-size:16px;display:flex;align-items:center;gap:6px;min-width:0}.mkhead .bgap{display:none}' +
    '.stage .bpanel canvas[data-mm]{position:static;inset:auto;touch-action:auto;image-rendering:pixelated;display:block;flex:none;transform:none}.card h3 canvas[data-mm]{width:40px;height:35px}.stage .card .mrow{align-items:flex-start;margin-bottom:5px}.stage .card .mrow>b{flex-basis:46px;font-size:12px;line-height:32px}.stage .card .mchip{min-height:32px;padding:0 8px;font-size:12px}.stage .card .mkcol{width:28px;height:28px}.stage .card p{margin:2px 0 6px}.stage .bpanel .mlock{color:var(--gold)}' +
    '.stage .xcard canvas[data-mm]{height:auto;width:46px}.stage .mksm .xcard canvas[data-mm]{width:36px}.mk .xcard:not(:has(canvas)):not(.mnew),.stage .xcard:not(:has(canvas)):not(:has(span)){min-height:46px}.mkitem{padding:2px;min-width:30px;min-height:30px;justify-content:center}.stage .mkitem canvas[data-mm]{width:24px;height:24px}.mkico{font-size:20px;line-height:26px}.mnumb{min-width:26px;text-align:center;line-height:32px}.mgap{height:8px}' +
    '.mkall{display:grid;grid-template-columns:1fr 1fr;gap:4px 14px;align-content:start}.mkall section{min-width:0}.mkall .mfar{grid-column:1/-1;border-top:2px solid var(--panel2);margin-top:4px}.mkall .xgrid{grid-template-columns:repeat(auto-fill,minmax(76px,1fr))}.mplus{font-size:26px;line-height:36px;color:var(--gold)}.xcard.mnew{border-style:dashed}.wd .mrow>b{flex-basis:66px}.stage .bpanel.wd .mksay{flex:none}.mkgo #pxBin,.mkgo #mkBin{flex:0 0 44px}.bpanel .hl{box-shadow:0 0 0 3px var(--gold);animation:mkhl 1s infinite alternate}.mkhead [hidden]{display:none}' +
    '.pxl{flex:0 0 auto;display:flex;align-items:center;justify-content:center;height:100%}.stage .mk canvas#pxPad{height:100%;max-height:100%;width:auto;aspect-ratio:1;touch-action:none;border:2px solid var(--panel2);border-radius:8px;box-sizing:border-box;cursor:crosshair}.pxbar{display:flex;flex-wrap:wrap;gap:4px}.pxink{display:grid;grid-template-columns:repeat(8,1fr);gap:5px}.pxfrom{position:absolute;inset:0;background:#11132b;padding:8px;display:flex;flex-direction:column;gap:6px;border-radius:8px}' +
    '.bmode{display:flex;align-items:stretch;border:2px solid var(--gold);border-radius:15px;overflow:hidden;background:rgba(17,19,43,.86);pointer-events:auto;padding:0;font:700 12px/1 inherit;font-family:inherit;color:var(--dim);cursor:pointer}.bmode i{font-style:normal;padding:0 10px;display:flex;align-items:center;white-space:nowrap}.bmode i.on{background:var(--gold);color:#1b1220}.pwtab{font-weight:700}.pwtab.on{outline:2px solid var(--gold)}' +
    '@media (orientation:portrait) and (max-width:700px){.stage .bpanel.card,.stage .bpanel.card.lft{position:fixed;z-index:60;left:8px;right:8px;width:auto;top:auto;bottom:max(8px,env(safe-area-inset-bottom,0px));max-height:46vh}.mkall{grid-template-columns:1fr}.mkhead .wide{display:none}.mkhead h3,.mkhead .bopt{white-space:nowrap}.pxl{height:auto}.stage .mk canvas#pxPad{width:min(100%,46vh);height:auto}}' +
    '@media (max-height:420px){.pxbar .mchip{padding:0 7px;font-size:12px}}@media (max-height:420px) and (max-width:760px){.pxbar{flex-wrap:nowrap;gap:3px}.pxbar .mchip{padding:0 4px;font-size:11.5px;white-space:nowrap}.pxbar #pxUndo{padding:0}.stage .bpanel.mk .mkl .mkgo .bopt{padding:0 5px;font-size:12px}.stage .bpanel.pxp .pxink{grid-template-columns:repeat(6,1fr);flex-basis:130px;min-height:130px}.pxp .mkgo .bopt{padding:0 4px;font-size:12px}#pxFrom{order:-2}.mkgo #pxBin{order:-1}}@media (prefers-reduced-motion:reduce){.bpanel .hl{animation:none}}';
  document.head.appendChild(s);
})();

function icon(c, id) {   /* for the shelf of pieces */
  if (id === 'point') { c.fillStyle = '#f6c445'; c.fillRect(8, 8, 32, 3); c.fillRect(8, 37, 32, 3); c.fillRect(8, 8, 3, 32); c.fillRect(37, 8, 3, 32); c.font = '22px sans-serif'; c.textAlign = 'center'; c.fillText('👆', 25, 33); return; }
  if (id === 'paint') { const Q = BLOB.split(''); for (const k of [[5, 6], [5, 7], [10, 6], [10, 7]]) Q[k[1] * 16 + k[0]] = '0'; c.drawImage(artPic(Q.join('')), 4, 4, 40, 40); c.fillStyle = '#1b1220'; c.save(); c.translate(38, 38); c.rotate(-0.8); c.fillRect(-3, -14, 7, 18); c.fillStyle = '#f6c445'; c.fillRect(-2, -13, 5, 12); c.fillStyle = '#ffd2a8'; c.fillRect(-2, -1, 5, 3); c.restore(); return; }
  c.fillStyle = '#8a5a3a'; c.fillRect(0, 42, 48, 6); c.fillStyle = '#c98f52'; c.fillRect(0, 42, 48, 2);
  drawOn(c, () => { if (id === 'foemaker') { c.save(); c.translate(24, 42); c.scale(1.7, 1.7); foeOn(normFoe({ look: 'f:snowman', color: '#a24bff', wings: true, stomp: 'spiky' }), { cx: 0, by: 0 }); c.restore(); } else { c.save(); c.translate(9, 11); c.scale(2.4, 2.4); drawPickup('cake', 0, 0, 0); c.restore(); c.fillStyle = '#fff'; for (const q of [[8, 9], [38, 8], [41, 25], [5, 29]]) { c.fillRect(q[0] - 2, q[1], 5, 1); c.fillRect(q[0], q[1] - 2, 1, 5); } } });
}
const foeKey = (id) => JSON.stringify(byId('foes', id)) + (artPx(String((byId('foes', id) || {}).look || '')) || '');
function foeIcon(c, id) { const d = Object.assign(withPx(normFoe(byId('foes', id))), { size: 1 }), q = foeDef(d); drawOn(c, () => fit(c, 30, 26, Math.max(15, q.bw + (d.wings ? 14 : 2)), q.bh + (d.stomp === 'spiky' ? 6 : 1), () => foeOn(d, { cx: 0, by: 0 }))); }
/* for the tests: what is going on, in numbers */
const peek = () => { const P = G.P, a = G.foes.filter((f) => f.alive && !f.dead), s = P.face < 0 ? -1 : 1, x = Math.floor((P.x + P.w / 2 + 12) / T), y = Math.floor((P.y + P.h + 3) / T), hole = ![0, 1, 2, 3].some((k) => solid(x, y + k)), wall = solid(x, y - 1); return { x: P.x, y: P.y, vy: P.vy, hp: P.hp, s: s, mine: !!P.mine, air: !P.onGround, foes: a.length, mad: a[0] ? a[0].mad | 0 : 0, foeHp: a[0] ? a[0].hp : 0, edge: hole || wall || a.some((f) => f.x > P.x && f.x - P.x < 34 + f.w / 2), won: !!$('#lsBack') }; };
/* a rule changes how the level works, for this try only */
function setPlace(k, v) { const N = place(); if (!N) return; N.place = normPlace(Object.assign({}, N.place, { [k]: v })); const p = N.place; N.plain = p.grav === 2 && !p.bounce && !p.ice && !p.wind; }
return { setPlace, peek, icon, foeKey, foeIcon, normBlob: BLOB, foeOf, foeDef, foeMake, foeTick, foeTouch, foeGone, foeDraw, shotDraw, begin, feel: feel1, landed, tick, weather, powerOn, powerDraw, powerBar,
  pointDown, pointMove, pointUp, drawPick, openCard, hitAt, worldPanel, makersPanel, foeMaker, powMaker, painter, start, useFoe, stop: () => { stop(); open = null; }, artPx, artPic, artBox, normFoe, normPow, normPlace, designOf, tourPaint, redraw: () => { if (open && open.k === 'paint' && painter.redraw) painter.redraw(); }, paint, opened: () => (open ? open.k : ''), LESSONS, err: () => drawOn.err, MOVE, STOMP, TOUCH, DOES, CATCH, MAX, PICKS };
};
