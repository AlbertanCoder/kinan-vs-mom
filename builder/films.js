/* ============================================================
   KINAN VS MOM: THE HOW-TO FILMS (2026-12-25; docs/BUILDER.md)
   A film is the real Builder working by itself: a hand taps and drags, words say what it does and why. Nothing is recorded, so a film
   needs no download, works with no internet, and always shows the Builder as it is now. Every lesson (LESSONS) is a film too: its steps
   already say where to tap. The films build in a throw-away level, stage or track; nothing of his is opened or saved.
   ============================================================ */
'use strict';
window.KV_FILMS = function (G, X) {
const { $, $$, AudioSys, escAttr, save, SFX, T, toast } = G;
const cv = $('#cv'), still = matchMedia('(prefers-reduced-motion: reduce)');
/* the pages of the list: [title, films]. A film that is no lesson has its steps in OWN */
const SHELF = [
  ['👣 Start', ['first', 'point', 'flag']],
  ['🏃 Move', ['ladder', 'hill', 'mover', 'pipe', 'door', 'water', 'vine', 'rope', 'bars', 'ring', 'belt', 'draft', 'skate']],
  ['🧱 Blocks', ['crate', 'crack', 'board', 'iceblock', 'ice', 'lava']],
  ['🛠 Make', ['boss', 'robot', 'foemaker', 'powmaker', 'paint', 'place']],
  ['📜 Rules', ['rules', 'goal', 'story']],
  ['🏁 Party', ['track', 'stage']],
  ['🗺️ Worlds', ['world', 'keep']]
];
/* act: tap a button, cells of the level [x0, y0, x1, y1], a square of a stage, a bit of a road, a loop drawn by hand, or type */
const OWN = {
  first: { name: 'Your first level', help: 'Bricks, a candle, an enemy and a flag: that is a level!', open: () => X.blank(), steps: [
    { say: 'This is an empty level. Let\'s fill it! Tap <b>🧱 Bricks</b>.', tap: '[data-tool="brick"]' }, { say: '<b>Drag</b> across the sky. A row of bricks!', cells: [8, 7, 13, 7] },
    { say: 'Now a <b>candle</b>. Kinan collects those.', tap: '[data-tool="candle"]' }, { say: 'Put it above the bricks, so he has to jump for it.', cells: [11, 5, 11, 5] },
    { say: 'An <b>enemy</b> makes it exciting.', tap: '[data-tool="foe"]' }, { say: 'Tap the ground and there it is.', cells: [15, 10, 15, 10] },
    { say: 'Every level needs a <b>🚩 finish flag</b>.', tap: '[data-tool="goal"]' }, { say: 'Touching the flag is how you win.', cells: [21, 10, 21, 10] }, { say: 'Done something wrong? <b>↩ Undo</b> takes it back. Always.', look: '#bUndo' }, { say: 'Then press <b>▶ Play</b>. That is a whole level!', look: '#bPlay' }], mine: () => X.practice() },
  track: { name: 'A race track', help: 'Draw a loop, add hills, ramps and boosts, pick a look, and race on it.', open: () => X.party('t'), steps: [
    { say: 'Draw a loop with <b>one finger</b>. It does not have to be neat!', loop: 1 }, { say: 'The Builder makes a real road out of it. Now a <b>⛰️ Hill</b>.', tap: '[data-tool="up"]' }, { say: 'Tap the road. Up it goes!', road: 0.45 }, { say: 'Tap it again: <b>bigger</b>. And again: <b>huge</b>.', road: 0.45, times: 2 },
    { say: 'A <b>🚧 Ramp</b> makes everybody fly.', tap: '[data-tool="ramp"]' }, { say: 'Put it on a straight bit.', road: 0.75 }, { say: 'And a <b>⏩ Boost</b> right after it.', tap: '[data-tool="boost"]' }, { say: 'Whoosh!', road: 0.86 },
    { say: 'Now the <b>🎨 Look</b>.', tap: '#kpLook' }, { say: 'Tap <b>Road</b>...', tap: '[data-page="road"]' }, { say: '...and pick the <b>rainbow</b>!', tap: '[data-look="7"]' }, { say: 'Go <b>Back</b>...', tap: '#kpLooksX' }, { say: '...and under <b>Style</b> you choose paper 3D or the original look.', tap: '[data-page="style"]' }, { say: 'Then press <b>▶ Race!</b>', look: '#kpGo' }], mine: () => X.menu('party') },
  world: { name: 'Your own world', help: 'Put your levels on a map, with a castle at the end.', open: () => X.world(), steps: [
    { say: 'This is an empty map. Your levels go on it. Press <b>+ Level</b>.', tap: '#kwAdd' }, { say: 'Pick <b>one of your levels</b>.', tap: '[data-use]' }, { say: 'There it is! <b>Drag it</b> to where you want it.', node: [0, 0.24, 0.62] }, { say: 'One more.', tap: '#kwAdd' }, { say: 'It gets the next number. You play them <b>in order</b>.', tap: '[data-use]' },
    { say: 'Now a <b>🏰 Castle</b>. It opens when every level is beaten.', tap: '#kwCastle' }, { say: 'It needs a level with a <b>boss</b> in it.', tap: '[data-use]' }, { say: 'What does your world look like? Tap until you like it.', tap: '#kwLook', times: 2 }, { say: '<b>❓ Secret</b> hides a level. You only find it with every candle.', look: '#kwSecret' },
    { say: '<b>📤 Share</b> sends the whole world, as a code or a picture. Beat every level first!', look: '#kwShare' }, { say: 'And <b>▶ Play</b> it!', look: '#kwPlay' }], mine: () => X.menu('worlds') },
  keep: { name: 'Keep your things', help: 'Everything you made in one file, for safety or for another device.', open: () => X.keep(), steps: [
    { say: 'Everything you make lives on <b>this device</b>. What if it breaks?', look: '.kkbox' }, { say: '<b>💾 Save a file</b> puts all of it in one file. Put it somewhere safe.', look: '#kkFile' }, { say: 'Or copy it as a <b>code</b>, and send it to yourself.', look: '#kkCopy' }, { say: 'On another device, open this same page and <b>choose the file</b>.', look: '#kkPick' }, { say: 'Or <b>paste the code</b> here. Your things are only added. Nothing goes away!', look: '#kkPaste' }, { say: 'A red number on 💾 says: something new is not in a file yet.', look: '#kkBack' }], mine: () => X.keep() },
  stage: { name: 'A brawl stage', help: 'Drag shelves, put down springs, pick a place, and fight on it.', open: () => X.party('a'), steps: [
    { say: 'This is a stage for Family Brawl. <b>Drag</b> to make a shelf.', at: [5, 3, 9, 3] }, { say: 'See? The other side comes by itself.', look: '#kpCv' }, { say: 'One more, high up in the middle.', at: [11, 6, 15, 6] },
    { say: 'Now a <b>🔴 Spring</b>.', tap: '[data-tool="spring"]' }, { say: 'Put it on the floor. Boing!', at: [7, 1, 7, 1] }, { say: 'How wide is the floor? That is under <b>More</b>.', tap: '#kpMenu' }, { say: 'A wider floor is easier. A <b>smaller</b> one is wilder.', tap: '#kpLess' }, { say: '<b>🪞 Both sides</b> is here too. Switch it off, and you build each side yourself.', look: '#kpTwin' }, { say: 'Go <b>Back</b>...', tap: '#kpLooksX' }, { say: '...and press <b>🎨 Look</b>.', tap: '#kpLook' }, { say: 'Press <b>🎲 Surprise</b>, until you love it.', tap: '#kpDice', times: 2 }, { say: 'Then press <b>▶ Fight!</b>', look: '#kpGo' }], mine: () => X.menu('party') }
};
const nameOf = (id) => (OWN[id] ? OWN[id].name : X.tool(id).name), helpOf = (id) => (OWN[id] ? OWN[id].help : X.tool(id).help);
const all = () => SHELF.flatMap((s) => s[1]).filter((id) => OWN[id] || X.LESSONS[id]);
const seen = () => G.progress.bFilm || {}, open = (id) => !!OWN[id] || X.open(id);

/* ============================================================ THE LIST */
let shelf = 0;   /* which shelf is open: a film opens its own */
function listHtml() {
  const learned = G.progress.bLearn || {}, n = all().filter((id) => seen()[id]).length, S = SHELF[shelf], has = (id) => OWN[id] || X.LESSONS[id];
  return '<div class="fmtabs">' + SHELF.map((s, i) => '<button type="button" class="btn small' + (i === shelf ? ' go' : '') + '" data-shelf="' + i + '" aria-pressed="' + (i === shelf) + '">' + s[0] + '</button>').join('') + '<span class="tiny">' + n + ' of ' + all().length + '<i> watched</i></span></div><div class="fmgrid">' + S[1].filter(has).map((id) => {
    const ok = open(id); return '<article class="fmcard' + (ok ? '' : ' fmshut') + '"><b>' + (seen()[id] ? '✅ ' : '') + escAttr(nameOf(id)) + '</b><small>' + escAttr(ok ? helpOf(id) : X.hint(id) || 'Play the story to open this.') + '</small><span class="fmbtns">' +
      (ok ? '<button type="button" class="btn small go" data-film="' + id + '">🎬 Watch</button><button type="button" class="btn small" data-filmtry="' + id + '">✋ Try it' + (learned[id] ? ' ★' : '') + '</button>' : '🔒') + '</span></article>'; }).join('') + '</div>';
}
function listBind(root) {
  $$('[data-shelf]', root).forEach((x) => x.addEventListener('click', () => { SFX.click(); shelf = Number(x.dataset.shelf); X.menu('learn'); const f = $('[data-shelf="' + shelf + '"]'); if (f) f.focus({ preventScroll: true }); }));
  $$('[data-film]', root).forEach((x) => x.addEventListener('click', () => { AudioSys.init(); SFX.click(); watch(x.dataset.film); }));
  $$('[data-filmtry]', root).forEach((x) => x.addEventListener('click', () => { AudioSys.init(); SFX.click(); tryIt(x.dataset.filmtry); }));
}
const tryIt = (id) => { if (OWN[id]) OWN[id].mine(); else X.lesson(id); };

/* ============================================================ THE PLAYER */
let run = null;   /* the film that is on: { id, box, hand, paused, skip, gone } */
const now = () => performance.now();
/* wait, but not while it is paused; stops at once when the film is over */
function wait(R, ms) { return new Promise((ok, no) => { let left = ms, last = now(); const f = () => { if (R.gone) { no(R); return; } const t = now(); if (!R.paused) left -= (t - last) * R.speed; last = t; if (R.skip || left <= 0) { ok(); return; } setTimeout(f, 30); }; f(); }); }
const until = async (R, f, ms) => { let n = 0; while (!f() && n < ms) { await wait(R, 60); n += 60; if (R.skip) R.skip = false; } return !!f(); };
function ptr(on, type, x, y) { on.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 77, pointerType: 'touch', isPrimary: true, button: 0, buttons: type === 'pointerup' ? 0 : 1, clientX: x, clientY: y })); }
/* where a square of the level is on the screen */
function cell(x, y) { const B = G.builder, r = cv.getBoundingClientRect(); return [r.left + ((x + 0.5) * T - B.cam) * B.zoom / cv.width * r.width, r.top + ((y + 0.5) * T - B.camY) * B.zoom / cv.height * r.height]; }
const mid = (n) => { const r = n.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
function show(R, p, quick) {
  const w = innerWidth, h = innerHeight, x = Math.max(4, Math.min(w - 8, p[0])), y = Math.max(4, Math.min(h - 8, p[1])); R.at = p; R.hand.style.transition = quick || still.matches ? 'none' : 'transform ' + 0.55 / R.speed + 's cubic-bezier(.3,.1,.2,1)'; R.hand.style.transform = 'translate(' + x + 'px,' + y + 'px)';
}
const side = (R, y) => { R.box.classList.toggle('fmtop', y > innerHeight * 0.5); };   /* the words never lie over what the hand does */
const press = (R, on) => R.hand.classList.toggle('fmdown', on);
async function go(R, p) { side(R, p[1]); show(R, p); await wait(R, 620); }
async function tap(R, node) { if (node.scrollIntoView) node.scrollIntoView({ block: 'nearest', inline: 'nearest' }); await wait(R, 60); await go(R, mid(node)); press(R, true); await wait(R, 170); press(R, false); node.click(); await wait(R, 420); }
async function draw(R, on, pts, ms) {
  await go(R, pts[0]); press(R, true); ptr(on, 'pointerdown', ...pts[0]); await wait(R, 160);
  const n = Math.max(2, Math.round(ms / 32)); if (pts.length > 1) for (let i = 1; i <= n; i++) { const f = i / n * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(f)), t = f - k, p = [pts[k][0] + (pts[k + 1][0] - pts[k][0]) * t, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * t]; show(R, p, true); ptr(on, 'pointermove', ...p); await wait(R, 32); }
  ptr(on, 'pointerup', ...pts[pts.length - 1]); press(R, false); await wait(R, 380);
}
const did = (S) => { try { return !!S.done(); } catch (e) { return false; } };   /* (while the robot fights there is no editor to ask) */
/* do one step the way a finger would. A film that is no lesson: did it really happen? (the button is there; what he draws is there) */
async function real(R, S) { const drawn = !(S.tap || S.look), was = drawn && X.made(), n = drawn ? null : $(S.tap || S.look), ok = drawn || !!n && n.offsetWidth > 0; await act(R, S); return drawn ? X.made() !== was : ok; }
async function act(R, S) {
  if (S.tap || S.look) { const n = $(S.tap || S.look); if (!n) return; if (S.look) { await go(R, mid(n)); n.classList.add('fmsee'); await wait(R, 900); n.classList.remove('fmsee'); return; } for (let i = 0; i < (S.times || 1); i++) { const m = $(S.tap); if (m) await tap(R, m); } return; }
  if (S.cells) { const c = S.cells, a = cell(c[0], c[1]), b = cell(c[2], c[3]); await draw(R, cv, a[0] === b[0] && a[1] === b[1] ? [a] : [a, b], 900); return; }
  const kp = $('#kpCv'), r = kp && kp.getBoundingClientRect();
  if (S.at) { const s = r.width / 27, p = (x, u) => [r.left + (x + 0.5) * s, r.top + (10 - u + 0.5) * s], a = p(S.at[0], S.at[1]), b = p(S.at[2], S.at[3]); await draw(R, $('#kpMap'), a[0] === b[0] && a[1] === b[1] ? [a] : [a, b], 800); return; }
  if (S.loop) { const w = Math.min(r.width * 0.42, r.height * 0.85), h = Math.min(r.height * 0.4, w), L = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * 6.2832; L.push([r.left + r.width / 2 + Math.cos(t) * w * (1 + 0.1 * Math.sin(3 * t)), r.top + r.height / 2 + Math.sin(t) * h * (1 - 0.2 * Math.cos(2 * t))]); } await draw(R, $('#kpMap'), L, 2400); return; }
  if (S.node) { const n = $$('.kwnode')[S.node[0]], m = $('#kwMap').getBoundingClientRect(); if (n) await draw(R, n, [mid(n), [m.left + m.width * S.node[1], m.top + m.height * S.node[2]]], 900); return; }
  if (S.road != null) for (let i = 0; i < (S.times || 1); i++) { const q = X.road(S.road), z = $('#kpCv').getBoundingClientRect(); if (q) await draw(R, $('#kpMap'), [[z.left + q[0], z.top + q[1]]], 60); }
}
/* a step of a lesson: what it marks is what the hand does */
async function lessonAct(R, S) {
  if (S.cells) { const pad = $('#pxPad'); for (const c of S.cells) { const r = pad.getBoundingClientRect(), p = (x, y) => [r.left + (x + 0.5) / 16 * r.width, r.top + (y + 0.5) / 16 * r.height]; await draw(R, pad, [p(c[0], c[1]), p(c[0] + c[2] - 1, c[1]), p(c[0] + c[2] - 1, c[1] + c[3] - 1), p(c[0], c[1] + c[3] - 1)], 500); if (did(S)) return; } return; }
  if (S.mark) { const m = S.mark, d = S.drag; if (d && S.paint && m[3] > m[1] && m[2] > m[0] && d[1] !== d[3]) { await act(R, { cells: d }); if (!did(S)) for (let y = m[1]; y <= m[3]; y++) await act(R, { cells: [m[0], y, m[2], y] }); return; } if (d) { await act(R, { cells: d }); return; } const x = Math.floor((m[0] + m[2]) / 2), y = m[3]; await act(R, { cells: [x, y, x, y] }); return; }
  if (S.in) for (let i = 0; i < 9 && !did(S); i++) {
    if (!G.builder) { await until(R, () => !!G.builder, 240000); await wait(R, 700); if (did(S)) return; }   /* the robot is trying it */
    const n = $('#bPanel #vFix') || $('#bPanel .hl') || (S.in('') || []).map((q) => $(q, $('#bPanel'))).filter(Boolean)[0]; if (!n) { await wait(R, 300); continue; }
    if (n.tagName === 'INPUT' || n.tagName === 'TEXTAREA') { await go(R, mid(n)); const say = 'Who took my cake?!'; for (let k = 1; k <= say.length; k++) { n.value = say.slice(0, k); n.dispatchEvent(new Event('input', { bubbles: true })); await wait(R, 45); } n.dispatchEvent(new Event('change', { bubbles: true })); return; }
    await tap(R, n); if (!did(S)) await until(R, () => did(S) || ($('#bPanel .hl') && $('#bPanel .hl') !== n), 1500);
  } else if (S.hl) { const n = $(S.hl); if (n) await tap(R, n); }
}
const words = (h) => String(h).replace(/<[^>]+>/g, '').split(/\s+/).length;
function say(R, html, i, n) { R.txt.innerHTML = html; R.bar.style.width = Math.round((i + 1) / n * 100) + '%'; }
async function play(R) {
  const O = OWN[R.id]; await wait(R, 500);
  if (O) for (let i = 0; i < O.steps.length; i++) { const S = O.steps[i]; say(R, S.say, i, O.steps.length); const n = S.tap || S.look ? $(S.tap || S.look) : null; if (n) side(R, mid(n)[1]); R.skip = false; await wait(R, 700 + words(S.say) * 190); R.skip = false; R.done.push(await real(R, S)); await wait(R, 500); }
  else {
    const L = X.LESSONS[R.id].steps.slice(), n = L.length + 1;
    for (let i = 0; i < L.length; i++) { const S = L[i]; if (S.mark) side(R, cell(S.mark[0], S.mark[3])[1]); say(R, S.say, i, n); R.skip = false; await wait(R, 700 + words(S.say) * 190); R.skip = false; for (let k = 0; k < 3 && !did(S); k++) { await lessonAct(R, S); await until(R, () => did(S), S.in || S.hl ? 2500 : 700); } R.done.push(did(S)); await wait(R, 700); }
    const A = X.LESSONS[R.id]; say(R, A.tip || 'That is all!', n - 1, n); await wait(R, 2600);
  }
  ended(R);
}
function watch(id) {
  stop(); if (!OWN[id] && !X.LESSONS[id]) return; const at = SHELF.findIndex((s) => s[1].includes(id)); if (at >= 0) shelf = at; if (OWN[id]) OWN[id].open(); else X.lesson(id);
  const box = document.createElement('div'); box.className = 'fmbox'; box.id = 'fmBox'; box.innerHTML = '<div class="fmcap" role="status" aria-live="polite"><div class="fmtxt"><small>🎬 ' + escAttr(nameOf(id)) + '</small><p id="fmTxt"></p></div><div class="fmctl"><button type="button" class="btn small" id="fmPause" aria-label="Pause">❚❚</button><button type="button" class="btn small" id="fmSkip" aria-label="Go on">▶▶</button><button type="button" class="btn small" id="fmStop" aria-label="Stop the film">✕</button></div><i class="fmbar"><i id="fmBar"></i></i></div><div class="fmhand" aria-hidden="true"><i></i><b><svg viewBox="0 0 16 17" width="48" height="51" shape-rendering="crispEdges"><path fill="#120a24" d="M4 0h2v1h-2zM3 1h1v1h-1zM6 1h1v1h-1zM3 2h1v1h-1zM6 2h1v1h-1zM3 3h1v1h-1zM6 3h1v1h-1zM3 4h1v1h-1zM6 4h3v1h-3zM3 5h1v1h-1zM6 5h1v1h-1zM9 5h3v1h-3zM3 6h1v1h-1zM6 6h1v1h-1zM9 6h1v1h-1zM12 6h2v1h-2zM1 7h3v1h-3zM6 7h1v1h-1zM9 7h1v1h-1zM12 7h1v1h-1zM14 7h1v1h-1zM0 8h1v1h-1zM3 8h1v1h-1zM12 8h1v1h-1zM14 8h1v1h-1zM0 9h1v1h-1zM14 9h1v1h-1zM1 10h1v1h-1zM14 10h1v1h-1zM2 11h1v1h-1zM14 11h1v1h-1zM2 12h1v1h-1zM13 12h1v1h-1zM3 13h1v1h-1zM13 13h1v1h-1zM3 14h1v1h-1zM14 14h1v1h-1zM3 15h1v1h-1zM14 15h1v1h-1zM4 16h10v1h-10z"/><path fill="#fff" d="M4 1h2v1h-2zM4 2h2v1h-2zM4 3h2v1h-2zM4 4h2v1h-2zM4 5h2v1h-2zM7 5h2v1h-2zM4 6h2v1h-2zM7 6h2v1h-2zM10 6h2v1h-2zM4 7h2v1h-2zM7 7h2v1h-2zM10 7h2v1h-2zM13 7h1v1h-1zM1 8h2v1h-2zM4 8h8v1h-8zM13 8h1v1h-1zM1 9h13v1h-13zM2 10h12v1h-12zM3 11h11v1h-11zM3 12h10v1h-10zM4 13h9v1h-9z"/><path fill="#e8364b" d="M4 14h10v1h-10zM4 15h10v1h-10z"/></svg></b></div>';
  document.body.appendChild(box); document.body.classList.add('filming');
  const R = run = { id: id, box: box, hand: $('.fmhand', box), txt: $('#fmTxt', box), bar: $('#fmBar', box), paused: false, skip: false, gone: false, speed: watch.speed || 1, done: [] };
  show(R, [innerWidth / 2, innerHeight * 0.6], true); $('#fmPause', box).addEventListener('click', () => { R.paused = !R.paused; $('#fmPause', box).textContent = R.paused ? '▶' : '❚❚'; }); $('#fmSkip', box).addEventListener('click', () => { R.skip = true; R.paused = false; $('#fmPause', box).textContent = '❚❚'; }); $('#fmStop', box).addEventListener('click', () => { SFX.click(); stop(); X.menu('learn'); });
  R.over = play(R).catch((e) => { if (e !== R) { stop(); toast('This film got stuck. Press ✋ Try it instead.', 2400); X.menu('learn'); if (window.console) console.warn('film', id, e); } });
}
function stop() { const R = run; if (!R) return; run = null; R.gone = true; R.box.remove(); document.body.classList.remove('filming'); X.after(); }
function ended(R) {
  (G.progress.bFilm = G.progress.bFilm || {})[R.id] = 1; save(); const id = R.id, L = all().filter(open), nx = L[(L.indexOf(id) + 1) % L.length]; last = { id: id, done: R.done }; SFX.win(); R.hand.remove();
  const e = document.createElement('div'); e.className = 'fmend'; e.innerHTML = '<div><h2>That is how!</h2><p>' + escAttr(helpOf(id)) + '</p><button type="button" class="btn go" id="fmMine">✋ Now I try it</button><button type="button" class="btn" id="fmNext">🎬 Next: ' + escAttr(nameOf(nx)) + '</button><button type="button" class="btn ghost" id="fmAll">All the films</button></div>'; R.box.classList.add('fmover'); R.box.appendChild(e);
  const on = (s, f) => $(s, e).addEventListener('click', () => { SFX.click(); stop(); f(); }); on('#fmMine', () => { X.menu('learn'); tryIt(id); }); on('#fmNext', () => watch(nx)); on('#fmAll', () => X.menu('learn'));
}
let last = null;
(function css() {
  const s = document.createElement('style');
  s.textContent = '.fmbox{position:fixed;inset:0;z-index:9000;touch-action:none}.fmcap{position:absolute;left:50%;transform:translateX(-50%);bottom:max(10px,env(safe-area-inset-bottom,0px));width:min(560px,94vw);box-sizing:border-box;display:flex;gap:8px;align-items:center;background:#fff8ec;color:#1b1220;border-radius:14px;padding:8px 10px 12px 14px;box-shadow:0 6px 0 rgba(27,18,32,.45);overflow:hidden}.fmtop .fmcap{bottom:auto;top:max(10px,env(safe-area-inset-top,0px))}' +
    '.fmtxt{flex:1 1 auto;min-width:0}.fmtxt small{font-size:12px;color:#7a5a86;font-weight:700}.fmtxt p{margin:2px 0 0;font-size:17px;line-height:1.3}.fmctl{display:flex;gap:4px;flex:none}.fmcap .btn{min-width:40px;min-height:40px;padding:0 6px}.fmbar{position:absolute;left:0;right:0;bottom:0;height:5px;background:#eadfcf}.fmbar i{display:block;height:100%;width:0;background:#e8364b;transition:width .4s}' +
    '.fmhand{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;will-change:transform}.fmhand b{position:absolute;left:-15px;top:-2px;line-height:0;filter:drop-shadow(0 4px 0 rgba(18,10,36,.45));transition:transform .12s;transform-origin:40% 0}.fmhand i{position:absolute;left:-22px;top:-22px;width:44px;height:44px;box-sizing:border-box;border-radius:50%;border:4px solid #f6c445;opacity:0;transform:scale(.4);transition:transform .2s,opacity .2s}.fmdown b{transform:scale(.86)}.fmdown i{opacity:1;transform:scale(1)}.fmsee{outline:4px solid #f6c445;outline-offset:2px}.filming #bTourMsg{visibility:hidden}' +
    '.fmover .fmcap{display:none}.fmend{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(17,19,43,.72);padding:12px}.fmend>div{background:#fff8ec;color:#1b1220;border-radius:18px;padding:16px 20px;max-width:430px;text-align:center;display:flex;flex-direction:column;gap:8px;box-shadow:0 8px 0 rgba(27,18,32,.5);max-height:94vh;overflow:auto}.fmend h2{margin:0;font-size:26px}.fmend p{margin:0 0 6px;font-size:15px;line-height:1.35}.fmend .btn{color:#fff}.fmend .btn.go,.fmend .btn.ghost{color:#1b1220}' +
    '.fmtabs{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}.fmtabs .tiny{margin-left:auto;white-space:nowrap}.fmtabs i{font-style:normal}.fmgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;text-align:left}.fmcard{background:var(--panel);border:2px solid var(--panel2);border-radius:12px;padding:8px 10px;display:flex;flex-direction:column;gap:4px}.fmcard small{font-size:13px;line-height:1.3;color:var(--dim);flex:1 1 auto}.fmbtns{display:flex;gap:6px}.fmshut{opacity:.62}.filming #kpTip,.filming .kwtip{display:none!important}.filming .kkbox .btn:disabled{opacity:1;filter:none}.fmctl .btn{color:#fff;font-size:16px}' +
    /* a phone: the films themselves are on the first page (they were on the second): the shelves in one row (two, upright), and a film is a low card with its buttons beside the words */
    '@media (max-height:500px) and (min-width:560px),(orientation:portrait) and (max-width:640px){.fmtabs{margin:0;gap:5px}.fmtabs .btn{flex:1 1 auto;margin:0;padding:2px 5px}.fmgrid{gap:6px}.fmcard{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1px 8px;align-content:center;align-items:center;padding:5px 7px 6px 10px}.fmcard b{align-self:end}.fmcard small{grid-column:1;align-self:start;font-size:12.5px;line-height:1.2}.fmbtns{grid-column:2;grid-row:1/3;gap:5px}.fmbtns .btn{margin:0;padding:2px 7px}}' +
    '@media (max-height:500px) and (min-width:560px){.fmtabs{flex-wrap:nowrap}.fmtabs .btn{white-space:nowrap;font-size:clamp(12px,1.62vw,14px)}.fmgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.fmcard:last-child:nth-child(odd){grid-column:1/-1}}@media (max-height:500px) and (min-width:560px){.fmcard small{font-size:12px}.fmcard{padding:4px 6px 5px 9px}.fmbtns .btn{font-size:13px;padding:2px 5px;min-height:38px}}@media (max-height:500px) and (min-width:560px) and (max-width:800px){.fmtabs i{display:none}.fmbtns{flex-direction:column}}@media (max-height:350px) and (min-width:560px){.fmbtns{flex-direction:row}.fmcard b{font-size:13px;white-space:nowrap}.fmcard small{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}}' +
    '@media (orientation:portrait) and (max-width:640px){.fmtabs .btn{font-size:13px}.fmtabs .tiny{flex:1 1 100%;text-align:right;line-height:1}.fmbtns{flex-direction:column}}@media (orientation:portrait) and (max-width:640px) and (max-height:600px){.fmtabs .tiny{display:none}}' +
    '@media (max-height:420px){.fmtxt p{font-size:15px}.fmcap{padding:5px 8px 9px 12px}}';
  document.head.appendChild(s);
})();
return { listHtml, listBind, watch, stop, count: () => all().length, all, speed: (v) => { watch.speed = v; if (run) run.speed = v; }, state: () => ({ id: run && run.id, done: run ? run.done : last && last.done, last: last && last.id, end: !!$('.fmend') }) };
};
