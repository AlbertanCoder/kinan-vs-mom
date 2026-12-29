/* ============================================================
   THE BUILDER'S EDITOR (index.html loads this file the first time the Builder opens; sw.js keeps it for offline).
   G is the bridge to the game (index.html, builderBridge): constants and functions are taken out of it once, here at the top;
   what changes while the game runs is read and set through G every time (G.L, G.P, G.camX, G.builder ...).
   app/tests/unit/builder.test.ts checks that every name used here is on the bridge.
   ============================================================ */
window.KV_BUILDER = function (G) {
'use strict';
const {
  lookSet, MINE_LOOKS, MORE_PLACES, mineCells, mineTheme, mineThings, mineHills, MINE_CODES,
  $, $$, AudioSys, bIdx, bNorm, bPanelClose, bRows, BSONGS, BTIMES, build, buildLevel, bUp, clamp, creatorActive, customTheme, cv, draw,
  drawAtmosphere, drawBackdrop, drawDaylight, drawFoe, drawS2Back, drawS2Bosses, drawS2Front, drawSky, drawSlabTile, drawTiles,
  drawVignette, el, endKart, endSmash, escAttr, feel, fitPicture, FOE, GIFT_KINDS, gridPack, gridUnpack, GROUND, H, input, isSlope, isXmas, levelTag,
  levelTheme, LV, makeFoe, Music, playCustom, pop, ROWS, run, s2Build, save, saveBuild, scrHead, SFX, showGame, showScreen, solid, SP,
  stageName, stopTyping, T, themesOpen, tileAt, titleScreen, toast, uiImg, W, worldOpen, xmasOpen, FX, fxSet, mineSig, applyAutoRun, screenPage, talkEnd
} = G;
const BTOOLS = [
  { id: 'ground', icon: '🟫', name: 'Ground', tile: 1, what: 'ground', help: 'The ground you walk on. Tap to put one down, or drag to paint lots at once.' },
  { id: 'brick', icon: '🧱', name: 'Bricks', tile: 2, what: 'bricks', help: 'Solid blocks. Stand on them or bump them with your head. Drag to paint a wall, a bridge or a tower.' },
  { id: 'gift', icon: '🎁', name: 'Gift block', tile: 3, what: 'gift blocks', help: 'Bump it from below and something pops out. Tap a gift block again to change what is inside: a candle, a Party Popper, cake or a heart.' },
  { id: 'shelf', icon: '➖', name: 'Shelf', tile: 7, what: 'a shelf', help: 'You can jump up through a shelf from below and land on top. Great for climbing up high.' },
  { id: 'spring', icon: '🔵', name: 'Spring', tile: 6, what: 'a spring', help: 'Land on it and BOING: you fly up high!' },
  { id: 'candle', icon: '<i class="candle-ico lg"></i>', name: 'Candle', help: 'Tap or drag to put candles anywhere in the air. Can you grab them all?' },
  { id: 'foe', icon: '👾', name: 'Enemy', help: 'Pick an enemy in the row under the tools, then tap where it should go. Tap a block and it stands on top. Flying ones float a little higher. Up to 40.' },
  { id: 'start', icon: '🧒', name: 'Start', help: 'Tap where Kinan starts the level. Tap a block and he starts on top of it.' },
  { id: 'goal', icon: '🚩', name: 'Finish flag', help: 'Tap where the level ends. Touch the flag to win!' },
  { id: 'erase', icon: '🧽', name: 'Eraser', help: 'Tap or drag to wipe away blocks, candles and enemies. Tap a boss sign or a checkpoint flag to take it away. Oops? ↩ brings it back.' },
  { id: 'fill', icon: '🪣', name: 'Fill', help: 'Pick a block in the row under the tools, then tap inside a space that is closed in all around to fill it at once. Tap a block to change every block joined to it.' },
  { id: 'copy', icon: '✂️', name: 'Copy and paste', help: 'Drag a box around part of your level to copy it (up to 40 squares across). Then tap anywhere to paste it, as many times as you like.' },
  { id: 'move', icon: '✋', name: 'Scroll', help: 'Drag the level to look around. The ◀ ▶ ▲ ▼ buttons scroll too, so you can bring any part out from under the buttons.' }
];
/* the buttons along the bottom get a ❓ page too */
const BHELP_MORE = [
  { icon: '↩', name: 'Undo and redo', help: '↩ takes back the last thing you did. ↪ puts it back again. They still work after you try your level.' },
  { icon: '🔍', name: 'Zoom', help: 'See more of your level at once: each tap on 🔍 zooms out more. On a long level the last step is a map of the whole level: tap a spot on it to jump there. One more tap comes back.' },
  { icon: '🎨', name: 'Look', help: 'Mix and match: the style (the new look or the original), the background, the ground, the song and the time of day.' },
  { icon: '📏', name: 'Size', help: 'Make your level longer or shorter, and up to 3 screens tall.' },
  { icon: '🛡', name: 'Safe mode', help: 'Turn it on to try out your level without losing any hearts.' },
  { icon: '▶', name: 'Play', help: '▶ Here starts right where you are looking. ▶ Play starts at the start. While you play, 🔨 takes you straight back to building.' }
];
const GIFT_ICON = { candle: '💰', popper: '🎉', cake: '🍰', heart: '❤' };
const BSIZES = { short: 60, medium: 100, long: 150, xlong: 300 };
const BSIZE_NAMES = [['short', 'Short'], ['medium', 'Medium'], ['long', 'Long'], ['xlong', 'Extra long']];
const BMAXW = 1200, BMINW = 40, BSTEP = 25, BMAXN = 50, BFILLMAX = 900;   /* 1200 blocks = 4 story stages */
const BDRAG = ['ground', 'brick', 'gift', 'shelf', 'spring', 'candle', 'erase'];   /* tools you can drag to paint with */
const BBLOCKS = ['ground', 'brick', 'gift', 'shelf', 'spring'];
const BFOLDERS = [['work', 'Working on it', '🔨'], ['done', 'Finished', '✅'], ['worlds', 'My worlds', '🗺️'], ['party', 'Brawl + Kart', '🥊'], ['learn', 'How-to', '🎬']];
/* his own bosses (builder/boss.js): what that file needs from this one */
const BO = window.KV_BOSS(G, {
  panel: (h) => bPanel(h), push: () => bPush(), commit: () => builderCommit(), toolbar: () => builderToolbar(), saveBuild: saveBuild, tour: () => bTourCheck(), play: () => bPlayFrom(false),
  art: (l) => MK.artPic(MK.artPx(l) || MK.normBlob), artKey: (l) => MK.artPx(l) || '', drawings: () => (G.builder.b.x.art || []).map((a) => ['a:' + a.id, String(a.name || '')]), paint: (o) => MK.painter(null, o),
  foeName: (k) => foeName(k), foes: () => Object.keys(FOE).filter((k) => /^(walker|hopper|flyer|charger)$/.test(FOE[k].beh)), looks: () => BO.LOOKS.map((k) => 'b:' + k).concat(Object.keys(FOE).filter((k) => k !== 'pothole').map((k) => 'f:' + k)),   /* (a pothole is a hole) */
  step: () => LESSON_STEPS[G.builder.tour.step], cells: (b) => (isNew(b) ? mineCells(b) : gridUnpack(b.g, b.w * bRows(b)) || new Uint8Array(b.w * bRows(b))),
  standBefore: (t) => { const b = G.builder.b, hard = (x, y) => { const v = G.builder.g[bIdx(b, x, y)]; return v && v !== 7; }; for (let x = t[1] - 3; x >= 0; x--) for (let y = t[2] + t[4] + 1; y > t[2]; y--) if (y < ROWS - 1 && !hard(x, y) && hard(x, y + 1) && !hard(x, y - 1)) return [x, y]; return b.start.slice(); },
  edit: (b, view, tour) => { const k = G.progress.bTour; G.progress.bTour = 1; editBuild(b, view); G.progress.bTour = k; G.builder.tour = tour || null; if (!el.toast.classList.contains('menutoast')) el.toast.hidden = true; builderToolbar(); }
});
/* the Power view and its makers (builder/makers.js) */
const MK = window.KV_MAKERS(G, {
  sure: (x, go) => sure(x, go),
  BO: BO, panel: (h) => bPanel(h), push: () => bPush(), commit: () => builderCommit(), toolbar: () => builderToolbar(), sync: () => { xSync(); xTick++; }, tour: () => bTourCheck(), clampCam: () => bClampCam(),
  touring: () => !!(G.builder && G.builder.tour && G.builder.tour.lesson), step: () => LESSON_STEPS[G.builder.tour.step], lesson: (id) => lessonStart(id), learned: (id) => !!(G.progress.bLearn || {})[id] || !!(G.builder && G.builder.tour),
  rule: (w) => RL.about(w), open: (k) => xOpen(k), hint: (k) => xHint(k), met: (k) => xOpen('foe:' + k), metFoes: () => Object.keys(FOE).filter((k) => k !== 'pothole' && xOpen('foe:' + k)), foeName: (k) => foeName(k),
  gifts: () => xGifts(), giftName: (k) => ({ candle: 'Candle', popper: 'Party Popper', cake: 'Cake', heart: 'Heart', umbrella: 'Umbrella', lasso: 'Lasso', hat: 'Hard hat', boots: 'Boots' })[k] || k,
  blocks: () => BTOOLS.concat(XTOOLS).filter((t) => t.tile && (BTOOLS.indexOf(t) >= 0 || xOpen(t.id))), iconTag: (id) => xIconTag(id), icons: (p) => xIconsIn(p), tool: (id) => toolOf(id), shift: (t, dx, dy) => xShift(t, dx, dy), look: () => bLookPanel(),
  moveThing: (t, dx, dy) => xMoveThing(t, dx, dy), dropThing: (t) => { const b = G.builder.b, k = b.x.t.indexOf(t); if (k < 0) return; b.x.t.splice(k, 1); if (t[0] === 'pipe' || t[0] === 'door') xUnlink(t); },
  moveRows: () => xMoveRows(), bindMoves: (p, again) => xMovesBind(p, again)
});
/* rules, goals and story (builder/rules.js) */
const RL = window.KV_RULES(G, {
  MK: MK, BO: BO, panel: (h) => bPanel(h), push: () => bPush(), commit: () => builderCommit(), toolbar: () => builderToolbar(), tour: () => bTourCheck(), paintTour: () => MK.tourPaint(), touring: () => !!(G.builder && G.builder.tour && G.builder.tour.lesson),
  lesson: (id) => lessonStart(id), open: (k) => xOpen(k), hint: (k) => xHint(k), metFoes: () => Object.keys(FOE).filter((k) => k !== 'pothole' && xOpen('foe:' + k)), foeName: (k) => foeName(k), icons: (p) => xIconsIn(p), power: () => powerOn()
});
/* his own worlds, and sharing (builder/worlds.js) */
const WD = window.KV_WORLDS(G, { sure: (x, go) => sure(x, go), menu: (tab) => { if (tab) bFolder = tab; else if (bFolder === 'worlds') bFolder = 'work'; builderMenu(); }, scenes: (f) => bSceneCards(f), thumb: (c, b) => bThumb(c, b), heavyAsk: (b, go) => heavyAsk(b, go), heavy: (b) => BO.weigh(b).lv === 2, freeName: (n) => bFreeName(n, false), party: () => PT, keep: () => KP });
const PT = window.KV_PARTY(G, { sure: (x, go) => sure(x, go), menu: (tab) => { if (tab) bFolder = tab; builderMenu(); }, first: (h, go) => WD.tryFirst(h, go), send: (a, b, c) => WD.send(a, b, c, false), code: (k, o) => WD.code(k, o), enter: () => WD.enter('', 'party') });
/* all his things in one file, and back (builder/keep.js) */
const KP = window.KV_KEEP(G, { worlds: WD, party: PT, max: BMAXN, freeName: (n) => bFreeName(n, false), menu: (tab) => { if (tab) bFolder = tab; builderMenu(); } });
/* the how-to films (builder/films.js) */
const FM = window.KV_FILMS(G, { get LESSONS() { return LESSONS; }, tool: (id) => lessonTool(id), lesson: (id) => lessonGo(id), hint: (id) => xHint((LESSONS[id] || {}).tool || id), open: (id) => { if (!book) bookMake(); const k = (LESSONS[id] || {}).tool || id; return k === 'point' || k === 'rules' || xOpen(k); },
  menu: (tab) => { bFolder = tab; builderMenu(); }, road: (f) => window.KV_PARTY_AT(f), party: (k) => PT.film(k), after: () => { PT.film(''); WD.film(null); }, keep: () => KP.open(), world: () => { const k = copyableStages().filter((i) => { const b = copyStage(i); return b.boss != null; })[0], a = [['Up we go', 'short'], ['Jump!', 'medium']].map((q) => { const b = newBuild(q[1]); b.name = q[0]; return b; }); if (k != null) { const b = copyStage(k); b.name = 'Boss time'; a.push(b); } WD.film(a); },
  made: () => { const B = G.builder; return JSON.stringify([B ? [Array.from(B.g), B.b.candles, B.b.foes, B.b.goal, B.b.x] : 0, PT.find('afilm'), PT.find('tfilm'), WD.worlds()]); },   /* what there is now: so a film knows that its step really did something */
  blank: () => { const b = newBuild('short'); b.temp = true; b.view = 'easy'; b.name = 'Film'; b.cols = 23; const keep = G.progress.bTour; G.progress.bTour = 1; lessonFrom = null; editBuild(b); G.progress.bTour = keep; }, practice: () => { bFolder = 'work'; builderMenu(); const x = $('#bTourGo'); if (x) x.click(); } });
const isNew = (b) => b.e === 2;   /* a level on the new engine: it can use the pieces behind + More */
let bFolder = 'work';  /* which folder the Builder menu shows */
let bLast = null;      /* the level he was in last: the menu opens on its page */
let bSession = null, bOwn = null;   /* the last editor: its undo steps, copied chunk, tool and zoom outlast a test play (not saved); and the last one of a level of his own: they outlast a lesson too */
/* a button that asks once more before it acts (2026-12-25: "Delete? Tap again" was near-black on dark blue, and so wide that it jumped to
   another line): the same place, at least the same width, red with white words, and after a few seconds it is itself again */
function sure(x, go) {
  if (x._back) { clearTimeout(x._back); x._back = 0; go(x); return; }
  const was = x.innerHTML, name = x.getAttribute('aria-label'); x.style.minWidth = x.offsetWidth + 'px'; x.classList.add('sure'); x.textContent = 'Sure?'; x.setAttribute('aria-label', 'Sure? Tap again');
  x._back = setTimeout(() => { x._back = 0; x.classList.remove('sure'); x.innerHTML = was; x.style.minWidth = ''; if (name) x.setAttribute('aria-label', name); else x.removeAttribute('aria-label'); }, 4000);
}
let bFree = { top: 0, bot: H };   /* the rows of the picture the toolbars don't cover (picture units, 0 to the picture's height) */
/* story stages to copy: only ones he has reached, so a copy can't spoil a later boss or the ending */
function copyableStages() { return themesOpen().filter((i) => i < G.progress.unlocked); }
/* a free name: "My level 3", or a story stage's place ("Kinan's Bedroom", then "Kinan's Bedroom 2") */
function bFreeName(base, numbered) {
  const names = (G.progress.builds || []).map((b) => b.name);
  let n = numbered ? names.length + 1 : 1, name = numbered ? base + ' ' + n : (base.length > 24 ? base.replace(/^The /, '') : base).slice(0, 24);   /* (not "The Highway into Edmonto") */
  while (names.indexOf(name) >= 0) name = base.slice(0, 21) + ' ' + (++n);
  return name;
}
function newBuild(size) {
  const w = BSIZES[size] || 100, g = new Uint8Array(w * ROWS);
  for (let x = 0; x < w; x++) for (let y = GROUND; y < ROWS; y++) g[y * w + x] = 1;
  return { name: bFreeName('My level', true), theme: 0, w: w, h: ROWS, g: gridPack(g), candles: [], foes: [], gifts: {}, start: [2, GROUND - 1], goal: [w - 4, GROUND - 1],
    folder: 'work', look: { bg: 0, ground: 0, song: 'stage', time: 'own', style: 'new' }, e: 2, x: { c: [], t: [], mv: {}, look: {} } };
}
/* a copy of a story stage to change: blocks, gifts, candles, enemies, the checkpoint and the boss (answer 22). The
   story's ground past the arena's far wall can never be reached or seen, so the copy stops there. */
const oldX = () => ({ c: [], t: [], mv: { hard: true }, look: {}, old: 1 });
function copyStage(i) {
  const S = build(i), d = LV[i].boss, w = Math.min(S.w, S.arenaX + 31), g = new Uint8Array(w * ROWS), gifts = {};
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < w; x++) { g[y * w + x] = S.g[y * S.w + x]; if (S.gifts[y * S.w + x]) gifts[y * w + x] = S.gifts[y * S.w + x]; }
  const b = { name: bFreeName(LV[i].place, false), theme: i, w: w, h: ROWS, g: gridPack(g), gifts: gifts,
    candles: S.candles.filter((c) => c.tx < w).map((c) => [c.tx, c.ty]),
    foes: S.foes.filter((f) => f.tx < w).map((f) => [f.tx, FOE[f.type].beh === 'flyer' ? f.ty + 2 : f.ty, f.type]),   /* flyers are kept 2 rows under where they fly, like the ones you place */
    start: [2, GROUND - 1], goal: null, folder: 'work', from: i,
    look: { bg: i, ground: i, song: LV[i].song || (LV[i].final || LV[i].final2 ? 'final' : 'stage'), time: 'own' } };
  if (S.checkpoint) b.checkpoint = [S.checkpoint.tx, S.checkpoint.ty];
  b.e = 2; b.x = oldX();   /* all the pieces and Power at once (2026-12-25: "This level was made before them", said of a copy made a moment ago), and it plays the way the stage does */
  if (d) { b.boss = i; b.bossAt = S.arenaX; } else b.goal = [S.arenaX + 6, GROUND - 1];   /* World 2's goal stages end at Dad's truck: a flag there */
  return b;
}
/* a little picture of a level for the menu: the start of it, all the way up */
function bThumb(c, b) {
  const x = c.getContext('2d'), h = bRows(b), up = h - ROWS, g = gridUnpack(b.g, b.w * h), th = isNew(b) ? mineTheme(b) : customTheme(b);
  if (!g) return;
  const s = Math.min(4, c.height / h), cols = Math.min(b.w, Math.ceil(c.width / s)), oy = c.height - h * s;
  const sky = x.createLinearGradient(0, 0, 0, c.height);
  sky.addColorStop(0, th.sky[0]); sky.addColorStop(1, th.sky[1]);
  x.fillStyle = sky; x.fillRect(0, 0, c.width, c.height);
  const col = { 1: th.ground, 2: th.brick, 3: '#d92b45', 4: '#4a4038', 5: '#242642', 6: '#3fa9f5', 7: '#a9743f' };
  for (let r = 0; r < h; r++) for (let tx = 0; tx < cols; tx++) {
    const t = g[r * b.w + tx];
    if (!t) continue;
    x.fillStyle = t === 1 && (r === 0 || !g[(r - 1) * b.w + tx]) ? th.top : (col[t] || '#888');
    x.fillRect(tx * s, oy + r * s, Math.ceil(s), Math.ceil(s));
  }
  const dot = (tx, ty, color, big) => {
    if (tx >= cols) return;
    const d = big ? s * 1.6 : Math.max(1, s * 0.6);
    x.fillStyle = color; x.fillRect(tx * s + (s - d) / 2, oy + (ty + up) * s + (s - d) / 2, d, d);
  };
  if (isNew(b)) for (const t of b.x.t) if (t[0] !== 'spot') { x.fillStyle = THING_COL[t[0]] || '#fff'; x.fillRect(t[1] * s, oy + (t[2] + up) * s, Math.max(1, t[3] * s), Math.max(1, t[4] * s)); }
  b.candles.forEach((cn) => dot(cn[0], cn[1], '#f6c445'));
  b.foes.forEach((f) => dot(f[0], f[1], '#b04de0', true));
  dot(b.start[0], b.start[1], '#7fd6ff', true);
  if (b.goal) dot(b.goal[0], b.goal[1], '#ff3b5c', true);
  if (b.boss != null) dot(b.bossAt + 13, GROUND - 2, '#ff2d55', true);
}
/* A LEVEL'S CARD SHOWS THE LEVEL ITSELF (Shad, 2026-12-28: "like a real game UI"): its start, drawn by the game's own hand, dot for dot. One card at a time, only for cards on the
   page he sees, and kept until the level changes. Until it is there, and if it cannot be drawn, the simple picture above stays */
const bScenes = new Map(); let bSceneQ = [], bSceneT = 0;
const bSceneKey = (b) => { let h = 7; const s = JSON.stringify(b, (k, v) => (k === 'name' || k === 'best' || k === 'won' || k === 'at' ? undefined : v)); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h + '|' + s.length + '|' + cv.width + 'x' + cv.height; };
function bScenePic(b) {
  const key = bSceneKey(b); if (bScenes.has(key)) return bScenes.get(key);
  const F = ['L', 'P', 'foes', 'candles', 'items', 'bosses', 'shots', 'camX', 'camY', 'viewW', 'viewH', 'builder'], keep = {}; F.forEach((k) => { keep[k] = G[k]; });
  let pic = null;
  try {
    const g = isNew(b) ? mineCells(b) : gridUnpack(b.g, b.w * bRows(b)); if (!g) return null;
    const B = { b: b, g: g, tool: 'move', block: 'ground', recent: [], undo: [], redo: [], zoom: 1, map: false, pic: true, cam: Math.max(0, Math.min(b.start[0] * T - 56, b.w * T - cv.width)), camY: Math.min(b.start[1] * T + 72, ROWS * T) - cv.height };
    G.P = null; G.foes = []; G.candles = []; G.items = []; G.bosses = []; G.shots = []; G.builder = B; bSyncL(); G.picFrame();
    pic = document.createElement('canvas'); pic.width = cv.width; pic.height = cv.height; pic.getContext('2d').drawImage(cv, 0, 0); pic.foot = Math.round((b.start[1] + 1) * T - B.camY); pic.at = Math.round(b.start[0] * T - B.cam);
  } catch (e) { pic = null; if (window.console) console.warn('card', e); }
  F.forEach((k) => { G[k] = keep[k]; }); G.ctx.clearRect(0, 0, cv.width, cv.height);
  if (bScenes.size > 24) bScenes.delete(bScenes.keys().next().value); bScenes.set(key, pic); return pic;
}
function bSceneCard(c, b) {
  const pic = bScenePic(b); if (!pic || !c.isConnected) return;
  const dpr = Math.min(3, window.devicePixelRatio || 1), w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr); if (w < 20 || h < 20) return;
  const f = Math.max(1, Math.round(dpr * 0.7), Math.ceil(w / pic.width)), sw = Math.min(pic.width, Math.ceil(w / f)), sh = Math.min(pic.height, Math.ceil(h / f)), x = c.getContext('2d');
  const sx = Math.max(0, Math.min(pic.at - Math.round(sw * 0.16), pic.width - sw)), sy = Math.max(0, Math.min(pic.foot + Math.round(sh * 0.2) - sh, pic.height - sh));   /* he stands at the left, on ground a fifth of the picture high */
  c.width = w; c.height = h; x.imageSmoothingEnabled = false; x.drawImage(pic, sx, sy, sw, sh, 0, 0, sw * f, sh * f); c.classList.add('real');
}
function bSceneRun() {
  bSceneT = 0; if (G.builder || el.screen.hidden) { bSceneQ = []; return; }   /* he is in a level by now */
  let q; while ((q = bSceneQ.shift()) && !q[0].isConnected); if (q) bSceneCard(q[0], q[1]); if (bSceneQ.length) bSceneT = setTimeout(bSceneRun, 30);
}
function bSceneCards(list) {
  bSceneQ = []; if (!window.IntersectionObserver) return;
  const see = new IntersectionObserver((en) => { en.forEach((e) => { if (!e.isIntersecting) return; see.unobserve(e.target); bSceneQ.push([e.target, list(e.target)]); }); if (bSceneQ.length && !bSceneT) bSceneT = setTimeout(bSceneRun, 60); });
  $$('canvas[data-thumb]', el.screen).forEach((c) => see.observe(c));
}
/* what a card says about its level: beaten the way it is now, a boss even the robot can't beat, a heavy one */
function bBadges(b) {
  const sig = b.won || b.x && b.x.boss ? mineSig(b) : '', won = b.won && b.won === sig, d = b.x && BO.roomOf(b) && b.x.boss && b.x.boss.bot;
  return (b.mail ? ' · 📬 from a friend' : '') + (won ? ' · <b class="bwon">★ beaten</b>' : '') + (d && d.w === 0 && d.s === sig ? ' · <b class="bhard">🔥 super hard</b>' : '') + (BO.weigh(b).lv === 2 ? ' · ⚖️ heavy' : '');
}
function bSizeName(b) {
  return (b.w <= 60 ? 'Short' : b.w <= 100 ? 'Medium' : b.w <= 150 ? 'Long' : b.w <= 300 ? 'Extra long' : 'Giant') + (bRows(b) > ROWS ? ' · ' + bRows(b) / ROWS + ' screens tall' : '');
}
const menuAgain = () => { const k = screenPage(); builderMenu(); screenPage(k); };   /* after Delete or Move: the same page */
const isFull = () => (G.progress.builds || []).length >= BMAXN;
const FULL = BMAXN + ' levels is the most. Delete one to make another.';
function toCard(b) {   /* the page of the list that this level is on, and a gold line round it: he sees where he was */
  const i = $('.bname[data-k="' + (G.progress.builds || []).indexOf(b) + '"]', el.screen), c = i && i.closest('.bcard'), v = $('.scrv', el.screen), P = v && v._pager; if (!c) return; c.classList.add('last');
  if (!P) return; const y = c.getBoundingClientRect().top - v.firstElementChild.getBoundingClientRect().top; let n = 0; P.starts.forEach((s, j) => { if (s <= y + 3) n = j; }); if (n) screenPage(n);
}
function builderMenu() {
  if (G.kart) endKart();
  if (G.smash) endSmash();
  if (G.builder) { G.builder = null; applyAutoRun(); }
  $('#btools').hidden = true; bPanelClose();
  Music.play('title');
  el.stageLbl.textContent = 'BUILDER MODE';
  const all = G.progress.builds || [], list = all.filter((b) => (b.folder || 'work') === bFolder).sort((p, q) => (q.at || 0) - (p.at || 0) || all.indexOf(q) - all.indexOf(p)), full = isFull(), practice = all.filter((b) => b.practice)[0];
  /* "New level" stands above his levels: under them it was on the second page as soon as there was one. The level he worked on last comes first (b.at),
     then the newest. When his list is full the row stays, and says why it can't make one (2026-12-25: it was just gone) */
  const wait = bFolder === 'work' ? held.map((b, k) => '<div class="bnew bnewt bheld"><b>🎓 ' + escAttr(b.name.replace('Practice level: ', '')) + ' practice is waiting</b><button class="btn go" type="button" data-hkeep="' + k + '">Keep it</button><button class="btn" type="button" data-hthrow="' + k + '">Throw it away</button></div>').join('') : '';
  /* everything that makes a level is in one box (2026-12-28, Shad: "way too busy"): on the page itself while he has none, behind the first tile of the list afterwards */
  const box = () => '<div class="bmake bnew"><h2>New level</h2><p class="bmk">How long should it be?</p><div class="bsizes">' + BSIZE_NAMES.map((s, i) => '<button class="btn' + (s[0] === 'medium' ? ' go' : '') + '" type="button" data-new="' + s[0] + '"><i class="blen" style="--n:' + [1, 2, 3, 5][i] + '" aria-hidden="true"></i><span>' + s[1] + '</span></button>').join('') + '</div>' +
    '<p class="bmk">Or start from a stage of the game</p><div class="bcopyrow"><select id="bCopyPick" aria-label="Story stage to copy">' + copyableStages().map((i) => '<option value="' + i + '">' + escAttr(stageName(i) + ' · ' + LV[i].place) + '</option>').join('') +
    '</select><button class="btn" type="button" id="bCopyGo">Copy it</button></div><button class="btn ghost" type="button" id="bTourGo">Show me how</button></div>';
  const make = wait + (full ? '<div class="bnew bnewt bfull"><b>New level</b><span>' + FULL + '</span></div>' : '');
  showScreen(
    scrHead('bBack', 'World Builder <small' + (list.length || !/work|done/.test(bFolder) ? ' class="bsub"' : '') + '>Build it. Play it. Make it harder.</small>', KP.button()) +
    '<div class="bktabs bfolders">' + BFOLDERS.map((f) => '<button class="mitem bktab' + (bFolder === f[0] ? ' on' : '') + '" type="button" data-folder="' + f[0] + '"><b>' + f[1] + ((n) => n ? ' <i class="bcount">' + n + '</i>' : '')(f[0] === 'worlds' ? WD.worlds().length : f[0] === 'party' ? PT.count() : f[0] === 'learn' ? 0 : all.filter((b) => (b.folder || 'work') === f[0]).length) + '</b></button>').join('') + '</div>' +
    (bFolder === 'worlds' ? WD.listHtml() : bFolder === 'party' ? PT.listHtml() : bFolder === 'learn' ? (bookMake(), FM.listHtml()) : (list.length ? make + '<ul class="buildgrid">' + (full ? '' : '<li class="bcard bcnew"><button class="btn" type="button" id="bNewGo"><i aria-hidden="true">+</i><b>New level</b></button></li>') + list.map((b) => {
      const k = all.indexOf(b), own = LV[b.theme].place;
      return '<li class="bcard"><canvas width="180" height="60" data-thumb="' + k + '" aria-hidden="true"></canvas>' +
        '<input class="bname" data-k="' + k + '" maxlength="24" value="' + escAttr(b.name) + '" aria-label="Level name">' +
        '<span class="tiny">' + (own === b.name ? bSizeName(b) + bBadges(b) : escAttr(own) + '<span class="bsz"> · ' + bSizeName(b) + bBadges(b) + '</span>') + '</span>' +
        '<span class="bcardbtns"><button class="btn small go" type="button" data-play="' + k + '">▶ Play</button> <button class="btn small" type="button" data-edit="' + k + '">🔨 Build</button> <button class="btn small bdots" type="button" data-more="' + k + '" aria-expanded="false" aria-label="More for ' + escAttr(b.name) + '">•••</button></span>' +
        '<span class="bcardmore"><button class="btn small" type="button" data-share="' + k + '">📤 Share</button> <button class="btn small" type="button" data-move="' + k + '">' + (bFolder === 'done' ? '↩ Work on it' : '✅ Finished') + '</button> ' +
        (isNew(b) || full ? '' : '<button class="btn small" type="button" data-renew="' + k + '">✨ New copy</button> ') + '<button class="btn small bdel" type="button" data-del="' + k + '">Delete</button> <button class="btn small ghost" type="button" data-less>◀ Back</button></span></li>';
    }).join('') + '</ul>'
      : (bFolder === 'done' ? '<div class="bmake bnew bfirst"><i class="bico" aria-hidden="true">✅</i><h2>No finished levels yet</h2><p class="bmk">Is a level ready? Press ••• on it, then Finished.</p></div>' : make + (full ? (practice ? '<div class="btnrow"><button class="btn ghost" type="button" id="bTourGo">Show me how</button></div>' : '') : box()))))
  );
  const bindMake = (r) => {
    $$('[data-new]', r).forEach((x) => x.addEventListener('click', () => { AudioSys.init(); SFX.click(); const b = newBuild(x.dataset.new); saveBuild(b); bFolder = 'work'; editBuild(b); }));
    const cg = $('#bCopyGo', r), tg = $('#bTourGo', r);
    if (cg) cg.addEventListener('click', () => {
      AudioSys.init(); SFX.click();
      const b = copyStage(Number($('#bCopyPick').value)); saveBuild(b); bFolder = 'work'; editBuild(b);
      toast('A copy of <b>' + escAttr(LV[b.from].place) + '</b>: ' + (b.boss != null ? 'enemies, boss and all' : 'enemies, candles and all') + '. Change anything you like!', 2800);
    });
    if (tg) tg.addEventListener('click', () => {   /* the guide runs in one practice level, used again each time */
      AudioSys.init(); SFX.click(); G.progress.bTour = 0;
      let b = practice;
      if (!b) { b = newBuild('short'); b.name = bFreeName('Practice level', false); b.practice = true; saveBuild(b); }
      bFolder = b.folder || 'work'; editBuild(b);
    });
  };
  bindMake(el.screen);
  const ng = $('#bNewGo'); if (ng) ng.addEventListener('click', () => {
    AudioSys.init(); SFX.click(); const p = document.createElement('div'); p.className = 'hpop bpop'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'New level');
    p.innerHTML = box() + '<button class="btn ghost mback" type="button" id="bNewX">Close</button>'; el.screen.appendChild(p); bindMake(p); $('#bNewX', p).addEventListener('click', () => { SFX.click(); p.remove(); ng.focus({ preventScroll: true }); });
    $('[data-new=medium]', p).focus({ preventScroll: true });
  });
  /* what he needs less often (share, finished, a new copy, delete) lies on the card itself, behind its three dots; one card at a time */
  const less = () => $$('.bcard.open', el.screen).forEach((c) => { c.classList.remove('open'); $('[data-more]', c).setAttribute('aria-expanded', 'false'); });
  $$('[data-more]', el.screen).forEach((x) => x.addEventListener('click', () => { SFX.click(); less(); const c = x.closest('.bcard'); c.classList.add('open'); x.setAttribute('aria-expanded', 'true'); $('.bcardmore button', c).focus({ preventScroll: true }); }));
  $$('[data-less]', el.screen).forEach((x) => x.addEventListener('click', () => { SFX.click(); const b = $('[data-more]', x.closest('.bcard')); less(); b.focus({ preventScroll: true }); }));
  const kk = $('#kkGo'); if (kk) kk.addEventListener('click', () => { SFX.click(); KP.open(); });
  if (bFolder === 'worlds') WD.listBind(el.screen, builderMenu); if (bFolder === 'party') PT.listBind(el.screen, builderMenu); if (bFolder === 'learn') FM.listBind(el.screen);
  $$('canvas[data-thumb]', el.screen).forEach((c) => bThumb(c, all[Number(c.dataset.thumb)]));
  bSceneCards((c) => all[Number(c.dataset.thumb)]);
  $$('[data-folder]', el.screen).forEach((x) => x.addEventListener('click', () => { SFX.click(); bFolder = x.dataset.folder; builderMenu(); }));
  $$('[data-hkeep]', el.screen).forEach((x) => x.addEventListener('click', () => { SFX.click(); if (isFull()) { toast(FULL, 2200); return; } const b = held.splice(Number(x.dataset.hkeep), 1)[0]; if (!b) return; pracKeep(b); builderMenu(); toast(keptSay(b), 2600); }));
  $$('[data-hthrow]', el.screen).forEach((x) => x.addEventListener('click', () => { SFX.click(); sure(x, () => { held.splice(Number(x.dataset.hthrow), 1); menuAgain(); }); }));
  $$('[data-play]', el.screen).forEach((x) => x.addEventListener('click', () => { SFX.click(); const b = bLast = all[Number(x.dataset.play)], go = () => playCustom(b); if (!heavyAsk(b, go)) go(); }));
  $$('[data-share]', el.screen).forEach((x) => x.addEventListener('click', () => { SFX.click(); WD.shareLevel(all[Number(x.dataset.share)]); }));
  $$('[data-edit]', el.screen).forEach((x) => x.addEventListener('click', () => { SFX.click(); editBuild(all[Number(x.dataset.edit)]); }));
  $$('[data-renew]', el.screen).forEach((x) => x.addEventListener('click', () => { AudioSys.init(); SFX.click(); renewBuild(all[Number(x.dataset.renew)]); }));
  $$('[data-move]', el.screen).forEach((x) => x.addEventListener('click', () => {
    const b = all[Number(x.dataset.move)]; if (!b) return;
    b.folder = b.folder === 'done' ? 'work' : 'done'; save(); SFX.click();
    toast('<b>' + escAttr(b.name) + '</b> moved to ' + (b.folder === 'done' ? '✅ Finished' : '🔨 Working on it'), 1600);
    menuAgain();
  }));
  $$('[data-del]', el.screen).forEach((x) => x.addEventListener('click', () => {
    const b = all[Number(x.dataset.del)]; if (!b) return; SFX.click();
    sure(x, () => {   /* two taps, like the shop's buy: no browser popup that a harness can swallow */
      const k = all.indexOf(b); if (k < 0) return; all.splice(k, 1); save();
      toast('<b>' + escAttr(b.name) + '</b> deleted. You have ' + all.length + ' of ' + BMAXN + ' levels', 1800);
      menuAgain();
    });
  }));
  $$('.bname', el.screen).forEach((inp) => inp.addEventListener('change', () => { const b = all[Number(inp.dataset.k)]; if (b) { b.name = inp.value.trim().slice(0, 24) || b.name; save(); } }));
  $('#bBack').addEventListener('click', () => { SFX.click(); titleScreen(); });
  if (bLast) toCard(bLast); bLast = null;
}
/* ---- the editor ---- */
const KEYLINE = 'Click or drag to build · right button erases · wheel or ← → scrolls (SHIFT: up and down) · CTRL + wheel zooms · CTRL + Z undo · Esc menu';
function editBuild(b, view) {
  MK.stop(); RL.close(); bPanelClose();   /* a panel left open in the level before is not open in this one (a lesson would think its first step was done) */
  AudioSys.init();
  clearTimeout(G.bGoalTimer);
  if (G.kart) endKart();
  /* coming back from a test play: drop anything the stage left open */
  stopTyping(false); talkEnd();   /* the family's talk was for the level: its words lay over the tools for six seconds, and caught the taps */
  if (G.advance) { G.advance = null; el.dialog.hidden = true; el.portrait.style.visibility = 'hidden'; Music.duck(false); }
  el.bossHud.hidden = true; if (el.bossLine) el.bossLine.hidden = true; el.stage.classList.remove('bossmode', 'bosstalk'); el.pause.hidden = true; el.comboEl.hidden = true;
  const ha = $('#helpAsk'); if (ha) ha.hidden = true;
  showGame(true);
  el.pad.hidden = true; $('#bBackBtn').hidden = true;
  const g = isNew(b) ? mineCells(b) : gridUnpack(b.g, b.w * bRows(b)) || new Uint8Array(b.w * bRows(b));
  if (prac && prac.b !== b) prac = null; if (!b.temp) bLast = b;
  const keep = [bSession, bOwn].filter((q) => q && q.b === b)[0] || null, foes0 = LV[b.theme].foes || ['sock'];
  G.builder = { b: b, g: g, tool: keep ? keep.tool : 'ground', block: keep ? keep.block : 'ground', foe: keep && (isNew(b) || foes0.indexOf(keep.foe) >= 0) ? keep.foe : foes0[0], recent: keep ? keep.recent : [], steep: keep ? keep.steep : false, pair: null, hill: null, two: null,
    cam: 0, camY: 0, zoom: keep ? keep.zoom : 1, near: keep ? keep.near : 0, home: keep ? keep.home : 0, map: false, mapM: null, down: false, last: '', lastT: null, changed: false, pushed: false,
    undo: keep ? keep.undo : [], redo: keep ? keep.redo : [], sel: null, clip: keep ? keep.clip : null, hover: null, tour: null };
  bSession = G.builder; if (!b.temp) bOwn = G.builder;
  if (isNew(b)) bookMake();
  if (!G.progress.bTour) G.builder.tour = { step: 0, n: 0, c0: b.candles.length, f0: b.foes.length };
  if (powerOn()) { if (!keep) G.builder.tool = 'point'; } else if (G.builder.tool === 'point') G.builder.tool = 'ground';
  if (keep && keep.giftIn) G.builder.giftIn = keep.giftIn;
  bSyncL();
  G.P = null; G.foes = []; G.candles = []; G.items = []; G.bosses = []; G.shots = []; G.pets = { cats: [], dogs: [] }; G.dad = null; G.bro = null; G.crate = null; G.pieces = []; G.puzzle = null;
  G.boss = 'off'; G.camX = 0; G.camY = 0; G.paused = false;
  el.stageLbl.textContent = 'BUILDER · ' + b.name.toUpperCase();
  el.hearts.innerHTML = ''; el.cnt.hidden = true; el.scoreEl.hidden = true; el.petStat.hidden = true;
  el.stage.classList.add('buildmode'); el.keys.textContent = KEYLINE;
  builderToolbar();   /* also measures what the toolbars cover */
  if (view) { G.builder.cam = view.cam; G.builder.camY = view.camY; } else G.builder.camY = 1e9;   /* new to it: the ground in full view, above the bottom buttons */
  bClampCam();
  Music.play('title');
  G.running = true; run(); draw();
  if (!G.builder.tour) toast(powerOn() ? '⚡ Tap anything to change it. <b>▶ Play</b> to try it!' : 'Pick a tool at the top, then tap or drag on the level. <b>▶ Play</b> to try it!', 2600);
}
/* the editor's level: the stage drawing code reads L */
function bSyncL() {
  const B = G.builder, b = B.b;
  G.L = { i: b.theme, g: B.g, w: b.w, up: bUp(b), foes: [], candles: [], gifts: {}, checkpoint: null, petSpot: null, arenaX: b.w, arenaW: 1, len: b.w, builder: true, th: isNew(b) ? mineTheme(b) : customTheme(b) };
  if (isNew(b)) { G.L.newWorld = !b.x.old; xSync(); }
  lookSet();
  B.mapM = null;
}
/* what the toolbars cover, in picture units: offsetTop and offsetHeight are layout sizes, so this is the same when
   the stage is drawn turned on an upright phone */
function bMeasureFree() {
  const bt = $('#btools'), ch = cv.offsetHeight || 1, H = cv.height, u = H / ch, y0 = cv.offsetTop, base = bt.offsetTop;
  let top = 0, bot = H;
  $$('.brow,.phtop,.phopt,.phbot', bt).forEach((r) => {
    const a = (base + r.offsetTop - y0) * u, z = (base + r.offsetTop + r.offsetHeight - y0) * u;
    if (a >= H || z <= 0) return;   /* (held upright the buttons stand above and under the picture) */
    if (r.matches('.bbot,.phbot')) bot = Math.min(bot, a); else top = Math.max(top, z);
  });
  bFree = { top: clamp(Math.round(top), 0, H * 0.45), bot: clamp(Math.round(bot), H * 0.55, H) };
}
/* any row of the level can be scrolled clear of the toolbars; a level smaller than the free space sits in its middle */
function bClampCam() {
  const B = G.builder, z = B.zoom, vw = cv.width / z, up = bUp(B.b);
  B.cam = clamp(B.cam, 0, Math.max(0, B.b.w * T - vw));
  const lo = -up * T - bFree.top / z, hi = ROWS * T - bFree.bot / z;
  B.camY = lo <= hi ? clamp(B.camY, lo, hi) : (lo + hi) / 2;
}
function bNeedsMap() { const b = G.builder.b, k = bSteps().pop(); return b.w * T * k > W || bRows(b) * T * k > bFree.bot - bFree.top; }
/* HOW NEAR HE LOOKS (2026-12-25). 1 is the width the game always had: 27 blocks across. Further away (1/2, 1/4) the level is drawn smaller; nearer than
   1 the picture itself has fewer, bigger dots (B.near: 2 is half as many across), so nothing is drawn differently. On a wide screen he starts at 1.
   Held upright the picture is as tall as the buttons leave it, and he starts so near that the whole height of a level fills it: blocks of
   24 to 33 px (they were 14; on a tablet held upright 19 across), and still every place a lesson or a film points at (cols) */
function bHome() {
  const B = G.builder, a = cv.offsetWidth, h = cv.offsetHeight; if (!(h * 1.7 > a)) return 1;
  let px = clamp(h / ROWS, 24, Math.max(33, h > a ? a / 19 : 0)), n = B.b.cols || 0;
  if (B.tour && B.tour.lesson) { const c = LESSONS[B.tour.lesson].cam || 8; for (const q of LESSON_STEPS) for (const m of [q.mark, q.drag]) if (m) n = Math.max(n, m[0] - c + 1.5, m[2] - c + 1.5); }
  if (n) px = Math.min(px, a / n);
  return Math.max(1, px * 27 / a);
}
function picSize() {   /* how many dots the picture has: fitPicture() asks */
  const B = G.builder, a = cv.offsetWidth, b = cv.offsetHeight, tall = b * 1.7 > a, h = bHome();
  if (B.home !== h) { if (!B.near || B.near === B.home || !tall && B.near > 2) B.near = h; B.home = h; }
  const w = Math.round(W / B.near); return [w, tall ? Math.round(w * b / a) : Math.round(w * H / W)];
}
const bSteps = () => (G.builder.home > 1 ? [3, G.builder.home, 1, 0.5] : [2, 1, 0.5, 0.25]);
function bStepAt() { const B = G.builder, k = B.zoom * (B.near || 1), s = bSteps(); let n = 0; s.forEach((v, j) => { if (Math.abs(v - k) < Math.abs(s[n] - k)) n = j; }); return n; }
function bZoomName() { const B = G.builder; return B.map ? 'all' : ['+', '', '½', '¼'][bStepAt()]; }
function bZoomTo(k, at) {
  const B = G.builder, z = B.zoom;
  const cx = at ? at.tx * T + T / 2 : B.cam + cv.width / z / 2, cy = at ? at.ty * T + T / 2 : B.camY + (bFree.top + bFree.bot) / z / 2;
  B.map = false; B.near = Math.max(1, k); B.zoom = Math.min(1, k);
  builderToolbar();
  B.cam = cx - cv.width / B.zoom / 2; B.camY = cy - (bFree.top + bFree.bot) / B.zoom / 2; bClampCam();
}
/* 🔍: 1 -> ½ -> ¼ -> (a long or tall level) the whole-level map -> 1; 🔍+ the other way, and nearer than 1 */
function bZoom() {
  const B = G.builder, s = bSteps(), n = bStepAt();
  SFX.click();
  if (B.map) { bZoomTo(B.home); return; }
  if (n < s.length - 1) bZoomTo(s[n + 1]);
  else if (bNeedsMap()) { B.map = true; B.mapM = null; builderToolbar(); toast('Your whole level! Tap a spot to jump there.', 2200); }
  else bZoomTo(B.home);
}
function bZoomIn() { const B = G.builder, s = bSteps(), n = bStepAt(); SFX.click(); if (B.map) bZoomTo(s[s.length - 1]); else if (n) bZoomTo(s[n - 1]); }
/* the whole-level map: the level cut into strips, like lines of a book, as big as the free space allows */
function bMapLayout() {
  const W = cv.width, b = G.builder.b, rows = bRows(b), fh = bFree.bot - bFree.top - 8, gap = 5;
  let best = null;
  for (let n = 1; n <= 16; n++) {
    const cols = Math.ceil(b.w / n), s = Math.min(W / (cols * T), (fh - gap * (n - 1)) / (n * rows * T));
    if (s > 0 && (!best || s > best.s)) best = { n: n, cols: cols, s: s };
  }
  best.stripH = rows * T * best.s; best.gap = gap;
  best.y0 = bFree.top + 4 + Math.max(0, (fh - best.n * best.stripH - gap * (best.n - 1)) / 2);
  return best;
}
function bMapDraw() {   /* drawn once into its own picture, and again only after a change */
  const B = G.builder, b = B.b, rows = bRows(b), up = rows - ROWS, M = bMapLayout(), th = G.L.th, s = M.s * T;
  const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height;
  const x = c.getContext('2d'), col = { 1: th.ground, 2: th.brick, 3: '#d92b45', 4: '#4a4038', 5: '#242642', 6: '#3fa9f5', 7: '#a9743f', 10: th.top, 11: th.top, 12: th.top, 13: th.top, 20: '#a8dcf6', 21: '#d9a566', 22: '#8a5a3a', 23: '#c9923a', 24: '#8fd0f8' };
  const at = (tx) => { const k = Math.floor(tx / M.cols); return { x: (tx - k * M.cols) * s, y: M.y0 + k * (M.stripH + M.gap) }; };
  for (let k = 0; k < M.n && k * M.cols < b.w; k++) {
    const x0 = k * M.cols, x1 = Math.min(b.w, x0 + M.cols), oy = M.y0 + k * (M.stripH + M.gap);
    const sky = x.createLinearGradient(0, oy, 0, oy + M.stripH);
    sky.addColorStop(0, th.sky[0]); sky.addColorStop(1, th.sky[1]);
    x.fillStyle = sky; x.fillRect(0, oy, (x1 - x0) * s, M.stripH);
    for (let r = 0; r < rows; r++) for (let tx = x0; tx < x1; tx++) {
      const t = B.g[r * b.w + tx];
      if (!t) continue;
      x.fillStyle = t === 1 && (r === 0 || !B.g[(r - 1) * b.w + tx]) ? th.top : (col[t] || '#888');
      x.fillRect((tx - x0) * s, oy + r * s, Math.ceil(s), Math.ceil(s));
    }
    x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 1; x.strokeRect(0.5, oy - 0.5, (x1 - x0) * s - 1, M.stripH + 1);
  }
  const dot = (tx, ty, color, big) => { const p = at(tx), d = Math.max(big ? 3 : 2, s * (big ? 1.6 : 0.8)); x.fillStyle = color; x.fillRect(p.x + (s - d) / 2, p.y + (ty + up) * s + (s - d) / 2, d, d); };
  if (isNew(b)) for (const t of b.x.t) for (let k = 0; k < t[3]; k++) { if (t[1] + k >= b.w) break; const p = at(t[1] + k); x.globalAlpha = 0.75; x.fillStyle = THING_COL[t[0]] || '#fff'; x.fillRect(p.x, p.y + (t[2] + up) * s, Math.ceil(s), Math.max(1, t[4] * s)); x.globalAlpha = 1; }
  b.candles.forEach((cn) => dot(cn[0], cn[1], '#f6c445'));
  b.foes.forEach((f) => dot(f[0], f[1], '#b04de0', true));
  if (b.boss != null) dot(b.bossAt + 13, GROUND - 2, '#ff2d55', true);
  if (b.goal) dot(b.goal[0], b.goal[1], '#ff3b5c', true);
  dot(b.start[0], b.start[1], '#7fd6ff', true);
  M.cv = c;
  return M;
}
function bMapTile(lx, ly) {
  const M = G.builder.mapM, b = G.builder.b;
  if (!M) return null;
  const k = Math.floor((ly - M.y0) / (M.stripH + M.gap)), ry = ly - M.y0 - k * (M.stripH + M.gap), s = M.s * T;
  const tx = k * M.cols + Math.floor(lx / s);
  if (k < 0 || k >= M.n || ry < 0 || ry > M.stripH || tx < 0 || tx >= b.w) return null;
  return { tx: tx, ty: Math.floor(ry / s) - bUp(b) };
}
/* ---- undo / redo: a copy of the level before each change (the last 60) ---- */
function bSnap() {
  const B = G.builder, b = B.b;
  return { g: B.g.slice(), w: b.w, h: bRows(b), candles: b.candles.map((c) => c.slice()), foes: b.foes.map((f) => f.slice()), gifts: Object.assign({}, b.gifts),
    start: b.start.slice(), goal: b.goal ? b.goal.slice() : null, checkpoint: b.checkpoint ? b.checkpoint.slice() : null, boss: b.boss, bossAt: b.bossAt,
    look: Object.assign({}, b.look), theme: b.theme, x: isNew(b) ? { t: b.x.t.map((t) => t.slice()), mv: Object.assign({}, b.x.mv), look: Object.assign({}, b.x.look), boss: b.x.boss ? JSON.parse(JSON.stringify(b.x.boss)) : null, made: JSON.stringify([b.x.foes, b.x.pows, b.x.art, b.x.place, b.x.rules, b.x.nums, b.x.goal, b.x.scene]) } : null };
}
function bPush() { const B = G.builder; B.undo.push(bSnap()); if (B.undo.length > 60) B.undo.shift(); B.redo = []; B.edit = true; }
function bRestore(s) {
  const B = G.builder, b = B.b;
  B.g = s.g; b.w = s.w; b.h = s.h; b.candles = s.candles; b.foes = s.foes; b.gifts = s.gifts; b.start = s.start; b.goal = s.goal; b.look = s.look; b.theme = s.theme;
  if (s.x) { b.x.t = s.x.t; b.x.mv = s.x.mv; b.x.look = s.x.look; if (s.x.boss) b.x.boss = s.x.boss; else delete b.x.boss; JSON.parse(s.x.made).forEach((v, k) => { const n = ['foes', 'pows', 'art', 'place', 'rules', 'nums', 'goal', 'scene'][k]; if (v) b.x[n] = v; else delete b.x[n]; }); } B.pair = null; B.pick = null;
  if (s.checkpoint) b.checkpoint = s.checkpoint; else delete b.checkpoint;
  if (s.boss != null) { b.boss = s.boss; b.bossAt = s.bossAt; } else { delete b.boss; delete b.bossAt; }
  bSyncL(); bClampCam(); builderCommit(); builderToolbar(); bPanelClose();   /* a Look or Size panel would show the old choices */
}
function bUndo() { const B = G.builder; if (!B || !B.undo.length) return; B.redo.push(bSnap()); bRestore(B.undo.pop()); SFX.pop(); }
function bRedo() { const B = G.builder; if (!B || !B.redo.length) return; B.undo.push(bSnap()); bRestore(B.redo.pop()); SFX.click(); }
/* ---- the toolbar: tools along the top, what the tool can do under them, and the big buttons along the bottom.
   On a small screen the bottom buttons show only their pictures (.bl words hidden, .bs short words shown). ---- */
const BSHORT = { gift: 'Gift', goal: 'Finish', copy: 'Copy' };   /* the word under a tool's picture, where there is room for it */
/* ---- ON A PHONE (2026-12-28; five reviews in a row named this screen: 28 small buttons, words of 11 px). What he uses all the time stands on the screen, with its word;
   all the rest is one tap away: more pieces under "Pieces", everything about the level under "Menu". Nothing here is smaller than 44 px, no word smaller than 14 px ---- */
const bPhone = () => Math.min(innerWidth, innerHeight) < 500;
const PHTOOLS = ['ground', 'brick', 'gift', 'candle', 'foe', 'goal', 'erase'];
const phBtn = (id, icon, word, more) => '<button type="button" class="phb' + (more && more.cls ? ' ' + more.cls : '') + '" id="' + id + '"' + (more && more.off ? ' disabled' : '') + (more && more.at ? ' ' + more.at : '') + '><span class="phi">' + icon + '</span><b>' + word + '</b></button>';
function phoneBar(B, tool, piece, power, opts, bubble) {
  const own = piece || PHTOOLS.indexOf(tool.id) < 0, w = BO.weigh(B.b).lv, sw = (on) => 'aria-pressed="' + !!on + '"';   /* own: he holds a piece from the shelf: it shows on the Pieces button */
  const tools = power ? '<div class="phtop pw">' + powerRow(B) + '</div>' : '<div class="phtop">' + PHTOOLS.map((id) => { const t = toolOf(id); return '<button type="button" class="phb pht' + (B.tool === id ? ' on' : '') + '" data-tool="' + id + '" aria-label="' + t.name + '"><span class="phi">' + t.icon + '</span><b>' + (BSHORT[id] || t.name) + '</b></button>'; }).join('') +
    '<button type="button" class="phb pht phmore' + (own ? ' on' : '') + '" id="bMore" aria-label="Pieces' + (own ? ': ' + escAttr(tool.name) : '') + '"><span class="phi">' + (own ? (piece ? xIconTag(tool.id) : tool.icon) : '+') + '</span><b>' + (own ? BSHORT[tool.id] || tool.name : 'Pieces') + '</b></button></div>';
  return tools + (/<button|<select/.test(opts) ? '<div class="phopt">' + opts + '</div>' : '') + (bubble ? '<div class="phtalk">' + bubble.replace(/^<div class="[^"]*">|<\/div>$/g, '') + '</div>' : '') +
    '<span class="phar"><button type="button" class="phb" id="bLeft" aria-label="Look left">◀</button></span><span class="phar r"><button type="button" class="phb bv" id="bUp" aria-label="Look up">▲</button><button type="button" class="phb" id="bRight" aria-label="Look right">▶</button><button type="button" class="phb bv" id="bDown" aria-label="Look down">▼</button></span>' +
    '<div class="phbot"><button type="button" class="phb phm" id="bLevelGo" aria-expanded="' + !!B.lvOpen + '" aria-haspopup="dialog"><b>☰ Menu</b></button><i class="phgap"></i>' + phBtn('bUndo', '↩', 'Undo', { off: !B.undo.length }) + '<button type="button" class="phb phgo" id="bPlay"><b>▶ Play</b></button></div>' +
    '<div class="phsheet"' + (B.lvOpen ? '' : ' hidden') + '><div class="phbox" role="dialog" aria-label="Building menu"><b class="pht1">' + escAttr(B.b.name || 'My level') + '</b><button type="button" class="phb phgo" id="bKeep"><b>Keep building</b></button><div class="phgrid">' +
      phBtn('bHere', '▶', 'Play here', { at: 'aria-label="Play from here"' }) + phBtn('bLook', '🎨', 'Look') + phBtn('bSize', '📏', 'Size') +
      phBtn('bZoom', '🔍', 'Zoom out') + phBtn('bZoomIn', '🔍', 'Zoom in', { off: !(B.map || bStepAt()) }) + phBtn('bRedo', '↪', 'Redo', { off: !B.redo.length }) +
      phBtn('bSafe', '🛡', 'Safe mode', { cls: 'phsw' + (G.progress.bSafe ? ' on' : ''), at: sw(G.progress.bSafe) }) + phBtn('bMode', '⚡', 'Power', { cls: 'phsw' + (power ? ' on' : ''), at: sw(power) }) + phBtn('bWeigh', '⚖️', 'Weight: ' + BO.WEIGHTS[w]) +
      phBtn('bHelpBtn', '❓', 'Help') + phBtn('bBarMenu', '🎮', 'Game menu') + phBtn('bDone', '💾', 'Save and leave') + '</div></div></div>';
}
let phWas = null;
function builderToolbar() {
  const B = G.builder, bt = $('#btools');
  if (!B) return;
  bt.hidden = false; bt.classList.toggle('teach', !!(B.tour && B.tour.lesson));
  const tool = toolOf(B.tool), piece = BTOOLS.indexOf(tool) < 0, power = powerOn(); if (B.tool !== 'point') B.pick = null;
  let opts = '';
  if (B.tool === 'foe' && isNew(B.b)) opts = xFoeOpts();
  else if (piece) opts = xOpts(tool);
  else if (B.tool === 'foe') opts = (LV[B.b.theme].foes || []).map((f) => '<button type="button" class="bopt' + (B.foe === f ? ' on' : '') + '" data-foe="' + f + '">' + f + '</button>').join('');
  else if (B.tool === 'gift') opts = '<span class="bhint">tap a gift block again to change what is inside: <i class="candle-ico"></i>' + (isNew(B.b) ? xGifts().slice(1).map((k) => GIFT_ICON[k]).join(' ') : '🎉 🍰 ❤') + '</span>';
  else if (B.tool === 'fill') opts = '<span class="bhint bfw">fill with:</span>' + BBLOCKS.map((id) => { const t = BTOOLS.filter((x) => x.id === id)[0]; return '<button type="button" class="bopt' + (B.block === id ? ' on' : '') + '" data-block="' + id + '" aria-label="' + t.name + '">' + t.icon + '</button>'; }).join('');
  else if (B.tool === 'copy') opts = B.clip ? '<span class="bhint">📋 tap where it goes</span><button type="button" class="bopt" id="bClipNew">✂️<span class="bl"> Copy something else</span></button>' : '<span class="bhint">drag a box around what you want to copy</span>';
  const lesson = !!(B.tour && B.tour.lesson), ph = phWas = bPhone() && !lesson; bt.classList.toggle('ph', ph); el.stage.classList.toggle('phbuild', ph); const bubble = B.tour ? '<div class="brow btalk' + (lesson ? ' blow' : '') + '"><span class="btour" id="bTourMsg">🎓 ' + tourSteps(B)[B.tour.step].say + '</span><button type="button" class="bopt" id="bTourSkip">Skip</button></div>' : '';
  if (lesson) {   /* a lesson: only its one piece, what to do, undo and play (nothing in the way of his finger) */
    bt.innerHTML = '<div class="brow">' + (power ? powerRow(B) : '<span class="bhint">' + (piece ? xIconTag(tool.id) : tool.icon) + ' ' + tool.name + '</span>') + '</div>' + bubble + '<div class="brow bbot"><button type="button" class="bopt" id="bUndo" aria-label="Undo"' + (B.undo.length ? '' : ' disabled') + '>↩</button><span class="bgap"></span><button type="button" class="bopt go" id="bPlay" aria-label="Play">▶ Play</button></div>';
  } else if (ph) bt.innerHTML = phoneBar(B, tool, piece, power, opts, bubble);
  else bt.innerHTML =
    '<div class="brow">' + (power ? powerRow(B) + '</div>' : BTOOLS.map((t) => '<button type="button" class="btool' + (B.tool === t.id ? ' on' : '') + '" data-tool="' + t.id + '" data-s="' + (BSHORT[t.id] || t.name) + '" title="' + t.name + '" aria-label="' + t.name + '">' + t.icon + '</button>').join('') +
      '<button type="button" class="btool bmorebtn' + (piece ? ' on' : '') + '" id="bMore" title="More pieces" aria-label="More pieces">+<span> More</span></button></div>') +
    '<div class="brow bopts">' + (tool.id === 'point' ? '' : '<span class="bhint' + (piece ? '' : ' bnamed') + '">' + (piece ? xIconTag(tool.id) : tool.icon) + '<span class="bl"> ' + tool.name + '</span></span>') + '<button type="button" class="bopt" id="bHelpBtn" aria-label="How does this tool work?">❓</button><button type="button" class="bopt bmenu" id="bBarMenu" aria-label="Menu">☰</button>' + opts +
    '<span class="bgap"></span><span class="barrows"><button type="button" class="bopt" id="bLeft" aria-label="Scroll left">◀</button><button type="button" class="bopt" id="bRight" aria-label="Scroll right">▶</button>' +
    '<button type="button" class="bopt bv" id="bUp" aria-label="Scroll up">▲</button><button type="button" class="bopt bv" id="bDown" aria-label="Scroll down">▼</button></span></div>' +
    bubble +
    '<div class="brow bbot">' +
    '<button type="button" class="bopt" id="bUndo" aria-label="Undo"' + (B.undo.length ? '' : ' disabled') + '>↩</button><button type="button" class="bopt" id="bRedo" aria-label="Redo"' + (B.redo.length ? '' : ' disabled') + '>↪</button>' +
    '<button type="button" class="bopt" id="bZoom" aria-label="Zoom out">🔍' + (bZoomName().replace('+', '') || '−') + '</button><button type="button" class="bopt" id="bZoomIn" aria-label="Zoom in"' + (B.map || bStepAt() ? '' : ' disabled') + '>🔍+</button>' +
    '<button type="button" class="bopt' + (B.lvOpen ? ' on' : '') + '" id="bLevelGo" aria-expanded="' + !!B.lvOpen + '" aria-label="This level">⚙️<span> Level</span></button><i class="bbr"></i>' +
    '<span class="bgap"></span><button type="button" class="bopt" id="bHere" aria-label="Play from here">▶<span class="bl"> Here</span><span class="bs">📍</span></button><button type="button" class="bopt go" id="bPlay" aria-label="Play">▶<span class="bl"> Play</span></button><button type="button" class="bopt" id="bDone" aria-label="Save and leave">💾<span class="bw"> Save and leave</span></button></div>' +
    /* the level's own things, one tap away (2026-12-28: they were six more buttons among the tools, "too busy") */
    ('<div class="blevel" role="dialog" aria-label="This level"' + (B.lvOpen ? '' : ' hidden') + '><b class="blvt">This level</b><button type="button" class="bopt" id="bLook" aria-label="Look">🎨<span> Look</span></button><button type="button" class="bopt" id="bSize" aria-label="Size">📏<span> Size</span></button>' +
      '<button type="button" class="bopt bsafe' + (G.progress.bSafe ? ' on' : '') + '" id="bSafe" aria-pressed="' + !!G.progress.bSafe + '" aria-label="Safe mode">🛡<span> Safe mode</span></button><span class="blvm"></span></div>');
  if (B.b.temp && B.b.lesson) bt.insertAdjacentHTML('beforeend', '<span class="btag">🎓 Practice level</span>');   /* all the time: what he builds here is not in his list (2026-12-25) */
  if (!lesson && !ph) { const w = BO.weigh(B.b).lv, q = document.createElement('button'); q.type = 'button'; q.className = 'bweigh w' + w; q.innerHTML = '⚖️<span class="bwl"> ' + BO.WEIGHTS[w] + '</span>'; q.setAttribute('aria-label', 'Weight: ' + BO.WEIGHTS[w]); q.addEventListener('click', () => { SFX.click(); B.lvOpen = false; builderToolbar(); BO.weightPanel(); }); const m = bt.querySelector('.blvm'); if (m) m.appendChild(q); }
  $$('[data-tool]', bt).forEach((x) => x.addEventListener('click', () => { SFX.click(); B.lvOpen = false; B.tool = x.dataset.tool; B.sel = null; B.pair = null; builderToolbar(); bTourCheck(); }));
  if (!lesson && !ph) { const q = document.createElement('button'); q.type = 'button'; q.className = 'bmode'; q.id = 'bMode'; q.setAttribute('aria-label', power ? 'Power view. Tap for Easy' : 'Easy view. Tap for Power'); q.innerHTML = '<i class="' + (power ? '' : 'on') + '">Easy</i><i class="' + (power ? 'on' : '') + '">⚡ Power</i>'; q.addEventListener('click', () => { SFX.click(); powerSet(!powerOn()); }); const m = bt.querySelector('.blvm'); if (m) m.prepend(q); }
  xIconsIn(bt); xOptsBind(bt);
  $$('[data-foe]', bt).forEach((x) => x.addEventListener('click', () => { SFX.click(); B.foe = x.dataset.foe; builderToolbar(); }));
  $$('[data-block]', bt).forEach((x) => x.addEventListener('click', () => { SFX.click(); B.block = x.dataset.block; builderToolbar(); }));
  const on = (id, f) => { const n = $('#' + id, bt); if (n) n.addEventListener('click', f); };
  if (ph) {   /* in the phone's menu: a press does its thing on the building screen, so the menu goes first */
    $$('.phgrid button', bt).forEach((x) => x.addEventListener('click', () => { if (!/^(bSafe|bLook|bSize)$/.test(x.id)) { B.lvOpen = false; $('.phsheet', bt).hidden = true; } }));
    on('bKeep', () => { SFX.click(); B.lvOpen = false; builderToolbar(); }); on('bMode', () => { SFX.click(); powerSet(!powerOn()); }); on('bWeigh', () => { SFX.click(); builderToolbar(); BO.weightPanel(); });
    $('.phsheet', bt).addEventListener('click', (e) => { if (e.target.classList.contains('phsheet')) { SFX.click(); B.lvOpen = false; builderToolbar(); } });
  }
  on('bLevelGo', () => { SFX.click(); B.lvOpen = !B.lvOpen; el.toast.hidden = true; builderToolbar(); if (ph) { const k = $('#bKeep'); if (B.lvOpen && k) k.focus({ preventScroll: true }); } });
  const scroll = (dx, dy) => { if (B.map) return; const k = B.zoom * B.near; B.cam += dx * T * 8 / k; B.camY += dy * T * 4 / k; bClampCam(); };
  on('bClipNew', () => { SFX.click(); B.clip = null; builderToolbar(); });
  on('pwPoint', () => { SFX.click(); B.tool = 'point'; B.sel = null; B.pair = null; bPanelClose(); builderToolbar(); }); on('pwBuild', () => { SFX.click(); if (!lesson) xMorePanel('pieces'); }); on('pwMake', () => { SFX.click(); if (!lesson) MK.makersPanel(); }); on('pwWorld', () => { SFX.click(); B.pick = null; MK.worldPanel(); bTourCheck(); }); on('pwRules', () => { SFX.click(); B.pick = null; RL.panel(); });
  on('bMore', () => { SFX.click(); xMorePanel(); });
  if (!ph) { const m = $('#bBarMenu'), see = () => { m.hidden = $('#menuBtn').getBoundingClientRect().width > 1; }; if (m) { see(); requestAnimationFrame(see); } }
  on('bBarMenu', () => $('#menuBtn').click());   /* the bar with ☰ MENU is hidden where the building screen fills a phone or a tablet */
  on('bHelpBtn', () => { SFX.click(); if (piece) xHelp(tool); else bHelp(BTOOLS.indexOf(tool)); });
  on('bLeft', () => scroll(-1, 0)); on('bRight', () => scroll(1, 0)); on('bUp', () => scroll(0, -1)); on('bDown', () => scroll(0, 1));
  on('bTourSkip', () => { SFX.click(); if (lesson) pracAsk(bTourEnd); else sure($('#bTourSkip', bt), () => bTourEnd()); });   /* the first guide ends for good: it asks once (its Skip stood where step 3 says to tap) */
  on('bUndo', bUndo); on('bRedo', bRedo); on('bZoom', bZoom); on('bZoomIn', bZoomIn);
  on('bLook', () => { SFX.click(); B.lvOpen = false; builderToolbar(); bLookPanel(); });
  on('bSize', () => { SFX.click(); B.lvOpen = false; builderToolbar(); bSizePanel(); });
  on('bSafe', () => { SFX.click(); G.progress.bSafe = !G.progress.bSafe; save(); builderToolbar(); });
  on('bHere', () => { SFX.click(); bPlayFrom(true); });
  on('bPlay', () => { SFX.click(); bPlayFrom(false); });
  on('bDone', () => { SFX.click(); builderCommit(); if (B.b.temp) { pracAsk(lessonBack); return; } saveBuild(B.b); bFolder = B.b.folder || 'work'; builderMenu(); });
  if (B.tour) { const s = tourSteps(B)[B.tour.step]; const n = s.hl ? $(s.hl, bt) : null; if (n) n.classList.add('hl'); }
  bFit();
}
/* the picture takes the room the buttons leave (held upright), then: which rows of it are free */
function bFit() { const B = G.builder; if (!B) return; fitPicture(); bMeasureFree(); B.mapM = null; bClampCam(); const bt = $('#btools'), g = $('.btag', bt); bt.classList.toggle('flat', (bRows(B.b) * T) * B.zoom <= bFree.bot - bFree.top + 1); if (g) g.style.top = $$('.brow:not(.bbot):not(.btalk)', bt).reduce((y, r) => Math.max(y, r.offsetTop + r.offsetHeight), cv.offsetTop - bt.offsetTop) + 6 + 'px'; }
function builderCommit() { const B = G.builder; if (!B) return; if (B.edit) { B.edit = false; B.b.at = Date.now(); } if (isNew(B.b)) { xPack(); xSync(); } else B.b.g = gridPack(B.g); B.mapM = null; save(); }
/* ▶ Play from the start, or ▶ Here: from the spot he's looking at (answer 21) */
function bPlayFrom(here) {
  const B = G.builder; if (!B) return;
  const b = B.b;
  if (!b.goal && b.boss == null && !(isNew(b) && !RL.needsFlag(b))) { toast('Put down a 🚩 <b>finish flag</b> first!', 1800); return; }
  let from = null, note = '';
  if (here) { from = bHereSpot(); if (!from) note = 'Nowhere to stand on this screen, so you start at the start.'; }
  if (b.temp && LESSONS[b.lesson]) note = LESSONS[b.lesson].tip;
  if (!note && isNew(b)) note = xPlayNote(b);
  if (heavyAsk(b, () => bPlayFrom(here))) return;
  if (B.tour) bTourEnd(true);
  builderCommit(); saveBuild(b); MK.stop(); bPanelClose();
  playCustom(b, { from: from, safe: !!G.progress.bSafe, editor: true, note: note });
}
/* a huge level on a phone that is not so strong: it asks first (only when Effects is on Auto: what he picked by hand stays) */
let heavyOk = null;
function heavyAsk(b, go) {
  const weak = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 2 || FX.capLv < 3;
  if (FX.pick !== 'auto' || FX.lv < 1 || !weak || heavyOk === b || BO.weigh(b).lv < 2) return false;
  const q = '<h3>⚖️ This one is huge</h3><p>Play it on <b>Low</b>? It looks plainer, but it runs better on this device.</p>', on = (p) => { for (const [id, low] of [['#hvLow', true], ['#hvNo', false]]) $(id, p).addEventListener('click', () => { SFX.click(); heavyOk = b; if (low) fxSet(0); bPanelClose(); go(); }); };
  if (G.builder) on(bPanel(q + '<div class="btnrow"><button type="button" class="bopt go" id="hvLow">Play on Low</button><button type="button" class="bopt" id="hvNo">Keep it pretty</button></div>'));
  else { showScreen('<div class="heavyask">' + q + '<div class="btnrow"><button type="button" class="btn go" id="hvLow">Play on Low</button><button type="button" class="btn" id="hvNo">Keep it pretty</button></div></div>'); on(el.screen); }
  return true;
}
/* somewhere to stand near the left of what's on screen: an empty spot with something under it and no enemy right there */
function bHereSpot() {
  const B = G.builder, b = B.b, up = bUp(b), vw = cv.width / B.zoom, tx0 = Math.floor((B.cam + vw * 0.3) / T);
  const y0 = B.camY + bFree.top / B.zoom, y1 = B.camY + bFree.bot / B.zoom;   /* only what he can see between the toolbars */
  const at = (tx, ty) => (ty < -up || ty >= ROWS ? 0 : B.g[bIdx(b, tx, ty)]), hard = (t) => t >= 1 && t <= 6 || t >= 20;
  const foeNear = (tx, ty) => b.foes.some((f) => Math.abs(f[0] - tx) <= 2 && (Math.abs(f[1] - ty) <= 1 || Math.abs(f[1] - 2 - ty) <= 1));
  for (let d = 0; d < 14; d++) for (const tx of (d ? [tx0 + d, tx0 - d] : [tx0])) {
    if (tx < 0 || tx >= b.w) continue;
    for (let ty = Math.max(1 - up, Math.floor(y0 / T)); ty < Math.min(ROWS - 1, Math.floor(y1 / T)); ty++) {
      const t = at(tx, ty), under = at(tx, ty + 1);
      if (!hard(t) && t !== 7 && (hard(under) || under === 7) && !hard(at(tx, ty - 1)) && !foeNear(tx, ty)) return [tx, ty];
    }
  }
  return null;
}
/* Where on the level a finger or mouse is, in normal unrotated coordinates. */
function builderTile(e) {
  const r = cv.getBoundingClientRect(), z = G.builder.zoom;
  const lx = (e.clientX - r.left) / r.width * cv.width;
  const ly = (e.clientY - r.top) / r.height * cv.height;
  return { tx: Math.floor((lx / z + G.builder.cam) / T), ty: Math.floor((ly / z + G.builder.camY) / T), lx: lx, ly: ly };
}
/* what a tap with the enemy tool puts down: a story enemy, or his own ('d:' and its id) */
function foeKind(k) { if (k.slice(0, 2) !== 'd:') return [k]; const d = (G.builder.b.x.foes || []).filter((q) => q.id === k.slice(2))[0], l = d ? String(d.look) : ''; return [l.slice(0, 2) === 'f:' && FOE[l.slice(2)] ? l.slice(2) : 'sock'].concat(d ? k.slice(2) : []); }
const giftWord = (k) => { if (k.slice(0, 2) !== 'p:') return GIFT_ICON[k]; const d = (G.builder.b.x.pows || []).filter((q) => 'p:' + q.id === k)[0]; return '✨ ' + escAttr(d ? d.name : '?'); };
function builderApply(t, first) {
  const B = G.builder, b = B.b, w = b.w, up = bUp(b);
  if (t.tx < 0 || t.tx >= w || t.ty < 1 - up || t.ty >= ROWS) return;
  /* an enemy, the start or the flag tapped onto a block stands on top of it */
  if (first && ['foe', 'start', 'goal'].indexOf(B.tool) >= 0 && B.g[bIdx(b, t.tx, t.ty)]) {
    let top = null;
    for (let ty = t.ty - 1; ty >= Math.max(1 - up, t.ty - 5) && !top; ty--) if (!B.g[bIdx(b, t.tx, ty)]) top = { tx: t.tx, ty: ty };
    if (!top) { toast('No room on top of that block!', 1200); return; }
    t = top;
  }
  const key = t.tx + ',' + t.ty, idx = bIdx(b, t.tx, t.ty), tool = toolOf(B.tool);
  if (!first && key === B.last) return;
  B.last = key;
  const at = (p) => !!p && p[0] === t.tx && p[1] === t.ty;
  const clearThings = () => { b.candles = b.candles.filter((c) => !at(c)); b.foes = b.foes.filter((f) => !at(f)); };
  let did = false;
  if (tool.tile) {
    if (tool.tile === 3 && B.g[idx] === 3 && first) {   /* tap a gift again: change what is inside */
      const cur = b.gifts[idx] || 'candle'; const kinds = isNew(b) ? xGifts().concat((b.x.pows || []).map((q) => 'p:' + q.id)) : GIFT_KINDS; b.gifts[idx] = kinds[(kinds.indexOf(cur) + 1) % kinds.length];
      B.giftIn = b.gifts[idx].slice(0, 2) === 'p:' ? b.gifts[idx] : null; toast('Inside: ' + giftWord(b.gifts[idx]), 700); SFX.gift(); did = true;
    } else if (B.g[idx] !== tool.tile) { B.g[idx] = tool.tile; clearThings(); if (tool.tile === 3) b.gifts[idx] = B.giftIn && isNew(b) ? B.giftIn : 'candle'; else delete b.gifts[idx]; SFX.stomp(); did = true; }
  } else if (B.tool === 'erase') {
    if (B.g[idx] || b.candles.some(at) || b.foes.some(at)) { B.g[idx] = 0; delete b.gifts[idx]; clearThings(); SFX.pop(); did = true; }
    else if (first && b.boss != null && Math.abs(t.tx - (b.bossAt + 13)) <= 3 && t.ty >= GROUND - 6 && t.ty < GROUND) {
      delete b.boss; delete b.bossAt; SFX.pop(); did = true;
      if (!b.goal) { b.goal = [Math.min(w - 4, t.tx), GROUND - 1]; toast('Boss gone! A 🚩 finish flag is there now: move it anywhere.', 2400); }
    } else if (first && b.checkpoint && t.tx === b.checkpoint[0] && t.ty < b.checkpoint[1] && t.ty >= b.checkpoint[1] - 2) { delete b.checkpoint; SFX.pop(); did = true; }
    else if (first && isNew(b) && xErase(t)) { SFX.pop(); did = true; }
  }
  else if (B.tool === 'candle') { if (!B.g[idx] && !b.candles.some(at)) { b.candles.push([t.tx, t.ty]); SFX.candle(); did = true; } }
  else if (B.tool === 'foe' && first) { if (!B.g[idx]) { if (b.foes.length < 40 || b.foes.some(at)) { clearThings(); b.foes.push([t.tx, t.ty].concat(foeKind(B.foe))); SFX.click(); did = true; } else toast('40 enemies is the most!', 1200); } }
  else if (B.tool === 'start' && first) { if (!B.g[idx] && !at(b.start)) { b.start = [t.tx, t.ty]; SFX.click(); did = true; } }
  else if (B.tool === 'goal' && first) { if (!B.g[idx] && !at(b.goal)) { b.goal = [t.tx, t.ty]; SFX.flag(); did = true; } }
  if (did) B.changed = true;
}
/* 🪣 fill: a closed-in empty space, or every block joined to the one tapped */
function bFill(t) {
  const B = G.builder, b = B.b, w = b.w, rows = bRows(b), up = rows - ROWS;
  if (t.tx < 0 || t.tx >= w || t.ty < 1 - up || t.ty >= ROWS) return;
  const tl = BTOOLS.filter((x) => x.id === B.block)[0], k0 = bIdx(b, t.tx, t.ty), from = B.g[k0], to = tl.tile;
  if (from === to) { toast('That\'s already ' + tl.what + '!', 1200); return; }
  const seen = new Uint8Array(w * rows), todo = [k0], cells = [];
  seen[k0] = 1;
  while (todo.length) {
    const k = todo.pop(), x = k % w, y = (k - x) / w;
    if (!from && y <= 1) { toast('That space isn\'t closed in: put blocks all around it first!', 2200); return; }   /* it reaches the open sky */
    cells.push(k);
    if (cells.length > BFILLMAX) { toast(from ? 'That\'s a lot of blocks joined together: too many to change in one go!' : 'That space is too big to fill in one go. Close in a smaller space first!', 2400); return; }
    const nb = [x > 0 ? k - 1 : -1, x < w - 1 ? k + 1 : -1, y > 1 ? k - w : -1, y < rows - 1 ? k + w : -1];
    for (const n of nb) if (n >= 0 && !seen[n] && B.g[n] === from) { seen[n] = 1; todo.push(n); }
  }
  for (const k of cells) { B.g[k] = to; if (to === 3) b.gifts[k] = 'candle'; else delete b.gifts[k]; }
  const filled = new Set(cells);
  b.candles = b.candles.filter((c) => !filled.has(bIdx(b, c[0], c[1])));
  b.foes = b.foes.filter((f) => !filled.has(bIdx(b, f[0], f[1])));
  B.changed = true; SFX.stomp();
  toast('Filled ' + cells.length + (cells.length === 1 ? ' block!' : ' blocks!'), 1000);
}
/* ✂️ copy the blocks, candles and enemies inside a box; 📋 paste them (empty squares in the copy don't wipe anything) */
function bCopy(sel) {
  const B = G.builder, b = B.b, up = bUp(b);
  const x0 = clamp(Math.min(sel.x0, sel.x1), 0, b.w - 1), x1 = clamp(Math.max(sel.x0, sel.x1), 0, b.w - 1);
  const y0 = clamp(Math.min(sel.y0, sel.y1), 1 - up, ROWS - 1), y1 = clamp(Math.max(sel.y0, sel.y1), 1 - up, ROWS - 1);
  const cw = Math.min(40, x1 - x0 + 1), ch = Math.min(45, y1 - y0 + 1), cells = new Uint8Array(cw * ch), gifts = {};
  for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) { const k = bIdx(b, x0 + x, y0 + y); cells[y * cw + x] = B.g[k]; if (B.g[k] === 3) gifts[y * cw + x] = b.gifts[k] || 'candle'; }
  const inside = (p) => p[0] >= x0 && p[0] < x0 + cw && p[1] >= y0 && p[1] < y0 + ch;
  const clip = { w: cw, h: ch, cells: cells, gifts: gifts, candles: b.candles.filter(inside).map((c) => [c[0] - x0, c[1] - y0]), foes: b.foes.filter(inside).map((f) => [f[0] - x0, f[1] - y0].concat(f.slice(2))) };
  clip.things = isNew(b) ? b.x.t.filter((t) => t[0] !== 'boss' && t[1] >= x0 && t[1] + t[3] <= x0 + cw && t[2] >= y0 && t[2] + t[4] <= y0 + ch).map((t) => xShift(t, -x0, -y0)) : [];
  if (!cells.some((v) => v) && !clip.candles.length && !clip.foes.length && !clip.things.length) { toast('Nothing in there to copy. Drag a box around some blocks!', 1800); return; }
  B.clip = clip; SFX.gift();
  toast(x1 - x0 + 1 > 40 ? 'Copied the first 40 squares across (that\'s the most). Now tap where you want it.' : 'Copied! Now tap where you want it.', x1 - x0 + 1 > 40 ? 2600 : 1600);
}
function bPaste(t) {
  const B = G.builder, b = B.b, C = B.clip, up = bUp(b), inLevel = (tx, ty) => tx >= 0 && tx < b.w && ty >= 1 - up && ty < ROWS;
  let n = 0, capped = false;
  for (let y = 0; y < C.h; y++) for (let x = 0; x < C.w; x++) {
    const v = C.cells[y * C.w + x], tx = t.tx + x, ty = t.ty + y;
    if (!v || !inLevel(tx, ty)) continue;
    const k = bIdx(b, tx, ty);
    B.g[k] = v; if (v === 3) b.gifts[k] = C.gifts[y * C.w + x] || 'candle'; else delete b.gifts[k];
    n++;
  }
  if (n) { const solidAt = (p) => B.g[bIdx(b, p[0], p[1])]; b.candles = b.candles.filter((c) => !solidAt(c)); b.foes = b.foes.filter((f) => !solidAt(f)); }
  const free = (tx, ty) => inLevel(tx, ty) && !B.g[bIdx(b, tx, ty)];
  C.candles.forEach((c) => { const tx = t.tx + c[0], ty = t.ty + c[1]; if (free(tx, ty) && !b.candles.some((q) => q[0] === tx && q[1] === ty)) { b.candles.push([tx, ty]); n++; } });
  C.foes.forEach((f) => {
    const tx = t.tx + f[0], ty = t.ty + f[1];
    if (!free(tx, ty) || b.foes.some((q) => q[0] === tx && q[1] === ty)) return;
    if (b.foes.length >= 40) { capped = true; return; }
    b.foes.push([tx, ty].concat(f.slice(2))); n++;
  });
  if (isNew(b)) n += xPasteThings(C.things || [], t);
  if (capped) toast('40 enemies is the most! Some enemies were left out.', 1800);
  if (n) { B.changed = true; SFX.stomp(); }
}
/* ---- 📏 size: longer or shorter (at the end, or just before a copied stage's boss arena so the boss stays at the
   end), taller or less tall at the top ---- */
function bResize(dw, dh) {
  const B = G.builder, b = B.b, w0 = b.w, h0 = bRows(b), up0 = h0 - ROWS;
  const w = clamp(w0 + dw, BMINW, BMAXW), h = clamp(h0 + dh * ROWS, ROWS, 45), up = h - ROWS, d = w - w0;
  if (w === w0 && h === h0) return;
  bPush();
  const at = b.boss != null ? b.bossAt - 2 : w0, cut = d > 0 ? at : at + d;   /* columns go in at "at", or the ones just before it come out */
  const g = new Uint8Array(w * h), gifts = {};
  for (let ty = -Math.min(up, up0); ty < ROWS; ty++) for (let tx = 0; tx < w; tx++) {
    const k = (ty + up) * w + tx, fresh = d > 0 && tx >= at && tx < at + d, sx = tx < cut ? tx : tx - d;
    if (!fresh && sx >= 0 && sx < w0) { const ok = (ty + up0) * w0 + sx; g[k] = B.g[ok]; if (b.gifts[ok]) gifts[k] = b.gifts[ok]; }
    else g[k] = B.g[(ty + up0) * w0 + clamp(at - 1, 0, w0 - 1)] === 1 || B.g[(ty + up0) * w0 + clamp(at - 1, 0, w0 - 1)] === 20 ? 1 : 0;   /* new ground carries on from the column before */
  }
  const mv = (x) => (x >= at ? x + d : (d < 0 && x >= cut ? null : x));   /* where a thing at column x ends up (null: cut off) */
  const keep = (p) => { const x = mv(p[0]); return x == null || p[1] < 1 - up ? null : [x, p[1]].concat(p.slice(2)); };
  b.candles = b.candles.map(keep).filter(Boolean); b.foes = b.foes.map(keep).filter(Boolean);
  if (isNew(b)) xResize(mv, up, w);
  const endFlag = b.goal && b.goal[0] === w0 - 4 && b.boss == null;
  b.start = keep(b.start) || [2, GROUND - 1];
  if (b.goal) b.goal = endFlag ? [w - 4, b.goal[1]] : (keep(b.goal) || [Math.max(4, cut - 1), GROUND - 1]);   /* a flag at the very end stays at the end */
  if (b.checkpoint) { const c = keep(b.checkpoint); if (c) b.checkpoint = c; else delete b.checkpoint; }
  if (b.boss != null) b.bossAt += d;
  /* the start and the flag never end up inside a block: up to the first empty square */
  const lift = (p) => { if (!p) return p; let ty = p[1]; while (ty > 1 - up && g[(ty + up) * w + p[0]]) ty--; return [p[0], ty]; };
  b.start = lift(b.start); if (b.goal) b.goal = lift(b.goal);
  B.g = g; b.w = w; b.h = h; b.gifts = gifts;
  bSyncL(); bClampCam(); builderCommit(); builderToolbar(); SFX.stomp();
}
function bPanel(html) { const p = $('#bPanel'); MK.stop(); RL.close(); p.classList.remove('xmore', 'lookp', 'mk', 'vd', 'card', 'lft', 'wd', 'pxp', 'rl'); p.innerHTML = html; p.hidden = false; if (!el.toast.classList.contains('menutoast')) el.toast.hidden = true; return p; }
function bSizePanel() {
  const B = G.builder, b = B.b, rows = bRows(b);
  const shorter = b.w - BSTEP >= BMINW && (b.boss == null || b.bossAt - 2 - BSTEP >= 8);   /* never cut into a boss's arena or the start */
  const p = bPanel('<h3>📏 Size</h3><p class="tiny">Long: <b>' + b.w + ' blocks</b> (about ' + Math.max(1, Math.round(b.w * T / W)) + ' screens) · Tall: <b>' + (rows / ROWS) + (rows > ROWS ? ' screens' : ' screen') + '</b></p>' +
    '<div class="btnrow"><button class="bopt" type="button" id="bzShort"' + (shorter ? '' : ' disabled') + '>◀ Shorter</button><button class="bopt" type="button" id="bzLong"' + (b.w + BSTEP <= BMAXW ? '' : ' disabled') + '>Longer ▶</button></div>' +
    '<div class="btnrow"><button class="bopt" type="button" id="bzLow"' + (rows > ROWS ? '' : ' disabled') + '>▼ Less tall</button><button class="bopt" type="button" id="bzTall"' + (rows < 45 ? '' : ' disabled') + '>Taller ▲</button></div>' +
    '<p class="tiny">Up to ' + BMAXW + ' blocks long (4 story stages) and 3 screens tall.' + (b.boss != null ? ' A copied stage grows and shrinks just before the boss, so the boss stays at the end.' : '') + ' Made it too small? ↩ brings it all back.</p><button class="bopt go" type="button" id="bzOk">Done</button>');
  const again = (dw, dh) => () => { bResize(dw, dh); bSizePanel(); };
  $('#bzShort', p).addEventListener('click', again(-BSTEP, 0)); $('#bzLong', p).addEventListener('click', again(BSTEP, 0));
  $('#bzLow', p).addEventListener('click', again(0, -1)); $('#bzTall', p).addEventListener('click', again(0, 1));
  $('#bzOk', p).addEventListener('click', () => { SFX.click(); bPanelClose(); });
}
/* ---- the style of a level: the game's original look, or the new one (looks/) ---- */
const styleRow = (b) => {
  const k = isNew(b) ? placeNow(b, 'bg') : b.look.bg, own = !MINE_LOOKS[k] && !MORE_PLACES[k], on = b.look.style === 'new' && !own;
  return '<div class="btnrow blstyle" role="radiogroup" aria-label="Style">' + [['new', '✨ New look'], ['old', '👾 Classic']].map((q) => {
    const me = (q[0] === 'new') === on;
    return '<button type="button" class="bopt' + (me ? ' on' : '') + '" role="radio" aria-checked="' + me + '" data-style="' + q[0] + '"' + (own && q[0] === 'new' ? ' disabled' : '') + '>' + q[1] + '</button>';
  }).join('') + '</div>' + (own ? '<p class="tiny">This Christmas place has only one look, and it is a pretty one.</p>' : on && G.L.lookOff ? '<p class="tiny">Something in the new look went wrong here, so you see the original. Tap ✨ <b>New look</b> to try again.</p>' : '');
};
function styleBind(p, again) {
  $$('[data-style]', p).forEach((x) => x.addEventListener('click', () => {
    const b = G.builder.b, on = x.dataset.style === 'new'; SFX.click(); const same = on === (b.look.style === 'new'); if (same && !G.L.lookOff) return;
    if (!same) bPush(); if (on) b.look.style = 'new'; else delete b.look.style;
    bSyncL(); builderCommit(); builderToolbar(); again(); const n = $('#bPanel [data-style="' + x.dataset.style + '"]'); if (n) n.focus();
  }));
}
/* ---- 🎨 look: background, ground, song and time of day, each on its own (answer 7) ---- */
function bLookPanel() {
  const B = G.builder, b = B.b, lk = b.look, scenes = themesOpen().map((i) => [i, LV[i].place]);
  if (isNew(b)) { xLookPanel(); return; }
  const sel = (id, label, opts, cur) => '<label class="blook">' + label + ' <select id="' + id + '">' + opts.map((o) => '<option value="' + o[0] + '"' + (String(o[0]) === String(cur) ? ' selected' : '') + '>' + escAttr(o[1]) + '</option>').join('') + '</select></label>';
  const p = bPanel('<h3>🎨 Look</h3>' + styleRow(b) + sel('blBg', 'Background', scenes, lk.bg) + sel('blGround', 'Ground', scenes, lk.ground) + sel('blSong', 'Song', BSONGS, lk.song) + sel('blTime', 'Time of day', BTIMES, lk.time) +
    '<button class="bopt go" type="button" id="blOk">Done</button>');
  const set = (f) => (e) => { bPush(); f(e.target.value); bSyncL(); builderCommit(); builderToolbar(); };
  styleBind(p, bLookPanel);
  $('#blBg', p).addEventListener('change', set((v) => { b.look.bg = b.theme = Number(v); B.foe = (LV[b.theme].foes || ['sock'])[0]; }));
  $('#blGround', p).addEventListener('change', set((v) => { b.look.ground = Number(v); }));
  $('#blSong', p).addEventListener('change', set((v) => { b.look.song = v; Music.play(v); }));
  $('#blTime', p).addEventListener('change', set((v) => { b.look.time = v; }));
  $('#blOk', p).addEventListener('click', () => { SFX.click(); bPanelClose(); });
}
/* ---- ❓ help: one page for every tool and button (answer 23) ---- */
function bHelp(k) {
  const all = BTOOLS.concat(BHELP_MORE), n = all.length;
  k = ((k % n) + n) % n;
  const t = all[k];
  const p = bPanel('<h3>' + t.icon + ' ' + escAttr(t.name) + '</h3><p class="bhelptext">' + escAttr(t.help) + '</p>' +
    '<div class="btnrow"><button class="bopt" type="button" id="bhPrev" aria-label="Previous page">◀</button><span class="tiny">' + (k + 1) + ' / ' + n + '</span><button class="bopt" type="button" id="bhNext" aria-label="Next page">▶</button><button class="bopt go" type="button" id="bhOk">Got it</button></div>');
  $('#bhPrev', p).addEventListener('click', () => { SFX.click(); bHelp(k - 1); });
  $('#bhNext', p).addEventListener('click', () => { SFX.click(); bHelp(k + 1); });
  $('#bhOk', p).addEventListener('click', () => { SFX.click(); bPanelClose(); });
}
/* ---- 🎓 the guided first build (answer 23): five little steps, skippable, shown once ---- */
const BTOUR = [
  { say: 'Let\'s build! Tap <b>🧱 Bricks</b> at the top.', hl: '[data-tool="brick"]', done: (B) => B.tool === 'brick' },
  { say: '<b>Drag</b> across the sky to paint a row of bricks. Tapping works too.', base: () => bTiles(), done: (B, s) => bTiles() >= s.n + 2 || B.b.candles.length > s.c0 || B.b.foes.length > s.f0 },
  { say: 'Tap the <b>candle</b> button, then tap above your bricks.', hl: '[data-tool="candle"]', done: (B, s) => B.b.candles.length > s.c0 },
  { say: 'Tap <b>👾 Enemy</b>, then tap the ground to put one on it.', hl: '[data-tool="foe"]', done: (B, s) => B.b.foes.length > s.f0 },
  { say: 'Important! Tap <b>🚩 Finish flag</b>, then tap where the level ends — touching it is how you win!', hl: '[data-tool="goal"]', base: (B) => (B.b.goal ? B.b.goal[0] : -1), done: (B, s) => !!B.b.goal && B.b.goal[0] !== s.n },
  { say: 'Oops? <b>↩</b> takes it back. Now press <b>▶ Play</b> to try your level!', hl: '#bPlay', done: () => false }
];
function bCount(v) { let n = 0; for (const x of G.builder.g) if (x === v) n++; return n; }
function bTiles() { let n = 0; for (const x of G.builder.g) if (x) n++; return n; }
/* MENU, Show me how: the guide of the first level, on the level he is building (it points at the Easy tools, so they stand there while it talks) */
function guide() {
  const B = G.builder; if (!B || B.tour) return; const b = B.b; if (b.view === 'power') b.view = undefined;
  MK.stop(); bPanelClose(); B.pick = null; B.sel = null; B.pair = null; B.tool = 'ground'; B.tour = { step: 0, n: 0, c0: b.candles.length, f0: b.foes.length }; builderToolbar(); bTourCheck();
}
function bTourCheck() {
  const B = G.builder;
  if (!B || !B.tour || !tourSteps(B)[B.tour.step].done(B, B.tour)) return;
  B.tour.step++;
  const nx = tourSteps(B)[B.tour.step];
  B.tour.n = nx.base ? nx.base(B) : 0;
  if (B.tour.lesson && B.tour.step === tourSteps(B).length - 1) pracMark();
  if (!B.tour.lesson && nx.done(B, B.tour)) { bTourCheck(); return; }   /* (he did this one already) */
  SFX.gift(); builderToolbar(); MK.tourPaint();   /* an open card too: it said "Tap him" when the line below was one step on already */
}
function bTourEnd(done) {
  const B = G.builder; if (B && B.tour && B.tour.lesson) { lessonEnd(done); return; }
  if (B) B.tour = null; G.progress.bTour = 1; save(); if (B) builderToolbar();
  if (done) toast('🎓 <b>Tutorial complete!</b> Every level needs a 🚩 finish flag — now go play it!', 3200);   /* round-2 P14 */
}
/* Esc: the open card or shelf is closed the way its own button does it; false: nothing was open */
function shut() {
  const B = G.builder; if (B && B.lvOpen) { B.lvOpen = false; builderToolbar(); return true; }
  const p = $('#bPanel'); if (!p || p.hidden) return false; const q = $('#mkOk,#cdOk,#rlOk,#rlBack,#plBack,#wOk,#bhOk,#blOk,#bzOk,#xClose,#xOk,#pwNo', p); if (q) q.click(); else { MK.stop(); RL.close(); bPanelClose(); builderToolbar(); } return true;
}
/* a mouse (2026-12-25: the wheel did nothing, and the right button put down a brick): the wheel goes along the level, with SHIFT up and down; with CTRL, or two
   fingers pinching on a trackpad, it zooms, and the spot under the pointer stays there. The right button rubs out */
let wheelZ = 0, wheelAt = 0;
function bWheel(e) {
  const B = G.builder; if (!B) return; e.preventDefault(); if (B.down) return;
  const u = e.deltaMode === 1 ? 24 : e.deltaMode === 2 ? 400 : 1, dx = e.deltaX * u, dy = e.deltaY * u;
  if (e.ctrlKey || e.metaKey) {
    if (Date.now() - wheelAt > 400) wheelZ = 0; wheelAt = Date.now(); wheelZ += dy; if (Math.abs(wheelZ) < 40) return; const out = wheelZ > 0; wheelZ = 0;
    if (B.map ? out : out ? bStepAt() === bSteps().length - 1 && !bNeedsMap() : !bStepAt()) return;
    const r = cv.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height, map = B.map, x = B.cam + fx * cv.width / B.zoom, y = B.camY + fy * cv.height / B.zoom;
    if (out) bZoom(); else bZoomIn(); if (B.map || map) return; B.cam = x - fx * cv.width / B.zoom; B.camY = y - fy * cv.height / B.zoom; bClampCam(); return;
  }
  if (B.map) return; const k = 1.5 * cv.width / (cv.offsetWidth || 1) / B.zoom, d = Math.abs(dx) > Math.abs(dy) ? dx : dy;
  if (e.shiftKey) B.camY += d * k; else B.cam += d * k; bClampCam();
}
function bindBuilder() {
  window.addEventListener('resize', () => requestAnimationFrame(() => { const B = G.builder; if (B && !(B.tour && B.tour.lesson) && phWas !== null && phWas !== bPhone()) builderToolbar(); else bFit(); }));   /* (a window dragged small gets the phone's buttons) */
  cv.addEventListener('pointerdown', (e) => {
    const B = G.builder;
    if (!B) return;
    e.preventDefault();
    if (e.button === 1 || e.button === 2 && (B.map || B.tour && B.tour.lesson)) return;
    if (e.button === 2) { B.rub = B.tool; B.tool = 'erase'; B.pick = null; }   /* until it is let go */
    try { cv.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
    const t = builderTile(e);
    if (xFingers(e, t, 'down')) return;
    B.down = true; B.last = ''; B.lastT = { tx: t.tx, ty: t.ty }; B.grabX = t.lx; B.grabY = t.ly; B.grabCam = B.cam; B.grabCamY = B.camY; B.changed = false; B.pushed = false; B.hover = t;
    if (B.map) { B.down = false; const m = bMapTile(t.lx, t.ly); if (m) { SFX.click(); bZoomTo(B.home, m); } return; }   /* the whole-level map: tap = go there */
    if (B.tool === 'move') return;
    if (xDown(t)) return;
    if (B.tool === 'copy' && !B.clip) { B.sel = { x0: t.tx, y0: t.ty, x1: t.tx, y1: t.ty }; return; }
    bPush(); B.pushed = true;
    if (B.tool === 'copy') bPaste(t);
    else if (B.tool === 'fill') bFill(t);
    else builderApply(t, true);
  });
  cv.addEventListener('pointermove', (e) => {
    const B = G.builder;
    if (!B) return;
    const t = builderTile(e);
    if (xFingers(e, t, 'move')) return;
    B.hover = t;
    if (!B.down) return;
    e.preventDefault();
    if (xMove(t)) return;
    if (B.tool === 'move') { B.cam = B.grabCam - (t.lx - B.grabX) / B.zoom; B.camY = B.grabCamY - (t.ly - B.grabY) / B.zoom; bClampCam(); }
    else if (B.tool === 'copy' && B.sel) { B.sel.x1 = t.tx; B.sel.y1 = t.ty; }
    else if (BDRAG.indexOf(B.tool) >= 0) {
      /* a quick swipe skips squares between two finger updates (more so zoomed out): paint every square on the way */
      const a = B.lastT || t, n = Math.max(Math.abs(t.tx - a.tx), Math.abs(t.ty - a.ty));
      for (let k = 1; k <= n; k++) builderApply({ tx: Math.round(a.tx + (t.tx - a.tx) * k / n), ty: Math.round(a.ty + (t.ty - a.ty) * k / n) }, false);
      if (!n) builderApply(t, false);
      B.lastT = { tx: t.tx, ty: t.ty };
    }
  });
  const up = (e) => { const B = G.builder; if (!B) return; up1(e); if (B.rub && !B.down && G.builder === B) { B.tool = B.rub; B.rub = ''; builderToolbar(); } };
  const up1 = (e) => {
    const B = G.builder;
    if (xFingers(e, null, 'up') || !B.down) return;
    B.down = false;
    if (xUp()) return;
    if (B.tool === 'copy' && B.sel) { bCopy(B.sel); B.sel = null; builderToolbar(); return; }
    if (B.pushed && !B.changed) { B.undo.pop(); B.edit = false; }   /* nothing changed: no undo step for it */
    if (B.changed) { builderCommit(); builderToolbar(); }
    bTourCheck();
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', bWheel, { passive: false }); cv.addEventListener('contextmenu', (e) => { if (G.builder) e.preventDefault(); });
  cv.addEventListener('pointerleave', () => { if (G.builder && !G.builder.down) G.builder.hover = null; });
  document.addEventListener('keydown', (e) => {
    if (!G.builder || !(e.ctrlKey || e.metaKey) || e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    const k = e.key.toLowerCase();
    if (k === 'z' && !e.shiftKey) { e.preventDefault(); bUndo(); } else if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); bRedo(); }
  });
  /* THE MENU has ways out of a practice level too: the question comes first, then the button does what it always does */
  let pass = false;
  $('#menu').addEventListener('click', (e) => {
    const x = e.target.closest('button'); if (pass || !x || !(/^(mapBtnP|titleBtnP|jumpBtnP|bookBtn|smashBtn|kartBtn|buildBtn|classicBtn|introBtn|endingBtn|galleryBtn)$/.test(x.id) || G.builder && /^(petsBtnP|shopBtn|howBtn)$/.test(x.id)) || !pracOwn()) return;
    e.stopImmediatePropagation(); e.preventDefault(); SFX.click(); pracAsk(() => { pass = true; try { x.click(); } finally { pass = false; } });
  }, true);
  $('#bBackBtn').addEventListener('click', () => {   /* 🔨 one tap from a test play back to building, right where you were */
    if (!G.L || !(G.L.custom || G.L.mine) || G.boss === 'done') return;
    SFX.click();
    editBuild(G.L.src, { cam: G.camX, camY: G.camY });
  });
}
/* on a phone an arrow stands only where there is more to see */
function phArrows() {
  const B = G.builder, z = B.zoom, l = $('#bLeft'); if (!l || !l.closest('.ph')) return;
  const lo = -bUp(B.b) * T - bFree.top / z, hi = ROWS * T - bFree.bot / z, set = (id, see) => { const n = $('#' + id); if (n && n.hidden === see) n.hidden = !see; };
  set('bLeft', !B.map && B.cam > 1); set('bRight', !B.map && B.cam < B.b.w * T - cv.width / z - 1); set('bUp', !B.map && lo < hi && B.camY > lo + 1); set('bDown', !B.map && lo < hi && B.camY < hi - 1);
}
function updateBuilder() {
  const B = G.builder, sp = 6 / (B.zoom * B.near);
  G.frame++; phArrows();
  if (B.map) return;
  if (input.left || G.padIn.left) B.cam -= sp;
  if (input.right || G.padIn.right) B.cam += sp;
  if (input.jump) B.camY -= sp;
  if (input.down) B.camY += sp;
  bClampCam();
}
const bFoeCache = {}; let bFoeN = 0;
function drawBuilder() {
  const B = G.builder, b = B.b, th = G.L.th, z = B.zoom, up = bUp(b), W = cv.width, H = cv.height;
  G.camX = B.cam; G.camY = B.camY;
  const sinkL = Math.round(-G.camY * 0.4); if (th.lk) th.lk.room(z === 1 ? sinkL : 0, z === 1 ? -G.camY : 0, z !== 1 || B.map); else drawSky(th.skyKey, th);
  if (B.map) {   /* the whole-level map */
    if (!B.mapM) B.mapM = bMapDraw();
    G.ctx.fillStyle = 'rgba(8,8,20,.55)'; G.ctx.fillRect(0, 0, W, H);
    G.ctx.drawImage(B.mapM.cv, 0, 0);
    drawVignette(true);
    return;
  }
  if (th.lk) { if (z === 1 && th.tint) { G.ctx.fillStyle = th.tint; G.ctx.fillRect(0, 0, W, H); } } else if (z === 1) {   /* the far scenery sinks as you look up a tall level (hidden when zoomed out) */
    const sink = Math.round(-G.camY * 0.4);
    if (sink) { G.ctx.save(); G.ctx.translate(0, sink); }
    drawBackdrop(th, th.bgI); drawAtmosphere(th);
    if (sink) G.ctx.restore();
  }
  G.ctx.save();
  G.ctx.scale(z, z); G.ctx.translate(0, -Math.round(G.camY));
  G.viewW = W / z; G.viewH = H / z;
  if (isNew(b)) xSyncCells();
  if (th.lk && z === 1) th.lk.pits();
  drawTiles(th);
  if (isNew(b)) xDrawThings();
  /* gift contents, candles, enemies, the checkpoint, a copied stage's boss, start and finish */
  G.ctx.font = '8px "Segoe UI Emoji",sans-serif'; G.ctx.textAlign = 'center';
  for (const k in b.gifts) {
    if (B.g[k] !== 3) continue;
    const tx = k % b.w, ty = Math.floor(k / b.w) - up;
    if ((b.gifts[k] || 'candle') === 'candle') G.ctx.drawImage(SP.litCandle[0], tx * T + 5 - G.camX, ty * T - 9); else if (b.gifts[k].slice(0, 2) === 'p:') { if (tx * T > G.camX - 20 && tx * T < G.camX + G.viewW + 4) MK.powerDraw(b.gifts[k].slice(2), Math.round(tx * T + 2 - G.camX), ty * T - 14); } else G.ctx.fillText(GIFT_ICON[b.gifts[k]], tx * T + 8 - G.camX, ty * T - 2);
  }
  for (const c of b.candles) G.ctx.drawImage(SP.litCandle[0], c[0] * T + 4 - G.camX, c[1] * T + 4);
  for (const f of b.foes) {
    const d = isNew(b) && f[3] ? MK.foeOf(b, f) : undefined, key = d ? JSON.stringify(d) : f[2];
    if (!bFoeCache[key]) { if (++bFoeN > 200) { bFoeN = 0; for (const q in bFoeCache) delete bFoeCache[q]; } bFoeCache[key] = makeFoe({ type: FOE[f[2]] ? f[2] : 'sock', d: d, tx: 0, ty: 0 }); }
    const o = bFoeCache[key];
    o.x = f[0] * T + 1; o.y = f[1] * T + 3; if (d) { o.x += (13 - o.w) / 2; o.y += 13 - o.h; o.hidden = false; } o.baseY = o.y; o.onGround = true; o.alive = true; o.face = -1;
    drawFoe(o);
  }
  if (b.checkpoint) {
    const sx = b.checkpoint[0] * T - Math.round(G.camX) + 3, sy = (b.checkpoint[1] - 1) * T - 15;
    G.ctx.fillStyle = '#c9c9cf'; G.ctx.fillRect(sx, sy, 1, 17);
    G.ctx.fillStyle = '#e8364b'; G.ctx.beginPath(); G.ctx.moveTo(sx + 1, sy + 1); G.ctx.lineTo(sx + 12, sy + 3); G.ctx.lineTo(sx + 1, sy + 8); G.ctx.fill();
  }
  if (b.boss != null) {   /* the arena, tinted, and a sign with the boss's whole name (two lines when it's long) */
    const ax = b.bossAt * T - G.camX, d = LV[b.boss].boss;
    G.ctx.fillStyle = 'rgba(255,60,100,.13)'; G.ctx.fillRect(ax, 0, 28 * T, GROUND * T);
    G.ctx.font = 'bold 7px "Pixelify Sans",monospace';
    const lines = [''];
    ('BOSS: ' + d.title).toUpperCase().split(' ').forEach((wd) => { const l = lines[lines.length - 1], t2 = l ? l + ' ' + wd : wd; if (l && G.ctx.measureText(t2).width > 104) lines.push(wd); else lines[lines.length - 1] = t2; });
    const bw = Math.max.apply(null, lines.map((l) => G.ctx.measureText(l).width)) + 14, bh = 17 + lines.length * 9;
    const bx = (b.bossAt + 13) * T - G.camX + 8, by = (GROUND - 1) * T - bh - 6;
    G.ctx.fillStyle = 'rgba(17,19,43,.9)'; G.ctx.fillRect(Math.round(bx - bw / 2), by, Math.round(bw), bh);
    G.ctx.strokeStyle = '#ff6fae'; G.ctx.lineWidth = 1; G.ctx.strokeRect(Math.round(bx - bw / 2) + 0.5, by + 0.5, Math.round(bw) - 1, bh - 1);
    G.ctx.font = '11px "Segoe UI Emoji",sans-serif'; G.ctx.fillStyle = '#fff'; G.ctx.fillText('👑 ' + (d.prop || ''), bx, by + 12);
    G.ctx.font = 'bold 7px "Pixelify Sans",monospace'; G.ctx.fillStyle = '#ffd6e6';
    lines.forEach((l, k) => G.ctx.fillText(l, bx, by + 22 + k * 9));
  }
  G.ctx.drawImage(SP.kStand, b.start[0] * T - G.camX, b.start[1] * T);
  if (b.goal) G.ctx.drawImage(SP.flag, b.goal[0] * T - G.camX, (b.goal[1] + 1) * T - SP.flag.height);
  /* outside the level: the space past the end, above the top and below the bottom is shaded */
  G.ctx.fillStyle = z < 1 ? 'rgba(8,8,20,.8)' : 'rgba(8,8,20,.55)';
  const endX = b.w * T - G.camX;
  if (endX < G.viewW) G.ctx.fillRect(endX, G.camY, G.viewW - endX, G.viewH);
  if (G.camY < -up * T) G.ctx.fillRect(0, G.camY, G.viewW, -up * T - G.camY);
  if (G.camY + G.viewH > ROWS * T) G.ctx.fillRect(0, ROWS * T, G.viewW, G.camY + G.viewH - ROWS * T);
  G.ctx.restore();
  G.viewW = W; G.viewH = H;
  drawDaylight(th);
  if (isNew(b) && b.x.place) MK.weather(b, true);
  if (B.pic) return;   /* a card's picture: no grid, nothing of the editor's */
  /* a faint grid (screen space), the copy box and where a paste would land */
  const sx = (tx) => Math.round((tx * T - G.camX) * z), sy = (ty) => Math.round((ty * T - G.camY) * z);
  if (z >= 0.5) {
    G.ctx.fillStyle = 'rgba(255,255,255,.08)';
    for (let tx = Math.floor(G.camX / T); tx * T <= G.camX + W / z; tx++) G.ctx.fillRect(sx(tx), 0, 1, H);
    for (let ty = Math.floor(G.camY / T); ty * T <= G.camY + H / z; ty++) G.ctx.fillRect(0, sy(ty), W, 1);
  }
  const box = (x0, y0, x1, y1, color, fill) => {
    const ax = Math.min(x0, x1), ay = Math.min(y0, y1), bw = Math.abs(x1 - x0) + 1, bh = Math.abs(y1 - y0) + 1;
    if (fill) { G.ctx.fillStyle = fill; G.ctx.fillRect(sx(ax), sy(ay), bw * T * z, bh * T * z); }
    G.ctx.strokeStyle = color; G.ctx.lineWidth = 2; G.ctx.setLineDash([4, 3]); G.ctx.strokeRect(sx(ax) + 1, sy(ay) + 1, bw * T * z - 2, bh * T * z - 2); G.ctx.setLineDash([]);
  };
  if (B.pick) MK.drawPick(box);
  if (B.sel) box(B.sel.x0, B.sel.y0, B.sel.x1, B.sel.y1, '#f6c445', 'rgba(246,196,69,.15)');
  if (B.pair) box(B.pair[1], B.pair[2], B.pair[1] + B.pair[3] - 1, B.pair[2] + B.pair[4] - 1, '#7be3a3', 'rgba(123,227,163,.2)');
  if (B.tool === 'copy' && B.clip && B.hover && !B.down) box(B.hover.tx, B.hover.ty, B.hover.tx + B.clip.w - 1, B.hover.ty + B.clip.h - 1, '#6fc8ff', 'rgba(111,200,255,.12)');
  drawVignette(true);
}
/* ============================================================
   + MORE (2026-12-24, step 1 of the big editor): the pieces of the story's worlds, for levels on the new engine (e: 2).
   Each piece says how a finger makes it: paint (like bricks), hill (drag along it), box (drag a box), tap (one tap), pair (two taps,
   and the two are joined). A piece opens when he has met it in the story (book, below); all of them open once the four Christmas
   cases are solved. Every piece has a lesson of about 30 seconds in a little level of its own (LESSONS).
   ============================================================ */
const XTOOLS = [
  { id: 'hill', name: 'Hill', how: 'hill', group: 'Ground', help: 'Start where the hill starts and drag along the way it should go: up or down. The ground under it fills in by itself. Pick a gentle or a steep hill in the row under the tools.' },
  { id: 'ice', name: 'Ice', how: 'paint', tile: 20, what: 'ice', group: 'Ground', help: 'Slippery ground. Drag to paint it. Kinan is slow to start on it and slow to stop.' },
  { id: 'crate', name: 'Crate', how: 'paint', tile: 23, what: 'crates', group: 'Ground', help: 'A wooden box you can stand on. A butt slam from above (▼ in the air) smashes it.' },
  { id: 'crack', name: 'Cracked floor', how: 'paint', tile: 22, what: 'cracked floor', group: 'Ground', help: 'It looks like floor, but a butt slam (▼ in the air) breaks through it. Good for hiding a way down.' },
  { id: 'board', name: 'Kick board', how: 'paint', tile: 21, what: 'kick boards', group: 'Ground', help: 'A taekwondo board. It blocks the way until you KICK it.' },
  { id: 'iceblock', name: 'Ice block', how: 'paint', tile: 24, what: 'ice blocks', group: 'Ground', xmas: true, help: 'A block of ice that shuts the way. Two kicks break it.' },
  { id: 'ladder', name: 'Ladder', how: 'box', dir: 'v', group: 'Getting around', help: 'Drag up or down to make a ladder as long as you like. Climb it with ▲ and ▼.' },
  { id: 'vine', name: 'Vine', how: 'box', dir: 'v', group: 'Getting around', help: 'Just like a ladder, but it grows. Drag up or down.' },
  { id: 'rope', name: 'Rope', how: 'box', dir: 'v', group: 'Getting around', help: 'Drag down from where it hangs. Jump at it to grab on, swing with ◀ ▶, and press JUMP to let go.' },
  { id: 'bars', name: 'Monkey bars', how: 'box', dir: 'h', group: 'Getting around', help: 'Drag sideways, over a gap. Jump up to them, then go hand over hand with ◀ ▶.' },
  { id: 'ring', name: 'Hook ring', how: 'tap', group: 'Getting around', help: 'Tap where the gold ring hangs. Near it, press JUMP in the air: Kinan hooks on and swings.' },
  { id: 'mover', name: 'Moving platform', how: 'box', dir: 'h', group: 'Getting around', help: 'Drag sideways to show how far it goes. It moves back and forth between the two ends.' },
  { id: 'belt', name: 'Moving floor', how: 'box', dir: 'h', group: 'Getting around', help: 'Drag along the ground. It carries you along the way you dragged it, left or right.' },
  { id: 'draft', name: 'Wind lift', how: 'box', group: 'Getting around', help: 'Drag a tall box. Hold JUMP inside it: the jacket opens like a kite and the wind carries Kinan up.' },
  { id: 'skate', name: 'Skateboard street', how: 'box', dir: 'h', group: 'Getting around', help: 'Drag along the ground. Kinan rides his skateboard there: very fast!' },
  { id: 'pipe', name: 'Pipe', how: 'pair', group: 'Secret ways', help: 'Tap where the first pipe stands, then tap where the second one stands. Kinan goes in one and comes out of the other.' },
  { id: 'door', name: 'Door', how: 'pair', group: 'Secret ways', help: 'Tap where the first door stands, then tap where the second one stands. They lead to each other.' },
  { id: 'flag', name: 'Checkpoint', how: 'tap', group: 'Secret ways', open: true, help: 'Tap the ground. When you lose all your hearts, you come back to the last checkpoint you touched. Use as many as you like.' },
  { id: 'water', name: 'Water', how: 'box', group: 'Water and danger', help: 'Drag a box to fill it with water. Press JUMP again and again to swim up.' },
  { id: 'lava', name: 'Lava', how: 'box', group: 'Water and danger', help: 'Drag a box, best in a hole in the ground. Touching it costs a heart and puts you back in front of it.' },
  { id: 'boss', name: 'Boss maker', how: 'tap', group: 'Makers', xmas: true, help: 'Tap the ground to build a room for your boss, then make the boss: its look, its attacks, how smart it is and what beats it. Tap the room again to change it. One boss in a level.' },
  { id: 'foemaker', name: 'Enemy maker', how: 'panel', group: 'Makers', xmas: true, help: 'Make your own enemy: its look, its size, how it moves, and what happens when you stomp it. Then put it in your level as often as you like.' },
  { id: 'powmaker', name: 'Power-up maker', how: 'panel', group: 'Makers', xmas: true, help: 'Pick what your power-up does, how long it lasts and one catch. It goes inside a gift block.' },
  { id: 'paint', name: 'Pixel paint', how: 'panel', group: 'Makers', xmas: true, help: 'Draw with one finger on 16 by 16 squares. Your drawing can be an enemy, a boss or a power-up.' },
  { id: 'rules', name: 'Rules and story', how: 'panel', group: 'Rules', open: true, help: 'WHEN something happens, DO something. Also: how you win, and what they say before and after.' },
  { id: 'spot', name: 'Spot', how: 'box', group: 'Rules', open: true, help: 'Drag a box. Nobody sees it when they play, but a rule can use it: WHEN Kinan gets to spot A, DO something. Or: the blocks in spot A vanish.' }
];
const XGROUPS = ['Makers', 'Rules', 'Ground', 'Getting around', 'Secret ways', 'Water and danger'];
const XMOVES = [
  { id: 'wall', name: 'Wall jump', say: 'Jump at a wall, then JUMP again to bounce off it.' },
  { id: 'crawl', name: 'Crawl', say: 'Kinan crawls through tunnels one block high.' },
  { id: 'dash', name: 'Dash kick', say: 'KICK in the air to fly sideways, once in every jump.' },
  { id: 'glide', name: 'Glide', say: 'Hold JUMP while falling: the jacket opens like a kite.' }
];
const THING_COL = { ladder: '#a8743f', vine: '#5cc46a', water: 'rgba(46,130,214,.7)', lava: '#ff6a2a', pipe: '#8d97a8', door: '#9b6234', flag: '#44c55a', rope: '#c9a26a', bars: '#c9ced6', ring: '#f6c445', draft: 'rgba(214,242,255,.45)', skate: '#f6c445', mover: '#d9a566', belt: '#f6c445', boss: 'rgba(232,54,75,.35)' };
Object.assign(GIFT_ICON, { umbrella: '☂️', lasso: '🤠', hat: '🧢', boots: '🔔' });
const XMAXT = 200;   /* things in one level */
const POINT = { id: 'point', name: 'Tap to change', how: 'point', help: 'Tap anything in your level and its card opens. Drag a thing to move it, or drag the sky to look around. Tap the sky to change the whole world.' };
function toolOf(id) { if (id === 'point') return POINT; return BTOOLS.filter((t) => t.id === id)[0] || XTOOLS.filter((t) => t.id === id)[0] || BTOOLS[0]; }

/* ---- what he has met: every finished level's pieces, enemies and looks ----
   book.first: a piece -> the first level of the story that has it (for the hint). Worked out when the Builder opens. */
const levelOrder = (d) => (isXmas(d.id) ? 9000 + Number(d.id.slice(5)) : (d.world | 0) * 20 + (d.slot | 0));
function areaKeys(d, a) {
  const k = [], t = a.tiles || {}, has = (v) => Array.isArray(v) ? v.length > 0 : !!v;
  if ((a.heights || []).some((h, c) => c && h != null && a.heights[c - 1] != null && (Math.abs(h - a.heights[c - 1]) === 8 || Math.abs(h - a.heights[c - 1]) === 16))) k.push('hill');
  if (has(a.ice)) k.push('ice'); if (has(t.crate)) k.push('crate'); if (has(t.crack)) k.push('crack'); if (has(t.board)) k.push('board'); if (has(a.iceblocks)) k.push('iceblock');
  if (has(a.ladders)) k.push('ladder'); if (has(a.vines)) k.push('vine'); if (has(a.ropes)) k.push('rope'); if (has(a.bars)) k.push('bars'); if (has(a.rings)) k.push('ring');
  if (has(a.rollers) || has(a.boats)) k.push('mover'); if (has(a.belts)) k.push('belt'); if (has(a.updrafts)) k.push('draft'); if (has(a.skate)) k.push('skate');
  for (const w of a.warps || []) k.push(w.kind === 'door' ? 'door' : 'pipe');
  if (has(a.water)) k.push('water'); if (has(a.hazards)) k.push('lava');
  if (d.moves) k.push('mv:wall'); if (d.crawl) k.push('mv:crawl'); if (d.dash) k.push('mv:dash'); if (d.glide) k.push('mv:glide');
  for (const f of a.foes || []) k.push('foe:' + (f[2] || 'sock'));
  for (const q of t.gift || []) if (q[2]) k.push('gift:' + q[2]);
  return k;
}
let book = null;
function bookMake(as) {   /* (as: a test's own progress; the New Year's Eve levels, ny-..., are left out: they are a surprise, and their places and monsters are not made for the Builder) */
  const K = window.KinanLevels, pr = as || G.progress, first = {}, met = new Set(), cases = [6, 12, 18, 24].filter((n) => (pr.xmas || {})['xmas-' + n]).length, all = !!window.KV_TRY || creatorActive() || cases === 4;   /* (the four cases, as the lock says: the bonus climbs are extra) */
  const defs = K ? K.list().map((q) => (typeof q === 'string' ? K.get(q) : q)).filter((d) => d && !/^ny-/.test(d.id) && !(K.isLab && K.isLab(d.id))).sort((a, b) => levelOrder(a) - levelOrder(b)) : [];
  const xonly = {};
  for (const d of defs) {
    const done = !!((pr.levelsBeaten || {})[d.id] || (pr.xmas || {})[d.id]), keys = ['look:' + d.theme];
    for (const a of d.areas || [d]) for (const k of areaKeys(d, a)) keys.push(k);
    for (const k of new Set(keys)) { if (!first[k]) { first[k] = d.id; xonly[k] = isXmas(d.id); } if (done) met.add(k); }
  }
  for (const i of themesOpen()) { met.add('look:' + i); for (const f of LV[i].foes || []) met.add('foe:' + f); }   /* what the Builder has always had */
  for (let i = 0; i < LV.length; i++) for (const f of LV[i].foes || []) if (!first['foe:' + f]) first['foe:' + f] = 'stage ' + i;
  const won = Object.keys(pr.levelsBeaten || {}).filter((id) => /^\d+-castle$/.test(id)).length + cases;   /* castles beaten and Christmas cases solved */
  book = { first: first, met: met, all: all, xonly: xonly, won: won, done: Object.keys(pr.levelsBeaten || {}).filter((id) => K && K.get(id)).length + Object.keys(pr.xmas || {}).filter((id) => /^xmas-\d+$/.test(id)).length };   /* done: levels finished, the story's and Christmas's */
}
/* THE MAKERS OPEN ONE AFTER THE OTHER (2026-12-26, the Inspector: "the makers are all locked behind the four Christmas cases"): the enemy maker is open from the
   start; every castle he beats and every Christmas case he solves opens the next one. All of Christmas solved still opens everything */
const MAKER_AT = { foemaker: 0, powmaker: 1, paint: 2, boss: 3, allrules: 4 };
/* THE PIECES TOO (2026-12-27, the Inspector: "many pieces are locked, water only after 13-1"): what every level needs is open from the start; the rest opens
   with the levels he finishes, two or so at a time and all of them inside World 3, or as soon as he meets it in the story. The ice block stays a Christmas prize */
const PIECE_AT = { hill: 0, crate: 0, ladder: 0, water: 0, mover: 0, door: 0, ice: 1, crack: 2, belt: 3, vine: 4, board: 5, rope: 6, pipe: 8, bars: 10, ring: 12, lava: 14, draft: 17, skate: 20, 'mv:wall': 3, 'mv:crawl': 7, 'mv:dash': 15, 'mv:glide': 18 };
function xOpen(key) { const t = XTOOLS.filter((q) => q.id === key)[0]; if (book.all || t && t.open) return true; if (key in MAKER_AT) return book.won >= MAKER_AT[key]; if (key in PIECE_AT && book.done >= PIECE_AT[key]) return true; return !book.xonly[key] && book.met.has(key); }
function xHint(key) {
  const id = book.first[key];
  if (key in MAKER_AT) { const n = MAKER_AT[key] - book.won; return 'Beat ' + n + (book.won ? ' more' : '') + ' castle' + (n > 1 ? 's' : '') + (xmasOpen() ? ' or Christmas case' + (n > 1 ? 's' : '') : '') + ' to open this.'; }
  if (key in PIECE_AT) { const n = PIECE_AT[key] - book.done; return 'Finish ' + n + ' more level' + (n > 1 ? 's' : '') + ' of the story to open this.'; }
  if (book.xonly[key]) return xmasOpen() ? 'Solve all four Christmas cases to open this.' : 'This one is still wrapped. 🎁';
  if (!id) return 'Keep playing the story to open this.';
  if (/^stage /.test(id)) return 'Keep playing the story to open this.';
  const tag = String(levelTag(id));
  return /^\d+-\d+$/.test(tag) ? 'Finish level ' + tag + ' to open this.' : 'Finish the ' + tag.toLowerCase().replace(/^w/, 'W') + ' to open this.';
}
function xGifts() { const out = GIFT_KINDS.slice(); for (const k of ['umbrella', 'lasso', 'hat', 'boots']) if (xOpen('gift:' + k)) out.push(k); return out; }

/* ---- enemies: a kid's name for each, and what it does ---- */
const FOE_NAMES = { sock: 'Smelly sock', lego: 'Brick guy', roomba: 'Robot vacuum', egg: 'Runaway egg', toast: 'Jumping toast', plane: 'Paper plane', ball: 'Bouncy ball', camera: 'Flying camera', neighbor: 'Paper thrower', teacher: 'Pencil thrower', paint: 'Paint blob', brush: 'Flying brush', sparkler: 'Sparkler', mud: 'Mud blob', cone: 'Traffic cone', hopcone: 'Hopping cone', mallwalker: 'Mall walker', cart: 'Shopping cart', zamboni: 'Ice machine', wetsign: 'Wet floor sign', biker: 'Speedy biker', busker: 'Street singer', corndog: 'Corn dog', haybale: 'Hay bale', minibull: 'Little bull', lassolizard: 'Lasso lizard', babydino: 'Baby dino', puddlefrog: 'Puddle frog', slug: 'Banana slug', umbrellabat: 'Umbrella bat', raincloud: 'Rain cloud', flyingfish: 'Flying fish', paperkite: 'Paper kite', mudcrab: 'Mud crab', kitsune: 'Fox spirit', koi: 'Koi fish', pinata: 'Piñata', alebrije: 'Dream beast', toysoldier: 'Toy soldier', bauble: 'Tree ball', jumpgift: 'Jumping present', gingerbread: 'Gingerbread kid', coal: 'Hot coal' };
const FOE_DOES = { walker: 'walks', hopper: 'hops', flyer: 'flies', thrower: 'throws things', charger: 'runs at you', peeker: 'pops up' };
const foeName = (k) => FOE_NAMES[k] || String(k).replace(/([a-z])([A-Z0-9])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase());

/* ---- little pictures, painted by the game's own drawing: a piece on a bit of ground, or an enemy ---- */
const xPics = {};
function xPaint(w, h, f) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const keep = { L: G.L, ctx: G.ctx, camX: G.camX, camY: G.camY, viewW: G.viewW, P: G.P };
  try { G.ctx = c.getContext('2d'); G.ctx.imageSmoothingEnabled = false; G.camX = 0; G.camY = 0; G.P = null; f(G.ctx); } catch (e) { c.bad = true; if (window.console) console.warn('picture', e); }   /* a picture is only a picture: it is tried again the next time */
  G.L = keep.L; G.ctx = keep.ctx; G.camX = keep.camX; G.camY = keep.camY; G.viewW = keep.viewW; G.P = keep.P;
  return c;
}
function xPic(id) {
  const th = G.L.th, key = id + '|' + th.skyKey + th.ground;
  if (xPics[key] && !xPics[key].bad) return xPics[key];
  if (/^(foemaker|powmaker|paint|point)$/.test(id)) return (xPics[key] = xPaint(48, 48, (c) => { c.fillStyle = id === 'paint' || id === 'point' ? '#2b2f5c' : '#5a8fd0'; c.fillRect(0, 0, 48, 48); MK.icon(c, id); }));
  if (id === 'rules' || id === 'spot') return (xPics[key] = xPaint(48, 48, (c) => {
    c.fillStyle = '#5a8fd0'; c.fillRect(0, 0, 48, 48); if (id === 'spot') { c.fillStyle = th.ground; c.fillRect(0, 42, 48, 6); c.fillStyle = th.top; c.fillRect(0, 42, 48, 2); RL.drawSpot(['spot', 0.4, 0.4, 2.2, 2.1, 0], 0, c); return; }
    c.fillStyle = '#1b1220'; c.fillRect(8, 4, 32, 40); c.fillStyle = '#fff6dc'; c.fillRect(10, 6, 28, 36); [['#f6c445', 10], ['#8fe0ff', 20], ['#7be3a3', 30]].forEach((q) => { c.fillStyle = q[0]; c.fillRect(13, q[1], 8, 6); c.fillStyle = '#6b4024'; c.fillRect(23, q[1] + 2, 12, 2); });
  }));
  if (id === 'boss') return (xPics[key] = xPaint(48, 48, (c) => { c.fillStyle = '#5a8fd0'; c.fillRect(0, 0, 48, 48); c.fillStyle = th.ground; c.fillRect(0, 42, 48, 6); c.fillStyle = th.top; c.fillRect(0, 42, 48, 2); BO.icon(c); }));
  const g = new Uint8Array(3 * ROWS), put = (x, y, v) => { g[(y + 5) * 3 + x] = v; }, t = XTOOLS.filter((q) => q.id === id)[0], thing = { ladder: [1, 0, 1, 3], vine: [1, 0, 1, 3], rope: [1, 0, 1, 3], bars: [0, 1, 3, 1], ring: [1, 1, 1, 1], pipe: [0, 1, 2, 2], door: [1, 0, 1, 2], water: [0, 1, 3, 2], lava: [0, 1, 3, 2], draft: [0, 0, 3, 3], flag: [1, 1, 1, 1], skate: [0, 2, 3, 1], mover: [0, 1, 3, 1], belt: [0, 1, 3, 1] }[id];
  if (id === 'hill') { put(0, 1, 10); put(1, 1, 10); put(2, 1, 1); for (const x of [0, 1, 2]) put(x, 2, 1); }
  else if (t && t.tile) { put(1, 1, t.tile); if (t.tile === 20 || t.tile === 22) for (const x of [0, 2]) put(x, 1, t.tile); for (const x of [0, 1, 2]) put(x, 2, 1); }
  else if (id === 'door' || id === 'flag') for (const x of [0, 1, 2]) put(x, 2, 1);
  else if (id === 'belt') for (const x of [0, 1, 2]) { put(x, 1, 1); put(x, 2, 1); }
  xPics[key] = xPaint(48, 48, (c) => {
    c.fillStyle = '#5a8fd0'; c.fillRect(0, 0, 48, 48); c.translate(0, -5 * T);
    G.viewW = 48; G.L = { i: 0, g: g, w: 3, up: 0, th: th, gifts: {} };
    xCellsOf(G.L); drawTiles(th); xIceBlocks(G.L, 0);
    if (thing) xDrawOne([id, thing[0], thing[1] + 5, thing[2], thing[3]], 0, true);
  });
  return xPics[key];
}
function xFoePic(k) {
  const key = 'foe|' + k + (k.slice(0, 2) === 'd:' ? MK.foeKey(k.slice(2)) : ''); if (xPics[key] && !xPics[key].bad) return xPics[key];
  return (xPics[key] = xPaint(30, 26, (c) => {
    G.L = { i: 0, g: new Uint8Array(20 * ROWS), w: 20, up: 0, th: G.L.th, gifts: {} };
    if (k.slice(0, 2) === 'd:') { MK.foeIcon(c, k.slice(2)); return; }
    const o = makeFoe({ type: k, tx: 0, ty: 0 }); o.x = 15 - (o.w || 14) / 2; o.y = 23 - (o.h || 14) - (FOE[k].beh === 'flyer' ? 3 : 0); o.baseY = o.y; o.onGround = true; o.alive = true; o.face = -1; o.peek = 1; o.up = true;
    drawFoe(o);
  }));
}
const xIconTag = (id) => '<canvas class="xico" width="48" height="48" data-xico="' + id + '" aria-hidden="true"></canvas>';
function xIconsIn(root) {
  $$('canvas[data-xico]', root).forEach((c) => { const p = xPic(c.dataset.xico); c.getContext('2d').drawImage(p, 0, 0); });
  $$('canvas[data-foeico]', root).forEach((c) => { const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(xFoePic(c.dataset.foeico), 0, 0); });
}

/* ---- the squares and the things of the open level ---- */
function xCellsOf(L) {   /* the special squares -> what the drawing code knows */
  const src = L.g, g = src.slice(); L.iceCells = new Set(); L.boards = new Set(); L.slabs = new Map(); L.xib = [];
  for (let k = 0; k < g.length; k++) { const v = g[k]; if (v < 20) continue; g[k] = MINE_CODES[v] || 1; if (v === 20) L.iceCells.add(k); else if (v === 21) L.boards.add(k); else if (v === 22) L.slabs.set(k, 'crack'); else if (v === 23) L.slabs.set(k, 'crate'); else if (v === 24) { L.xib.push(k); g[k] = 0; } }
  L.g = g;
}
let xCellSig = null;
function xSyncCells() {   /* once a frame, and only when a square changed */
  const B = G.builder, L = G.L;
  if (xCellSig && xCellSig.L === L && xCellSig.src === B.g && xCellSig.n === xTick) return;
  L.g = B.g; xCellsOf(L); xCellSig = { L: L, src: B.g, n: xTick };
}
let xTick = 0;
function xSync() {   /* the things, as the game draws them */
  const b = G.builder ? G.builder.b : null; if (!b) return;
  xTick++;
  const s2 = { climbs: [], water: [], warps: [], cps: [], dark: [], bosses: [], ropes: [], bars: [], rings: [], drafts: [], skate: [], hazards: [] };
  s2Build(mineThings(b), 0, s2, () => {}, () => 0, new Set()); G.L.s2 = s2;
}
function xPack() {   /* the editor's squares -> the saved form (index.html, "HIS LEVELS ON THE NEW ENGINE") */
  const B = G.builder, b = B.b, g = mineHills(B.g, b.w), base = g.slice(), c = [], up = bUp(b);
  for (let k = 0; k < g.length; k++) {
    const v = g[k]; if (v < 10) continue;
    base[k] = MINE_CODES[v] || 1;
    const x = k % b.w, q = c[c.length - 1];
    if (x && q && q[3] === v && g[k - 1] === v && q[0] + q[2] === x && q[1] === (k - x) / b.w - up) q[2]++; else c.push([x, (k - x) / b.w - up, 1, v]);
  }
  b.g = gridPack(base); b.x.c = c;
}
const xIn = (t, tx, ty) => tx >= t[1] && tx < t[1] + t[3] && ty >= t[2] && ty < t[2] + t[4];
const xExit = (t) => (t[0] === 'pipe' ? [t[1], t[2]] : [t[1], t[2] + t[4]]);   /* where he comes out: the floor under his feet */
const xShift = (t, dx, dy) => { const q = t.slice(); q[1] += dx; q[2] += dy; if ((t[0] === 'pipe' || t[0] === 'door') && q.length > 6) { q[5] += dx; q[6] += dy; } return q; };
function xLink(a, b) { const p = xExit(b), q = xExit(a); a[5] = p[0]; a[6] = p[1]; b[5] = q[0]; b[6] = q[1]; }
function xUnlink(t) { const p = xExit(t), b = G.builder.b; for (const q of b.x.t) if ((q[0] === 'pipe' || q[0] === 'door') && q[5] === p[0] && q[6] === p[1]) q.length = 5; }
/* a thing moves; the pipe or door that leads to it finds it again */
function xMoveThing(t, dx, dy) {
  const b = G.builder.b, was = xExit(t); t[1] += dx; t[2] += dy;
  if (t[0] === 'pipe' || t[0] === 'door') { const now = xExit(t); for (const q of b.x.t) if (q !== t && q[0] === t[0] && q[5] === was[0] && q[6] === was[1]) { q[5] = now[0]; q[6] = now[1]; } }
}
function xErase(t) {
  const b = G.builder.b;
  for (let k = b.x.t.length - 1; k >= 0; k--) if (b.x.t[k][0] !== 'boss' && xIn(b.x.t[k], t.tx, t.ty)) { const q = b.x.t.splice(k, 1)[0]; if (q[0] === 'pipe' || q[0] === 'door') xUnlink(q); if (G.builder.pair === q) G.builder.pair = null; return true; }
  const R = BO.roomOf(b);   /* the boss room: on the boss himself, or on one of its two gates (the boss is remembered for the next room) */
  if (R && xIn(R, t.tx, t.ty) && (t.tx === R[1] || t.tx === R[1] + R[3] - 1 || Math.abs(t.tx - (R[1] + R[3] - 5)) <= 2)) { b.x.t.splice(b.x.t.indexOf(R), 1); return true; }
  return false;
}
function xPasteThings(list, at) {
  const b = G.builder.b, up = bUp(b), put = []; let n = 0;
  for (const t of list) { const q = xShift(t, at.tx, at.ty); if (q[1] < 0 || q[1] + q[3] > b.w || q[2] < -up || q[2] + q[4] > ROWS || b.x.t.length >= XMAXT) continue; b.x.t.push(q); put.push(q); n++; }
  const exits = put.filter((q) => q[0] === 'pipe' || q[0] === 'door');
  for (const q of exits) if (q.length > 6 && !exits.some((o) => { const e = xExit(o); return o !== q && e[0] === q[5] && e[1] === q[6]; })) q.length = 5;   /* its other end was not in the box */
  return n;
}
function xResize(mv, up, w) {
  const b = G.builder.b, out = [];
  for (const t of b.x.t) {
    const x = mv(t[1]), q = t.slice();
    if (t[0] === 'boss' && (x == null || x < 4 || x + t[3] > w - 3 || t[2] < -up)) { toast('The boss room doesn\'t fit any more. ↩ brings it back.', 2600); continue; }
    if (x == null || x >= w || t[2] + t[4] <= -up) { if (t[0] === 'pipe' || t[0] === 'door') xUnlink(t); continue; }
    q[1] = x; q[3] = Math.min(q[3], w - x); if (t[0] === 'pipe' && q[3] < 2) { xUnlink(t); continue; }
    if (q[2] < -up) { q[4] -= -up - q[2]; q[2] = -up; }
    if (q.length > 6 && t[0] !== 'belt') { const c = mv(q[5]); if (c == null || c >= w) q.length = 5; else q[5] = c; }
    out.push(q);
  }
  b.x.t = out;
}

/* ---- making things with a finger ---- */
function xDown(t) {   /* true: this press is handled here */
  const B = G.builder, tool = toolOf(B.tool), b = B.b;
  if (BTOOLS.indexOf(tool) >= 0) return false;
  if (!isNew(b)) { B.down = false; return true; }
  if (tool.how === 'point') { MK.pointDown(t); return true; }
  if (tool.how === 'panel') { B.down = false; xStart(tool.id); return true; }
  if (tool.how === 'paint') return false;
  if (t.tx < 0 || t.tx >= b.w || t.ty < 1 - bUp(b) || t.ty >= ROWS) { B.down = false; return true; }
  bPush(); B.pushed = true;
  if (tool.how === 'hill') { B.hill = { x: t.tx, y: t.ty, g: B.g.slice() }; xHill(t); return true; }
  if (tool.how === 'box') { B.sel = { x0: t.tx, y0: t.ty, x1: t.tx, y1: t.ty }; return true; }
  if (tool.how === 'pair') xPair(tool.id, t); else xPlaceTap(tool.id, t);
  B.down = false; xDone();
  return true;
}
function xMove(t) {
  const B = G.builder, tool = toolOf(B.tool);
  if (tool.how === 'point') { MK.pointMove(t); return true; }
  if (B.hill) { xHill(t); return true; }
  if (tool.how === 'box' && B.sel) {
    const b = B.b, tx = clamp(t.tx, 0, b.w - 1), ty = clamp(t.ty, 1 - bUp(b), ROWS - 1);
    if (tool.dir !== 'v') B.sel.x1 = tx; if (tool.dir !== 'h') B.sel.y1 = ty;
    return true;
  }
  if (tool.how === 'paint') {   /* the same as bricks: no square is skipped on a quick swipe */
    const a = B.lastT || t, n = Math.max(Math.abs(t.tx - a.tx), Math.abs(t.ty - a.ty), 1);
    for (let k = 1; k <= n; k++) builderApply({ tx: Math.round(a.tx + (t.tx - a.tx) * k / n), ty: Math.round(a.ty + (t.ty - a.ty) * k / n) }, false);
    B.lastT = { tx: t.tx, ty: t.ty }; xTick++;
    return true;
  }
  return false;
}
function xUp() {
  const B = G.builder, tool = toolOf(B.tool); xTick++;
  if (tool.how === 'point') { MK.pointUp(); return true; }
  if (B.hill) { B.hill = null; xClear(); SFX.stomp(); xDone(); return true; }
  if (tool.how === 'box' && B.sel) { const s = B.sel; B.sel = null; xPlaceBox(tool.id, s); xDone(); return true; }
  return false;
}
function xDone() {
  const B = G.builder;
  if (B.pushed && !B.changed) B.undo.pop();
  B.pushed = false; if (B.changed) builderCommit();
  builderToolbar(); bTourCheck();
}
function xClear() {   /* candles and enemies that a hill now covers */
  const B = G.builder, b = B.b, free = (p) => !B.g[bIdx(b, p[0], p[1])];
  b.candles = b.candles.filter(free); b.foes = b.foes.filter(free);
}
function xHill(t) {   /* the hill from where the finger went down to where it is now; ground under it down to the first solid block */
  const B = G.builder, b = B.b, w = b.w, up = bUp(b), H0 = B.hill, g = H0.g.slice();
  const dir = t.tx >= H0.x ? 1 : -1, rise = t.ty <= H0.y ? 1 : -1, wd = B.steep ? 1 : 2, code = dir * rise > 0 ? (B.steep ? 12 : 10) : (B.steep ? 13 : 11);
  const n = Math.max(1, Math.ceil((Math.abs(t.tx - H0.x) + 1) / wd));
  for (let k = 0; k < n; k++) {
    const row = H0.y - rise * k; if (row < 1 - up || row >= ROWS) break;
    for (let j = 0; j < wd; j++) {
      const x = H0.x + dir * (k * wd + j); if (x < 0 || x >= w) continue;
      g[(row + up) * w + x] = code; delete b.gifts[(row + up) * w + x];
      for (let y = row + 1; y < ROWS; y++) { const i = (y + up) * w + x; if (g[i] && g[i] !== 7) break; g[i] = 1; }
    }
  }
  B.g = g; B.changed = true; xTick++;
}
function xRoom() { if (G.builder.b.x.t.length < XMAXT) return true; toast('That\'s a lot of pieces! ' + XMAXT + ' is the most.', 1800); return false; }
function xPlaceBox(id, s) {
  const B = G.builder, b = B.b, up = bUp(b), tap = s.x0 === s.x1 && s.y0 === s.y1, min = 1 - up;
  if (!xRoom()) return;
  let x0 = Math.min(s.x0, s.x1), x1 = Math.max(s.x0, s.x1), y0 = Math.min(s.y0, s.y1), y1 = Math.max(s.y0, s.y1); const left = s.x1 < s.x0;
  const wide = (n) => { x1 = Math.max(x1, Math.min(b.w - 1, x0 + n - 1)); x0 = Math.max(0, Math.min(x0, x1 - n + 1)); };
  if (id === 'ladder' || id === 'vine') { if (tap) y0 = Math.max(min, y1 - 3); }
  else if (id === 'rope') { if (y1 - y0 < 2) y1 = Math.min(ROWS - 1, y0 + 4); }
  else if (id === 'water') { if (tap) { wide(4); y1 = Math.min(ROWS - 1, y0 + 1); } }
  else if (id === 'lava') { if (tap) wide(3); }
  else if (id === 'draft') { if (tap) { wide(3); y0 = Math.max(min, y1 - 6); } else wide(2); }
  else if (id === 'spot') { if (tap) { wide(3); y0 = Math.max(min, y1 - 2); } }
  else if (id === 'mover') wide(tap ? 8 : 5);
  else wide(tap ? 6 : 2);
  const q = [id, x0, y0, x1 - x0 + 1, y1 - y0 + 1];
  if (id === 'belt') { if (left) q.push(-1); for (let x = x0; x <= x1; x++) { const i = bIdx(b, x, y0); if (!B.g[i] || B.g[i] === 7) B.g[i] = 1; } }
  b.x.t = b.x.t.filter((t) => !(t[0] === id && t[1] >= x0 && t[1] + t[3] - 1 <= x1 && t[2] >= y0 && t[2] + t[4] - 1 <= y1));   /* the same thing drawn over again: the new one takes its place */
  b.x.t.push(q); B.changed = true; SFX.stomp(); if (id === 'spot') RL.spotPlaced(q);
  if (id === 'draft' && !b.x.mv.glide) { b.x.mv.glide = true; toast('Kinan can <b>glide</b> in this level now: hold JUMP inside the wind.', 2600); }
}
/* the empty square on top of what he tapped (or the one he tapped); need: how many empty ones above each other */
function xStand(t, need) {
  const B = G.builder, b = B.b, up = bUp(b); let ty = t.ty;
  while (ty >= 1 - up && B.g[bIdx(b, t.tx, ty)] && t.ty - ty < 6) ty--;
  while (ty < ROWS - 1 && !B.g[bIdx(b, t.tx, ty + 1)]) ty++;   /* and down to the floor */
  for (let k = 0; k < need; k++) if (ty - k < 1 - up || B.g[bIdx(b, t.tx, ty - k)]) { toast('No room there!', 1200); return null; }
  if (ty === ROWS - 1) { toast('There\'s no ground there. Put some ground down first!', 1800); return null; }
  return ty;
}
function xPlaceTap(id, t) {
  const B = G.builder, b = B.b; if (id === 'boss') { BO.place(t); return; } if (!xRoom()) return;
  if (id === 'flag') { const ty = xStand(t, 1); if (ty == null || b.x.t.some((q) => q[0] === 'flag' && q[1] === t.tx && q[2] === ty)) return; b.x.t.push(['flag', t.tx, ty, 1, 1]); SFX.flag(); }
  else { if (B.g[bIdx(b, t.tx, t.ty)] || b.x.t.some((q) => q[0] === id && xIn(q, t.tx, t.ty))) return; b.x.t.push([id, t.tx, t.ty, 1, 1]); SFX.click(); }
  B.changed = true;
}
function xPair(id, t) {
  const B = G.builder, b = B.b, ty = xStand(t, 2); if (ty == null || !xRoom()) return;
  if (id === 'pipe' && (t.tx + 1 >= b.w || B.g[bIdx(b, t.tx + 1, ty)] || B.g[bIdx(b, t.tx + 1, ty - 1)])) { toast('A pipe needs a space two blocks wide.', 1600); return; }
  const q = [id, t.tx, ty - 1, id === 'pipe' ? 2 : 1, 2];
  if (b.x.t.some((o) => (o[0] === 'pipe' || o[0] === 'door') && o[1] < q[1] + q[3] && q[1] < o[1] + o[3] && o[2] < q[2] + 2 && q[2] < o[2] + o[4])) { toast('There\'s one here already!', 1200); return; }
  b.x.t.push(q); B.changed = true; SFX.stomp();
  if (B.pair && B.pair[0] === id && b.x.t.indexOf(B.pair) >= 0) { xLink(B.pair, q); B.pair = null; toast('Joined! Go in one, come out of the other.', 1800); SFX.gift(); }
  else { B.pair = q; toast('Now tap where the <b>other ' + id + '</b> stands.', 2400); }
}
function xPlayNote(b) {
  const alone = b.x.t.filter((t) => (t[0] === 'pipe' || t[0] === 'door') && t.length < 7).length;
  if (!alone) return RL.warn(b) || BO.warnings(b).filter((q) => RL.needsFlag(b) || !/🚩/.test(q))[0] || '';
  return alone ? (alone === 1 ? 'One ' + b.x.t.filter((t) => (t[0] === 'pipe' || t[0] === 'door') && t.length < 7)[0][0] + ' leads nowhere yet.' : alone + ' pipes or doors lead nowhere yet.') : '';
}
/* two fingers on the level: they move the picture, and pinching zooms; the first finger's half-made piece is taken back */
const xTouch = new Map();
function xFingers(e, t, what) {
  const B = G.builder;
  if (e.pointerType !== 'touch') return false;
  if (what === 'up') { const two = !!B.two; xTouch.delete(e.pointerId); if (two && !xTouch.size) { B.two = null; B.down = false; } return two; }
  xTouch.set(e.pointerId, { x: t.lx, y: t.ly });
  if (what === 'down' && e.isPrimary) { xTouch.clear(); xTouch.set(e.pointerId, { x: t.lx, y: t.ly }); B.two = null; return false; }
  const f = Array.from(xTouch.values());
  if (what === 'down' && f.length === 2 && !B.map) {
    if (B.down && B.pushed) { const s = B.undo.pop(); B.hill = null; B.sel = null; if (s) { const redo = B.redo; bRestore(s); B.redo = redo; } }
    B.sel = null; B.hill = null; B.down = false; B.pushed = false;
    B.pt = null; B.pick = null;
    B.two = { x: (f[0].x + f[1].x) / 2, y: (f[0].y + f[1].y) / 2, d: Math.max(20, Math.hypot(f[0].x - f[1].x, f[0].y - f[1].y)) };
    return true;
  }
  if (!B.two) return false;
  if (f.length >= 2) {
    const x = (f[0].x + f[1].x) / 2, y = (f[0].y + f[1].y) / 2, d = Math.hypot(f[0].x - f[1].x, f[0].y - f[1].y);
    B.cam -= (x - B.two.x) / B.zoom; B.camY -= (y - B.two.y) / B.zoom; B.two.x = x; B.two.y = y;
    const s = bSteps(), n = bStepAt(), m = d > B.two.d * 1.5 ? n - 1 : d < B.two.d / 1.5 ? n + 1 : n;
    if (m !== n && s[m]) { const w = cv.width; bZoomTo(s[m]); const q = cv.width / w; B.two = { x: x * q, y: y * q, d: Math.max(20, d) * q }; xTouch.forEach((v) => { v.x *= q; v.y *= q; }); } else bClampCam();   /* (nearer, the picture has fewer dots: where his fingers are is counted in them) */
  }
  return true;
}

/* ---- the row under the tools ---- */
function xOpts(t) {
  const B = G.builder, b = B.b, learned = (G.progress.bLearn || {})[t.id], show = LESSONS[t.id] && !B.tour ? '<button type="button" class="bopt' + (learned ? '' : ' hl') + '" id="xLesson">🎓' + (learned ? '' : ' Show me') + '</button><button type="button" class="bopt" id="xWatch" aria-label="Watch a film about it">🎬</button>' : '';
  if (t.id === 'hill') return '<button type="button" class="bopt' + (B.steep ? '' : ' on') + '" data-steep="">◢ gentle</button><button type="button" class="bopt' + (B.steep ? ' on' : '') + '" data-steep="1">◢ steep</button>' + show;
  if (t.id === 'point') return '<span class="bhint">tap anything to change it, drag it to move it</span>' + show;
  if (t.how === 'panel') return '<button type="button" class="bopt go" id="xMake">Open it</button>' + show;
  if (t.id === 'boss') return (BO.roomOf(b) ? '<button type="button" class="bopt go" id="xBoss">Change ' + escAttr(BO.norm(b.x.boss).name) + '</button>' : '<span class="bhint">tap where the room goes</span>') + show + (learned ? '<button type="button" class="bopt" id="xLesson2">🎓 🤖</button>' : '');
  if (t.how === 'pair') return '<span class="bhint">' + (B.pair ? 'tap where the other one stands' : 'tap where the first one stands') + '</span>' + show;
  return '<span class="bhint">' + (t.how === 'paint' ? 'drag to paint' : t.how === 'tap' ? 'tap to put one down' : t.dir === 'v' ? 'drag up or down' : t.dir === 'h' ? 'drag sideways' : 'drag a box') + '</span>' + show;
}
const anyFoe = (k) => { if (k.slice(0, 2) !== 'd:') return foeName(k); const d = (G.builder.b.x.foes || []).filter((q) => q.id === k.slice(2))[0]; return d ? String(d.name) : '?'; };
function xFoeOpts() {
  const B = G.builder, own = (k) => k.slice(0, 2) !== 'd:' || (B.b.x.foes || []).some((q) => 'd:' + q.id === k); if (!own(B.foe)) B.foe = 'sock';
  const list = [B.foe].concat(B.recent.filter((k) => k !== B.foe && own(k))).slice(0, 4);
  return list.map((k) => '<button type="button" class="bopt xfoe' + (B.foe === k ? ' on' : '') + '" data-foe="' + k + '" aria-label="' + escAttr(anyFoe(k)) + '"><canvas width="30" height="26" data-foeico="' + k + '"></canvas></button>').join('') +
    '<button type="button" class="bopt" id="xFoes">All enemies</button>';
}
function xOptsBind(bt) {
  const B = G.builder;
  $$('[data-steep]', bt).forEach((x) => x.addEventListener('click', () => { SFX.click(); B.steep = !!x.dataset.steep; builderToolbar(); }));
  const q = $('#xFoes', bt); if (q) q.addEventListener('click', () => { SFX.click(); xMorePanel('foes'); });
  const mm = $('#xMake', bt); if (mm) mm.addEventListener('click', () => { SFX.click(); xStart(B.tool); });
  const m = $('#xBoss', bt); if (m) m.addEventListener('click', () => { SFX.click(); BO.maker(); });
  const l2 = $('#xLesson2', bt); if (l2) l2.addEventListener('click', () => { SFX.click(); lessonStart('robot'); });
  const l = $('#xLesson', bt); if (l) l.addEventListener('click', () => { SFX.click(); lessonStart(B.tool); });
  const lw = $('#xWatch', bt); if (lw) lw.addEventListener('click', () => { SFX.click(); const k = B.tool; pracAsk(() => FM.watch(k)); });
}

/* ---- the + More panel: pieces, enemies, what Kinan can do ---- */
let xTab = 'pieces';
const xLock = '<i class="xlock" aria-hidden="true">🔒</i>';
/* one group of pieces: its name over its cards; --n says how many, so small groups stand side by side in one row (bside.css) */
const xGroup = (name, cards) => '<div class="xgrp" style="--n:' + cards.length + '"><h4>' + name + '</h4><div class="xgrid">' + cards.join('') + '</div></div>';
/* the shelf in pages, like every other page of the game (2026-12-29: it scrolled, and a row of cards was cut in half at the bottom): only whole rows show, ◀ 1 / 3 ▶ turns them.
   Nothing is taken off the page, the part of the next row that would peep out is cut off (clip-path) */
let xPg = null;
function xPages(p) {
  const v = $('.xbody', p), bar = document.createElement('div'), end = document.createElement('i'); bar.className = 'xpgs'; end.className = 'xend';
  bar.innerHTML = '<button type="button" class="bopt" data-xpg="-1" aria-label="Page before">◀</button><span class="xpgn" role="status"></span><button type="button" class="bopt" data-xpg="1" aria-label="Next page">▶</button>';
  let starts = [0], ends = [0], at = 0, H = 0, from = [0, 0], wheelAt = 0;
  const show = (k) => {
    at = Math.max(0, Math.min(starts.length - 1, k)); if (starts.length < 2) return;
    v.scrollTop = starts[at]; v.style.clipPath = 'inset(0 0 ' + Math.max(0, H - (ends[at] - starts[at])).toFixed(1) + 'px 0)';
    $('.xpgn', bar).textContent = (at + 1) + ' / ' + starts.length; $('[data-xpg="-1"]', bar).disabled = !at; $('[data-xpg="1"]', bar).disabled = at === starts.length - 1;
  };
  const lay = () => {
    const was = at, rows = [], lines = []; v.classList.remove('paged'); v.style.clipPath = ''; end.remove(); v.scrollTop = 0; bar.hidden = true; starts = [0]; ends = [0]; at = 0;
    if (v.scrollHeight <= v.clientHeight + 2) return;
    if (innerWidth > innerHeight) $('.xhead', p).insertBefore(bar, $('#xClose', p)); else p.appendChild(bar);
    bar.hidden = false; v.classList.add('paged'); H = v.clientHeight; const top = v.getBoundingClientRect().top;
    const boxes = $$('.xcard,.xrow,h4,p', v).map((e) => { const q = e.getBoundingClientRect(); return { t: q.top - top, b: q.bottom - top, h: e.tagName === 'H4' }; }).filter((q) => q.b > q.t).sort((q, r) => q.t - r.t);
    for (const r of boxes) { const l = rows[rows.length - 1]; if (l && Math.abs(l.t - r.t) < 6) { l.b = Math.max(l.b, r.b); l.h = l.h && r.h; } else rows.push(r); }
    rows.forEach((r, i) => { if (i && rows[i - 1].h) lines[lines.length - 1].b = r.b; else lines.push({ t: r.t, b: r.b }); });   /* a name goes with its first row */
    if (!lines.length) return;
    let s = 0; ends = []; lines.forEach((l, i) => { if (i && l.b + 3 > s + H) { ends.push(Math.min(lines[i - 1].b + 3, l.t - 2.6)); s = Math.max(0, Math.ceil(l.t - 3)); starts.push(s); } }); ends.push(lines[lines.length - 1].b + 3);
    end.style.height = H + 'px'; v.appendChild(end); show(was);   /* (room under the last row, so the last page can begin where it wants) */
  };
  $$('[data-xpg]', bar).forEach((x) => x.addEventListener('click', () => { SFX.click(); show(at + Number(x.dataset.xpg)); }));
  v.addEventListener('scroll', () => { if (starts.length < 2 || Math.abs(v.scrollTop - starts[at]) < 2) return; let k = 0; starts.forEach((s, j) => { if (v.scrollTop >= s - 2) k = j; }); show(k); });   /* (Tab went to a card of another page) */
  v.addEventListener('wheel', (e) => { if (starts.length < 2) return; e.preventDefault(); if (Math.abs(e.deltaY) < 4 || e.timeStamp - wheelAt < 260) return; wheelAt = e.timeStamp; show(at + Math.sign(e.deltaY)); }, { passive: false });
  v.addEventListener('touchstart', (e) => { const t = e.touches[0]; from = [t.clientX, t.clientY]; }, { passive: true });
  v.addEventListener('touchend', (e) => { const t = e.changedTouches[0], dx = t.clientX - from[0], dy = t.clientY - from[1], d = Math.abs(dx) > Math.abs(dy) ? dx : dy; if (starts.length > 1 && Math.abs(d) > 40) { if (e.cancelable) e.preventDefault(); show(at + (d < 0 ? 1 : -1)); } });
  xPg = { v: v, lay: lay, at: () => at, go: show }; lay(); requestAnimationFrame(() => { if (v.isConnected) lay(); });   /* (once more when the drawn icons stand in their places) */
}
window.addEventListener('resize', () => { if (xPg && xPg.v.isConnected) requestAnimationFrame(xPg.lay); });
function xMorePanel(tab) {
  const B = G.builder, b = B.b;
  if (!isNew(b)) {   /* a level from before: it stays on the first engine */
    const p = bPanel((bPhone() ? '<h3>Pieces</h3><div class="xgrid">' + BTOOLS.filter((t) => PHTOOLS.indexOf(t.id) < 0).map((t) => '<button type="button" class="xcard' + (B.tool === t.id ? ' on' : '') + '" data-basic="' + t.id + '"><span class="mkico">' + t.icon + '</span><b>' + t.name + '</b></button>').join('') + '</div>' : '') + '<h3>New pieces</h3><p>Ladders, water, hills, ice and more work in new levels. This level was made before them, so it stays just the way it is.</p><p>Want them here? Make a copy: your old level is kept too.</p>' +
      '<div class="btnrow"><button class="bopt go" type="button" id="xRenew">✨ Make a copy</button><button class="bopt" type="button" id="xNo">Not now</button></div>');
    $('#xRenew', p).addEventListener('click', () => { SFX.click(); builderCommit(); saveBuild(b); renewBuild(b); });
    $('#xNo', p).addEventListener('click', () => { SFX.click(); bPanelClose(); });
    $$('[data-basic]', p).forEach((x) => x.addEventListener('click', () => { SFX.click(); B.tool = x.dataset.basic; B.sel = null; B.pair = null; bPanelClose(); builderToolbar(); }));
    return;
  }
  if (!book) bookMake();
  if (tab) xTab = tab;
  const tabs = [['pieces', 'Pieces'], ['foes', 'Enemies'], ['moves', 'Kinan\'s moves']];
  let body = '';
  if (xTab === 'pieces') {
    body = (powerOn() || bPhone() ? xGroup('Basics', BTOOLS.filter((t) => powerOn() || PHTOOLS.indexOf(t.id) < 0).map((t) => '<button type="button" class="xcard' + (B.tool === t.id ? ' on' : '') + '" data-basic="' + t.id + '"><span class="mkico">' + t.icon + '</span><b>' + t.name + '</b></button>')) : '') + XGROUPS.filter((g) => g !== 'Makers' || !powerOn()).map((g) => xGroup(g, XTOOLS.filter((t) => t.group === g).map((t) => {
      const ok = xOpen(t.id), wrapped = !ok && book.xonly[t.id] && !(t.id in MAKER_AT) && !xmasOpen();
      return '<button type="button" class="xcard' + (ok ? '' : ' locked') + (B.tool === t.id ? ' on' : '') + '" data-piece="' + t.id + '"' + (ok ? '' : '') + '>' + (wrapped ? '<span class="xgift">🎁</span>' : xIconTag(t.id)) + '<b>' + (wrapped ? '???' : t.name.replace(/\w+-\w+/, '<span class="nb">$&</span>')) + '</b>' + (ok ? '' : xLock) + '</button>';
    }))).join('');
  } else if (xTab === 'foes') {
    const seen = new Set(Object.keys(book.first).filter((k) => /^foe:/.test(k)).map((k) => k.slice(4))); for (const k of book.met) if (/^foe:/.test(k)) seen.add(k.slice(4));
    const list = Object.keys(FOE).filter((k) => seen.has(k) || book.all), open = list.filter((k) => xOpen('foe:' + k)), shut = list.filter((k) => !xOpen('foe:' + k));
    body = ((b.x.foes || []).length ? '<h4>My enemies</h4><div class="xgrid">' + b.x.foes.map((q) => '<button type="button" class="xcard xf' + (B.foe === 'd:' + q.id ? ' on' : '') + '" data-pick="d:' + q.id + '"><canvas width="30" height="26" data-foeico="d:' + q.id + '" aria-hidden="true"></canvas><b>' + escAttr(q.name) + '</b></button>').join('') + '</div><h4>All enemies</h4>' : '') + '<div class="xgrid">' + open.map((k) => '<button type="button" class="xcard xf' + (B.foe === k ? ' on' : '') + '" data-pick="' + k + '"><canvas width="30" height="26" data-foeico="' + k + '" aria-hidden="true"></canvas><b>' + escAttr(foeName(k)) + '</b><small>' + (FOE_DOES[FOE[k].beh] || '') + '</small></button>').join('') + '</div>' +
      (shut.length ? '<h4>Still to meet (' + shut.length + ')</h4><div class="xgrid">' + shut.map((k) => '<button type="button" class="xcard xf locked" data-shut="foe:' + k + '"><span class="xq">?</span><b>???</b>' + xLock + '</button>').join('') + '</div>' : '');
  } else {
    body = '<p class="tiny">What Kinan can do in this level.</p>' + xMoveRows();
  }
  const p = bPanel('<div class="xhead"><div class="xtabs">' + tabs.map((q) => '<button type="button" class="bopt' + (xTab === q[0] ? ' on' : '') + '" data-tab="' + q[0] + '">' + q[1] + '</button>').join('') + '</div><button type="button" class="bopt go" id="xClose">Close</button></div><p class="xsay" id="xSay" role="status"></p><div class="xbody">' + body + '</div>');
  p.classList.add('xmore'); xIconsIn(p); xPages(p); $('.xbody', p).addEventListener('pointerdown', () => $('#xSay', p).classList.remove('show'));
  const say = (h, el2) => { SFX.pop(); const q = $('#xSay', p); q.innerHTML = '🔒 ' + h; q.classList.add('show', 'over');
    /* it lies over the shelf, away from the card he pressed, so nothing jumps; the next press or a few seconds take it away */
    const v = xPg.v, c = el2 && el2.getBoundingClientRect(), b = v.getBoundingClientRect(), up = c && c.top + c.height / 2 > b.top + b.height / 2; q.style.top = up ? v.offsetTop + 'px' : ''; q.style.bottom = up ? '' : p.clientHeight - v.offsetTop - v.offsetHeight + 'px';
    clearTimeout(xPg.t); xPg.t = setTimeout(() => q.classList.remove('show'), 6000); if (el2) { el2.classList.remove('no'); void el2.offsetWidth; el2.classList.add('no'); } };
  $('#xClose', p).addEventListener('click', () => { SFX.click(); bPanelClose(); });
  $$('[data-tab]', p).forEach((x) => x.addEventListener('click', () => { SFX.click(); xMorePanel(x.dataset.tab); }));
  $$('[data-shut]', p).forEach((x) => x.addEventListener('click', () => say(xHint(x.dataset.shut), x)));
  $$('[data-piece]', p).forEach((x) => x.addEventListener('click', () => {
    const id = x.dataset.piece; if (!xOpen(id)) { say(xHint(id), x); return; }
    if (toolOf(id).how === 'panel') { SFX.click(); B.tool = id; builderToolbar(); xStart(id); return; }
    SFX.click(); B.tool = id; B.sel = null; B.pair = null; bPanelClose(); builderToolbar(); bTourCheck();
  }));
  $$('[data-basic]', p).forEach((x) => x.addEventListener('click', () => { SFX.click(); B.tool = x.dataset.basic; B.sel = null; B.pair = null; bPanelClose(); builderToolbar(); }));
  $$('[data-pick]', p).forEach((x) => x.addEventListener('click', () => {
    SFX.click(); const k = x.dataset.pick; B.recent = [k].concat(B.recent.filter((q) => q !== k)).slice(0, 6); B.foe = k; B.tool = 'foe'; bPanelClose(); builderToolbar(); bTourCheck();
    toast('<b>' + escAttr(anyFoe(k)) + '</b> ' + (FOE[k] && FOE_DOES[FOE[k].beh] || '') + '. Tap where it goes!', 1800);
  }));
  xMovesBind(p, () => { const k = xPg.at(); xMorePanel(); xPg.go(k); }, say);
}
const xStart = (id) => (id === 'rules' ? RL.panel() : MK.start(id));
function xMoveRows() { const b = G.builder.b; return XMOVES.map((m) => { const ok = xOpen('mv:' + m.id), on = !!b.x.mv[m.id]; return '<button type="button" class="xrow' + (ok ? '' : ' locked') + '" data-mv="' + m.id + '" aria-pressed="' + on + '"><span class="xsw' + (on ? ' on' : '') + '"></span><span><b>' + m.name + '</b><small>' + (ok ? m.say : xHint('mv:' + m.id)) + '</small></span>' + (ok ? '' : xLock) + '</button>'; }).join('') +
      '<button type="button" class="xrow" data-mv="hard" aria-pressed="' + !b.x.mv.hard + '"><span class="xsw' + (b.x.mv.hard ? '' : ' on') + '"></span><span><b>Bricks break</b><small>Bump a brick from below and it breaks. Turn it off to make bricks strong.</small></span></button>'; }
function xMovesBind(p, again, say) {
  const b = G.builder.b;
  $$('[data-mv]', p).forEach((x) => x.addEventListener('click', () => {
    const id = x.dataset.mv; if (id !== 'hard' && !xOpen('mv:' + id)) { if (say) say(xHint('mv:' + id), x); else SFX.pop(); return; }
    bPush(); b.x.mv[id] = !b.x.mv[id]; builderCommit(); SFX.click(); again();
  }));
}
/* ---- Easy or Power: two views of the very same level. Easy shows the 13 tools; Power shows four big buttons, and a tap on
   anything opens its card. What teaches him brings the view it needs along (a lesson says so, the first guide and the film "Your first level"
   point at the 13 tools), and his own choice (progress.bPower) is not touched: afterwards it is just there again ---- */
const powerOn = () => { const B = G.builder; if (!B || !isNew(B.b)) return false; if (B.b.view) return B.b.view === 'power'; return B.tour ? !!(B.tour.lesson && LESSONS[B.tour.lesson].power) : !!G.progress.bPower; };
function powerSet(v) {
  const B = G.builder; if (!isNew(B.b)) { xMorePanel(); return; }
  if (B.tour && !B.tour.lesson) { B.tour = null; G.progress.bTour = 1; }   /* he goes his own way: the first guide only knows the Easy tools */
  G.progress.bPower = v ? 1 : 0; save(); MK.stop(); bPanelClose(); B.pick = null; B.sel = null; B.pair = null; B.tool = v ? 'point' : B.tool === 'point' ? 'ground' : B.tool; builderToolbar();
  if (v && !(G.progress.bLearn || {}).point) {
    const p = bPanel('<h3>⚡ Power view</h3><p>It is the same level, but now you can <b>tap anything</b> and change it.</p><div class="btnrow"><button class="bopt go" type="button" id="pwLs">🎓 Show me</button><button class="bopt" type="button" id="pwNo">I\'ll try it myself</button></div>');
    $('#pwLs', p).addEventListener('click', () => { SFX.click(); bPanelClose(); lessonStart('point'); }); $('#pwNo', p).addEventListener('click', () => { SFX.click(); bPanelClose(); });
  } else toast(v ? '⚡ <b>Power:</b> tap anything to change it.' : '<b>Easy:</b> all your tools are at the top.', 1700);
}
const powerRow = (B) => '<button type="button" class="bopt pwtab' + (B.tool === 'point' ? ' on' : '') + '" id="pwPoint">👆 Change</button><button type="button" class="bopt pwtab' + (B.tool !== 'point' ? ' on' : '') + '" id="pwBuild">🧱 Build</button><button type="button" class="bopt pwtab" id="pwMake">🛠 Makers</button><button type="button" class="bopt pwtab" id="pwWorld">🌍 World</button><button type="button" class="bopt pwtab" id="pwRules">📜 Rules</button>';
function xHelp(t) {
  const p = bPanel('<h3>' + xIconTag(t.id) + ' ' + escAttr(t.name) + '</h3><p class="bhelptext">' + escAttr(t.help) + '</p><div class="btnrow">' + (LESSONS[t.id] && !G.builder.tour ? '<button class="bopt" type="button" id="xLs">🎓 Show me</button>' : '') + '<button class="bopt go" type="button" id="bhOk">Got it</button></div>');
  xIconsIn(p);
  const l = $('#xLs', p); if (l) l.addEventListener('click', () => { SFX.click(); bPanelClose(); lessonStart(t.id); });
  $('#bhOk', p).addEventListener('click', () => { SFX.click(); bPanelClose(); });
}

/* ---- the look of a new level: the story's stages, and every place he has been since. A place is a number (levelTheme) or 'p2-4', a story
   level with a painting of its own (MORE_PLACES). Its little picture is in looks/places-new.jpg or places-old.jpg, at its spot in PLACE_PICS ---- */
const PLACE_PICS = '0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 77 78 79 80 81 100 101 102 103 104 105 106 107 108 109 110 111 112 113 114 115 116 117 118 119 120 130 131 132 133 134 135 136 137 138 139 140 200 201 202 203 204 205 206 207 208 209 210 320 321 322 323 324 325 326 327 328 329 330 340 341 342 343 344 345 346 347 348 349 350 360 361 362 363 364 365 366 367 368 369 370 p1-fort p1-8 p1-secret p2-1 p2-2 p2-3 p2-4 p2-5 p2-fort p2-6 p2-castle p3-1 p3-fort p3-secret p4-2 p5-secret p6-1 p6-2 p6-4 p6-fort p6-5 p6-castle p7-secret p8-5 400 401 402 403 404 405 406 407 408 409 410 411 412 413 414 415 416 417 418 419 420 421 422 430 300 301 302 304 305 307 308'.split(' '), PIC_COLS = 12;
const placeName = (v) => (MORE_PLACES[v] ? MORE_PLACES[v][1] : levelTheme(v).place);
const placeKey = (v) => (MORE_PLACES[v] ? MORE_PLACES[v][0] : v);
const placeNow = (b, k) => { const v = b.x.look[k]; return MORE_PLACES[v] || Number.isInteger(v) ? v : b.look[k]; };
const placePic = (b, v) => { const nw = b.look.style === 'new', i = PLACE_PICS.indexOf(String(nw ? v : placeKey(v))), rows = Math.ceil(PLACE_PICS.length / PIC_COLS); return '<i class="plpic" aria-hidden="true" style="' + (i < 0 ? '' : 'background-image:url(looks/places-' + (nw ? 'new' : 'old') + '.jpg);background-size:' + PIC_COLS * 100 + '% ' + rows * 100 + '%;background-position:' + (i % PIC_COLS) * 100 / (PIC_COLS - 1) + '% ' + Math.floor(i / PIC_COLS) * 100 / (rows - 1) + '%') + '"></i>'; };
/* every place that is open: [[heading, [place, ...]], ...] in the order of the story; and how many are still to come */
function placeGroups(b) {
  if (!book) bookMake();
  const mine = themesOpen(), old = b.look.style !== 'new', G2 = {}, seen = new Set(); let shut = 0;
  const put = (v, id, ok) => { if (!ok) { shut++; return; } const w = isXmas(id) ? 99 : parseInt(id, 10) || 98; (G2[w] = G2[w] || []).push(v); };
  for (const q of PLACE_PICS) {
    const v = q[0] === 'p' ? q : Number(q), k = placeKey(v); if (old && v !== k) continue;
    const id = q[0] === 'p' ? q.slice(1) : book.first['look:' + k] || ''; if (levelTheme(k).skyKey !== k || seen.has(v)) continue; seen.add(v);
    if (isXmas(id) && !xmasOpen()) continue; put(v, id, mine.indexOf(k) >= 0 || xOpen('look:' + k));
  }
  return { list: Object.keys(G2).map(Number).sort((p, q) => p - q).map((w) => [w === 99 ? 'Christmas' : w === 98 ? 'More places' : 'World ' + w, G2[w]]), shut: shut };
}
function placeSet(b, k, v) {
  if (Number.isInteger(v) && LV[v] && themesOpen().indexOf(v) >= 0) { b.look[k] = v; if (k === 'bg') b.theme = v; delete b.x.look[k]; } else b.x.look[k] = v;
}
function xPlacePanel(k) {
  const b = G.builder.b, now = placeNow(b, k), g = placeGroups(b), same = k === 'ground' && placeNow(b, 'bg') === now;
  const card = (v, on, name) => '<button type="button" class="xcard plcard' + (on ? ' on' : '') + '" data-place="' + v + '"' + (on ? ' aria-current="true"' : '') + '>' + placePic(b, v) + '<b>' + escAttr(name || placeName(v)) + '</b></button>';
  const p = bPanel('<div class="xhead"><h3>' + (k === 'bg' ? '🖼️ Where is your level?' : '🟫 Which ground?') + '</h3><button type="button" class="bopt go" id="plBack">◀ Back</button></div><div class="xbody">' +
    (k === 'ground' ? '<div class="xgrid plgrid">' + card(placeNow(b, 'bg'), same, 'Same as the place') + '</div>' : '') +
    g.list.map((q) => '<h4>' + q[0] + '</h4><div class="xgrid plgrid">' + q[1].map((v) => card(v, !same && v === now)).join('') + '</div>').join('') + (g.shut ? '<p class="tiny">🔒 ' + g.shut + ' more ' + (g.shut === 1 ? 'place opens' : 'places open') + ' as you play the story.</p>' : '') + '</div>');
  p.classList.add('xmore'); const on = p.querySelector('.plcard.on'); if (on) on.scrollIntoView({ block: 'center' });
  $('#plBack', p).addEventListener('click', () => { SFX.click(); xLookPanel(); });
  $$('[data-place]', p).forEach((x) => x.addEventListener('click', () => {
    const v = x.dataset.place[0] === 'p' ? x.dataset.place : Number(x.dataset.place), along = placeNow(b, 'bg') === placeNow(b, 'ground');
    SFX.click(); bPush(); placeSet(b, k, v); if (k === 'bg' && along) placeSet(b, 'ground', v);   /* the ground goes along, until he picks another */
    if (k === 'bg') { G.builder.foe = (LV[b.theme].foes || ['sock'])[0]; } bSyncL(); builderCommit(); builderToolbar(); xLookPanel();
  }));
}
function xLookPanel() {
  const B = G.builder, b = B.b, lk = b.look, sel = (id, label, opts, c) => '<label class="blook">' + label + ' <select id="' + id + '">' + opts.map((o) => '<option value="' + o[0] + '"' + (o[0] === c ? ' selected' : '') + '>' + escAttr(o[1]) + '</option>').join('') + '</select></label>';
  const big = (id, k, label) => { const v = placeNow(b, k), same = k === 'ground' && v === placeNow(b, 'bg'); return '<button type="button" class="plbig" id="' + id + '">' + placePic(b, v) + '<span><small>' + label + '</small><b>' + escAttr(same ? 'Same as the place' : placeName(v)) + '</b></span></button>'; };
  const p = bPanel('<h3>🎨 Look</h3>' + styleRow(b) + '<div class="pltwo">' + big('blBg', 'bg', 'Place') + big('blGround', 'ground', 'Ground') + '</div>' + sel('blSong', 'Song', BSONGS, lk.song) + sel('blTime', 'Time of day', BTIMES, lk.time) + '<button class="bopt go" type="button" id="blOk">Done</button>');
  p.classList.add('lookp'); const set = (f) => (e) => { bPush(); f(e.target.value); bSyncL(); builderCommit(); builderToolbar(); };
  styleBind(p, xLookPanel); $('#blBg', p).addEventListener('click', () => { SFX.click(); xPlacePanel('bg'); }); $('#blGround', p).addEventListener('click', () => { SFX.click(); xPlacePanel('ground'); });
  $('#blSong', p).addEventListener('change', set((v) => { b.look.song = v; Music.play(v); }));
  $('#blTime', p).addEventListener('change', set((v) => { b.look.time = v; }));
  $('#blOk', p).addEventListener('click', () => { SFX.click(); bPanelClose(); });
}

/* ---- a copy of a level from before, on the new engine ---- */
function renewBuild(b) {
  if (isFull()) { toast(FULL, 2200); return; }
  const c = JSON.parse(JSON.stringify(b)); delete c.id; delete c.practice; delete c.won; c.name = bFreeName(b.name.slice(0, 20) + ' new', false); c.folder = 'work'; c.e = 2; c.x = oldX();
  saveBuild(c); bFolder = 'work'; editBuild(c);
  const p = bPanel('<h3>✨ Your copy is ready</h3><p>Tap <b>+ More</b> for ladders, water, hills, ice and more. ' + (c.boss != null ? 'The boss and the' : 'The') + ' jumps are just like before. Your old level is still there, too.</p><button class="bopt go" type="button" id="xOk">Got it</button>');
  $('#xOk', p).addEventListener('click', () => { SFX.click(); bPanelClose(); });
}

/* ---- drawing: the game's own pictures, one screen-sized window after another when the editor is zoomed out ---- */
function xDrawOne(t, ox, still) {   /* the ones the editor draws by itself; still: a little picture */
  const c = G.ctx, x = t[1] * T - ox, y = t[2] * T, w = t[3] * T, h = t[4] * T, R = (k, a, b, q, z) => { c.fillStyle = k; c.fillRect(x + a, y + b, q, z); };
  if (t[0] === 'flag') { R('#1b1220', 6, h - 30, 2, 30); R('#e8364b', 8, h - 30, 10, 7); R('#ff8a9a', 8, h - 30, 10, 1); return; }
  if (t[0] === 'mover') {
    const span = Math.max(0, w - 48), k = still ? 0 : (Math.sin(G.frame / 60) + 1) / 2 * span;
    R('rgba(27,18,32,.7)', 0, 3, w, 2); for (let q = 0; q < w; q += 8) R('#f6c445', q, 3, 3, 1);
    c.save(); c.translate(k, 0); R('#1b1220', 0, 0, 48, 7); R('#d9a566', 1, 0, 46, 5); R('#f4d49a', 1, 0, 46, 1); R('#e8364b', 3, 2, 4, 2); R('#e8364b', 41, 2, 4, 2); c.restore(); return;
  }
  if (t[0] === 'belt') { const d = t[5] < 0 ? -1 : 1, o = still ? 0 : ((Math.floor(G.frame / 2) * d) % 12 + 12) % 12; R('#2b2f36', 0, -2, w, 5); R('#596170', 0, 3, w, 3); for (let q = o; q < w - 3; q += 12) { R('#f6c445', q, -1, 2, 1); R('#f6c445', q + d, 0, 2, 1); R('#f6c445', q, 1, 2, 1); } return; }
  if (t[0] === 'skate') { R('rgba(246,196,69,.25)', 0, 0, w, h); for (let q = 4; q < w - 8; q += 24) { R('#1b1220', q, h - 6, 14, 2); R('#e8364b', q, h - 7, 14, 1); R('#f4f1e8', q + 2, h - 4, 3, 3); R('#f4f1e8', q + 9, h - 4, 3, 3); } return; }
  if (!still) return;
  const s2 = { climbs: [], water: [], warps: [], cps: [], dark: [], bosses: [], ropes: [], bars: [], rings: [], drafts: [], skate: [], hazards: [] };
  const b = { x: { t: [t] } }; s2Build(mineThings(b), 0, s2, () => {}, () => 0, new Set()); G.L.s2 = s2;
  drawS2Back(); if (s2.water.length || s2.hazards.length) drawS2Front();
}
function xIceBlocks(L, ox) {
  const c = G.ctx;
  for (const k of L.xib) { const x = (k % L.w) * T - ox, y = (Math.floor(k / L.w) - L.up) * T, R = (q, a, d, w, h) => { c.fillStyle = q; c.fillRect(x + a, y + d, w, h); }; R('#2f6f9f', 0, 0, 16, 16); R('#8fd0f8', 1, 1, 14, 14); R('#bfe8ff', 1, 1, 14, 5); R('#ffffff', 2, 2, 5, 2); R('#ffffff', 2, 4, 2, 4); R('#6fb4e0', 10, 9, 3, 1); }
}
function xDrawThings() {
  const B = G.builder, b = B.b, c = G.ctx, z = B.zoom, cam = B.cam, camY = B.camY, L = G.L, W = cv.width, H = cv.height; if (!L.s2) return;
  xIceBlocks(L, Math.round(cam));
  const n = Math.round(1 / z);
  for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) {
    c.save(); c.beginPath(); c.rect(k * W, Math.round(camY) + j * H, W, H); c.clip(); c.translate(k * W, 0);
    G.camX = cam + k * W; G.camY = camY + j * H;
    drawS2Back(); if (L.s2.water.length || L.s2.hazards.length) drawS2Front();
    c.restore();
  }
  G.camX = cam; G.camY = camY;
  const ox = Math.round(cam);
  for (const t of b.x.t) if (t[0] === 'boss') BO.drawRoom(t, ox); else if (t[0] === 'spot') RL.drawSpot(t, ox, c);
  for (const t of b.x.t) if (t[0] === 'flag' || t[0] === 'mover' || t[0] === 'belt' || t[0] === 'skate') xDrawOne(t, ox);
  /* which pipe or door leads where: a dotted line between the two, and a ? over one that leads nowhere */
  c.font = 'bold 9px "Pixelify Sans",monospace'; c.textAlign = 'center';
  for (const t of b.x.t) if (t[0] === 'pipe' || t[0] === 'door') {
    const mx = t[1] * T + t[3] * T / 2 - ox, my = t[2] * T + T / 2;
    if (t.length < 7) { c.fillStyle = '#1b1220'; c.fillRect(mx - 5, t[2] * T - 13, 11, 11); c.fillStyle = '#f6c445'; c.fillText('?', mx + 0.5, t[2] * T - 4); continue; }
    const tx = (t[5] + (t[0] === 'pipe' ? 1 : 0.5)) * T - ox, ty = (t[6] - (t[0] === 'pipe' ? -0.5 : 1.5)) * T;
    if (tx < mx) continue;
    c.strokeStyle = '#7be3a3'; c.lineWidth = 1.5; c.setLineDash([3, 4]); c.lineDashOffset = -(G.frame / 3) % 7; c.beginPath(); c.moveTo(mx, my); c.quadraticCurveTo((mx + tx) / 2, Math.min(my, ty) - 26, tx, ty); c.stroke(); c.setLineDash([]); c.lineDashOffset = 0;
  }
  const S = B.tour && tourSteps(B)[B.tour.step];
  if (S && S.mark) {   /* a lesson: here! */
    const m = S.mark, p = Math.round(Math.sin(G.frame / 8) * 1.5), x = m[0] * T - ox, y = m[1] * T;
    c.strokeStyle = '#f6c445'; c.lineWidth = 2; c.setLineDash([5, 3]); c.strokeRect(x - p, y - p, (m[2] - m[0] + 1) * T + 2 * p, (m[3] - m[1] + 1) * T + 2 * p); c.setLineDash([]);
    if (S.drag) { const k = (G.frame % 90) / 70; if (k <= 1) { const fx = (S.drag[0] + (S.drag[2] - S.drag[0]) * k + 0.5) * T - ox, fy = (S.drag[1] + (S.drag[3] - S.drag[1]) * k + 0.5) * T; c.fillStyle = 'rgba(246,196,69,.35)'; c.beginPath(); c.arc(fx, fy, 9, 0, 6.284); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(fx, fy, 4, 0, 6.284); c.fill(); } }
  }
}

/* ============================================================
   THE LESSONS: about 30 seconds each, in a little level made for it. He makes one real thing with the piece, then plays it. His own
   level waits untouched; the little one is kept only if he wants it.
   ============================================================ */
const tourSteps = (B) => (B.tour && B.tour.lesson ? LESSON_STEPS : BTOUR);
let LESSON_STEPS = [], lessonFrom = null;
/* WHAT HE BUILDS IN A PRACTICE LEVEL (2026-12-25: it was thrown away without a word). A sign says all the time that it is one; and before he leaves it, by any way
   out, one question, if something in it is his own: different from the level as it began and as it was when the lesson was done (pracMark).
   held: his list was full, so the level waits on top of the list until he has made room (until the game is closed) */
let prac = null; const held = [];
const pracSig = (b) => mineSig(b) + JSON.stringify([b.theme, b.look, b.x.look]);
const pracAt = () => (prac && prac.b.temp && (G.builder ? G.builder.b === prac.b : !el.stage.hidden ? G.L && G.L.src === prac.b : !!$('#lsBack', el.screen)) ? prac.b : null);   /* he is in it: building, trying it, or on the "You did it!" screen */
function pracMark() { if (!prac || !G.builder || G.builder.b !== prac.b) return; builderCommit(); prac.done = pracSig(prac.b); }
function pracOwn() { const b = pracAt(); if (!b || !prac.done || document.body.classList.contains('filming')) return null; if (G.builder) builderCommit(); const s = pracSig(b); return s === prac.done || s === prac.start ? null : b; }
const keptSay = (b) => 'Kept as <b>' + escAttr(b.name) + '</b>. It is in 🔨 Working on it.';
function pracKeep(b) { const t = lessonTool(b.lesson); delete b.temp; delete b.lesson; b.name = bFreeName(t.name + ' level', false); b.folder = 'work'; b.at = Date.now(); saveBuild(b); prac = null; }
function pracHold(b) { held.push(b); prac = null; lessonFrom = null; bFolder = 'work'; builderMenu(); toast('Your level waits here. Delete one, then press <b>Keep it</b>.', 3200); }
function pracAsk(go) {
  const b = pracOwn(), full = isFull(); if (!b) { go(); return; } if ($('#bAsk')) return;
  const d = document.createElement('div'); d.id = 'bAsk'; d.className = 'bask screen'; d.setAttribute('role', 'alertdialog'); d.setAttribute('aria-labelledby', 'baT');
  d.innerHTML = '<div class="baskin"><button type="button" class="btn small ghost baskx" id="baStay" aria-label="Go on building here">✕</button><h2 id="baT">🎓 This is a practice level</h2><p>You built something of your own in it. ' + (full ? 'Your list is full: ' + BMAXN + ' levels is the most.' : 'Do you want to keep it?') + '</p>' +
    '<button type="button" class="btn go" id="baKeep">' + (full ? 'Delete another one first' : 'Keep it as my level') + '</button><button type="button" class="btn" id="baThrow">Throw it away</button></div>';
  document.body.appendChild(d);
  const shut = () => { d.remove(); document.removeEventListener('keydown', key, true); }, on = (id, f) => $('#' + id, d).addEventListener('click', () => { SFX.click(); shut(); f(); });
  const key = (e) => { e.stopImmediatePropagation(); if (e.key === 'Escape') { e.preventDefault(); shut(); } };   /* the game behind it gets no keys */
  document.addEventListener('keydown', key, true);
  on('baStay', () => {}); on('baThrow', () => { prac = null; go(); }); on('baKeep', () => { if (full) { pracHold(b); return; } pracKeep(b); go(); toast(keptSay(b), 2600); });
  $('#baKeep', d).focus({ preventScroll: true });
}
const xCount = (kind, m) => G.builder.b.x.t.filter((t) => t[0] === kind && (!m || t[1] <= m[2] && t[1] + t[3] > m[0] && t[2] <= m[3] && t[2] + t[4] > m[1])).length;
function xFilled(code, m) { const B = G.builder; let n = 0; for (let y = m[1]; y <= m[3]; y++) for (let x = m[0]; x <= m[2]; x++) { const v = B.g[bIdx(B.b, x, y)]; if (typeof code === 'function' ? code(v) : v === code) n++; } return n; }
/* one drag or a paint over the marked place */
const drawIt = (id, say, m, drag) => ({ say: say, mark: m, paint: !!toolOf(id).tile, drag: drag || [m[0], m[1], m[2], m[3]], done: () => { const t = toolOf(id), n = (m[2] - m[0] + 1) * (m[3] - m[1] + 1); return t.tile ? xFilled(t.tile, m) >= n * 0.8 : xCount(id, m) > 0; } });
const tapIt = (id, say, m) => ({ say: say, mark: m, done: () => xCount(id, m) > 0 });
const wall = (F, x, top) => F(x, top, x + 1, 10, 1), hole = (F, x0, x1) => F(x0, 11, x1, 14, 0);
const LESSONS = {
  hill: { lay: (F) => { F(20, 6, 43, 10, 1); }, goal: [34, 5], steps: [{ say: 'A wall! Start on the grass and <b>drag up</b> to the top.', mark: [10, 6, 19, 10], drag: [10, 10, 19, 6], done: () => xFilled((v) => v >= 10 && v <= 13, [17, 5, 20, 7]) > 0 }], tip: 'Run up your hill!' },
  ladder: { lay: (F) => { F(20, 4, 43, 10, 1); }, goal: [34, 3], steps: [drawIt('ladder', 'Too high to jump! <b>Drag up</b> the wall to make a ladder.', [19, 4, 19, 10], [19, 10, 19, 4])], tip: 'Hold ▲ to climb your ladder.' },
  vine: { lay: (F) => { F(20, 4, 43, 10, 1); }, goal: [34, 3], steps: [drawIt('vine', 'Grow a vine: <b>drag up</b> along the wall.', [19, 4, 19, 10], [19, 10, 19, 4])], tip: 'Hold ▲ to climb your vine.' },
  water: { lay: (F) => { F(14, 11, 26, 13, 0); }, things: { candles: [[17, 13], [20, 12], [23, 13]] }, steps: [drawIt('water', 'An empty pool. <b>Drag a box</b> over it to fill it up.', [14, 11, 26, 13])], tip: 'Press JUMP again and again to swim.' },
  lava: { lay: (F) => { F(18, 11, 21, 14, 0); }, steps: [drawIt('lava', '<b>Drag a box</b> in the hole to fill it with lava.', [18, 13, 21, 14])], tip: 'Jump over your lava!' },
  ice: { steps: [drawIt('ice', '<b>Drag along the ground</b> to turn it into ice.', [14, 11, 25, 11])], tip: 'Whoa, slippery! Start slowly.' },
  board: { lay: (F) => { F(22, 0, 23, 8, 1); }, steps: [drawIt('board', 'Shut the doorway: <b>paint two kick boards</b>.', [22, 9, 22, 10])], tip: 'Run up to it and KICK!' },
  iceblock: { lay: (F) => { F(22, 0, 23, 8, 1); }, steps: [drawIt('iceblock', 'Shut the doorway: <b>paint two ice blocks</b>.', [22, 9, 22, 10])], tip: 'Two kicks break an ice block.' },
  crate: { lay: (F) => { F(24, 0, 25, 10, 1); F(18, 11, 32, 13, 0); F(21, 11, 28, 11, 1); }, steps: [drawIt('crate', 'A way under the wall! Close it with <b>crates</b>.', [18, 11, 20, 11])], tip: 'Jump on the crates and press ▼ in the air to smash them.' },
  crack: { lay: (F) => { F(24, 0, 25, 10, 1); F(18, 11, 32, 13, 0); F(21, 11, 28, 11, 1); }, steps: [drawIt('crack', 'Hide the way down: paint a <b>cracked floor</b>.', [18, 11, 20, 11])], tip: 'Jump on the cracks and press ▼ in the air to break through.' },
  pipe: { lay: (F) => { F(22, 0, 23, 10, 1); }, steps: [tapIt('pipe', 'No way past this wall! <b>Tap</b> here for the first pipe.', [15, 9, 16, 10]), { say: 'Now <b>tap on the other side</b> of the wall.', mark: [28, 9, 29, 10], done: () => xCount('pipe', [26, 6, 33, 10]) > 0 && G.builder.b.x.t.some((t) => t[0] === 'pipe' && t.length > 6) }], tip: 'Stand on the pipe and press KICK to go in.' },
  door: { lay: (F) => { F(22, 0, 23, 10, 1); }, steps: [tapIt('door', 'No way past this wall! <b>Tap</b> here for the first door.', [16, 9, 16, 10]), { say: 'Now <b>tap on the other side</b> of the wall.', mark: [28, 9, 28, 10], done: () => xCount('door', [26, 6, 33, 10]) > 0 && G.builder.b.x.t.some((t) => t[0] === 'door' && t.length > 6) }], tip: 'Stand at the door and press KICK to go in.' },
  flag: { lay: (F) => { F(24, 13, 27, 14, 0); F(24, 11, 27, 12, 0); }, steps: [tapIt('flag', '<b>Tap the ground</b> in front of the hole to put a checkpoint there.', [19, 10, 19, 10])], tip: 'Touch your checkpoint. If you lose your hearts, you start from there.' },
  rope: { lay: (F) => { hole(F, 17, 24); }, steps: [drawIt('rope', '<b>Drag down</b> from here to hang a rope over the hole.', [21, 3, 21, 8])], tip: 'Jump at the rope, swing, then JUMP to let go.' },
  bars: { lay: (F) => { hole(F, 16, 27); }, steps: [drawIt('bars', '<b>Drag sideways</b> to put monkey bars over the hole.', [15, 7, 28, 7])], tip: 'Jump up to the bars, then hold ▶.' },
  ring: { lay: (F) => { hole(F, 17, 24); }, steps: [tapIt('ring', '<b>Tap</b> to hang a hook ring over the hole.', [20, 5, 21, 6])], tip: 'Jump, then press JUMP again near the ring.' },
  mover: { lay: (F) => { hole(F, 16, 28); }, steps: [drawIt('mover', '<b>Drag across the hole</b>: that is the way it will go.', [16, 11, 28, 11])], tip: 'Wait for it, hop on and ride.' },
  belt: { steps: [drawIt('belt', '<b>Drag along the ground</b> to the right.', [14, 11, 25, 11])], tip: 'Feel it carry you along!' },
  draft: { lay: (F) => { F(23, 3, 43, 10, 1); }, goal: [34, 2], steps: [drawIt('draft', 'Much too high! <b>Drag a tall box</b> of wind next to the wall.', [19, 1, 22, 10], [19, 10, 22, 1])], tip: 'Jump into the wind and keep holding JUMP.' },
  skate: { steps: [drawIt('skate', '<b>Drag along the ground</b> to make a skateboard street.', [10, 10, 30, 10])], tip: 'Hold ▶ and zoom!' }
};
Object.assign(LESSONS, BO.LESSONS, MK.LESSONS, RL.LESSONS);   /* the boss maker's two; the Power view and its makers */
const lessonTool = (id) => { const A = LESSONS[id] || {}, t = toolOf(A.tool || id); return { id: t.id, name: A.name || t.name, help: A.help || t.help }; };
const lessonStart = (id) => pracAsk(() => lessonGo(id));
function lessonGo(id) {
  const A = LESSONS[id], B = G.builder; if (!A) return;
  if (B && !B.b.temp) { builderCommit(); saveBuild(B.b); lessonFrom = { b: B.b, view: { cam: B.cam, camY: B.camY } }; }
  if (lessonFrom) lessonFrom.id = id;
  const w = A.w || 44, g = new Uint8Array(w * ROWS), F = (x0, y0, x1, y1, v) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y * w + x] = v; }, t = lessonTool(id), lk = lessonFrom ? lessonFrom.b : null;
  F(0, 11, w - 1, 14, 1); if (A.lay) A.lay(F);
  const b = { name: 'Practice level: ' + t.name, theme: lk ? lk.theme : 0, w: w, h: ROWS, g: gridPack(g), candles: [], foes: [], gifts: {}, start: [6, 10], goal: A.goal || [36, 10], folder: 'work', temp: true, lesson: id,
    look: lk ? Object.assign({}, lk.look) : { bg: 0, ground: 0, song: 'stage', time: 'own' }, e: 2, x: { c: [], t: [], mv: {}, look: lk && lk.x ? Object.assign({}, lk.x.look) : {} } };
  Object.assign(b, typeof A.things === 'function' ? A.things() : A.things || {});
  if (A.extra) A.extra(b);
  if (A.boss) { b.x.boss = BO.norm(A.boss); BO.firstTab(); } if (A.room) b.x.t.push(['boss', A.room[0], 2, A.room[1], 9]);
  LESSON_STEPS = A.steps.concat([{ say: A.last || 'You made it! Press <b>▶ Play</b> and try it.', in: A.lastIn, hl: '#bPlay', done: () => false }]);
  const keepTour = G.progress.bTour; G.progress.bTour = 1; editBuild(b); G.progress.bTour = keepTour; RL.forget();
  const N = G.builder; N.tool = t.id; N.tour = { step: 0, n: 0, lesson: id }; N.steep = false;
  if (!el.toast.classList.contains('menutoast')) el.toast.hidden = true;
  builderToolbar(); N.cam = (A.cam || 8) * T; N.camY = 1e9; bClampCam(); if (A.begin) A.begin(); builderCommit(); prac = { b: b, start: pracSig(b), done: '' };
}
function lessonEnd(done) {   /* pressing ▶ Play, or Skip */
  const B = G.builder, id = B.tour.lesson; B.tour = null;
  if (done) { if (prac && !prac.done) pracMark(); G.progress.bLearn = G.progress.bLearn || {}; G.progress.bLearn[id] = 1; save(); return; }
  lessonBack();
}
function lessonBack() {
  const F = lessonFrom; lessonFrom = null; bPanelClose();
  if (F) { editBuild(F.b, F.view); if (F.id) { G.builder.tool = lessonTool(F.id).id; builderToolbar(); } } else builderMenu();
}
function lessonWon(b) {
  const id = b.lesson, t = lessonTool(id); if (LESSONS[id].power && lessonFrom) G.progress.bPower = 1;
  const more = id === 'boss' && !(G.progress.bLearn || {}).robot;
  showScreen('<p class="eyebrow">Builder lesson</p><h1 class="title"><span class="t1">You did it!</span><span class="t2">' + escAttr(t.name) + ': learned</span></h1><p class="lede mid">' + escAttr(t.help) + '</p>' +
    '<div class="btnrow"><button class="btn go" id="lsBack" type="button">' + (lessonFrom ? 'Back to my level' : 'My levels') + '</button>' + (more ? '<button class="btn" id="lsNext" type="button">🎓 Next: Can I beat it?</button>' : '') + '<button class="btn" id="lsKeep" type="button">Keep this little level</button></div>');
  $('#lsBack').addEventListener('click', () => { SFX.click(); G.builder = null; pracAsk(() => { const F = lessonFrom; lessonFrom = null; if (F) { editBuild(F.b, F.view); G.builder.tool = t.id; builderToolbar(); } else builderMenu(); }); });
  if (more) $('#lsNext').addEventListener('click', () => { SFX.click(); G.builder = null; lessonStart('robot'); });
  $('#lsKeep').addEventListener('click', () => {
    SFX.click(); if (isFull()) { pracHold(b); return; }
    pracKeep(b); lessonFrom = null; bFolder = 'work'; editBuild(b); toast('Kept as <b>' + escAttr(b.name) + '</b>!', 1800);
  });
}

(function css() {
  const s = document.createElement('style');
  s.textContent = '.barrows{display:flex;gap:3px}.barrows button{pointer-events:auto}.btools .blow{margin-top:auto}.btools .blow + .bbot{margin-top:0}.stage canvas.xico,.stage canvas[data-foeico]{position:static;inset:auto;touch-action:auto;flex:none}.stage .bhint canvas.xico{width:22px;height:22px;vertical-align:middle}.xico{width:20px;height:20px;image-rendering:pixelated;border-radius:4px;vertical-align:middle}.stage .bpanel h3 canvas.xico{width:32px;height:32px}' +
    '.btool.bmorebtn{width:auto;padding:0 9px;font:700 13px/1 inherit;font-family:inherit;color:var(--gold)}' +
    '.xfoe{padding:0 3px;min-height:30px}.stage .xfoe canvas[data-foeico]{width:32px;height:28px;image-rendering:pixelated;display:block}' +
    '.bpanel.xmore{background:#11132b;left:6px;right:6px;top:6px;bottom:6px;width:auto;max-height:none;overflow:hidden;gap:4px}' +
    /* sideways the level he builds is as big as the screen allows, like when he plays (💾 goes back to the list, and the menu); held upright the shelf of pieces takes the whole screen */
    'html.sideways .app:has(.stage.buildmode:not([hidden])) .hud{display:none}html.sideways .app:has(.stage.buildmode:not([hidden])) .stage.buildmode{height:var(--sth);width:auto;max-width:none;margin:0 auto}' +
    /* a tablet held sideways is squarer than the picture (the bottom fifth of the screen was empty): there the picture is as high as the screen, and shows more sky or ground */
    '@media (orientation:landscape) and (max-aspect-ratio:8/5) and (min-height:501px){html.sideways .app:has(.stage.buildmode:not([hidden])) .stage.buildmode{height:calc(var(--vh) - 12px);width:100%;aspect-ratio:auto}}' +
    '@media (orientation:portrait) and (min-width:701px){html .app:has(.stage.buildmode:not([hidden])) .stage.buildmode{flex:1 1 0;height:auto;width:100%;max-width:none;aspect-ratio:auto}html .app:has(.stage.buildmode:not([hidden])) .rotatehint{display:none!important}}' +
    '@media (orientation:portrait) and (max-width:700px){.bpanel.xmore{position:fixed;z-index:60;top:max(8px,env(safe-area-inset-top,0px));bottom:max(8px,env(safe-area-inset-bottom,0px));left:8px;right:8px}}' +
    /* THE BUTTONS (2026-12-25: on a phone they were 27 to 34 px wide). --bb: how high they are; they share out the whole width of the screen, also what is left beside the picture */
    '.stage.buildmode{--bb:42px}.btools{gap:4px}.btools .brow{gap:4px}.btools .btool{width:auto;min-width:46px;height:var(--bb);font-size:22px}.btools .bopt,.btools select,.btools .bweigh,.btools .bmode{min-height:var(--bb);min-width:var(--bb);font-size:13px;margin:0}.btools .bhint{font-size:12px}.btools .bhint canvas.xico{display:inline-block}.btools .bmorebtn{width:auto}.btools .xfoe{padding:0 4px}.bbr{display:none}' +
    '@media (max-width:1040px){.btools .bbot .bl{display:none}.btools .bbot .bs{display:inline;font-size:11px;margin-left:2px}}' +
    'html.sideways .stage.buildmode .btools{left:calc((var(--sth) * 1.8 - 100vw + var(--padL) + var(--padR)) / 2 - 3px);right:calc((var(--sth) * 1.8 - 100vw + var(--padL) + var(--padR)) / 2 - 3px);padding:3px 0}html.sideways .stage.buildmode .btools:not(.teach) .brow:first-child,html.sideways .stage.buildmode .btools:not(.teach) .bbot{background:rgba(11,13,32,.8);border-radius:10px;box-shadow:0 0 0 3px rgba(11,13,32,.8)}html.sideways .stage.buildmode .bpanel.xmore{left:calc((var(--sth) * 1.8 - 100vw + var(--padL) + var(--padR)) / 2 - 6px);right:calc((var(--sth) * 1.8 - 100vw + var(--padL) + var(--padR)) / 2 - 6px);top:0;bottom:0}' +
    '@media (max-height:500px) and (orientation:landscape){.stage.buildmode{--bb:clamp(36px,10.4vh,44px)}.btools{gap:3px}.btools .btool{flex:1 1 0;min-width:0}.btools .bmorebtn{padding:0;font-size:16px;line-height:1}.btools .bmorebtn span{display:block;font-size:11px}.btools .pwtab{flex:1 1 0}.btools .bbot{flex-wrap:nowrap}.btools .bbot .bopt{flex:1 1 var(--bb);max-width:76px;padding:2px 4px}.btools .bbot .bgap{flex:1 1 0}.btools .bbot #bPlay{flex-grow:1.6;font-size:17px}.btools .bmode i{padding:0 9px}}' +
    '@media (max-height:500px) and (max-width:720px) and (orientation:landscape){.bwl{display:none}.btools .bweigh{padding:2px 5px}.btools .bmode{font-size:12px}.btools .bmode i{padding:0 6px}}' +
    /* held upright they stand above and under the picture and cover nothing; the picture gets all the height that is left */
    '@media (orientation:portrait) and (max-width:700px){html .app:has(.stage.buildmode:not([hidden])) .rotatehint{display:none!important}html .app:has(.stage.buildmode:not([hidden])) .hud{flex-wrap:nowrap;padding-top:2px;padding-bottom:2px}html .app:has(.stage.buildmode:not([hidden])) .hud-l{flex:1 1 0;min-width:0}html .app:has(.stage.buildmode:not([hidden])) .hud-r{flex:0 0 auto;width:auto;margin-left:auto}html .app:has(.stage.buildmode:not([hidden])) .lvl{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.stage.buildmode[class]{--bb:clamp(40px,5.7vh,50px);display:flex;flex-direction:column;gap:5px;flex:1 1 0;width:100%;height:auto;max-width:none;min-height:0;margin:0;padding:0;border:0;aspect-ratio:auto;background:none;box-shadow:none}.stage.buildmode canvas#cv{position:relative;order:1;flex:1 1 0;height:0;min-height:0;box-shadow:0 -3px 0 var(--edge),0 3px 0 var(--edge);margin:3px 0}' +
    '.stage.buildmode .btools:not([hidden]){display:contents}:where(.stage.buildmode) .bpanel{top:calc(var(--bb) * 3 + 22px)}.btools .barrows{margin-left:auto}.stage.buildmode .btools .brow{position:relative;z-index:6;gap:4px;padding:0 6px}.stage.buildmode .btools .btool{flex:1 1 12%;min-width:0;font-size:24px}.stage.buildmode .btools .bmorebtn{padding:0;font-size:18px;line-height:1}.btools .bmorebtn span{display:block;font-size:12px}' +
    '.stage.buildmode .btools .pwtab{flex:1 1 0;min-width:0;padding:2px 1px;font-size:12px}' +
    '.stage.buildmode .btools .bopts{height:var(--bb);row-gap:12px;align-content:flex-start;z-index:7}.stage.buildmode .btools .btalk{height:0;top:6px;z-index:7;align-items:center;align-content:flex-start}.stage.buildmode .btools .btalk .btour{max-width:none;flex:1 1 0;font-size:14px}.btools.flat .bv{display:none}.stage.buildmode .btools .bopts .bhint:not(:first-child){order:9}.stage.buildmode .btools .bopts .bfw{display:none}.btools.flat .bopts:has(.bfw){flex-wrap:nowrap}.stage.buildmode .btools.flat .bopts:has(.bfw) .bopt{flex:0 1 var(--bb);min-width:38px;padding:0 2px}' +
    '.stage.buildmode .btools .bbot{order:2}.stage.buildmode .btools .bbot .bopt{flex:1 1 12%;padding:2px 3px;font-size:14px}.stage.buildmode .btools .bbot .bgap{display:none}.bbr{display:block;flex:0 0 100%;height:0}.btools .bbot .bmode{flex:0 0 auto}.btools .bbot .bweigh{flex:0 1 auto;padding:2px 5px}.bwl{display:none}.btools .bbot #bPlay{flex-grow:2;font-size:18px}.stage.buildmode .btools .blow{order:2;min-height:62px}}' +
    '@media (orientation:portrait) and (max-width:700px) and (max-height:760px){html .app:has(.stage.buildmode:not([hidden])) .hud{display:none}}' +
    '.xhead{display:flex;justify-content:space-between;gap:6px;flex:none}.xtabs{display:flex;gap:4px;flex-wrap:wrap}' +
    '.xbody{overflow:auto;flex:1 1 auto;min-height:0;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:2px}.xbody h4{margin:8px 0 4px;font-size:13px;color:var(--gold)}.xbody h4:first-child{margin-top:0}' +
    '.plpic{display:block;width:100%;height:0;padding-top:56.25%;background-color:#2b2d5a;border-radius:5px;image-rendering:auto}.bpanel .plcard{padding:4px 4px 6px}.bpanel .plcard b{font-size:11px;line-height:1.15}.plgrid{grid-template-columns:repeat(auto-fill,minmax(104px,1fr))}.pltwo{display:flex;gap:8px;margin:6px 0}.plbig{flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:4px;padding:5px;background:#1c1f42;border:2px solid var(--panel2);border-radius:8px;color:var(--text);font:inherit;text-align:left;cursor:pointer}.plbig small{display:block;font-size:11px;color:var(--dim)}.plbig span{min-width:0}.plbig b{display:block;font-size:12px;line-height:1.2;overflow-wrap:anywhere}@media (max-height:420px){.plbig{flex-direction:row;align-items:center}.plbig .plpic{flex:0 0 50px;width:50px;padding-top:29px}.plbig b{font-size:10px}}@media (orientation:portrait) and (max-width:700px){.bpanel.lookp{position:fixed;z-index:60;left:8px;right:8px;top:auto;bottom:max(8px,env(safe-area-inset-bottom,0px));width:auto;max-height:none}}.blstyle .bopt{flex:1;min-height:40px}' +
    '.xgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:6px}' +
    '.xcard{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:76px;padding:5px 3px;background:#1c1f42;border:2px solid var(--panel2);border-radius:8px;color:var(--text);font:inherit;font-size:12px;line-height:1.15;cursor:pointer;text-align:center;touch-action:pan-y}' +
    '.stage .xcard canvas.xico{width:40px;height:40px}.stage .xcard canvas[data-foeico]{width:60px;height:52px;image-rendering:pixelated}.xcard small{font-size:11px;color:var(--dim)}.xcard.on{border-color:var(--gold);background:#2b2d5a}' +
    '.xcard.locked .xico{filter:saturate(.5) brightness(.8)}.xcard.locked b{color:var(--dim)}.xq,.xgift{font-size:26px;line-height:40px;color:var(--dim)}' +
    '.xlock{position:absolute;right:5px;top:5px;font:16px/1 sans-serif}.xlock .ep{display:block;width:20px;height:20px;margin:0}.xrow .xlock{top:50%;margin-top:-10px;right:10px}.xbody.paged{overflow:hidden;flex:1 1 0}.xsay.over{position:absolute;left:14px;right:14px;z-index:4;margin:0;pointer-events:none}.xend{display:block;flex:0 0 100%;grid-column:1/-1}.xpgs{display:flex;align-items:center;gap:6px;flex:none}.xpgs[hidden]{display:none}.nb{white-space:nowrap}.xpgn{min-width:3em;text-align:center}' +
    '.xsay{display:none;background:#2b2d5a;border-radius:6px;padding:5px 8px;font-size:13px;flex:none}.bpanel .xsay.show{display:block}' +
    '.xrow{position:relative;display:flex;align-items:center;gap:10px;width:100%;text-align:left;margin:0 0 5px;padding:8px 10px;min-height:48px;background:#1c1f42;border:2px solid var(--panel2);border-radius:8px;color:var(--text);font:inherit;cursor:pointer}.xrow b,.xrow small{display:block}.xrow small{font-size:12px;color:var(--dim);line-height:1.25}.xrow.locked .xsw{opacity:.35}' +
    '.xsw{flex:none;width:38px;height:22px;border-radius:11px;background:#3a3d66;position:relative}.xsw::after{content:"";position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:#fff}.xsw.on{background:var(--mint)}.xsw.on::after{left:19px}' +
    /* on a phone the folders are low, one line of words each, and "New level" above a list is one row: the first page is for what is IN the folder */
    '.screen .bnewt{margin:0;gap:8px}.screen .bnewt>b{min-width:0}.screen .bnewt+.buildgrid{margin-top:0}' +
    '@media (max-height:500px) and (min-width:560px),(max-width:640px) and (orientation:portrait) and (max-height:700px){.screen .scrhead h1.title .bsub{display:none}}@media (max-height:500px) and (min-width:560px),(max-width:640px) and (orientation:portrait){.screen .bktabs.bfolders{display:flex;flex-wrap:wrap;gap:6px}.screen .bfolders .bktab{flex:1 1 auto;min-height:40px;padding:2px 6px 5px}.screen .bfolders .bktab b{font-size:clamp(12.5px,1.78vw,15px);white-space:nowrap}.screen .bnewt .btn{min-height:42px}}' +
    '@media (max-width:640px) and (orientation:portrait){.screen .bfolders .bktab{padding:2px 4px 5px}.screen .bfolders .bktab b{font-size:clamp(12px,3.3vw,14px)}.screen .bnewt{gap:6px}.screen .bnewt>b{min-width:100%}.screen .bnewt[class] .btn{flex:1 1 auto;padding:4px 6px 7px;font-size:14px}}' +
    /* every button on a card or in a maker is at least 40 px, for a thumb (2026-12-25: the paint colors were 26 high, Done and the tabs 30); on a phone the paint
       colors take the room that is left */
    '.stage .bpanel :is(.bopt,.rword,.rchip,select,input.rtxt,.mkname input,.mline input){min-height:40px;min-width:40px}.stage .bpanel .mkcol{width:40px;height:40px}.stage .bpanel .mkcol,.stage .bpanel .mchip{min-height:40px}.stage .bpanel .bopt::after{inset:-3px}.stage .bpanel :is(.mrow>b,.mnumb){line-height:40px}.stage .bpanel .mkitem{min-width:42px;min-height:40px}' +
    '.stage .bpanel .mchips{gap:5px}.stage .bpanel .pxink{flex:0 1 160px;grid-auto-rows:minmax(40px,1fr);min-height:85px}.stage .bpanel .pxink .mkcol{width:100%;height:100%}' +
    /* a practice level says so; the question before he leaves it; a button that asks once more */
    '.btag{position:absolute;left:8px;z-index:7;padding:4px 10px 5px;background:#5a2a86;border:2px solid #d9b8ff;border-radius:7px;color:#fff;font-size:13px;font-weight:700;line-height:1.1;pointer-events:none;white-space:nowrap}.filming .btag{display:none}' +
    '.bask{position:fixed;inset:0;z-index:95;display:flex;align-items:center;justify-content:center;width:auto;max-width:none;margin:0;padding:10px;border:0;background:rgba(5,6,15,.78)}.baskin{position:relative;width:min(400px,100%);display:flex;flex-direction:column;gap:12px;padding:16px 18px 18px;background:#1b1e46;border:4px solid var(--gold);text-align:center;color:var(--text)}.baskin h2{margin:0 42px;font-size:21px;line-height:1.2;color:var(--gold)}.baskin p{margin:0;font-size:16px;line-height:1.35}.bask .baskin .btn{min-height:54px;margin:0;font-size:18px}.bask .baskin .baskx{position:absolute;right:8px;top:8px;width:44px;min-height:44px;padding:0;font-size:17px}' +
    'html .btn.sure[class],html .bopt.sure[class]{--c:#b3152b;background:#b3152b;border-color:#ffb9c2;color:#fff;font-weight:700}' +
    '.screen .bfull span{font-size:15px;line-height:1.25;flex:1 1 200px}.screen .bheld b{flex:1 1 150px}.bcard.last{border-color:var(--gold)}.btalk .bopt::after{inset:0}' +
    '@media (orientation:portrait) and (max-width:700px){html .stage:has(#bBackBtn:not([hidden])) .toast{margin-top:calc(var(--storyh,0px) + 36px)}}' +   /* (it lay over "Back to building") */
    '.bwon{color:var(--gold)}.bhard{color:#ff9a7a}.heavyask{max-width:420px;margin:auto;text-align:center}.bcard .nw{display:none}@media (max-height:500px) and (min-width:480px),(max-width:640px) and (orientation:portrait){.bcard .nw{display:inline}.bcard .wd{display:none}.screen .buildgrid{grid-template-columns:repeat(auto-fill,minmax(min(100%,350px),1fr));gap:6px}.bcard{display:grid;grid-template-columns:112px 1fr;gap:3px 8px;padding:6px;align-content:start}.bcard canvas{grid-row:1/3}.bcard .bcardbtns{grid-column:1/-1;gap:3px}.bcard .bcardbtns .btn{padding-left:4px;padding-right:4px;white-space:nowrap;margin:0}}@media (max-width:640px) and (orientation:portrait){.bcard .bcardbtns{flex-wrap:nowrap}.bcard .bcardbtns .btn{flex:1 1 auto;padding:2px 0 4px;font-size:12.5px}.bcard>.tiny{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}@media (max-height:350px) and (min-width:560px){.bcard>.tiny{display:none}.bcard canvas{grid-row:1}}' +
    '@keyframes xno{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}.xcard.no,.xrow.no{animation:xno .16s 2}' +
    '@media (max-height:420px){.xcard{min-height:64px}.xgrid{grid-template-columns:repeat(auto-fill,minmax(78px,1fr))}}@media (prefers-reduced-motion:reduce){.xcard.no,.xrow.no{animation:none}}';
  document.head.appendChild(s);
})();

return { picSize, shut, boss: BO, makers: MK, rules: RL, worlds: WD, party: PT, films: FM, keep: KP, bossArena: BO.arena, bind: bindBuilder, builderMenu, editBuild, updateBuilder, drawBuilder, lessonWon, lessonStart, guide, LESSONS, lessonSteps: () => LESSON_STEPS, makersShut: (as) => { bookMake(as); const l = Object.keys(MAKER_AT).filter((k) => !xOpen(k)); bookMake(); return l; }, builderToolbar, bClampCam, newBuild, copyStage };
};
