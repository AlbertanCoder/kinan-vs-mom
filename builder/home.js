/* ============================================================
   KINAN VS MOM: THE FRONT DOOR OF THE WORLD BUILDER (2026-12-29; docs/BUILDER.md)
   Shad: "What if you wanted to just make your own Family Brawl? How do you do that? Or your own racing game? It doesn't feel like you can."
   So: one page with three big pictures (a level, a race, a brawl), what he made last under them, and for each of the three a page that starts
   with pictures too. A race and a brawl begin as something that works already: one tap, and he can drive or fight on it, then change it.
   Also here: the small pictures on the Builder's buttons, painted like the ones in the game's menu (UI_ART in index.html).
   ============================================================ */
'use strict';
window.KV_BHOME = function (G, X) {
const { $, $$, AudioSys, el, escAttr, SFX, scrHead, uiImg, uiPic, UI_ART, gamePics } = G;

/* ============================================================ THE SMALL PICTURES: [colour, x, y, w, h] on 16 x 16 */
const steps = (c, n, f) => Array.from({ length: n }, (_, i) => [c].concat(f(i)));
Object.assign(UI_ART, {
  bground: [['#a8703c', 1, 4, 14, 11], ['#5fae4a', 1, 2, 14, 4], ['#8fd06a', 1, 2, 14, 1], ['#5fae4a', 3, 6, 2, 1], ['#5fae4a', 9, 6, 3, 1], ['#8a5628', 4, 9, 3, 2], ['#8a5628', 10, 11, 3, 2]],
  bbrick: [['#7a2f24', 1, 2, 14, 12], ['#d0674a', 1, 2, 8, 3], ['#d0674a', 10, 2, 5, 3], ['#d0674a', 1, 6, 3, 3], ['#d0674a', 5, 6, 10, 3], ['#d0674a', 1, 10, 8, 4], ['#d0674a', 10, 10, 5, 4], ['#ee9270', 1, 2, 8, 1], ['#ee9270', 10, 2, 5, 1], ['#ee9270', 5, 6, 10, 1]],
  bgift: [['#f6c445', 2, 4, 12, 11], ['#ffe58a', 2, 4, 12, 1], ['#e8364b', 7, 4, 2, 11], ['#e8364b', 2, 8, 12, 2], ['#e8364b', 4, 1, 3, 3], ['#e8364b', 9, 1, 3, 3], ['#ff8a9a', 4, 1, 3, 1], ['#ff8a9a', 9, 1, 3, 1]],
  bshelf: [['#7a4f28', 3, 9, 2, 5], ['#7a4f28', 11, 9, 2, 5], ['#b97c43', 1, 5, 14, 4], ['#e0ac6c', 1, 5, 14, 1]],
  bfoe: [['#5b2a9a', 3, 1, 2, 3], ['#5b2a9a', 11, 1, 2, 3], ['#8b45d8', 2, 3, 12, 11], ['#b47cf0', 2, 3, 12, 1], ['#ffffff', 3, 5, 4, 4], ['#ffffff', 9, 5, 4, 4], ['#1b1220', 5, 6, 2, 3], ['#1b1220', 9, 6, 2, 3], ['#1b1220', 4, 11, 8, 2], ['#ffffff', 5, 11, 1, 1], ['#ffffff', 10, 11, 1, 1]],
  bstart: [['#33211a', 4, 1, 8, 5], ['#33211a', 3, 3, 10, 3], ['#dba077', 4, 5, 8, 4], ['#1b1220', 5, 6, 1, 2], ['#1b1220', 10, 6, 1, 2], ['#e8364b', 3, 9, 10, 4], ['#ffffff', 7, 9, 2, 4], ['#3f6fd0', 4, 13, 3, 2], ['#3f6fd0', 9, 13, 3, 2]],
  bgoal: [['#cfd6e4', 3, 1, 2, 14], ['#e8364b', 5, 2, 9, 7], ['#ff8a9a', 5, 2, 9, 1], ['#ffffff', 8, 4, 3, 3]],
  berase: [['#5b8ff0', 8, 4, 6, 8], ['#8fb6ff', 8, 4, 6, 1], ['#ffffff', 7, 4, 1, 8], ['#ff9ac4', 2, 4, 5, 8], ['#ffc4dd', 2, 4, 5, 1], ['#cfd6e4', 1, 13, 13, 1]],
  bmore: [['#f6c445', 6, 2, 4, 12], ['#f6c445', 2, 6, 12, 4], ['#fff3b0', 6, 2, 4, 1], ['#fff3b0', 2, 6, 4, 1]],
  bfill: [['#aeb6c2', 3, 2, 8, 1], ['#aeb6c2', 2, 3, 1, 3], ['#aeb6c2', 11, 3, 1, 3], ['#cfd6e4', 2, 6, 10, 8], ['#4aa3e8', 2, 6, 12, 2], ['#4aa3e8', 12, 8, 2, 5]],
  bhand: [['#f0c890', 4, 7, 9, 7], ['#f0c890', 4, 3, 2, 4], ['#f0c890', 7, 1, 2, 6], ['#f0c890', 10, 2, 2, 5], ['#f0c890', 2, 8, 2, 4], ['#d8a86a', 4, 13, 9, 1]],
  bundo: [...steps('#f4f1e8', 4, (i) => [1 + i, 6 - i, 1, 1 + 2 * i]), ['#f4f1e8', 5, 5, 7, 3], ['#f4f1e8', 12, 6, 2, 6], ['#f4f1e8', 6, 11, 7, 3]],
  bredo: [...steps('#f4f1e8', 4, (i) => [14 - i, 6 - i, 1, 1 + 2 * i]), ['#f4f1e8', 4, 5, 7, 3], ['#f4f1e8', 2, 6, 2, 6], ['#f4f1e8', 3, 11, 7, 3]],
  bout: [['#cfd6e4', 2, 1, 8, 10], ['#cfd6e4', 1, 2, 10, 8], ['#6fc8ff', 3, 3, 6, 6], ['#1b1220', 3, 5, 6, 2], ['#a8703c', 10, 10, 2, 2], ['#a8703c', 12, 12, 3, 3]],
  bin: [['#cfd6e4', 2, 1, 8, 10], ['#cfd6e4', 1, 2, 10, 8], ['#6fc8ff', 3, 3, 6, 6], ['#1b1220', 3, 5, 6, 2], ['#1b1220', 5, 3, 2, 6], ['#a8703c', 10, 10, 2, 2], ['#a8703c', 12, 12, 3, 3]],
  blook: [['#e8c08a', 3, 2, 10, 12], ['#e8c08a', 1, 4, 14, 8], ['#e8364b', 3, 5, 3, 3], ['#f6c445', 7, 3, 3, 3], ['#44c55a', 11, 5, 3, 3], ['#4aa3e8', 4, 10, 3, 2], ['#1b1220', 9, 9, 3, 3]],
  bopts: [['#cfd6e4', 1, 3, 14, 2], ['#cfd6e4', 1, 7, 14, 2], ['#cfd6e4', 1, 11, 14, 2], ['#f6c445', 3, 2, 3, 4], ['#f6c445', 10, 6, 3, 4], ['#f6c445', 5, 10, 3, 4]],
  bpin: [['#e8364b', 4, 1, 8, 6], ['#e8364b', 5, 7, 6, 2], ['#e8364b', 6, 9, 4, 2], ['#e8364b', 7, 11, 2, 4], ['#ffffff', 6, 3, 4, 3]],
  bpen: [...steps('#f6c445', 8, (i) => [10 - i, 3 + i, 3, 2]), ['#ff9ac4', 11, 1, 3, 3], ['#f0c890', 2, 11, 2, 2], ['#1b1220', 1, 13, 2, 2]],
  bhill: [...steps('#7d6aa0', 6, (i) => [7 - i, 3 + i * 2, 2 + i * 2, 2]), ['#ffffff', 7, 3, 2, 2], ['#ffffff', 6, 5, 4, 1]],
  bramp: [...steps('#f6c445', 7, (i) => [1 + i * 2, 12 - i, 2, 2 + i]), ['#1b1220', 3, 12, 2, 2], ['#1b1220', 7, 10, 2, 4], ['#1b1220', 11, 8, 2, 6], ['#8a93a8', 1, 14, 14, 1]],
  bboost: [['#ff7a2c', 1, 2, 14, 12], ...steps('#fff3b0', 3, (i) => [3 + i, 4 + i, 2, 2]), ...steps('#fff3b0', 3, (i) => [3 + i, 10 - i, 2, 2]), ...steps('#fff3b0', 3, (i) => [8 + i, 4 + i, 2, 2]), ...steps('#fff3b0', 3, (i) => [8 + i, 10 - i, 2, 2])],
  bice: [['#8fdcff', 2, 3, 12, 11], ['#d8f4ff', 2, 3, 12, 2], ['#d8f4ff', 4, 7, 2, 4], ['#5ab4e8', 12, 5, 2, 9]],
  bline: [['#ffffff', 2, 2, 12, 12], ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ['#1b1220', 2 + (i % 4) * 3, 2 + (i >> 2) * 6 + (i % 2) * 3, 3, 3])],
  btwin: [['#6fc8ff', 1, 4, 5, 9], ['#d8f4ff', 1, 4, 5, 1], ['#f4f1e8', 7, 1, 2, 14], ['#6fc8ff', 10, 4, 5, 9], ['#d8f4ff', 10, 4, 5, 1]],
  bwider: [['#f4f1e8', 4, 7, 8, 2], ...steps('#f4f1e8', 4, (i) => [1 + i, 7 - i, 1, 2 + 2 * i]), ...steps('#f4f1e8', 4, (i) => [14 - i, 7 - i, 1, 2 + 2 * i])],
  bless: [...steps('#f4f1e8', 4, (i) => [3 + i, 4 + i, 1, 8 - 2 * i]), ['#f4f1e8', 1, 7, 3, 2], ...steps('#f4f1e8', 4, (i) => [12 - i, 4 + i, 1, 8 - 2 * i]), ['#f4f1e8', 12, 7, 3, 2]],
  broad: [['#5fae4a', 1, 1, 14, 14], ['#6b7080', 4, 1, 8, 14], ['#fff3b0', 7, 2, 2, 3], ['#fff3b0', 7, 7, 2, 3], ['#fff3b0', 7, 12, 2, 2]],
  bmail: [['#f4f1e8', 1, 3, 14, 10], ['#aeb6c2', 1, 3, 2, 2], ['#aeb6c2', 3, 5, 2, 2], ['#aeb6c2', 5, 7, 6, 2], ['#aeb6c2', 11, 5, 2, 2], ['#aeb6c2', 13, 3, 2, 2]],
  bdice: [['#ffffff', 2, 2, 12, 12], ['#e8364b', 4, 4, 2, 2], ['#e8364b', 10, 4, 2, 2], ['#e8364b', 7, 7, 2, 2], ['#e8364b', 4, 10, 2, 2], ['#e8364b', 10, 10, 2, 2]],
  bsize: [['#f6c445', 1, 5, 14, 6], ['#ffe58a', 1, 5, 14, 1], ['#1b1220', 3, 5, 1, 3], ['#1b1220', 6, 5, 1, 4], ['#1b1220', 9, 5, 1, 3], ['#1b1220', 12, 5, 1, 4]],
  bweight: [['#8a93a8', 6, 1, 4, 3], ['#5a6278', 3, 4, 10, 10], ['#8a93a8', 3, 4, 10, 1], ['#f4f1e8', 6, 8, 4, 3]]
});
const ico = (n) => '<img class="uipic bico" alt="" width="36" height="36" src="' + uiPic(n) + '">';

/* ============================================================ READY-MADE: a race and a brawl that work at once */
const ring = (n, f) => Array.from({ length: n }, (_, i) => f(i / n * Math.PI * 2));
const ROADS = [
  { name: 'Speedy loop', say: 'Wide and fast', w: 2, f: (a) => [Math.cos(a) * 1.5, Math.sin(a) * (0.92 + 0.12 * Math.cos(a))], ramp: [0.32], boost: [0.12, 0.62], up: [] },
  { name: 'Roller coaster', say: 'Hills and jumps', w: 1, rc: 3, f: (a) => { const r = 1 + 0.3 * Math.sin(a * 3 + 0.5); return [Math.cos(a) * r * 1.35, Math.sin(a) * r]; }, ramp: [0.28, 0.7], boost: [0.5], up: [[0.16, 3], [0.42, 2], [0.84, 3]] },
  { name: 'Figure eight', say: 'It crosses itself!', w: 1, rc: 7, f: (a) => [Math.cos(a) * 1.5, Math.sin(a * 2) * 0.95], ramp: [0.44], boost: [0.06, 0.6], up: [] }
];
const bar7 = (x0, x1, u) => { const o = []; for (let x = x0; x <= x1; x++) o.push([x, u, 7]); return o; }, two = (l) => l.concat(l.map((q) => [26 - q[0], q[1], q[2]]));
const STAGES = [
  { name: 'Three shelves', say: 'A classic', f: [4, 22], t: two(bar7(6, 9, 3)).concat(bar7(11, 15, 6)) },
  { name: 'Bouncy castle', say: 'Springs and walls', f: [3, 23], t: two([[4, 1, 2], [4, 2, 2], [5, 1, 2], [8, 1, 6]].concat(bar7(7, 9, 5))).concat(bar7(12, 14, 3)) },
  { name: 'Tiny island', say: 'Do not fall off!', f: [9, 17], t: two(bar7(4, 6, 2)).concat(bar7(12, 14, 4)) }
];

/* ============================================================ THE FRONT DOOR */
const KIND = { work: ['build', 'A level', 'Your own Kinan vs. Mom', 'mom'], race: ['kart', 'A race', 'Your own Family Kart track', 'kart'], brawl: ['brawl', 'A brawl', 'Your own Family Brawl stage', 'brawl'] };
let tok = 0;
/* the moving pictures of the opening screen, on these pages too */
function pics() {
  const my = ++tok, still = matchMedia('(prefers-reduced-motion:reduce)').matches, first = $('.gtpic', el.screen);
  const tick = (t) => { if (my !== tok || !first || !first.isConnected) return; gamePics(t, still); if (still) return; requestAnimationFrame(tick); }; tick(performance.now());
}
const tile = (id, pic, col, name, say, more) => '<button class="gtile g-' + col + ' ' + (more || '') + '" type="button" ' + id + '>' + pic + '<span class="gtx"><b>' + name + '</b><small>' + say + '</small></span></button>';
function mineHtml() {
  const L = X.mine().slice(0, 4); if (!L.length) return '<div class="bhnew">' + ico('film') + '<span><b>First time?</b> Watch how a level is made.<i> It takes a minute.</i></span><button class="btn go" type="button" id="bhFilm">▶ Watch</button></div>';
  return '<div class="bhmine"><h2>Keep building</h2><div class="bhrow">' + L.map((q, i) => '<button type="button" class="bhcard k-' + q.kind + '" data-mine="' + i + '"><canvas width="180" height="80" data-bhpic="' + i + '" aria-hidden="true"></canvas><span><b>' + escAttr(q.name) + '</b><small>' + q.word + '</small></span></button>').join('') + '</div></div>';
}
function html() {
  return scrHead('bBack', 'What do you want to make?', X.keep()) + '<div class="bhome"><div class="gpick bhpick" role="group" aria-label="What do you want to make?">' +
    ['work', 'race', 'brawl'].map((k) => tile('data-folder="' + k + '"', '<canvas class="gtpic" data-game="' + KIND[k][0] + '" aria-hidden="true"></canvas>', KIND[k][3], KIND[k][1], KIND[k][2])).join('') + '</div>' + mineHtml() +
    '<div class="bhfoot"><button class="btn" type="button" data-folder="worlds">' + ico('map') + '<span>My worlds</span></button><button class="btn" type="button" data-folder="learn">' + ico('film') + '<span>How-to films</span></button><button class="btn" type="button" id="bhCode">' + ico('bmail') + '<span>Enter a code</span></button></div></div>';
}
function bind(root) {
  const L = X.mine().slice(0, 4), on = (s, f) => $$(s, root).forEach((x) => x.addEventListener('click', () => { AudioSys.init(); SFX.click(); f(x); }));
  $$('[data-bhpic]', root).forEach((c) => L[c.dataset.bhpic].pic(c)); on('[data-mine]', (x) => L[x.dataset.mine].open()); on('#bhFilm', () => X.film('first')); on('#bhCode', () => X.code()); pics();
}

/* ============================================================ "MAKE A RACE", "MAKE A BRAWL", "MAKE A LEVEL": how to begin, in pictures */
/* a stage as a drawing: where the shelves are is what he picks it for (a photo of three stages in the same place all looked the same) */
function plan(c, q) {
  const x = c.getContext('2d'), s = c.width / 27, v = Math.min(s * 2, (c.height - 34) / 7.5), y = (u) => c.height - 16 - u * v, box = (col, top, a, b, w, h) => { x.fillStyle = '#1b1220'; x.fillRect(a - 2, b - 2, w + 4, h + 4); x.fillStyle = col; x.fillRect(a, b, w, h); x.fillStyle = top; x.fillRect(a, b, w, 3); };
  x.fillStyle = '#3f2a78'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = 'rgba(200,180,255,.13)'; for (let i = 0; i < 27; i += 3) x.fillRect(i * s, 0, 2, c.height); for (let i = 0; i < c.height; i += 28) x.fillRect(0, i, c.width, 2);
  box('#5fae4a', '#a5e07f', q.f[0] * s, y(0), (q.f[1] - q.f[0] + 1) * s, 14);
  for (const t of q.t) if (t[2] !== 7) box(t[2] === 2 ? '#d0674a' : '#ffd23f', t[2] === 2 ? '#ee9270' : '#fff3b0', t[0] * s + 1, y(t[1]) + (t[2] === 2 ? 1 : 4), s - 2, t[2] === 2 ? s : s - 4);
  const L = q.t.filter((t) => t[2] === 7).sort((a, b) => a[1] - b[1] || a[0] - b[0]); for (let i = 0; i < L.length;) { let j = i; while (j + 1 < L.length && L[j + 1][1] === L[i][1] && L[j + 1][0] - L[j][0] <= 1) j++; box('#e0a050', '#ffd99a', L[i][0] * s, y(L[i][1]), (L[j][0] - L[i][0] + 1) * s, 8); i = j + 1; }
}
const START = { work: 'Make a level', race: 'Make a race', brawl: 'Make a brawl' };
function begin(k, full, some) {
  const cl = some ? ' some' : '';
  if (full) return '<p class="lede mid bempty bfull">' + full + '</p>';
  if (k === 'work') return '<div class="gpick bstart' + cl + '">' + tile('data-new="medium"', '<canvas class="gtpic" data-game="build" aria-hidden="true"></canvas>', 'mom', 'New level', 'Build it from nothing') + tile('id="bCopyOpen"', '<canvas class="gtpic" data-game="mom" aria-hidden="true"></canvas>', 'build', 'Change a stage', 'Start with one from the story') + tile('id="bTourGo"', '<span class="bspic teach">' + ico('bbrick') + ico('candle') + ico('bfoe') + ico('bgoal') + '</span>', 'kart', 'Show me how', 'We build one together') + '</div>';
  const t = k === 'race', L = t ? ROADS : STAGES;
  return '<div class="gpick bstart four' + cl + '">' + tile('id="' + (t ? 'kpTrack' : 'kpStage') + '"', '<span class="bspic draw">' + ico(t ? 'bpen' : 'bshelf') + '</span>', 'mom', t ? 'Draw it' : 'Empty stage', t ? 'With your finger' : 'Build your own') +
    L.map((q, i) => tile('data-ready="' + i + '"', '<canvas class="bsready" width="300" height="140" data-rpic="' + i + '" aria-hidden="true"></canvas>', t ? 'kart' : 'brawl', q.name, q.say)).join('') + '</div>';
}

(function css() {
  const s = document.createElement('style');
  /* the front page is ONE page on a phone: its heading never grows. (The ◀ Page ▶ buttons push the heading into two lines, that takes the room the page needed, and so the second page stayed: Safari, 844x390) */
  s.textContent = '@media (orientation:landscape) and (max-height:500px){.screen:has(.bhome)>.scrhead{height:50px;min-height:0;box-sizing:border-box;grid-template-columns:auto minmax(0,1fr) auto!important;padding-right:0!important;overflow:hidden}.screen:has(.bhome)>.scrhead h1.title{white-space:nowrap;justify-self:center}}@media (orientation:landscape) and (max-height:350px){.screen:has(.bhome)>.scrhead h1.title .t2{font-size:17px;letter-spacing:0;padding:4px 8px 5px}}';
  document.head.appendChild(s); css2();
})();
function css2() {
  const s = document.createElement('style');
  s.textContent = '.gpick.bhpick,.gpick.bstart{padding-top:3px}.uipic.bico{image-rendering:pixelated;width:36px;height:36px;flex:none}.scrhead .kkbtn{display:inline-flex;align-items:center;gap:7px}.scrhead .kkbtn .uipic{width:24px;height:24px}' +
    '.bhome{display:flex;flex-direction:column;gap:14px;flex:1 1 auto;min-height:0}.gpick.bhpick{grid-template-columns:repeat(3,minmax(0,1fr));--gh:clamp(120px,36vh,420px)}.bhpick .gtile b{font-size:30px}.bhpick .gtile small{font-size:16px}' +
    '.bhmine h2{margin:0 0 6px;font:400 20px/1 var(--display);color:var(--gold);letter-spacing:.03em}.bhrow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.bhcard{display:flex;align-items:center;gap:8px;min-width:0;padding:6px;text-align:left;font:inherit;color:#fff;background:var(--sign);border:3px solid var(--signb);cursor:pointer;touch-action:manipulation}.bhcard:hover,.bhcard:focus-visible{border-color:var(--gold)}.bhcard canvas{width:96px;height:43px;flex:none;image-rendering:pixelated;background:#14162b}.bhcard span{min-width:0}.bhcard b{display:block;font:700 15px/1.15 var(--read);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bhcard small{font:600 13px/1.2 var(--read);color:#cfd2ee}' +
    '.bhnew{display:flex;align-items:center;gap:12px;padding:10px 14px;background:var(--sign);font:600 16px/1.25 var(--read)}.bhnew span{flex:1 1 auto}.bhnew i{font-style:normal}.bhnew b{color:var(--gold)}.bhnew .btn{margin:0}' +
    '.bhfoot{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.bhfoot .btn{display:flex;align-items:center;justify-content:center;gap:9px;margin:0;min-height:52px;padding:4px 8px 8px}.bhfoot .bico{width:28px;height:28px}' +
    '.gpick.bstart{grid-template-columns:repeat(3,minmax(0,1fr));--gh:clamp(120px,46vh,480px);flex:none}.gpick.bstart.some{--gh:clamp(80px,20vh,220px)!important}.gpick.bstart.four{grid-template-columns:repeat(4,minmax(0,1fr));--gh:clamp(120px,34vh,360px)}.bstart .gtile b{font-size:22px}.bspic{display:flex;align-items:center;justify-content:center;gap:10px;height:var(--gh);border-bottom:4px solid var(--ink);background:#1d3f7a linear-gradient(rgba(143,190,255,.22) 2px,transparent 2px) 0 0/20px 20px}.bspic .bico{width:clamp(28px,8vh,84px);height:auto}.bspic{min-width:0;overflow:hidden}.bspic.draw .bico{width:clamp(44px,17vh,168px)}.bspic.teach{flex-wrap:wrap;align-content:center;padding:0 16%}.bspic.teach .bico{width:auto;height:calc(var(--gh)*.3)}.bspic.teach{padding:0 calc(50% - var(--gh)*.42)}.bsready{display:block;width:100%;height:var(--gh);object-fit:cover;border-bottom:4px solid var(--ink);background:#14162b}' +
    '.bsub2{display:flex;align-items:center;gap:8px;margin:2px 0 0;flex-wrap:wrap}.bsub2 h2{margin:0 auto 0 0;font:400 20px/1 var(--display);color:var(--gold);letter-spacing:.03em}.bsub2 .btn{margin:0;min-height:44px}.bsub2 .btn.on{background:var(--gold);color:#241a05}' +
    '.bcopies{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}.bcopies button{display:block;min-width:0;padding:5px 5px 8px;font:700 14.5px/1.2 var(--read);color:#fff;text-align:left;background:var(--sign);border:3px solid var(--signb);cursor:pointer;touch-action:manipulation}.bcopies button:hover,.bcopies button:focus-visible{border-color:var(--gold)}.bcopies canvas{display:block;width:100%;height:auto;aspect-ratio:3/1;image-rendering:pixelated;margin-bottom:5px;background:#14162b}.bcopies small{display:block;color:#cfd2ee;font-weight:600}' +
    '@media (min-width:900px) and (min-height:600px){.bcopies.four{grid-template-columns:repeat(4,minmax(0,1fr))}.gpick.bstart:not(.some):not(.four){--gh:clamp(170px,30vh,400px)}.gpick.bstart.four:not(.some){grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;--gh:clamp(110px,calc((100vh - 376px) / 2),380px)}.bstart.four:not(.some) .bspic.draw .bico{width:auto;height:calc(var(--gh)*.72)}}' +
    '@media (orientation:landscape) and (max-height:500px),(max-width:640px) and (orientation:portrait){.bstart.some .gtile{display:grid;grid-template:auto/62px 1fr;align-items:center;text-align:left}.bstart.some .gtile>:first-child{width:62px;height:52px;border-bottom:0;border-right:3px solid var(--ink)}.bstart.some .gtile .gtx{padding:2px 5px 4px 8px}.bstart.some .gtile small{display:none!important}.bstart.some .bspic{gap:2px;flex-wrap:wrap;align-content:center;padding:0 6px}.bstart.some .bspic .bico{width:20px;height:20px}.bstart.some .bspic.draw{padding:0}.bstart.some .bspic.teach{padding:0 2px}.bstart.some .bspic.draw .bico{width:36px;height:36px}.bstart.some .gtile b{font-size:clamp(14px,2.4vw,18px)!important;line-height:1.05;white-space:normal}}' +
    '@media (max-width:900px){.bhrow{grid-template-columns:repeat(4,minmax(0,1fr))}.bhcard{flex-direction:column;align-items:stretch;gap:3px;padding:4px 5px}.bhcard canvas{width:100%;height:auto;aspect-ratio:180/64;object-fit:cover}}' +
    '@media (orientation:landscape) and (max-height:500px){.bhome{gap:6px}.scrhead .kkbtn{min-height:44px;padding:2px 9px 5px}.gpick.bhpick{--gh:clamp(44px,calc(100vh - 308px),170px)}.bhpick .gtile .gtx{padding:3px 4px 6px}.bhpick .gtile b{font-size:19px!important}.bhpick .gtile small{font-size:13px;display:block}.bhmine{display:flex;gap:8px;align-items:center}.bhmine h2{font-size:15px;line-height:1.1;width:66px;flex:none;margin:0}.bhrow{flex:1 1 auto;gap:7px}.bhcard{flex-direction:row;align-items:center;border-width:2px;padding:4px;min-height:44px}.bhcard canvas{width:52px;height:32px;aspect-ratio:auto;flex:none}.bhcard b{font-size:13.5px}.bhcard small{font-size:12px}.bhnew{padding:0 6px 0 12px;font-size:14px}.bhnew .btn{min-height:44px;padding:3px 14px 6px}.bhfoot{gap:7px}.bhfoot .btn{min-height:44px;font-size:15px;padding:2px 6px 5px}.bhfoot .bico{width:22px;height:22px}.gpick.bstart{--gh:clamp(60px,36vh,160px)}.gpick.bstart.some{--gh:52px!important;gap:7px}.bstart .gtile b{font-size:clamp(13.5px,2.3vw,18px)!important}.bstart .gtile small{font-size:12.5px;display:block}.bsub2 h2{font-size:17px}.bcopies{grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}.bcopies button{font-size:13px}}' +
    '@media (orientation:landscape) and (max-height:350px){.bhome{gap:4px}.gpick.bhpick{--gh:clamp(34px,calc(100vh - 284px),60px)}.bhpick .gtile small{display:none}.bhnew .bico{display:none}.bhnew{font-size:13px}.bhfoot .btn{min-height:40px;font-size:13.5px}.bhfoot .bico{width:18px;height:18px}.gpick.bstart{--gh:clamp(50px,30vh,110px)}.bstart.some .gtile{grid-template:auto/46px 1fr}.bstart.some .gtile>:first-child{width:46px}.bstart.some .gtile .gtx{padding-left:5px;padding-right:2px}.bstart.some .gtile b{font-size:12px!important;letter-spacing:0}}@media (orientation:landscape) and (max-height:500px) and (max-width:760px){.bhrow{grid-template-columns:repeat(3,minmax(0,1fr))}.bhcard:nth-child(n+4){display:none}}@media (max-width:640px) and (orientation:portrait){.bhome{gap:10px}.gpick.bhpick{grid-template-columns:minmax(0,1fr);gap:9px}.bhpick .gtile{grid-template:auto/42% 1fr;text-align:left;--gh:clamp(60px,calc((100vh - 440px) / 3),130px)}.bhpick .gtile .gtpic{height:100%;min-height:var(--gh);border-bottom:0;border-right:3px solid var(--ink)}.bhpick .gtile .gtx{padding:4px 10px 9px;align-self:center}.bhpick .gtile b{font-size:23px}.bhpick .gtile small{font-size:14px;line-height:1.15;display:block}.scrhead h1.title .t2{font-size:17px}.bhnew{font-size:14px;gap:8px;padding:4px 8px}.bhnew .btn{padding:4px 12px 8px;white-space:nowrap}.bhmine h2{font-size:16px;margin:0 0 4px}.bhcard{flex-direction:row;align-items:center}.bhcard canvas{width:46px;height:34px;aspect-ratio:auto;flex:none}.bhcard b{font-size:13.5px}.bhcard small{font-size:12px}.bhrow{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.bhcard:nth-child(n+3){display:none}.bhfoot{gap:7px}.bhfoot .btn{flex-direction:column;gap:2px;font-size:13.5px;line-height:1.05;padding:6px 3px 9px}.gpick.bstart,.gpick.bstart.four{grid-template-columns:repeat(2,minmax(0,1fr));--gh:clamp(62px,17vh,150px)}.gpick.bstart.some{--gh:54px!important;gap:7px}.bstart:not(.four) .gtile:first-child{grid-column:1/-1}.bstart .gtile b{font-size:18px}.bstart .gtile small{display:block}.bcopies{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width:640px) and (orientation:portrait) and (max-height:600px){.bhnew i{display:none}.bhcard small{display:none}.bhcard canvas{height:28px}.bhfoot .btn{min-height:44px}.scrhead h1.title .t2{font-size:15px;letter-spacing:0}.scrhead h1.title{padding-left:4px;padding-right:4px}.scrhead .kkbtn{padding:2px 7px 5px}.bhnew .btn{min-height:42px;font-size:14px}.bhome{gap:7px}.gpick.bhpick{gap:6px}.bhpick .gtile{--gh:42px}.bhpick .gtile small{display:none}.bhpick .gtile b{font-size:20px}.bhfoot .btn{min-height:44px;padding:4px 2px 7px;font-size:12px}.bhfoot .bico{width:20px;height:20px}.bstart .gtile b{font-size:clamp(13px,4.4vw,16px)}.bstart.some .gtile{grid-template:auto/50px 1fr}.bstart.some .gtile>:first-child{width:50px}.bhnew .bico{display:none}}';
  document.head.appendChild(s);
}

/* a line of a lesson or a film without the emoji in front of a button's name: the button has its own picture now */
const words = (h) => h.replace(/<b>[^\w\s<+▶'"(&]+\s+(?=\w)/gu, '<b>');

return { plan, words, html, bind, begin, pics, ico, START, ROADS, STAGES, ring };
};
