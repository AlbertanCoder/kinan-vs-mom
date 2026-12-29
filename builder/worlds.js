/* ============================================================
   KINAN VS MOM: HIS OWN WORLDS, AND SHARING (2026-12-25, step 5 of the big editor; docs/BUILDER.md)
   Loaded with builder.js when the Builder opens.

   progress.myWorlds [{ id, name, look, lv: [{ b, at }], castle: { b, at } | null, secret: { b, at, on } | null, done: { id: 1 }, found, won, pos }]
             b: the id of one of his levels · at: [column 0-11, row 0-5] on the map · on: the level whose candles open the secret one
   Sharing: a level is 'KL1.<data>.<check>', a world 'KW1.<data>.<check>' (KL0 / KW0: not zipped), made on the device. The QR picture and
   the link hold the same code after a '#', and a browser never sends that part of an address to anybody. Nothing goes online.
   A code comes from outside: everything in it is cut down, cleaned and checked (scrub, fromPack) before the game looks at it.
   ============================================================ */
'use strict';
window.KV_WORLDS = function (G, X) {
const { $, $$, AudioSys, bNorm, buildId, confetti, el, escAttr, mineSig, moveB64, moveCheck, moveDrawQr, moveUnB64, moveZip, MOVE_ZIP, Music, playCustom, qrMatrix, save, scrHead, SFX, showScreen, toast, uiCast, uiImg } = G;
const MAXW = 10, MAXL = 10, COLS = 12, ROWSM = 6, MAXB = 50, BIG = 3000000;
const LOOKS = [['meadow', 'Meadow', '#3f8f4a', '#4fa75a', '#2f6fb0', '🌳'], ['snow', 'Snow', '#c9dcec', '#e6f1f9', '#3f6ea8', '⛄'], ['beach', 'Beach', '#dcbc78', '#ecd397', '#2f9ab8', '🌴'], ['candy', 'Candy', '#e58fb8', '#f3add0', '#7a4fb0', '🍭'], ['night', 'Night city', '#2b2f5c', '#383d74', '#12142e', '🏙️'], ['lava', 'Lava', '#4a3038', '#5d3d45', '#c2421f', '🌋']];
/* where a new level lands, one after the other: a path that winds from left to right */
const SLOTS = [[0, 4], [1, 2], [2, 0], [3, 2], [4, 4], [5, 2], [6, 0], [7, 2], [8, 4], [9, 2]], CASTLE = [10, 0], SECRET = [6, 5];
const clean = (s, n) => String(s == null ? '' : s).replace(/[<>&"\\]/g, '').replace(/\s+/g, ' ').slice(0, n);
let film = null;   /* what a how-to film builds with (films.js): { lv, w }. His own levels and worlds are not touched meanwhile */
const levels = () => (film ? film.lv : G.progress.builds || (G.progress.builds = []));
const byId = (id) => levels().filter((b) => b.id === id)[0] || null;
const hasBoss = (b) => b.boss != null || !!(b.x && b.x.boss && Array.isArray(b.x.t) && b.x.t.some((t) => t[0] === 'boss'));
const beaten = (b) => !!b.won && b.won === mineSig(b);
const spot = (at) => (Array.isArray(at) && Number.isInteger(at[0]) && Number.isInteger(at[1]) && at[0] >= 0 && at[0] < COLS && at[1] >= 0 && at[1] < ROWSM ? [at[0], at[1]] : null);

/* ---- a world out of any save -> one that works; a level he has deleted is simply not on the map any more ---- */
function norm(w) {
  if (!w || typeof w !== 'object') return null; const seen = {}, out = { id: typeof w.id === 'string' && /^w[a-z0-9]{1,24}$/.test(w.id) ? w.id : newId('w'), name: clean(w.name, 24) || 'My world', look: LOOKS[w.look] ? w.look : 0, lv: [], castle: null, secret: null, done: {}, found: w.found ? 1 : 0, won: w.won ? 1 : 0, pos: typeof w.pos === 'string' ? w.pos : '' };
  const node = (n, home) => { if (!n || typeof n !== 'object' || !byId(n.b) || seen[n.b]) return null; let at = spot(n.at) || home; if (taken(out, at)) at = free(out, home); seen[n.b] = 1; return { b: n.b, at: at }; };
  for (const n of (Array.isArray(w.lv) ? w.lv : []).slice(0, MAXL)) { const q = node(n, SLOTS[out.lv.length]); if (q) out.lv.push(q); }
  out.castle = node(w.castle, CASTLE); const s = node(w.secret, SECRET); if (s) { s.on = w.secret.on && out.lv.some((n) => n.b === w.secret.on) ? w.secret.on : (out.lv.slice(-1)[0] || {}).b || ''; out.secret = s; }
  for (const n of all(out)) if (w.done && w.done[n.b]) out.done[n.b] = 1; return out;
}
const newId = (c) => c + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const all = (w) => w.lv.concat(w.castle || [], w.secret || []);
const taken = (w, at, but) => all(w).some((n) => n !== but && n.at[0] === at[0] && n.at[1] === at[1]);
function free(w, home) { if (!taken(w, home)) return home.slice(); for (let d = 1; d < COLS; d++) for (let y = 0; y < ROWSM; y++) for (let x = 0; x < COLS; x++) if (Math.max(Math.abs(x - home[0]), Math.abs(y - home[1])) === d && !taken(w, [x, y])) return [x, y]; return [0, 0]; }
function worlds() { if (film) { film.w = norm(film.w); return [film.w]; } const p = G.progress, a = (Array.isArray(p.myWorlds) ? p.myWorlds : []).map(norm).filter(Boolean).slice(0, MAXW); p.myWorlds = a; return a; }
const world = (id) => worlds().filter((w) => w.id === id)[0] || null;
/* which places are open: the first, then each one after a level he has beaten here; the castle after all of them */
function isOpen(w, n) { if (w.done[n.b]) return true; if (n === w.secret) return !!w.found; if (n === w.castle) return w.lv.every((q) => w.done[q.b]); const i = w.lv.indexOf(n); return i === 0 || !!w.done[(w.lv[i - 1] || {}).b]; }

/* ============================================================ THE LIST (My levels, the third tab) */
function listHtml() {
  const a = worlds();
  const make = (a.length < MAXW ? '<button class="btn' + (a.length ? '' : ' go') + '" type="button" id="kwNew">+ New world</button>' : '<span class="tiny">' + MAXW + ' worlds is the most.</span>') + '<button class="btn" type="button" id="kwCode">📥 Enter a code</button>';
  /* (2026-12-29: a row of buttons above the list pushed the list itself to page 2 on a phone held sideways: making one is the first tile, as with his levels) */
  return a.length ? '<ul class="buildgrid"><li class="bcard bcnew bcmake">' + make + '</li>' + a.map((w) => '<li class="bcard"><canvas width="432" height="240" data-wpic="' + w.id + '" aria-hidden="true"></canvas><b class="bname kwname">' + escAttr(w.name) + '</b><span class="tiny">' + w.lv.length + (w.lv.length === 1 ? ' level' : ' levels') + (w.castle ? ' · 🏰 castle' : '') + (w.secret ? ' · ❓ secret' : '') + (w.won ? ' · <b class="bwon">★ beaten</b>' : '') + '</span><span class="bcardbtns"><button class="btn small go" type="button" data-wplay="' + w.id + '">▶ Play</button> <button class="btn small" type="button" data-wedit="' + w.id + '">🔨 Build</button> <button class="btn small bdots" type="button" data-more="' + w.id + '" aria-expanded="false" aria-label="More for ' + escAttr(w.name) + '">•••</button></span><span class="bcardmore"><button class="btn small" type="button" data-wshare="' + w.id + '">📤 Share</button> <button class="btn small bdel" type="button" data-wdel="' + w.id + '">Delete</button> <button class="btn small ghost" type="button" data-less>◀ Back</button></span></li>').join('') + '</ul>'
    : '<div class="bmake bnew bfirst"><i class="bico" aria-hidden="true">🗺️</i><h2>Your own world</h2><p class="bmk">Put your levels on a map, with a castle at the end.</p><div class="bnew">' + make + '</div></div>';
}
function listBind(root, again) {
  $$('[data-wpic]', root).forEach((c) => paintMap(c, world(c.dataset.wpic), true)); const on = (s, f) => $$(s, root).forEach((x) => x.addEventListener('click', () => { SFX.click(); f(x); }));
  on('[data-wplay]', (x) => { const w = world(x.dataset.wplay); if (!w.lv.length) { edit(w.id); return; } play(w.id); }); on('[data-wedit]', (x) => edit(x.dataset.wedit)); on('[data-wshare]', (x) => shareWorld(world(x.dataset.wshare)));
  on('[data-wdel]', (x) => X.sure(x, () => { G.progress.myWorlds = worlds().filter((w) => w.id !== x.dataset.wdel); save(); toast('The world is gone. Its levels are still here.', 1800); again(); }));
  on('#kwNew', () => { const names = worlds().map((w) => w.name); let n = 1; while (names.indexOf('My world ' + n) >= 0) n++; const w = norm({ id: newId('w'), name: 'My world ' + n }); G.progress.myWorlds.push(w); save(); edit(w.id); }); on('#kwCode', () => enter());
}

/* ============================================================ THE MAP: one island, drawn in chunky pixels; upright it is turned on its side */
let view = null;   /* { id, edit, sel, pick, drag } while a map is on the screen */
const upright = (c) => c.clientHeight > c.clientWidth * 1.05;
/* a little room is kept all round, so nothing hangs over the edge */
const inX = (v, n) => 0.02 + 0.96 * (v + 0.5) / n, inY = (v, n) => 0.07 + 0.88 * (v + 0.5) / n;
const place = (at, up) => (up ? [inX(at[1], ROWSM), inY(at[0], COLS)] : [inX(at[0], COLS), inY(at[1], ROWSM)]);
function rnd(seed) { let s = 0; for (const c of String(seed)) s = Math.imul(s ^ c.charCodeAt(0), 16777619) >>> 0; return () => { s = Math.imul(s ^ (s >>> 15), 2246822519) >>> 0; s = (s + 0x9e3779b9) >>> 0; return ((s ^ (s >>> 13)) >>> 0) / 4294967296; }; }
function paintMap(c, w, small) {
  if (!w) return; const up = !small && upright(c); if (!small) { c.width = Math.max(120, Math.round(c.clientWidth / 2)); c.height = Math.max(90, Math.round(c.clientHeight / 2)); }
  const g = c.getContext('2d'), W = c.width, H = c.height, K = LOOKS[w.look], R = (k, x, y, a, b) => { g.fillStyle = k; g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(a)), Math.max(1, Math.round(b))); }, z = small ? 0.5 : 1, rand = rnd(w.id), S = 4 * z;
  R(K[4], 0, 0, W, H); for (let i = 0; i < W * H / 260 / z; i++) R('rgba(255,255,255,.13)', rand() * W, rand() * H, 6 * z, 1);
  /* the island: rounded, with a wobbly edge and a beach round it */
  const wob = [0, 1, 2, 3, 4, 5].map(() => rand() * 6.3), inside = (x, y, m) => { const a = (x / W - 0.5) * 2, b = (y / H - 0.5) * 2, t = Math.atan2(b, a), e = 0.02 * Math.sin(t * 3 + wob[0]) + 0.022 * Math.sin(t * 5 + wob[1]) + 0.016 * Math.sin(t * 9 + wob[2]); return Math.pow(Math.abs(a), 7) + Math.pow(Math.abs(b), 7) < Math.pow(0.965 + e - m, 7); };
  for (let y = 0; y < H; y += S) for (let x = 0; x < W; x += S) { if (inside(x + S / 2, y + S / 2, 0)) R(inside(x + S / 2, y + S / 2, 0.035) ? ((x / S + y / S) % 2 && rand() < 0.35 ? K[3] : K[2]) : w.look === 4 ? '#4a4f86' : w.look === 5 ? '#7a4a3a' : '#f0dfae', x, y, S, S); }
  const P = (n) => { const q = place(n.at, up); return [q[0] * W, q[1] * H]; }, line = w.lv.concat(w.castle || []), near = [];
  const road = (a, b, col, rim) => { const p = P(a), q = P(b), d = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(d / (3 * z))); for (let pass = 0; pass < 2; pass++) for (let i = 0; i <= n; i++) { const t = i / n, k = Math.sin(t * Math.PI) * d * 0.09, x = p[0] + (q[0] - p[0]) * t - (q[1] - p[1]) / (d || 1) * k, y = p[1] + (q[1] - p[1]) * t + (q[0] - p[0]) / (d || 1) * k, s = (pass ? 5 : 8) * z; if (!pass) near.push([x, y]); R(pass ? col : rim, x - s / 2, y - s / 2, s, s); } };
  for (let i = 1; i < line.length; i++) { const on = view && !view.edit ? !!w.done[line[i - 1].b] : true; road(line[i - 1], line[i], on ? '#ffe9a8' : '#8b8576', '#5a4326'); }
  if (w.secret && (view && view.edit || w.found || small)) { const o = w.lv.filter((n) => n.b === w.secret.on)[0]; if (o) road(o, w.secret, '#d9a4ff', '#4c2a78'); }
  for (const n of all(w)) near.push(P(n));
  /* what grows there: never on the road */
  const px = (k) => k * z, tree = [
    (x, y, r) => { R('#6b4024', x - px(1), y - px(3), px(3), px(4)); R(r < 0.5 ? '#2c6b38' : '#3a7f3f', x - px(5), y - px(11), px(11), px(8)); R('#5fbf66', x - px(3), y - px(12), px(6), px(3)); },
    (x, y, r) => { if (r < 0.7) { R('#5b3a24', x - px(1), y - px(2), px(2), px(3)); for (let i = 0; i < 4; i++) { R('#2f6b57', x - px(1 + (3 - i) * 0 + i * 1.5), y - px(13 - i * 3), px(2 + i * 3), px(3)); } R('#fff', x - px(1), y - px(14), px(3), px(2)); } else { R('#fff', x - px(3), y - px(5), px(7), px(6)); R('#fff', x - px(2), y - px(10), px(5), px(5)); R('#1b1220', x - px(1), y - px(8), px(1), px(1)); R('#1b1220', x + px(1), y - px(8), px(1), px(1)); R('#ff8a3c', x, y - px(7), px(2), px(1)); R('#e8364b', x - px(2), y - px(5), px(6), px(1)); } },
    (x, y, r) => { R('#8a5a2f', x, y - px(9), px(2), px(10)); R('#3f9a4c', x - px(5), y - px(11), px(12), px(2)); R('#3f9a4c', x - px(3), y - px(13), px(8), px(2)); R('#2c7a3a', x - px(6), y - px(9), px(3), px(2)); R('#2c7a3a', x + px(5), y - px(9), px(3), px(2)); },
    (x, y, r) => { R('#fff', x, y - px(6), px(2), px(7)); R(r < 0.5 ? '#e8364b' : '#5fbfe8', x - px(3), y - px(13), px(8), px(8)); R('#fff', x - px(1), y - px(11), px(4), px(1)); R('#fff', x - px(1), y - px(11), px(1), px(4)); },
    (x, y, r) => { const h = 9 + Math.round(r * 9); R('#161937', x - px(4), y - px(h), px(9), px(h + 1)); for (let a = 0; a < h - 3; a += 4) for (let b = 0; b < 2; b++) R((a + b * 3 + h) % 3 ? '#f6c445' : '#3b4078', x - px(2) + px(b * 4), y - px(h - 2 - a), px(2), px(2)); },
    (x, y, r) => { if (r < 0.35) { R('#2f1c22', x - px(7), y - px(4), px(15), px(5)); R('#2f1c22', x - px(4), y - px(9), px(9), px(5)); R('#ff7a2c', x - px(2), y - px(10), px(5), px(3)); R('#ffc04a', x - px(1), y - px(6), px(2), px(6)); } else { R('#2f1c22', x - px(3), y - px(4), px(7), px(5)); R('#7a525c', x - px(2), y - px(5), px(4), px(2)); } }][w.look];
  const got = []; for (let i = 0; i < 260 && got.length < (small ? 18 : 34); i++) { const x = W * (0.07 + rand() * 0.86), y = H * (0.17 + rand() * 0.75), r = rand(); if (inside(x, y, 0.09) && near.every((q) => Math.hypot(q[0] - x, q[1] - y + 4 * z) > 21 * z) && got.every((q) => Math.hypot(q[0] - x, q[1] - y) > 15 * z)) got.push([x, y, r]); }
  got.sort((a, b) => a[1] - b[1]).forEach((q) => tree(q[0], q[1], q[2]));
  if (small) for (const n of all(w)) { const p = P(n); R('#1b1220', p[0] - 5, p[1] - 5, 10, 10); R(n === w.castle ? '#c04a5c' : n === w.secret ? '#a45ae0' : '#f6c445', p[0] - 4, p[1] - 4, 8, 8); }
}
const castlePic = '<svg viewBox="0 0 20 18" width="38" height="34" shape-rendering="crispEdges" aria-hidden="true"><path fill="#1b1220" d="M0 4h4v2h2V4h2V1h1V0h5v3h-4v1h2v2h2V4h2v2h1V4h3v14H0z"/><path fill="#b9a9c9" d="M1 7h18v10H1z"/><path fill="#d9cbe6" d="M1 5h2v3H1zM17 5h2v3h-2zM7 5h2v3H7zM11 5h2v3h-2z"/><path fill="#1b1220" d="M8 11h4v7H8z"/><path fill="#e8364b" d="M10 1h4v1h-4z"/><path fill="#f6c445" d="M4 10h2v2H4zM14 10h2v2h-2z"/></svg>';

/* ---- the screen: playing it, or building it ---- */
function show(html) { showScreen(html); el.screen.classList.add('kwmode'); const c = el.screen.querySelector('.scrc'); if (c) c.classList.add('kwscr'); el.stageLbl.textContent = view && !view.edit ? 'MY WORLDS' : 'BUILDER MODE'; }
function nodeHtml(w, n, i) {
  const e = view.edit, op = e || isOpen(w, n), k = n === w.castle ? 'castle' : n === w.secret ? 'secret' : 'lv', b = byId(n.b), done = !e && w.done[n.b]; if (k === 'secret' && !e && !w.found) return '';
  return '<button type="button" class="kwnode ' + k + (done ? ' done' : op ? '' : ' shut') + (view.sel === n.b ? ' sel' : '') + '" data-node="' + escAttr(n.b) + '" aria-label="' + (k === 'castle' ? 'Castle: ' : k === 'secret' ? 'Secret level: ' : 'Level ' + (i + 1) + ': ') + escAttr(b.name) + (op ? '' : ', still locked') + '">' + (k === 'castle' ? castlePic : k === 'secret' ? '?' : op ? i + 1 : '🔒') + (done ? '<i>★</i>' : '') + '</button>';
}
function screen() {
  const w = world(view.id); if (!w) { X.menu(); return; } const e = view.edit, tip = e ? guide(w) : ''; if (view.sel && !all(w).some((n) => n.b === view.sel)) view.sel = '';
  if (!e && !view.sel) { const nx = w.lv.filter((n) => isOpen(w, n) && !w.done[n.b])[0] || (w.castle && isOpen(w, w.castle) && !w.done[w.castle.b] ? w.castle : null); view.sel = (nx || all(w).filter((n) => n.b === w.pos)[0] || w.lv[0] || {}).b || ''; }
  show(scrHead('kwBack', e ? '<input class="bname kwtitle" id="kwName" maxlength="24" value="' + escAttr(w.name) + '" aria-label="World name">' : escAttr(w.name), e ? '<button class="btn small go" type="button" id="kwPlay">▶ Play</button>' : '<button class="btn small" type="button" id="kwEdit">🔨 Build</button>') +
    '<div class="kwmap" id="kwMap"><canvas id="kwCv" aria-hidden="true"></canvas>' + (tip ? '<p class="kwtip" role="status">🎓 ' + tip + '</p>' : '') + all(w).map((n) => nodeHtml(w, n, w.lv.indexOf(n))).join('') + (e ? '' : '<canvas id="kwKin" aria-hidden="true"></canvas>') + '</div><div class="kwbar" id="kwBar"></div>');
  const on = (s, f) => { const x = $(s); if (x) x.addEventListener('click', () => { SFX.click(); f(); }); };
  on('#kwBack', () => { const was = view.back; view = null; if (was) was(); else X.menu('worlds'); }); on('#kwPlay', () => { if (!w.lv.length) { toast('Put a level on the map first.', 1600); return; } play(w.id); }); on('#kwEdit', () => edit(w.id));
  const nm = $('#kwName'); if (nm) { nm.addEventListener('keydown', (ev) => { ev.stopPropagation(); if (ev.key === 'Enter') nm.blur(); }); nm.addEventListener('change', () => { change((q) => { q.name = clean(nm.value, 24).trim() || q.name; }, true); }); }
  lay(); bar(w); $$('.kwnode').forEach((x) => { if (e) dragNode(x); else x.addEventListener('click', () => walk(x.dataset.node)); });
}
function lay() {
  const m = $('#kwMap'), w = view && world(view.id); if (!m || !w) return; const c = $('#kwCv'), up = upright(m); paintMap(c, w);
  $$('.kwnode', m).forEach((x) => { const n = all(w).filter((q) => q.b === x.dataset.node)[0]; if (n) put(x, n.at, up); }); const k = $('#kwKin'); if (k) { uiCast(k, ['kinan'], 1.4); const n = all(w).filter((q) => q.b === (w.pos || view.sel))[0] || w.lv[0]; k.hidden = !n; if (n) put(k, n.at, up); }
}
const put = (x, at, up) => { const p = place(at, up); x.style.left = p[0] * 100 + '%'; x.style.top = p[1] * 100 + '%'; };
window.addEventListener('resize', () => { if (view && $('#kwMap')) requestAnimationFrame(lay); });
function change(f, quiet) { const w = world(view.id); if (!w) return; f(w); w.won = w.won && all(w).every((n) => w.done[n.b]) ? 1 : 0; save(); if (!quiet) screen(); }

/* ---- playing it ---- */
function play(id) { AudioSys.init(); view = { id: id, edit: false, sel: '' }; Music.play('map'); screen(); }
function walk(id) {
  const w = world(view.id), n = all(w).filter((q) => q.b === id)[0]; if (!n) return; if (!isOpen(w, n)) { SFX.pop(); toast(n === w.castle ? '🏰 Beat every level first. Then the castle opens!' : '🔒 Beat the level before it first.', 1600); return; }
  SFX.click(); view.sel = id; w.pos = id; save(); const k = $('#kwKin'); if (k) { k.hidden = false; put(k, n.at, upright($('#kwMap'))); } $$('.kwnode').forEach((x) => x.classList.toggle('sel', x.dataset.node === id)); bar(w);
}
function start(w, n) { const b = byId(n.b), go = () => playCustom(b, { world: w.id }); w.pos = n.b; save(); if (!X.heavyAsk(b, go)) go(); }
/* he beat a level that he started from this map */
function won(id, b, got, total) {
  const w = world(id), n = w && all(w).filter((q) => q.b === b.id)[0]; if (!n) return false; const had = isOpen(w, w.castle || n), first = !w.done[b.id]; w.done[b.id] = 1; w.pos = b.id; (G.progress.bLearn = G.progress.bLearn || {}).world = 1; let say = first ? '⭐ <b>' + escAttr(b.name) + '</b> beaten!' : '⭐ Again!';
  if (w.secret && !w.found && w.secret.on === b.id && got >= total && total > 0) { w.found = 1; say = '❓ <b>You found the secret level!</b>'; }
  else if (w.castle && n !== w.castle && first && !had && isOpen(w, w.castle)) say = '🏰 <b>The castle is open!</b>';
  const end = !w.won && (w.castle ? !!w.done[w.castle.b] : w.lv.every((q) => w.done[q.b])); if (end) w.won = 1; save(); view = { id: w.id, edit: false, sel: '' };
  if (end) {
    view = null; show('<div class="kwend"><p class="eyebrow">' + escAttr(w.name) + '</p><h1 class="title"><span class="t1">You beat</span><span class="t2">the whole world!</span></h1><canvas id="kwCast" class="kwcast" aria-hidden="true"></canvas>' + (w.secret && !w.found ? '<p class="wrapnote">❓ Psst... there is still a secret somewhere. Get every candle!</p>' : '') + '<div class="btnrow"><button class="btn go" type="button" id="kwOn">Back to the map</button><button class="btn" type="button" id="kwSh">📤 Share it</button></div></div>');
    uiCast($('#kwCast'), ['mom', 'kinan', 'dad'], window.innerHeight < 500 ? 2 : 3); confetti(); SFX.win(); $('#kwOn').addEventListener('click', () => { SFX.click(); play(w.id); }); $('#kwSh').addEventListener('click', () => { SFX.click(); shareWorld(w); });
  } else { Music.play('map'); screen(); toast(say, 2200); }
  return true;
}

/* ---- building it ---- */
function edit(id) { view = { id: id, edit: true, sel: '' }; Music.play('title'); screen(); }
/* the first time: three little steps that make a real world */
function guide(w) { const p = G.progress; if (p.bLearn && p.bLearn.world) return ''; if (!levels().length) return 'You need a level first. Go ◀ Back and make one, then come here again.'; if (!w.lv.length) return 'Press <b>+ Level</b> and pick one of your levels.'; if (!view.moved) return 'There it is! <b>Drag it</b> to where you want it.'; return 'Now press <b>▶ Play</b> and beat it. Add more levels any time!'; }
function bar(w) {
  const B = $('#kwBar'), n = all(w).filter((q) => q.b === view.sel)[0], b = n && byId(n.b); let h = '';
  if (!view.edit) h = n ? '<b>' + (n === w.castle ? '🏰 ' : n === w.secret ? '❓ ' : w.lv.indexOf(n) + 1 + '. ') + escAttr(b.name) + '</b><button type="button" class="btn go" id="kwGo">▶ Play</button>' : '<span>No levels here yet.</span>';
  else if (n) h = '<b>' + (n === w.castle ? '🏰 ' : n === w.secret ? '❓ ' : w.lv.indexOf(n) + 1 + '. ') + escAttr(b.name) + '</b><button type="button" class="btn small" id="kwOther">Pick another</button>' + (n !== w.castle && n !== w.secret && w.lv.length > 1 ? '<button type="button" class="btn small" id="kwEarly"' + (w.lv.indexOf(n) ? '' : ' disabled') + '>◀ Earlier</button><button type="button" class="btn small" id="kwLate"' + (w.lv.indexOf(n) < w.lv.length - 1 ? '' : ' disabled') + '>Later ▶</button>' : '') + (n === w.secret ? '<button type="button" class="btn small" id="kwOn">🕯️ Found in: level ' + (w.lv.map((q) => q.b).indexOf(n.on) + 1) + '</button>' : '') + '<button type="button" class="btn small ghost" id="kwOff">Take it off</button>';
  else h = '<button type="button" class="btn small go" id="kwAdd"' + (w.lv.length < MAXL ? '' : ' disabled') + '>+ Level</button><button type="button" class="btn small" id="kwCastle"' + (w.castle ? ' disabled' : '') + '>🏰 Castle</button><button type="button" class="btn small" id="kwSecret"' + (w.secret ? ' disabled' : '') + '>❓ Secret</button><button type="button" class="btn small" id="kwLook">🎨 ' + LOOKS[w.look][1] + '</button><button type="button" class="btn small" id="kwShare">📤 Share</button><button type="button" class="btn small ghost" id="kwHelp" aria-label="Show me how">🎓</button>';
  B.innerHTML = h; const on = (s, f) => { const x = $(s, B); if (x) x.addEventListener('click', () => { SFX.click(); f(); }); }, move = (d) => change((q) => { const i = q.lv.map((z) => z.b).indexOf(n.b), z = q.lv.splice(i, 1)[0]; q.lv.splice(i + d, 0, z); });
  on('#kwGo', () => start(w, n)); on('#kwAdd', () => pick('lv')); on('#kwCastle', () => pick('castle')); on('#kwSecret', () => { if (!w.lv.length) { toast('Put a normal level on the map first.', 1600); return; } pick('secret'); }); on('#kwShare', () => shareWorld(w)); on('#kwLook', () => change((q) => { q.look = (q.look + 1) % LOOKS.length; }));
  on('#kwHelp', () => { if (G.progress.bLearn) delete G.progress.bLearn.world; view.moved = false; screen(); if (w.lv.length) toast('Drag the levels, tap one to change it, press + Level for more.', 2600); }); on('#kwEarly', () => move(-1)); on('#kwLate', () => move(1)); on('#kwOther', () => pick(n === w.castle ? 'castle' : n === w.secret ? 'secret' : 'lv', n.b));
  on('#kwOff', () => { view.sel = ''; change((q) => { if (q.castle && q.castle.b === n.b) q.castle = null; else if (q.secret && q.secret.b === n.b) { q.secret = null; q.found = 0; } else q.lv = q.lv.filter((z) => z.b !== n.b); delete q.done[n.b]; }); });
  on('#kwOn', () => change((q) => { const ids = q.lv.map((z) => z.b); q.secret.on = ids[(ids.indexOf(q.secret.on) + 1) % ids.length]; }));
}
/* a finger picks it up and puts it on another place; a short touch chooses it */
function dragNode(x) {
  let from = null; x.addEventListener('pointerdown', (e) => { from = [e.clientX, e.clientY]; view.drag = false; try { x.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ } e.preventDefault(); });
  const cell = (e) => { const r = $('#kwMap').getBoundingClientRect(), u = Math.max(0, Math.min(0.999, (e.clientX - r.left) / r.width)), v = Math.max(0, Math.min(0.999, (e.clientY - r.top) / r.height)); const cl = (q, n) => Math.max(0, Math.min(n - 1, Math.floor(q * n))), a = (u - 0.02) / 0.96, b = (v - 0.07) / 0.88; return upright($('#kwMap')) ? [cl(b, COLS), cl(a, ROWSM)] : [cl(a, COLS), cl(b, ROWSM)]; };
  x.addEventListener('pointermove', (e) => { if (!from) return; if (!view.drag && Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 9) { view.drag = true; x.classList.add('drag'); } if (view.drag) { const r = $('#kwMap').getBoundingClientRect(); x.style.left = (e.clientX - r.left) + 'px'; x.style.top = (e.clientY - r.top) + 'px'; } });
  const end = (e) => { if (!from) return; from = null; const id = x.dataset.node; if (!view.drag) { SFX.click(); view.sel = view.sel === id ? '' : id; screen(); return; } view.drag = false; const at = cell(e); view.moved = true; change((w) => { const n = all(w).filter((q) => q.b === id)[0]; if (n && !taken(w, at, n)) { n.at = at; SFX.stomp(); } else SFX.pop(); }); };
  x.addEventListener('pointerup', end); x.addEventListener('pointercancel', () => { from = null; view.drag = false; screen(); }); x.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); view.sel = x.dataset.node; screen(); } });
}
function pick(kind, old) {
  const w = world(view.id), used = all(w).map((n) => n.b), list = levels().filter((b) => { buildId(b); return !b.practice && (kind === 'castle' ? hasBoss(b) && !(w.castle && w.castle.b === b.id) : used.indexOf(b.id) < 0); }), a = levels();   /* (a boss level that is on the map already can move into the castle: it said "put a boss in one of your levels" to somebody who had) */
  show(scrHead('kwBack', kind === 'castle' ? 'The castle' : kind === 'secret' ? 'The secret level' : 'Which level?') + (list.length ? '<ul class="buildgrid">' + list.map((b) => '<li class="bcard"><canvas width="180" height="60" data-thumb="' + a.indexOf(b) + '" aria-hidden="true"></canvas><b class="bname kwname">' + escAttr(b.name) + '</b><button class="btn small go" type="button" data-use="' + a.indexOf(b) + '">' + (used.indexOf(b.id) < 0 ? 'Use this one' : '🏰 Move it to the castle') + '</button></li>').join('') + '</ul>'
    : '<div class="bmake bone"><p class="bmk">' + (kind === 'castle' ? (w.castle ? 'No other level of yours has a boss yet.' : 'A castle needs a level with a boss in it.') + ' Put a boss in one of your levels, or copy a story stage that has one.' : a.length ? 'All your levels are on the map already. Make another one!' : 'You have no levels yet. Go ◀ Back and make one!') + '</p></div>'));
  $$('canvas[data-thumb]', el.screen).forEach((c) => X.thumb(c, a[Number(c.dataset.thumb)])); X.scenes((c) => a[Number(c.dataset.thumb)]); $('#kwBack').addEventListener('click', () => { SFX.click(); screen(); });
  $$('[data-use]', el.screen).forEach((x) => x.addEventListener('click', () => { SFX.stomp(); const b = a[Number(x.dataset.use)]; save(); view.sel = old ? b.id : ''; change((q) => { q.lv = q.lv.filter((z) => z.b !== b.id); if (q.secret && q.secret.b === b.id) { q.secret = null; q.found = 0; } const n = old ? all(q).filter((z) => z.b === old)[0] : null; if (n) { n.b = b.id; if (q.secret && q.secret.on === old) q.secret.on = b.id; delete q.done[old]; } else if (kind === 'castle') q.castle = { b: b.id, at: free(q, CASTLE) }; else if (kind === 'secret') q.secret = { b: b.id, at: free(q, SECRET), on: q.lv[q.lv.length - 1].b }; else q.lv.push({ b: b.id, at: free(q, SLOTS[q.lv.length]) }); }); }));
}

/* ============================================================ SHARING: only what somebody has beaten the way it is now */
const KEYS = ['name', 'theme', 'w', 'h', 'g', 'candles', 'foes', 'gifts', 'start', 'goal', 'checkpoint', 'boss', 'bossAt', 'look', 'e', 'x'];
function pack(b) { const o = {}; for (const k of KEYS) if (b[k] != null) o[k] = b[k]; if (o.x && o.x.boss && o.x.boss.bot) o.x = Object.assign({}, o.x, { boss: Object.assign({}, o.x.boss, { bot: undefined }) }); return o; }
async function code(kind, o) { const bytes = new TextEncoder().encode(JSON.stringify(o)), head = 'K' + kind + (MOVE_ZIP ? 1 : 0), data = moveB64(MOVE_ZIP ? await moveZip(bytes, false) : bytes); return head + '.' + data + '.' + moveCheck(head + data); }
const levelCode = (b) => code('L', pack(b));
const worldCode = (w) => { const i = (id) => all(w).map((n) => n.b).indexOf(id); return code('W', { name: w.name, look: w.look, n: w.lv.length, c: w.castle ? 1 : 0, s: w.secret ? i(w.secret.on) : -1, at: all(w).map((n) => n.at), lv: all(w).map((n) => pack(byId(n.b))) }); };
/* unzip, but never more than BIG: a tiny code must not be able to fill the memory */
async function unzip(bytes) { const rd = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), out = []; let n = 0; for (;;) { const r = await rd.read(); if (r.done) break; n += r.value.length; if (n > BIG) { rd.cancel().catch(() => {}); throw new Error('too big'); } out.push(r.value); } const all1 = new Uint8Array(n); let k = 0; for (const q of out) { all1.set(q, k); k += q.length; } return all1; }
/* plain values only, short words only, nothing deep: whatever a stranger typed into it */
function scrub(v, deep) {
  if (deep > 9) return null; if (typeof v === 'string') return v.length > 40000 ? '' : v.replace(/[<>&"'`\\]/g, ''); if (typeof v === 'number') return Number.isFinite(v) && Math.abs(v) < 1e6 ? v : 0; if (typeof v === 'boolean' || v == null) return v == null ? null : v;
  if (Array.isArray(v)) return v.slice(0, 6000).map((q) => scrub(q, deep + 1)); const o = {}; for (const k of Object.keys(v).slice(0, 4000)) if (/^[A-Za-z0-9_-]{1,24}$/.test(k) && !/^(__proto__|constructor|prototype)$/.test(k)) o[k] = scrub(v[k], deep + 1); return o;
}
const pair = (q, b) => Array.isArray(q) && Number.isInteger(q[0]) && Number.isInteger(q[1]) && q[0] >= 0 && q[0] < b.w && q[1] >= -45 && q[1] < 15;
function fromPack(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return null; const s = scrub(o, 0), b = {}; for (const k of KEYS) if (s[k] != null) b[k] = s[k]; if (!Number.isInteger(b.w) || !Number.isInteger(b.theme)) return null;
  try { if (!bNorm(b)) return null; } catch (e) { return null; }
  b.name = clean(b.name, 24).trim() || 'A level'; b.candles = b.candles.filter((q) => pair(q, b)).slice(0, 900); b.foes = b.foes.filter((q) => pair(q, b) && typeof q[2] === 'string').slice(0, 300); if (!pair(b.start, b)) return null; if (b.goal && !pair(b.goal, b)) return null; if (b.checkpoint && !pair(b.checkpoint, b)) delete b.checkpoint; for (const k in b.gifts) if (!/^\d+$/.test(k) || typeof b.gifts[k] !== 'string') delete b.gifts[k];
  b.folder = 'done'; b.mail = 1; return b;
}
/* any text with a code in it (a whole link too) -> { level } or { world }, or { bad: why } */
async function read(text) {
  const t = String(text || '').replace(/\s+/g, ''), m = /(K([LWBTA])([01]))\.([A-Za-z0-9_-]+)\.([0-9a-z]{7})/.exec(t); if (!m) return { bad: /K[01]\.[A-Za-z0-9_-]{8}/.test(t) ? 'That is a code for a whole save. It goes in Menu, Settings, Move my save.' : 'Hmm, that code doesn\'t work. Copy all of it again, from the first letter to the last.' };
  if (m[4].length > BIG || moveCheck(m[1] + m[4]) !== m[5]) return { bad: 'A piece of the code is missing or wrong. Copy all of it again.' }; if (m[3] === '1' && !MOVE_ZIP) return { bad: 'This browser is too old to open the code.' };
  try {
    const raw = moveUnB64(m[4]), o = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(m[3] === '1' ? await unzip(raw) : raw)); if (m[2] === 'A') return { all: o }; if (m[2] === 'L') { const b = fromPack(o); return b ? { level: b } : { bad: 'That level is broken, so it was left alone.' }; }
    if (m[2] === 'B' || m[2] === 'T') { const q = X.party().unpack(m[2], scrub(o, 0)); return q ? { party: q } : { bad: 'That one is broken, so it was left alone.' }; }
    const lv = (Array.isArray(o.lv) ? o.lv : []).slice(0, MAXL + 2).map(fromPack), n = o.n | 0, c = o.c ? 1 : 0, s = Number.isInteger(o.s) ? o.s : -1; if (n < 1 || n > MAXL || lv.length !== n + c + (s >= 0 ? 1 : 0) || lv.indexOf(null) >= 0 || s >= n) return { bad: 'That world is broken, so it was left alone.' };
    const at = (Array.isArray(o.at) ? o.at : []).map(spot); return { world: { name: clean(o.name, 24).trim() || 'A world', look: LOOKS[o.look] ? o.look : 0, n: n, c: c, s: s, at: at, lv: lv } };
  } catch (e) { return { bad: 'That code is broken, so it was left alone.' }; }
}
const linkOf = (c) => location.origin + location.pathname + '#k=' + c;
const framed = () => { try { return window.top !== window || !/^https?:$/.test(location.protocol); } catch (e) { return true; } };   /* inside another page there is no address to give away */
function shareLevel(b, home) { if (!beaten(b)) { tryFirst('Beat <b>' + escAttr(b.name) + '</b> first, all the way from the start. Then you can share it!', () => { const go = () => playCustom(b); if (!X.heavyAsk(b, go)) go(); }, home); return; } send(b.name, 'level', levelCode(b), X.heavy(b), home); }
function shareWorld(w) {
  if (!w) return; if (!w.lv.length) { toast('Put a level on the map first.', 1600); return; } const no = all(w).filter((n) => !beaten(byId(n.b)))[0]; if (no) { tryFirst('Every level in it must be beaten first. This one isn\'t yet: <b>' + escAttr(byId(no.b).name) + '</b>.', () => { const b = byId(no.b), go = () => playCustom(b); if (!X.heavyAsk(b, go)) go(); }); return; }
  send(w.name, 'world', worldCode(w), all(w).some((n) => X.heavy(byId(n.b))));
}
function tryFirst(h, go, home) { const back = view; view = null; show(scrHead('kwBack', 'Almost!') + '<div class="bmake bone"><i class="bico" aria-hidden="true">🏁</i><p class="bmk">' + h + '</p><div class="btnrow"><button class="btn go" type="button" id="kwTry">▶ Play it now</button></div></div>'); $('#kwBack').addEventListener('click', () => { SFX.click(); if (home) home(); else if (back) { view = back; screen(); } else X.menu(); }); $('#kwTry').addEventListener('click', () => { SFX.click(); go(); }); }
function send(name, what, made, heavy, home) {   /* home: where ◀ Back goes when it was not the map or the list */
  const back = view; view = null; show(scrHead('kwBack', 'Share') + '<p class="lede mid kwwhat">📤 <b>' + escAttr(name) + '</b>' + (heavy ? ' <span class="tiny">⚖️ heavy: slow on old phones</span>' : '') + '</p><div class="kwsend"><canvas id="kwQr" class="kwqr" hidden role="img" aria-label="QR code of this ' + what + '"></canvas><div class="kwcode"><p class="tiny" id="kwSay">Making the code…</p><textarea id="kwTxt" readonly rows="3" aria-label="The code"></textarea><div class="btnrow"><button class="btn go" type="button" id="kwCopy" disabled>📋 Copy the code</button><button class="btn" type="button" id="kwLink" hidden>✉️ Send a link</button></div></div></div>');
  $('#kwBack').addEventListener('click', () => { SFX.click(); if (home) home(); else if (back) { view = back; screen(); } else X.menu(); });
  made.then((c) => {
    const t = $('#kwTxt'); if (!t) return; t.value = c; const link = linkOf(c), q = framed() || link.length > 1500 ? null : qrMatrix(link), copy = (v, h) => { const box = () => { t.focus(); t.select(); toast('Press and hold the code to copy it.', 2200); }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(() => toast(h, 2200), box); else box(); };
    if (q) moveDrawQr($('#kwQr'), q); $('#kwSay').innerHTML = (q ? '<b>Same room?</b> Point the other phone\'s camera at the picture.<br><b>Far away?</b> Copy the code and send it. ' : 'This one is too big for a picture. Copy the code and send it. ') + 'They open it with 🗺️ My worlds, 📥 Enter a code.';
    const cp = $('#kwCopy'); cp.disabled = false; cp.addEventListener('click', () => { SFX.click(); copy(c, '📋 Copied! Now paste it in a message.'); }); const l = $('#kwLink'); if (!framed() && navigator.share && link.length < 8000) { l.hidden = false; l.addEventListener('click', () => { SFX.click(); navigator.share({ title: 'Kinan vs Mom', text: 'Try my ' + what + ': ' + name, url: link }).catch(() => {}); }); }
  }).catch(() => { const s = $('#kwSay'); if (s) s.textContent = 'The code could not be made on this browser.'; });
}

/* ============================================================ A CODE FROM SOMEBODY */
function enter(text, tab, back) {
  view = null; show(scrHead('kwBack', 'Enter a code') + '<div class="kkbox codebox"><i class="bico" aria-hidden="true">📥</i><p>Did somebody send you a code? Paste it here.</p><textarea id="kwIn" class="kwin" rows="4" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="The code"></textarea><p class="wrapnote" id="kwMsg" role="status"></p><div class="btnrow"><button class="btn go" type="button" id="kwOpen">Open it</button></div></div>');
  const t = $('#kwIn'); t.addEventListener('keydown', (e) => e.stopPropagation()); $('#kwBack').addEventListener('click', () => { SFX.click(); if (back) back(); else X.menu(tab || 'worlds'); });
  const go = async () => { const r = await read(t.value); if ($('#kwIn') !== t) return; if (r.bad) { SFX.pop(); $('#kwMsg').textContent = r.bad; return; } mail(r); }; $('#kwOpen').addEventListener('click', () => { SFX.click(); go(); }); if (text) { t.value = text; return go(); } return null;
}
function mail(r) {
  if (r.all) { X.keep().show(r.all); return; }
  if (r.party) {
    const o = r.party, P = X.party(), track = o.id[0] === 't', no = P.full(o); show(scrHead('kwBack', '📬 For you!') + '<div class="bmake bone kwmail"><canvas width="432" height="192" id="kwPic" aria-hidden="true"></canvas><h2>' + escAttr(o.name) + '</h2><p class="tiny">' + (track ? 'A Family Kart track' : 'A Family Brawl stage') + '</p>' + (no ? '<p class="wrapnote">There is no room. Delete one of yours first.</p>' : '') + '<div class="btnrow"><button class="btn go" type="button" id="kwKeep"' + (no ? ' disabled' : '') + '>▶ Keep it and play</button><button class="btn ghost" type="button" id="kwNo">No, thanks</button></div></div>');
    P.pic($('#kwPic'), o); for (const q of ['#kwBack', '#kwNo']) $(q).addEventListener('click', () => { SFX.click(); X.menu('party'); }); $('#kwKeep').addEventListener('click', () => { SFX.click(); const k = P.keep(o); if (k) P.go(k); }); return;
  }
  const L = r.level ? [r.level] : r.world.lv, name = r.level ? r.level.name : r.world.name, sigs = levels().map((b) => mineSig(b)), old = (b) => { const i = sigs.indexOf(mineSig(b)); return i < 0 ? null : levels()[i]; }, need = r.level && old(r.level) ? 0 : L.length, room = MAXB - levels().length, heavy = L.some((b) => X.heavy(b)), full = need > room || r.world && worlds().length >= MAXW;
  show(scrHead('kwBack', '📬 For you!') + '<div class="bmake bone kwmail"><canvas width="240" height="' + (r.world ? 120 : 80) + '" id="kwPic" aria-hidden="true"></canvas><h2>' + escAttr(name) + '</h2><p class="tiny">' + (r.world ? 'A world with ' + r.world.n + (r.world.n === 1 ? ' level' : ' levels') + (r.world.c ? ' and a castle' : '') : 'A level') + (heavy ? ' · ⚖️ heavy: it may be slow on an old phone' : '') + '</p>' + (full ? '<p class="wrapnote">There is no room: ' + (need > room ? 'you have ' + levels().length + ' of ' + MAXB + ' levels, and this needs ' + need + '. Delete some first.' : MAXW + ' worlds is the most. Delete one first.') + '</p>' : '') + '<div class="btnrow"><button class="btn go" type="button" id="kwKeep"' + (full ? ' disabled' : '') + '>▶ Keep it and play</button><button class="btn ghost" type="button" id="kwNo">No, thanks</button></div></div>');
  if (r.level) X.thumb($('#kwPic'), r.level); else { const w = { id: 'w' + name, name: name, look: r.world.look, lv: [], castle: null, secret: null, done: {}, found: 0 }; r.world.at.slice(0, r.world.n).forEach((at, i) => w.lv.push({ b: 'l' + i, at: at || SLOTS[i] })); if (r.world.c) w.castle = { b: 'c', at: r.world.at[r.world.n] || CASTLE }; paintMap($('#kwPic'), w, true); }
  $('#kwBack').addEventListener('click', () => { SFX.click(); X.menu('worlds'); }); $('#kwNo').addEventListener('click', () => { SFX.click(); X.menu(); });
  $('#kwKeep').addEventListener('click', () => {
    SFX.click(); if (full) return; if (r.level) { const had = old(r.level), b = had || r.level; if (!had) { b.name = X.freeName(b.name); buildId(b); levels().push(b); save(); } const go = () => playCustom(b); if (!X.heavyAsk(b, go)) go(); return; }
    const W = r.world, ids = W.lv.map((b) => { b.name = X.freeName(b.name); delete b.id; buildId(b); levels().push(b); return b.id; }), w = norm({ id: newId('w'), name: W.name, look: W.look, lv: ids.slice(0, W.n).map((id, i) => ({ b: id, at: W.at[i] })), castle: W.c ? { b: ids[W.n], at: W.at[W.n] } : null, secret: W.s >= 0 ? { b: ids[W.n + W.c], at: W.at[W.n + W.c], on: ids[W.s] } : null }); worlds(); G.progress.myWorlds.push(w); save(); play(w.id);
  });
}
(function css() {
  const s = document.createElement('style');
  s.textContent = '.kwscr{height:100%;min-height:0;display:flex!important;flex-direction:column;gap:6px!important}.kwmode .scrhead{padding-bottom:0}.kwmap{position:relative;flex:1 1 120px;min-height:120px;border:3px solid var(--ink);border-radius:12px;overflow:hidden;touch-action:none;background:#2f6fb0}#kwCv{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated}' +
    '.stage .kwnode,.kwnode{position:absolute;width:42px;height:42px;margin:-21px 0 0 -21px;padding:0;border:3px solid #1b1220;border-radius:50%;background:#f6c445;box-shadow:inset 0 -4px 0 rgba(0,0,0,.22),0 3px 0 rgba(0,0,0,.35);font:700 19px/1 var(--display),sans-serif;color:#1b1220;display:grid;place-items:center;cursor:pointer;touch-action:none;z-index:1}.kwnode.done{background:#7be3a3}.kwnode.shut{background:#8b8b9b;font-size:15px}.kwnode.secret{background:#b56cf0;color:#fff}.kwnode.castle{width:52px;height:46px;margin:-26px 0 0 -26px;border:0;background:none;box-shadow:none}.kwnode.castle.shut{filter:grayscale(1) brightness(.7)}.kwnode i{position:absolute;right:-6px;top:-8px;color:#ffe066;font-size:17px;font-style:normal;text-shadow:0 0 0 #1b1220,1px 1px 0 #1b1220,-1px -1px 0 #1b1220,1px -1px 0 #1b1220,-1px 1px 0 #1b1220}.kwnode.sel{outline:4px solid #fff;outline-offset:2px}.kwnode.drag{z-index:4;transform:scale(1.2)}' +
    '#kwKin{position:absolute;transform:translate(-50%,-112%);transition:left .4s ease-in-out,top .4s ease-in-out;pointer-events:none;z-index:2;image-rendering:pixelated}.kwbar{display:flex;flex-wrap:wrap;gap:7px;align-items:center;justify-content:center;min-height:50px;flex:none}.kwbar>b{font-size:17px;margin-right:4px}.kwbar .btn:disabled{opacity:.4}.kwtip{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);width:max-content;max-width:92%;box-sizing:border-box;z-index:3;pointer-events:none;margin:0;background:var(--gold);color:#1b1220;font-weight:700;border-radius:9px;padding:6px 11px;flex:none}input.kwtitle{width:min(100%,300px);box-sizing:border-box;text-align:center;min-height:38px;font:400 20px/1.1 var(--display);color:var(--gold);background:#0c0e22;border:2px solid var(--panel2);border-radius:8px;padding:2px 8px}.kwend{display:grid;justify-items:center;align-content:center;text-align:center;gap:14px;min-height:100%}.kwname{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.kwwhat{margin:0;text-align:center}.kwsend{display:flex;flex-wrap:wrap;gap:16px;justify-content:center;align-items:center}.kwqr{width:min(320px,82vw,calc(100vh - 175px));height:min(320px,82vw,calc(100vh - 175px));image-rendering:pixelated;background:#fff;border-radius:6px}.kwqr[hidden]{display:none}.kwcode{flex:1 1 260px;max-width:460px;display:grid;gap:8px}#kwTxt,.kwin{width:100%;box-sizing:border-box;font:600 16px/1.3 monospace;color:#f4f1e8;background:#0c0e22;border:2px solid var(--panel2);border-radius:9px;padding:7px;word-break:break-all;resize:none}.kwmail{display:grid;justify-items:center;gap:7px;text-align:center}.kwmail canvas{width:min(360px,86vw);height:auto;max-height:38vh;image-rendering:pixelated;border:3px solid var(--ink);border-radius:10px}.kwmail h2{margin:0}.kwcast{margin:0 auto;display:block}.kwmode #kwMsg:empty{display:none}@media (max-height:500px){.kwtip{left:auto;right:8px;transform:none;font-size:13px;padding:4px 9px}.kwend{gap:5px;min-height:0}.kwend .title{margin:0}.kwend .wrapnote{margin:0}.kwmail{gap:3px}.kwmail canvas{max-height:27vh;width:auto}.kwmail p{margin:0}}';
  document.head.appendChild(s);
})();
function filmOn(lv) { view = null; film = lv ? { lv: lv, w: { id: 'wfilm', name: 'My world', lv: [] } } : null; if (film) { lv.forEach((b) => buildId(b)); edit('wfilm'); } }
return { film: filmOn, tryFirst, send, code, pack, fromPack, scrub, mail, listHtml, listBind, worlds, norm, play, edit, won, enter, read, shareLevel, shareWorld, levelCode, worldCode, beaten, qrLen: () => 1500, state: () => (view ? { id: view.id, edit: view.edit, sel: view.sel } : null), LOOKS, map: (id) => play(id) };
};
