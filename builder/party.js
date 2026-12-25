/* ============================================================
   KINAN VS MOM: HIS OWN FAMILY BRAWL STAGES AND FAMILY KART TRACKS (2026-12-25, step 6 of the big editor; docs/BUILDER.md)
   Loaded with builder.js when the Builder opens. What a saved stage or track looks like, and turning one into something to fight on or
   drive on, is in index.html ("HIS OWN BRAWL STAGES AND KART TRACKS"), because Family Brawl and Family Kart can use them without this file.

   A stage: he paints on a grid, 27 wide. The floor is always there (he makes it wider or smaller), so a fight always works.
   A track: he draws a loop with his finger. fixLoop() smooths it, closes it, makes it the right size and pushes parts that are too close
   to each other apart. A loop that can't be mended is not taken, so every saved track can be driven.
   ============================================================ */
'use strict';
window.KV_PARTY = function (G, X) {
const { $, $$, ARENAS, arenaNorm, arenaTheme, arenaUnlocked, AudioSys, buildMineArena, clamp, drawBackdrop, drawSky, drawTiles, el, escAttr, GROUND, KART_OFF, KART_THEMES, KART_TRACKS, kartPath, kartPointAt, LV, Music, partyPlay, partySig, save, scrHead, SFX, showScreen, T, toast, trackNorm, trackUnlocked, uiImg } = G;
const MAXP = 12, COLS = 27, PAD = 6, HI = 8, HIBLOCK = 5, TOP = 1;   /* TOP: the first row of the stage that the picture shows */
const newId = (c) => c + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const clean = (s) => String(s == null ? '' : s).replace(/[<>&"'`\\]/g, '').replace(/\s+/g, ' ').slice(0, 24);
const KEY = { a: 'myArenas', t: 'myTracks' }, NORM = { a: arenaNorm, t: trackNorm };
function list(k) { const p = G.progress, a = (Array.isArray(p[KEY[k]]) ? p[KEY[k]] : []).map(NORM[k]).filter(Boolean).slice(0, MAXP); p[KEY[k]] = a; return a; }
const find = (id) => list(String(id)[0] === 't' ? 't' : 'a').filter((q) => q.id === id)[0] || null;
const tried = (o) => !!o.ok && o.ok === partySig(o);
const ready = (o) => o.id[0] === 'a' || o.pts.length >= 6;

/* ============================================================ PICTURES */
/* the stage, painted by the game itself: 432 x 192, rows 1 to 12 */
function paintStage(c, a) {
  const x = c.getContext('2d'), k = { L: G.L, ctx: G.ctx, camX: G.camX, camY: G.camY, viewW: G.viewW, P: G.P }; x.imageSmoothingEnabled = false; x.save(); x.setTransform(c.width / 432, 0, 0, c.width / 432, 0, 0);
  try { G.L = buildMineArena(a); G.ctx = x; G.camX = PAD * T; G.camY = 0; G.viewW = 440; G.P = null; const th = LV[a.theme]; x.translate(0, -TOP * T); drawSky(a.theme, th); drawBackdrop(th, a.theme); drawTiles(th); } catch (e) { paintStage.err = e; /* a picture is only a picture */ }
  x.restore(); G.L = k.L; G.ctx = k.ctx; G.camX = k.camX; G.camY = k.camY; G.viewW = k.viewW; G.P = k.P;
}
const wide = (t) => [92, 112, 136][t.w];
/* the track from above: everything he can put on it. Gives back how the picture is scaled, for his finger */
function paintTrack(c, t, o) {
  o = o || {}; const x = c.getContext('2d'), W = c.width, H = c.height, th = KART_THEMES[t.theme], z = o.z || 1; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = th.ground[0]; x.fillRect(0, 0, W, H);
  let s = 1; for (let i = 0; i < W * H / (520 * z * z); i++) { s = (s * 1664525 + 1013904223) >>> 0; const px = s % W; s = (s * 1664525 + 1013904223) >>> 0; x.fillStyle = th.ground[1 + (s >> 8) % (th.ground.length - 1)]; x.fillRect(px, (s >> 4) % H, 3 * z, 3 * z); }
  if (t.pts.length < 6) return null;
  const path = kartPath({ pts: t.pts }), P = path.P, w = wide(t), wr = w / 2 + KART_OFF; let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; for (const p of P) { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); }
  const m = wr + 26, k = Math.min(W / (x1 - x0 + 2 * m), H / (y1 - y0 + 2 * m)), ox = W / 2 - (x0 + x1) / 2 * k, oy = H / 2 - (y0 + y1) / 2 * k; x.setTransform(k, 0, 0, k, ox, oy);
  const line = () => { x.beginPath(); P.forEach((p, i) => (i ? x.lineTo(p.x, p.y) : x.moveTo(p.x, p.y))); x.closePath(); }, st = (lw, col, dash) => { x.setLineDash(dash || []); line(); x.lineWidth = lw; x.strokeStyle = col; x.stroke(); }, at = (f, g) => { const q = kartPointAt(path, path.len * f, 0); x.save(); x.translate(q.x, q.y); x.rotate(q.a); g(); x.restore(); };
  x.lineJoin = x.lineCap = 'round'; st(wr * 2 + 28, th.wall[0]); x.lineCap = 'butt'; th.wall.slice(1).forEach((q, i) => { x.lineDashOffset = -36 * (i + 1); st(wr * 2 + 28, q, [36, 36 * (th.wall.length - 1)]); }); x.lineDashOffset = 0;
  st(wr * 2, th.ground[0]); st(w + 16, th.curb[0]); st(w + 16, th.curb[1], [26, 26]); st(w, th.road[0]); if (th.lane) st(5, th.lane, [30, 34]); x.setLineDash([]);
  for (const q of t.ice) for (let d = 0; d <= q[1] * path.len; d += 12) at(q[0] + d / path.len, () => { x.fillStyle = 'rgba(205,238,255,.8)'; x.fillRect(-8, -w * 0.47, 16, w * 0.94); });
  at(0, () => { const n = 6, q = w / n; for (let r = 0; r < 2; r++) for (let i = 0; i < n; i++) { x.fillStyle = (r + i) % 2 ? '#1b1220' : '#fff'; x.fillRect(-q + r * q, -w / 2 + i * q, q, q); } });
  for (const f of t.ramp) at(f, () => { const q = w / 6; for (let i = 0; i < 6; i++) { x.fillStyle = i % 2 ? '#f6c445' : '#1b1220'; x.fillRect(-24, -w / 2 + i * q, 48, q); } x.fillStyle = '#fff'; x.beginPath(); x.moveTo(-14, -20); x.lineTo(16, 0); x.lineTo(-14, 20); x.fill(); });
  for (const f of t.boost) at(f, () => { x.fillStyle = '#ff7a2c'; x.fillRect(-32, -32, 64, 64); x.fillStyle = '#fff3b0'; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(-26 + i * 18, -24); x.lineTo(-10 + i * 18, 0); x.lineTo(-26 + i * 18, 24); x.lineTo(-16 + i * 18, 24); x.lineTo(i * 18, 0); x.lineTo(-16 + i * 18, -24); x.fill(); } });
  if (!o.small) for (const f of [0.24, 0.62]) at(f, () => { for (const l of [-0.33, -0.11, 0.11, 0.33]) { x.fillStyle = '#e8364b'; x.fillRect(-11, l * w - 11, 22, 22); x.fillStyle = '#fff3b0'; x.fillRect(-3, l * w - 11, 6, 22); } });
  if (!o.small) for (let i = 0; i < 6; i++) at(i / 6 + 0.05, () => { x.fillStyle = 'rgba(255,255,255,.75)'; x.strokeStyle = 'rgba(27,18,32,.6)'; x.lineWidth = 4; x.beginPath(); x.moveTo(-15, -17); x.lineTo(17, 0); x.lineTo(-15, 17); x.closePath(); x.stroke(); x.fill(); });   /* which way round */
  x.setTransform(1, 0, 0, 1, 0, 0);
  if (o.dots) t.pts.forEach((p, i) => { x.beginPath(); x.arc(p[0] * k + ox, p[1] * k + oy, (i === o.hold ? 12 : 8) * z, 0, 6.284); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 3 * z; x.strokeStyle = '#1b1220'; x.stroke(); });
  return { k: k, ox: ox, oy: oy, path: path };
}
function pic(c, o) { if (o.id[0] === 'a') paintStage(c, o); else paintTrack(c, o, { small: true }); }

/* ============================================================ A LOOP HE DREW -> A TRACK THAT CAN BE DRIVEN */
const turn = (a) => Math.atan2(Math.sin(a), Math.cos(a));
/* what is wrong with a track, or '' : parts too close to each other (a crossing is fine), a corner too sharp, too short, too long */
function faults(pts, w) {
  if (pts.length < 6) return 'small'; const p = kartPath({ pts: pts }), P = p.P, n = P.length, need = w + 2 * KART_OFF - 6; if (!(p.len > 2300)) return 'small'; if (p.len > 9600) return 'long';
  for (let i = 0; i < n; i++) { const j = (i + 8) % n, dl = (p.cum[j] - p.cum[i] + p.len) % p.len, da = Math.abs(turn(P[j].a - P[i].a)); if (da > 0.02 && dl / da < 38) return 'sharp'; }
  for (let i = 0; i < n; i += 3) for (let j = i + 1; j < n; j += 3) { const ds = Math.min(p.cum[j] - p.cum[i], p.len - p.cum[j] + p.cum[i]); if (ds < 420) continue; const dx = P[i].x - P[j].x, dy = P[i].y - P[j].y; if (dx * dx + dy * dy < need * need && Math.abs(Math.sin(P[i].a - P[j].a)) < 0.62) return 'close'; }
  return '';
}
function resample(a, n) {   /* n points, the same distance apart, round a closed loop */
  const m = a.length, cum = [0]; for (let i = 0; i < m; i++) { const q = a[(i + 1) % m]; cum.push(cum[i] + Math.hypot(q[0] - a[i][0], q[1] - a[i][1])); } const len = cum[m], out = []; let k = 0;
  for (let i = 0; i < n; i++) { const d = len * i / n; while (k < m - 1 && cum[k + 1] <= d) k++; const p = a[k], q = a[(k + 1) % m], t = (d - cum[k]) / (cum[k + 1] - cum[k] || 1); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } out.len = len; return out;
}
const smooth = (a, f) => a.map((p, i) => { const q = a[(i + 1) % a.length], r = a[(i - 1 + a.length) % a.length]; return [p[0] + ((q[0] + r[0]) / 2 - p[0]) * f, p[1] + ((q[1] + r[1]) / 2 - p[1]) * f]; });
function box(a) { let b = [Infinity, Infinity, -Infinity, -Infinity]; for (const p of a) b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; return b; }
/* push apart what is too close, round off what is too sharp, stay inside the picture */
function relax(a, w, KS, turns) {
  const need = w + 2 * KART_OFF + 34, edge = w / 2 + KART_OFF + 66, N = a.length;
  for (let it = 0; it < turns; it++) {
    if (it % 8 === 0) a = resample(a, N); const step = a.map((p, i) => { const q = a[(i + 1) % N]; return Math.hypot(q[0] - p[0], q[1] - p[1]); }), len = step.reduce((s, v) => s + v, 0), gap = len / N, dir = a.map((p, i) => { const q = a[(i + 1) % N], r = a[(i - 1 + N) % N]; return Math.atan2(q[1] - r[1], q[0] - r[0]); }), mv = a.map(() => [0, 0]);
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const ds = Math.min(j - i, N - j + i) * gap; if (ds < 430) continue; let dx = a[i][0] - a[j][0], dy = a[i][1] - a[j][1], d = Math.hypot(dx, dy); if (d >= need || Math.abs(Math.sin(dir[i] - dir[j])) > 0.6) continue; if (d < 1) { dx = -Math.sin(dir[i]); dy = Math.cos(dir[i]); d = 1; } const f = (need - d) * 0.13 / d; mv[i][0] += dx * f; mv[i][1] += dy * f; mv[j][0] -= dx * f; mv[j][1] -= dy * f; }
    a = a.map((p, i) => { const q = a[(i + 1) % N], r = a[(i - 1 + N) % N], da = Math.abs(turn(Math.atan2(q[1] - p[1], q[0] - p[0]) - Math.atan2(p[1] - r[1], p[0] - r[0]))), s = da > gap / 85 ? 0.45 : 0.06, m = Math.hypot(mv[i][0], mv[i][1]), c = m > 22 ? 22 / m : 1; return [clamp(p[0] + mv[i][0] * c + ((q[0] + r[0]) / 2 - p[0]) * s, edge, KS - edge), clamp(p[1] + mv[i][1] * c + ((q[1] + r[1]) / 2 - p[1]) * s, edge, KS - edge)]; });
  }
  return a;
}
const ints = (a) => a.map((p) => [Math.round(p[0]), Math.round(p[1])]);
/* the finger's points (any scale) -> { pts, size } or { bad } */
function fixLoop(raw, w) {
  let a = raw.filter((p, i) => !i || Math.hypot(p[0] - raw[i - 1][0], p[1] - raw[i - 1][1]) > 0.5); if (a.length < 8) return { bad: 'small' }; const b = box(a), big = Math.max(b[2] - b[0], b[3] - b[1]); if (big < 24) return { bad: 'small' };
  /* he went past the place where he began: stop there */
  let cut = a.length - 1, best = Infinity; for (let i = Math.floor(a.length * 0.6); i < a.length; i++) { const d = Math.hypot(a[i][0] - a[0][0], a[i][1] - a[0][1]); if (d < best) { best = d; cut = i; } } if (best < big * 0.2) a = a.slice(0, cut + 1);
  a = resample(a, 72); for (let i = 0; i < 4; i++) a = smooth(a, 0.5); let bad = 'close';
  for (const KS of [1536, 2048]) {
    const m = w / 2 + KART_OFF + 74, q = box(a), k = (KS - 2 * m) / Math.max(q[2] - q[0], q[3] - q[1]); let c = a.map((p) => [KS / 2 + (p[0] - (q[0] + q[2]) / 2) * k, KS / 2 + (p[1] - (q[1] + q[3]) / 2) * k]); const len = resample(c, 72).len; if (len < 2900 && KS === 1536) continue; if (len > 9400) { bad = 'long'; continue; }
    c = relax(c, w, KS, 170); for (const n of [Math.round(resample(c, 72).len / 300), 20, 30]) { const pts = ints(resample(c, clamp(n, 9, 32))); bad = faults(pts, w); if (!bad) return { pts: straight(pts), size: KS }; }
  }
  return { bad: bad };
}
/* begin on the straightest bit, so the start isn't in a corner */
function straight(pts) { const p = kartPath({ pts: pts }), n = pts.length; let best = 0, bb = Infinity; const cum = []; for (let i = 0; i < n; i++) { let bd = Infinity, s = 0; p.P.forEach((q, j) => { const d = Math.hypot(q.x - pts[i][0], q.y - pts[i][1]); if (d < bd) { bd = d; s = p.cum[j]; } }); cum.push(s); } cum.forEach((s, i) => { let b = 0; for (let d = -210; d < 210; d += 30) b += Math.abs(turn(kartPointAt(p, s + d + 30, 0).a - kartPointAt(p, s + d, 0).a)); const at = kartPointAt(p, s, 0); for (let j = 0; j < p.P.length; j += 3) { const ds = Math.abs(p.cum[j] - s); if (Math.min(ds, p.len - ds) > 420 && Math.hypot(p.P[j].x - at.x, p.P[j].y - at.y) < 300) { b += 3; break; } }   /* and not where the road crosses itself */ if (b < bb - 0.05) { bb = b; best = i; } }); return pts.slice(best).concat(pts.slice(0, best)); }
const WHY = { small: 'Draw a bigger loop, all the way round.', long: 'Wow, that is too long! Try fewer turns.', close: 'Some parts are too close together. Leave more room.', sharp: 'A corner is too sharp. Make it rounder.' };

/* ============================================================ THE LIST (My levels, the fourth tab) */
let sure = '';
const KNAME = { a: 'Brawl stage', t: 'Kart track' };
function listHtml() {
  const a = list('a'), t = list('t'), all = a.concat(t);
  return (all.length ? '<ul class="buildgrid">' + all.map((o) => '<li class="bcard"><canvas width="216" height="96" data-ppic="' + o.id + '" aria-hidden="true"></canvas><b class="kwname">' + (o.id[0] === 'a' ? '🥊 ' : '🏎️ ') + escAttr(o.name) + '</b><span class="tiny">' + KNAME[o.id[0]] + (tried(o) ? ' · <b class="bwon">★ played</b>' : '') + (o.mail ? ' · 📬 from a friend' : '') + '</span><span class="bcardbtns"><button class="btn small go" type="button" data-pplay="' + o.id + '">▶ ' + (o.id[0] === 'a' ? 'Fight' : 'Race') + '</button> <button class="btn small" type="button" data-pedit="' + o.id + '">🔨 Build</button> <button class="btn small" type="button" data-pshare="' + o.id + '">📤 Share</button> <button class="btn small ghost" type="button" data-pdel="' + o.id + '">Delete</button></span></li>').join('') + '</ul>'
    : '<p class="lede mid bempty">' + uiImg('brick') + 'Make your own stage for Family Brawl, or draw your own race track!</p>') +
    '<div class="bnew">' + (a.length < MAXP ? '<button class="btn go" type="button" id="kpStage">+ Brawl stage</button>' : '') + (t.length < MAXP ? '<button class="btn go" type="button" id="kpTrack">+ Kart track</button>' : '') + (Math.max(a.length, t.length) >= MAXP ? '<span class="tiny">' + MAXP + ' of each is the most.</span>' : '') + '<button class="btn" type="button" id="kpCode">📥 Enter a code</button></div>';
}
function listBind(root, again) {
  $$('[data-ppic]', root).forEach((c) => pic(c, find(c.dataset.ppic))); const on = (s, f) => $$(s, root).forEach((x) => x.addEventListener('click', () => { SFX.click(); f(x); }));
  on('[data-pplay]', (x) => go(find(x.dataset.pplay))); on('[data-pedit]', (x) => edit(x.dataset.pedit)); on('[data-pshare]', (x) => share(find(x.dataset.pshare)));
  on('[data-pdel]', (x) => { const id = x.dataset.pdel; if (sure !== id) { sure = id; x.textContent = 'Delete? Tap again ✓'; x.classList.add('go'); return; } sure = ''; const k = KEY[id[0]]; list(id[0]); G.progress[k] = G.progress[k].filter((q) => q.id !== id); if (G.progress.kartBest) delete G.progress.kartBest[id]; save(); toast('Gone!', 1000); again(); });
  on('#kpStage', () => make('a')); on('#kpTrack', () => make('t')); on('#kpCode', () => X.enter());
}
function freeName(k, base) { const names = list(k).map((q) => q.name); if (names.indexOf(base) < 0) return base; let n = 2; while (names.indexOf(base.slice(0, 20) + ' ' + n) >= 0) n++; return base.slice(0, 20) + ' ' + n; }
function make(k) { if (list(k).length >= MAXP) { toast(MAXP + ' is the most. Delete one first.', 1800); return; } AudioSys.init(); const o = NORM[k]({ id: newId(k), name: freeName(k, k === 'a' ? 'My stage' : 'My track') }); G.progress[KEY[k]].push(o); save(); edit(o.id); }
function go(o) { if (!o) return; if (!ready(o)) { edit(o.id); toast('Draw the track first!', 1500); return; } view = null; partyPlay(o.id); }

/* ============================================================ THE SCREEN */
let view = null;   /* { id, tool, hist, twin, looks, hold, raw, at } */
const TOOLS = {
  a: [['shelf', '➖', 'Shelf'], ['block', '🧱', 'Block'], ['spring', '🔴', 'Spring'], ['rub', '🧽', 'Rub out']],
  t: [['draw', '✏️', 'Draw'], ['move', '✋', 'Bend'], ['ramp', '🚧', 'Ramp'], ['boost', '⏩', 'Boost'], ['ice', '🧊', 'Ice'], ['start', '🏁', 'Start']]
};
const HELP = { shelf: 'Drag to make a shelf. You can jump up through it.', block: 'Blocks are solid, like a wall.', spring: 'Put a spring on the floor or on a block. Boing!', rub: 'Drag over things to take them off.', draw: 'Draw a loop with your finger. Go all the way round!', move: 'Drag a white dot to bend the road.', ramp: 'Tap the road for a jump. Tap it again to take it off.', boost: 'Tap the road for a speed boost. Tap it again to take it off.', ice: 'Tap the road for slippery ice. Tap it again to take it off.', start: 'Tap the road where the race starts.' };
const MOVN = { roomba: 'Robot vacuums', orange: 'Rolling oranges', brick: 'Toy bricks', ball: 'Bouncy balls', gumdrop: 'Gumdrops', plow: 'A snowplow', geyser: 'Frosting geysers' };
function edit(id) { const o = find(id); if (!o) { X.menu('party'); return; } el.stage.classList.remove('smashmode', 'kartmode'); view = { id: id, tool: id[0] === 'a' ? 'shelf' : o.pts.length ? 'move' : 'draw', hist: [], twin: true }; Music.play('title'); screen(); }
const learned = () => G.progress.bLearn || {};
/* the 30-second lesson: one real stage or track, step by step */
function guide(o) {
  if (view.id[0] === 'a') { if (learned().arena) return ''; if (!o.t.some((q) => q[2] === 7)) return '<b>Drag your finger</b> up here to make a shelf.'; if (!o.t.some((q) => q[2] === 6)) return 'Nice! Now press <b>🔴 Spring</b> and tap the floor.'; return 'Ready! Press <b>▶ Fight!</b>'; }
  if (learned().track) return ''; if (!o.pts.length) return '<b>Draw a loop</b> with your finger. All the way round!'; if (!o.ramp.length) return 'Wow, a race track! Press <b>🚧 Ramp</b> and tap the road.'; return 'Ready! Press <b>▶ Race!</b>';
}
function screen() {
  const o = find(view.id); if (!o) { view = null; X.menu('party'); return; } const k = o.id[0];
  showScreen(scrHead('kpBack', '<input class="bname kwtitle" id="kpName" maxlength="24" value="' + escAttr(o.name) + '" aria-label="Name">', '<button class="btn small go" type="button" id="kpGo">▶ ' + (k === 'a' ? 'Fight!' : 'Race!') + '</button>') +
    '<div class="kpwrap"><div class="kpmap ' + (k === 'a' ? 'stagey' : 'tracky') + '" id="kpMap"><canvas id="kpCv" role="img" aria-label="' + KNAME[k] + '"></canvas><p class="kwtip" id="kpTip" role="status" hidden></p>' + (k === 'a' ? '<p class="kpturn">📱 Turn sideways for a bigger picture</p>' : '') + '</div><div class="kpbar" id="kpBar"></div></div>');
  el.screen.classList.add('kwmode'); const sc = el.screen.querySelector('.scrc'); if (sc) sc.classList.add('kwscr'); el.stageLbl.textContent = 'BUILDER MODE';
  const on = (s, f) => $(s).addEventListener('click', () => { SFX.click(); f(); }); on('#kpBack', () => { view = null; X.menu('party'); }); on('#kpGo', () => go(find(view.id)));
  const nm = $('#kpName'); nm.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') nm.blur(); }); nm.addEventListener('change', () => { const q = find(view.id); q.name = clean(nm.value).trim() || q.name; nm.value = q.name; save(); });
  bar(); paint(); finger($('#kpMap'));
}
function tip() { const t = $('#kpTip'), o = find(view.id); if (!t) return; const h = guide(o); t.hidden = !h; t.innerHTML = h ? '🎓 ' + h : ''; }
function paint() {
  const c = $('#kpCv'), m = $('#kpMap'), o = view && find(view.id); if (!c || !o) return; const z = Math.min(2, window.devicePixelRatio || 1);
  if (o.id[0] === 'a') { const s = Math.min(m.clientWidth / 432, m.clientHeight / 192); c.style.width = Math.floor(432 * s) + 'px'; c.style.height = Math.floor(192 * s) + 'px'; c.width = 864; c.height = 384; paintStage(c, o); grid(c, o); }
  else { c.width = Math.max(80, Math.round(m.clientWidth * z)); c.height = Math.max(80, Math.round(m.clientHeight * z)); view.at = paintTrack(c, o, { z: z, dots: view.tool === 'move', hold: view.hold }); view.z = z; if (view.raw) ink(); }
  tip();
}
function grid(c, o) { const x = c.getContext('2d'); x.save(); x.fillStyle = 'rgba(255,255,255,.16)'; for (let i = 1; i < COLS; i++) x.fillRect(i * 32, (GROUND - HI - TOP) * 32, 1, HI * 32); for (let u = 0; u <= HI; u++) x.fillRect(32, (GROUND - u - TOP) * 32, (COLS - 2) * 32, 1); x.restore(); }
function bar() {
  const B = $('#kpBar'), o = find(view.id), k = o.id[0]; B.classList.toggle('looks', !!view.looks); const b = (id, ic, t, cls, more) => '<button type="button" class="btn small ' + (cls || '') + '" id="' + id + '"' + (more || '') + '>' + ic + (t ? ' <span>' + t + '</span>' : '') + '</button>';
  if (view.looks) { B.innerHTML = b('kpLooksX', '◀', 'Back', 'ghost') + looks(k).map((q) => '<button type="button" class="btn small' + (q[0] === o.theme ? ' go' : '') + '" data-look="' + q[0] + '"' + (q[2] ? '' : ' disabled') + '>' + (q[2] ? escAttr(q[1]) : '🔒 ' + escAttr(q[3])) + '</button>').join(''); }
  else B.innerHTML = TOOLS[k].map((q) => '<button type="button" class="btn small kptool' + (view.tool === q[0] ? ' go' : '') + '" data-tool="' + q[0] + '" aria-pressed="' + (view.tool === q[0]) + '"' + (k === 't' && !o.pts.length && q[0] !== 'draw' ? ' disabled' : '') + '>' + q[1] + ' <span>' + q[2] + '</span></button>').join('') +
    (k === 'a' ? b('kpLess', '◀▶', 'Smaller', '', o.f[1] - o.f[0] > 8 ? '' : ' disabled') + b('kpMore', '◀▶', 'Wider', '', o.f[1] - o.f[0] < 24 ? '' : ' disabled') + b('kpTwin', '🪞', view.twin ? 'Both sides' : 'One side', view.twin ? 'on' : '') : b('kpWide', '↔', ['Thin', 'Normal', 'Wide'][o.w]) + b('kpMov', '🚗', o.mov ? 'Traffic ' + o.mov[1] : 'No traffic') + b('kpTurn', '🔄', 'Other way', '', o.pts.length ? '' : ' disabled')) +
    b('kpLook', '🎨', 'Look') + b('kpUndo', '↩', 'Undo', '', view.hist.length ? '' : ' disabled') + b('kpShare', '📤', 'Share') + b('kpHelp', '🎓', 'Show me', 'ghost');
  const on = (s, f) => { const x = $(s, B); if (x) x.addEventListener('click', () => { SFX.click(); f(); }); };
  $$('[data-tool]', B).forEach((x) => x.addEventListener('click', () => { SFX.click(); view.tool = x.dataset.tool; if (!guide(o)) toast(HELP[view.tool], 1800); bar(); paint(); })); $$('[data-look]', B).forEach((x) => x.addEventListener('click', () => { SFX.click(); change((q) => { q.theme = k === 'a' ? Number(x.dataset.look) : x.dataset.look; if (k === 't' && q.mov) q.mov = [mover(q.theme), q.mov[1]]; }); }));
  on('#kpLooksX', () => { view.looks = false; bar(); paint(); }); on('#kpLook', () => { view.looks = true; bar(); paint(); }); on('#kpUndo', undo); on('#kpShare', () => share(find(view.id)));
  on('#kpLess', () => change((q) => { q.f = [q.f[0] + 1, q.f[1] - 1]; })); on('#kpMore', () => change((q) => { q.f = [q.f[0] - 1, q.f[1] + 1]; })); on('#kpTwin', () => { view.twin = !view.twin; bar(); toast(view.twin ? 'What you build on one side comes on the other side too.' : 'Now you build one side at a time.', 1800); });
  on('#kpMov', () => { change((q) => { const n = q.mov ? q.mov[1] : 0; q.mov = n >= 4 ? null : [mover(q.theme), n + 1]; }); const q = find(view.id); if (q.mov) toast('🚗 ' + MOVN[q.mov[0]] + ' on the road!', 1400); });
  on('#kpWide', () => { const w = (o.w + 1) % 3; if (!o.pts.length) { change((q) => { q.w = w; }); return; } const r = mend(o.pts, wide({ w: w }), o.size); if (!r) { if (w === 2) change((q) => { q.w = 0; }); toast('There is no room for a wider road.', 1600); return; } change((q) => { q.w = w; q.pts = r; }); });
  on('#kpTurn', () => change((q) => { q.pts = [q.pts[0]].concat(q.pts.slice(1).reverse()); const f = (v) => (1 - v) % 1; q.ramp = q.ramp.map(f); q.boost = q.boost.map(f); q.ice = q.ice.map((z) => [(1 - z[0] - z[1] + 1) % 1, z[1]]); }));
  on('#kpHelp', () => { const l = G.progress.bLearn || (G.progress.bLearn = {}); delete l[k === 'a' ? 'arena' : 'track']; save(); toast(HELP[view.tool], 2200); paint(); });
}
const mover = (th) => { const t = KART_TRACKS.filter((q) => q.theme === th)[0]; return t ? t.movers[0][0] : 'ball'; };
function looks(k) {
  if (k === 't') return KART_TRACKS.map((t, i) => [t.theme, { bedroom: 'Bedroom', kitchen: 'Kitchen', lego: 'Brick town', snow: 'Snow', playground: 'Playground', cake: 'Cake' }[t.theme], trackUnlocked(i) || !!window.KV_TRY, 'Beat stage ' + (t.stage + 1)]);
  const seen = {}; return ARENAS.map((a, i) => { const th = arenaTheme(i); if (seen[th]) return null; seen[th] = 1; return [th, LV[th].place, arenaUnlocked(i) || !!window.KV_TRY, 'Beat ' + (th > 10 ? 'World 2 stage ' + (th - 10) : 'stage ' + (th + 1))]; }).filter(Boolean);
}
const plain = (o) => JSON.stringify(Object.assign({}, o, { ok: undefined, name: undefined, id: undefined }));
function remember() { view.hist.push(plain(find(view.id))); if (view.hist.length > 40) view.hist.shift(); }
function put(o) { const a = list(o.id[0]), i = a.findIndex((q) => q.id === o.id), n = NORM[o.id[0]](o); if (i >= 0 && n) a[i] = n; save(); }
function change(f) { remember(); const o = find(view.id); f(o); put(o); bar(); paint(); }
function undo() { const s = view.hist.pop(); if (!s) return; const o = find(view.id); put(Object.assign(JSON.parse(s), { id: o.id, name: o.name })); bar(); paint(); }

/* ---- his finger ---- */
function finger(m) {
  let on = false; const xy = (e) => { const r = $('#kpCv').getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, r.width]; }, stage = view.id[0] === 'a';
  m.addEventListener('pointerdown', (e) => { if (!view || view.id[0] !== (stage ? 'a' : 't') || on) return; e.preventDefault(); on = true; try { m.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ } const p = xy(e); if (stage) { remember(); view.last = null; view.did = false; brush(p); } else press(p); });
  m.addEventListener('pointermove', (e) => { if (!on || !view) return; const evs = !stage && e.getCoalescedEvents ? e.getCoalescedEvents() : null; for (const q of evs && evs.length ? evs : [e]) { if (stage) brush(xy(q)); else drag(xy(q)); } });
  const up = () => { if (!on || !view) return; on = false; if (stage) { if (!view.did) view.hist.pop(); save(); bar(); paint(); } else drop(); }; m.addEventListener('pointerup', up); m.addEventListener('pointercancel', up);
}
/* painting a stage: every square his finger goes over */
function brush(p) {
  const s = p[2] / 432, cx = Math.floor(p[0] / s / T), up = GROUND - (Math.floor(p[1] / s / T) + TOP), was = view.last || [cx, up], n = Math.max(Math.abs(cx - was[0]), Math.abs(up - was[1]), 1); if (view.last && was[0] === cx && was[1] === up) return; const first = !view.last; view.last = [cx, up];
  const o = find(view.id); for (let i = first ? n : 1; i <= n; i++) { const x = Math.round(was[0] + (cx - was[0]) * i / n), u = Math.round(was[1] + (up - was[1]) * i / n); dab(o, x, u, first); if (view.twin && x !== COLS - 1 - x) dab(o, COLS - 1 - x, u, first); } put(o); paint();
}
function dab(o, x, u, first) {
  const at = (a, b) => o.t.findIndex((q) => q[0] === a && q[1] === b), kind = { shelf: 7, block: 2, spring: 6 }[view.tool], set = (a, b, k) => { if (a < 1 || a > COLS - 2 || b < 1 || b > (k === 2 ? HIBLOCK : HI)) return; const i = at(a, b); if (i >= 0) { if (o.t[i][2] === k) return; o.t.splice(i, 1); } o.t.push([a, b, k]); view.did = true; }, rub = (a, b) => { const i = at(a, b); if (i >= 0) { o.t.splice(i, 1); view.did = true; } };
  if (view.tool === 'rub') { rub(x, u); return; }
  if (kind === 6) { if (!first) return; let b = clamp(u, 1, HI); const solid = (c) => (c === 0 ? x >= o.f[0] && x <= o.f[1] : at(x, c) >= 0 && o.t[at(x, c)][2] !== 6); while (b > 0 && !solid(b - 1)) b--; if (b < 1) { SFX.pop(); return; } if (at(x, b) >= 0) b++; set(x, b, 6); SFX.spring(); return; }
  if (first && kind === 7) for (const d of [-1, 0, 1]) set(x + d, u, 7); else set(x, u, kind); if (first) SFX.stomp();
}
/* the track */
const world = (p) => { const a = view.at; return a ? [(p[0] * view.z - a.ox) / a.k, (p[1] * view.z - a.oy) / a.k] : null; };
function near(p) { const w = world(p), a = view.at; let b = Infinity, s = 0; a.path.P.forEach((q, i) => { const d = Math.hypot(q.x - w[0], q.y - w[1]); if (d < b) { b = d; s = a.path.cum[i]; } }); return b < 150 ? s / a.path.len : -1; }
function press(p) {
  const o = find(view.id); if (view.tool === 'draw') { view.raw = [[p[0], p[1]]]; return; } if (!view.at) return;
  if (view.tool === 'move') { let b = 30, h = -1; o.pts.forEach((q, i) => { const d = Math.hypot((q[0] * view.at.k + view.at.ox) / view.z - p[0], (q[1] * view.at.k + view.at.oy) / view.z - p[1]); if (d < b) { b = d; h = i; } }); view.hold = h; view.to = null; paint(); return; }
  const f = near(p); if (f < 0) { toast('Tap on the road.', 1000); return; } const len = view.at.path.len, gap = (a, b) => { const d = Math.abs(a - b) % 1; return Math.min(d, 1 - d) * len; };
  if (view.tool === 'start') { change((q) => startAt(q, f)); SFX.stomp(); return; }
  const key = view.tool, cur = o[key], mid = (q) => (key === 'ice' ? q[0] + q[1] / 2 : q), hit = cur.findIndex((q) => gap(mid(q), f) < 110); if (hit >= 0) { change((q) => { q[key].splice(hit, 1); }); SFX.pop(); return; }
  const most = { ramp: 4, boost: 4, ice: 3 }[key]; if (cur.length >= most) { toast(most + ' is the most on one track.', 1500); return; } if (gap(f, 0) < 170) { toast('Too close to the start line.', 1400); return; }
  let g = f; if (key !== 'ice') for (const b of [0.24, 0.62]) if (gap(g, b) < 75) g = b + (g < b ? -75 : 75) / len;   /* not on top of the gift boxes */
  if (key !== 'ice' && o.ramp.concat(o.boost).some((q) => gap(q, g) < 95)) { toast('Leave a little room between them.', 1400); return; } change((q) => { q[key].push(key === 'ice' ? [Math.max(0.01, f - 0.025), 0.05] : g); }); SFX.stomp();
}
function drag(p) { if (view.raw) { const l = view.raw[view.raw.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) < 3) return; view.raw.push([p[0], p[1]]); ink(); return; } if (view.hold >= 0 && view.tool === 'move' && view.at) { const w = world(p), pts = find(view.id).pts.map((q) => q.slice()); view.to = w; pts[view.hold] = [Math.round(w[0]), Math.round(w[1])]; paint1(pts, view.at); } }
/* while he bends it: the new line on top of the old road */
function paint1(pts, at) { paintTrack($('#kpCv'), find(view.id), { z: view.z }); const x = $('#kpCv').getContext('2d'), P = kartPath({ pts: pts }).P; x.beginPath(); P.forEach((q, i) => { const a = q.x * at.k + at.ox, b = q.y * at.k + at.oy; if (i) x.lineTo(a, b); else x.moveTo(a, b); }); x.closePath(); x.lineWidth = 6 * view.z; x.strokeStyle = '#fff'; x.stroke(); x.lineWidth = 3 * view.z; x.strokeStyle = '#e8364b'; x.stroke(); }
function ink() { const x = $('#kpCv').getContext('2d'), r = view.raw, z = view.z; if (r.length < 2) return; x.lineJoin = x.lineCap = 'round'; for (const q of [[17, '#1b1220'], [11, '#ffd23f']]) { x.beginPath(); r.forEach((p, i) => (i ? x.lineTo(p[0] * z, p[1] * z) : x.moveTo(p[0] * z, p[1] * z))); x.lineWidth = q[0] * z; x.strokeStyle = q[1]; x.stroke(); } const a = r[0]; x.fillStyle = '#fff'; x.beginPath(); x.arc(a[0] * z, a[1] * z, 9 * z, 0, 6.284); x.fill(); }
function drop() {
  if (view.raw) { const o = find(view.id), raw = view.raw; view.raw = null; if (raw.length < 6) { if (raw.length > 1) toast(WHY.small, 1500); paint(); return; } const r = fixLoop(raw, wide(o)); if (r.bad) { SFX.pop(); toast(WHY[r.bad], 2200); paint(); return; } change((q) => { q.pts = r.pts; q.size = r.size; q.ramp = []; q.boost = []; q.ice = []; }); SFX.win(); view.tool = 'move'; bar(); paint(); return; }
  if (view.tool === 'move' && view.hold >= 0) { const h = view.hold, to = view.to, o = find(view.id); view.hold = -1; view.to = null; if (!to) { paint(); return; } const pts = o.pts.map((q) => q.slice()), m = wide(o) / 2 + KART_OFF + 20; pts[h] = [clamp(Math.round(to[0]), m, o.size - m), clamp(Math.round(to[1]), m, o.size - m)]; const r = mend(pts, wide(o), o.size); if (!r) { SFX.pop(); toast('There is no room there.', 1400); paint(); return; } change((q) => { q.pts = r; }); SFX.stomp(); }
}
/* a track that was fine and got changed: as it is, or gently mended; null = no way */
function mend(pts, w, size) { if (!faults(pts, w)) return pts; const first = pts[0]; for (const n of [12, 40, 110]) { const c = relax(resample(kartPath({ pts: pts }).P.map((q) => [q.x, q.y]), 72), w, size, n), q = ints(resample(c, clamp(pts.length, 12, 32))); if (!faults(q, w)) { let b = 0, bd = Infinity; q.forEach((v, i) => { const d = Math.hypot(v[0] - first[0], v[1] - first[1]); if (d < bd) { bd = d; b = i; } }); return q.slice(b).concat(q.slice(0, b)); } } return null; }
function startAt(q, f) { const p = kartPath({ pts: q.pts }), n = clamp(q.pts.length + 4, 12, 32), pts = []; for (let i = 0; i < n; i++) { const v = kartPointAt(p, p.len * (f + i / n), 0); pts.push([Math.round(v.x), Math.round(v.y)]); } const r = mend(pts, wide(q), q.size); if (!r) { toast('Not there: try a straighter bit.', 1500); return; } const s = (v) => (v - f + 1) % 1, far = (v) => Math.min(v, 1 - v) * p.len > 150; q.pts = r; q.ramp = q.ramp.map(s).filter(far); q.boost = q.boost.map(s).filter(far); q.ice = q.ice.map((z) => [s(z[0]), z[1]]).filter((z) => far(z[0]) && z[0] + z[1] < 0.98); }
window.addEventListener('resize', () => { if (view && $('#kpCv')) requestAnimationFrame(paint); });

/* ============================================================ SHARING: played once the way it is now */
function pack(o) { const q = JSON.parse(JSON.stringify(o)); delete q.id; delete q.ok; delete q.mail; return q; }
function share(o) {
  if (!o) return; if (!ready(o)) { toast('Draw the track first!', 1500); return; } if (!tried(o)) { const k = o.id[0]; view = null; X.first((k === 'a' ? 'Have one fight on <b>' : 'Finish one race on <b>') + escAttr(o.name) + '</b> first. Then you can share it!', () => go(o)); return; } view = null; X.send(o.name, o.id[0] === 'a' ? 'stage' : 'track', X.code(o.id[0] === 'a' ? 'B' : 'T', pack(o)));
}
/* from outside: X.scrub has cut it down already; here only what a stage or a track may have, and a track must be drivable */
function unpack(kind, s) { if (!s || typeof s !== 'object' || Array.isArray(s)) return null; const k = kind === 'B' ? 'a' : 't', o = NORM[k](Object.assign({}, s, { id: newId(k), ok: undefined })); if (!o || k === 't' && faults(o.pts, wide(o))) return null; o.mail = 1; return o; }
const full = (o) => list(o.id[0]).length >= MAXP;
function keep(o) { const same = list(o.id[0]).filter((q) => partySig(q) === partySig(o))[0]; if (same) return same; if (full(o)) return null; o.name = freeName(o.id[0], o.name); G.progress[KEY[o.id[0]]].push(o); save(); return o; }
(function css() {
  const s = document.createElement('style');
  s.textContent = '.kpwrap{flex:1 1 auto;min-height:0;display:flex;gap:8px}.kpmap{position:relative;flex:1 1 auto;min-width:0;min-height:0;border:3px solid var(--ink);border-radius:12px;overflow:hidden;touch-action:none;background:#14162b;display:grid;place-items:center;cursor:crosshair;user-select:none;-webkit-user-select:none}.kpmap canvas{display:block}.kpmap.tracky canvas{width:100%;height:100%;position:absolute;inset:0}.kpmap.stagey canvas{image-rendering:pixelated}' +
    '.kpbar{flex:0 0 244px;display:grid;grid-template-columns:1fr 1fr;gap:5px;align-content:start;overflow-y:auto}.screen .kpbar .btn.small{margin:0;min-height:40px;padding:3px 5px 6px;font-size:13px;line-height:1.05;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kpbar .btn:disabled{opacity:.4}.screen .kpbar .btn.on{outline:3px solid var(--gold);outline-offset:-3px}' +
    '.kpturn{display:none;position:absolute;top:10px;left:0;right:0;margin:0;text-align:center;color:var(--dim);font-size:14px}@media (max-width:560px) and (max-aspect-ratio:1/1){.kpturn{display:block}}.screen .kpbar.looks .btn.small{white-space:normal;font-size:12px}@media (max-aspect-ratio:1/1){.kpwrap{flex-direction:column}.kpbar{flex:0 0 auto;grid-template-columns:repeat(3,1fr);max-height:44vh}.screen .kpbar .btn.small{min-height:44px}}@media (max-height:500px) and (min-aspect-ratio:1/1){.kpbar{flex-basis:240px;grid-template-columns:repeat(3,1fr);gap:4px}.screen .kpbar:not(.looks) .btn.small{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:0;height:42px;padding:1px 2px 5px;font-size:12px}.kpbar.looks{grid-template-columns:1fr 1fr}.kpmap .kwtip{left:8px;right:auto;top:8px;bottom:auto}}';
  document.head.appendChild(s);
})();
return { listHtml, listBind, count: () => list('a').length + list('t').length, list, find, edit, make, go, share, unpack, keep, full, pic, tried, fixLoop, faults, wide, state: () => (view ? { id: view.id, tool: view.tool, at: view.at ? { k: view.at.k, ox: view.at.ox, oy: view.at.oy, z: view.z } : null } : null), err: () => paintStage.err };
};
