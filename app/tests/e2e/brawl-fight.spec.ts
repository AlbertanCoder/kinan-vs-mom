import { expect, test, type Browser, type Page } from '@playwright/test';

/* The fight itself (2026-12-25, the review: the computer stopped fighting for half a minute, one lost sight of oneself, the paper floor changed its colour while the camera
   moved, five fighters felt like one, a child won 2 of 12 on Easy, and UP with attack only jumped). Measured inside the page, one step of the fight at a time. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
const SAVE = JSON.stringify({ unlocked: 60, beaten: Array.from({ length: 60 }, (_, i) => i + 1), introSeen: true, portraitOk: true, toughSet: true, levelsBeaten: { '1-1': 1 } });
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
let errors: string[] = [];
test.setTimeout(240_000);
test.beforeEach(() => { errors = []; });
test.afterEach(() => { expect(errors).toEqual([]); });
async function open(page: Page, more = '&look=0', paper = false) {
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(([s, p]) => { localStorage.setItem('kinan-remaster-v1', s); if (p) { localStorage.setItem('kinan-paper-test', '1'); localStorage.setItem('kinan-fx', '{"pick":"medium"}'); } }, [SAVE, paper ? '1' : ''] as string[]); await page.goto(BASE + more);
  await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; });
  await page.evaluate(() => { const w = window as Any, k = w.__k11, N = { left: false, right: false, up: false, down: false, jump: false, atk: false, shield: false };
    w.S = () => k.smash.state(); w.F = (i: number) => w.S().fighters[i]; w.until = (t: string) => { for (let i = 0; i < 700 && w.S().state !== t; i++) k.step(1, {}); };
    w.go = (o: Any) => { k.freeze(true); k.smash.start(Object.assign({ speed: 'fast', level: 'medium' }, o)); k.smash.set({ itemsOn: false }); w.until('fight'); };
    /* two people face to face, so many steps apart; a(i) and b(i): what each of them presses in step i */
    w.duel = (a: string, b: string, gap: number) => { w.go({ arena: 5, players: [{ who: a }, { who: b }] }); const x = w.F(0).x; k.smash.tweak(0, { face: 1, vx: 0, inv: 0 }); k.smash.tweak(1, { x: x + gap, face: -1, vx: 0, inv: 0 }); k.step(6, {}); };
    w.run = (n: number, a: Any, b: Any, see: Any) => { for (let i = 0; i < n; i++) { k.smash.setInput(0, Object.assign({}, N, a(i))); k.smash.setInput(1, Object.assign({}, N, b ? b(i) : {})); k.step(1, {}); if (see) see(w.F(0), w.F(1), i); } }; });
}
const phone = async (browser: Browser, width: number, height: number) => (await browser.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true, serviceWorkers: 'block' })).newPage();

test('the computer never stops: against somebody who only stands there an attack comes every few seconds, on the ground and up on a shelf', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, out: Any[] = [];
    for (const [level, high] of [['easy', 0], ['medium', 0], ['medium', 1], ['hard', 0]] as [string, number][]) for (const [arena, who] of [[0, 'shad'], [2, 'chenoa'], [3, 'mom'], [7, 'dad'], [9, 'chenoa'], [12, 'shad']] as [number, string][]) {
      if (high && arena > 10) continue; w.go({ arena, level, players: [{ who: 'kinan' }, { who, cpu: true }] }); let spot: number[] | null = null;
      if (high) { for (let c = 7; c < 33; c++) { k.smash.tweak(0, { x: c * 16 + 3, y: 60, vx: 0, vy: 1, onGround: false, held: true, dmg: 0 }); for (let j = 0; j < 70 && !w.F(0).onGround; j++) k.step(1, {}); const f = w.F(0); if (f.onGround && f.y < 159 && (!spot || f.y < spot[1])) spot = [f.x, f.y]; } k.smash.tweak(1, { x: 250, y: 150 }); }
      let gap = 0, max = 0; for (let i = 0; i < 60 * (arena > 10 ? 25 : 40); i++) { k.smash.tweak(0, { stocks: 3 }); k.smash.tweak(1, { stocks: 3 }); if (spot && w.F(0).onGround && w.F(0).stun === 0 && Math.abs(w.F(0).x - spot[0]) > 20) k.smash.tweak(0, { x: spot[0], y: spot[1], vx: 0, vy: 0 });
        k.step(1, {}); const s = w.S(); if (s.state !== 'fight') break; const f = s.fighters[0], o = s.fighters[1], dx = Math.abs(o.x - f.x), dy = Math.abs(o.y - f.y);
        if (f.ko > 0 || o.ko > 0 || f.stun > 0 || o.move && dx < 46 && dy < 34 || o.charge > 0 && dx < 46 && dy < 30 || o.act && o.act !== 'rise' && dx < (o.act === 'vac' ? 140 : 62) && dy < 50 || s.shots.length && dx < 220) gap = 0;
        else if (s.sink && s.sink.wait <= 0 && f.y + 26 > s.sink.y - 32) continue;   /* (he stands still while his own shelf goes under: nobody jumps down to him there, the water does it. 45 fights measured: every wait over 7 seconds was this one) */
        else max = Math.max(max, ++gap); }
      out.push([level, high ? 'shelf' : 'ground', arena, who, Math.round(max / 6) / 10]); }
    return out; });
  /* (chance decides: of 500 fights measured one had a wait of 10.6 seconds, all the others were under 7) */
  const long = r.filter((q: Any) => q[4] > 8); expect(r.length).toBe(23); expect(long.length, 'fights with more than 8 seconds without an attack that could reach him: ' + JSON.stringify(long)).toBeLessThan(2); expect(Math.max(...r.map((q: Any) => q[4])), JSON.stringify(long)).toBeLessThan(14);
});

test('a line of the story that ends when a brawl has begun goes on to the next one (it asked the stage for a boss\'s words)', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(async () => { const w = window as Any, k = w.__k11; k.playLevel('xmas-1');
    for (let i = 0; i < 200 && !(k.storyInfo().cur && k.storyInfo().queue.length); i++) await new Promise((q) => setTimeout(q, 50));
    const was = k.storyInfo(); k.smash.start({ arena: 1, speed: 'fast', level: 'medium', players: [{ who: 'kinan' }, { who: 'mom', cpu: true }] });
    k.storyNext(); return { talked: !!was.cur && was.queue.length > 0, left: k.storyInfo().queue.length < was.queue.length }; });
  expect(r).toEqual({ talked: true, left: true });
});

test('Easy is easy: after a hit nobody goes for a person for more than two seconds, the hits are softer, and one who only runs and taps attack wins now and then', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, soft: Any = {};
    for (const level of ['easy', 'hard']) { const hits: number[] = []; w.go({ arena: 0, level, players: [{ who: 'kinan' }, { who: 'mom', cpu: true }, { who: 'shad', cpu: true }] });
      for (let i = 0; i < 60 * 90; i++) { for (const j of [0, 1, 2]) k.smash.tweak(j, { stocks: 3 }); k.smash.tweak(0, { dmg: 0 }); k.step(1, {}); const s = w.S(); if (s.state !== 'fight') break; const f = s.fighters[0]; if (f.dmg > 0) hits.push(f.dmg); }
      soft[level] = hits.reduce((a, b) => a + b, 0) / Math.max(1, hits.length); }
    /* one computer comes down on his head: ten times the first bonk, and how many more hits in the next 1.8 seconds */
    let first = 0, more = 0; for (let g = 0; g < 10; g++) { w.go({ arena: 5, level: 'easy', players: [{ who: 'kinan' }, { who: 'mom', cpu: true }] }); const f = w.F(0); k.smash.tweak(0, { inv: 0 }); k.smash.tweak(1, { x: f.x, y: f.y - 44, vx: 0, vy: 2, onGround: false, inv: 0 }); let last = -1; for (let i = 0; i < 130; i++) { k.step(1, {}); if (w.F(0).dmg > 0) { k.smash.tweak(0, { dmg: 0 }); if (last < 0) { first++; last = i; } else if (i - last < 110) more++; } } }
    let wins = 0; for (let g = 0; g < 8; g++) { w.go({ arena: [0, 1, 3, 5][g % 4], level: 'easy', players: [{ who: 'kinan' }, { who: 'mom', cpu: true }] }); let d: Any = null;
      for (let t = 0; t < 60 * 200; t++) { const s = w.S(), m = s.fighters[0], n = s.fighters[1]; if (s.state === 'over') break; const I: Any = { left: false, right: false, up: false, down: false, jump: false, atk: false, shield: false }; if (!d || t % 18 === 0) d = { x: n.x - m.x, y: n.y - m.y };
        if (!m.onGround && m.y > 165) { I.left = m.x > 312; I.right = m.x < 312; if (t % 12 === 0) I.jumpBuf = 8; if (t % 30 === 0) { I.up = true; I.fireBuf = 10; } } else { I.left = d.x < -12; I.right = d.x > 12; if (Math.abs(d.x) < 30 && t % 9 === 0) I.atkBuf = 8; if (d.y < -24 && t % 18 === 2) I.jumpBuf = 8; }
        k.smash.setInput(0, I); k.step(1, {}); } if (!w.F(0).out && w.S().state === 'over') wins++; }
    return { soft, first, more, wins }; });
  expect(r.soft.easy, JSON.stringify(r)).toBeLessThan(r.soft.hard * 0.75); expect(r.first).toBeGreaterThan(7); expect(r.more, 'hit again at once: ' + JSON.stringify(r)).toBeLessThanOrEqual(2); expect(r.wins, JSON.stringify(r)).toBeGreaterThanOrEqual(2);   /* (now and then, no longer nearly always: 12 of 12 was too easy, 2026-12-26) */
});

test('UP and attack hits upwards although UP also jumps; UP alone jumps, attack a little later is the one in the air', async ({ page }) => {
  await open(page); await page.evaluate(() => { const w = window as Any; w.go({ arena: 5, players: [{ who: 'kinan' }, { who: 'mom' }] }); w.__k11.smash.tweak(1, { x: 460 }); });
  const press = (gap: number) => page.evaluate((gap) => { const w = window as Any, k = w.__k11, key = (code: string, down: boolean) => dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code, key: code === 'ArrowUp' ? 'ArrowUp' : 'z', bubbles: true })), seen = new Set<string>(); let top = 999;
    for (let i = 0; i < 90 && !w.F(0).onGround; i++) k.step(1); k.step(4); const y0 = w.F(0).y; key('ArrowUp', true); for (let i = 0; i < 40; i++) { if (i === gap) key('KeyZ', true); if (i === gap + 3) key('KeyZ', false); if (i === 14) key('ArrowUp', false); k.step(1); const f = w.F(0); if (f.move) seen.add(f.move); top = Math.min(top, f.y); } key('ArrowUp', false); return { did: [...seen].join(' '), up: y0 - top }; }, gap);
  for (const gap of [0, 2, 3]) { const r = await press(gap); expect(r.did, 'attack ' + gap + ' steps after UP').toBe('utilt'); expect(r.up).toBeLessThan(26); }
  const late = await press(12); expect(late.did).toBe('uair'); expect(late.up).toBeGreaterThan(30); const alone = await press(999); expect(alone.did).toBe(''); expect(alone.up).toBeGreaterThan(30);
});

test('each of the five has attacks of his own, drawn from the wind-up to the end, and they do what their line says', async ({ page }) => {
  await open(page);
  const own = await page.evaluate(() => { const w = window as Any, k = w.__k11, out: Any = {}; for (const who of ['kinan', 'shad', 'chenoa', 'mom', 'dad']) { w.duel(who, who === 'mom' ? 'dad' : 'mom', 120); out[who] = [];
    for (const id of ['jab', 'jab3', 'dash', 'utilt', 'dtilt', 'fsmash', 'usmash', 'nair', 'fair', 'uair', 'dair']) { const air = /air$/.test(id), s: string[] = []; for (let i = 0; i < 40; i++) { if (i === 0) k.smash.tweak(0, { move: { id, t: 0, hit: [], p: 1, again: false }, onGround: !air, vx: 0 }); if (air) k.smash.tweak(0, { y: 60, vy: 0 }); const q = k.smash.pose(0); if (q && s[s.length - 1] !== q) s.push(q); k.step(1, {}); } for (let i = 0; i < 90 && !w.F(0).onGround; i++) k.step(1, {}); if (s[0] !== id + '_a' && s[0] !== 'nair_b') out[who].push(id + ': ' + s.join(' ')); } } return out; });
  expect(own).toEqual({ kinan: ['dash: slide_a slide_b slide_c', 'dair: pogo_a pogo_b pogo_c'], shad: ['dtilt: toolbox_a toolbox_b toolbox_c', 'fsmash: ladder_a ladder_b ladder_c'], chenoa: ['nair: piro_a piro_b piro_c', 'fair: jete_a jete_b jete_c'], mom: ['dtilt: broom_a broom_b broom_c', 'fsmash: onetwo_a onetwo_b onetwo_d onetwo_c'], dad: ['jab: push_a push_b push_c', 'dash: belly_a belly_b belly_c'] });
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, out: Any = {}, mv = (id: string, more = {}) => k.smash.tweak(0, Object.assign({ move: { id, t: 0, hit: [], p: 1, again: false } }, more));
    w.duel('kinan', 'mom', 0); mv('dair', { y: w.F(1).y - 40, vy: 2, onGround: false }); let up = 0; w.run(24, () => ({}), null, (a: Any) => { up = Math.min(up, a.vy); }); out.pogo = [w.F(1).dmg > 0, up < -3];
    w.duel('shad', 'mom', 34); mv('fsmash'); w.run(30, () => ({}), null, null); const far = w.F(1).dmg; w.duel('kinan', 'mom', 34); mv('fsmash'); w.run(30, () => ({}), null, null); out.ladder = [far > 9, w.F(1).dmg];
    for (const [who, foe, id, gap] of [['mom', 'kinan', 'fsmash', 24], ['chenoa', 'mom', 'nair', 8]] as [string, string, string, number][]) { w.duel(who, foe, gap); mv(id, id === 'nair' ? { y: w.F(0).y - 6, vy: -3, onGround: false } : {}); const d: number[] = [0]; w.run(34, () => ({}), null, (_: Any, b: Any) => { if (b.dmg !== d[d.length - 1]) d.push(b.dmg); }); out[id] = d.length - 1; }
    let on = true; w.duel('dad', 'kinan', 44); w.run(60, (i: number) => i < 16 ? { right: true } : i === 16 ? { right: true, atkBuf: 8 } : {}, (i: number) => i === 17 ? { atkBuf: 8, left: true } : {}, (a: Any) => { if (a.stun > 0) on = false; }); out.belly = [w.F(0).dmg > 0, on, w.F(1).dmg > 6];
    w.duel('mom', 'kinan', 18); k.smash.tweak(0, { dmg: 30 }); w.run(46, (i: number) => i < 3 ? { down: true, fireBuf: i === 1 ? 8 : 0 } : {}, () => ({ shield: true }), null); out.hug = [w.F(1).dmg > 8, w.F(0).dmg < 30];
    w.duel('chenoa', 'kinan', 20); w.run(40, (i: number) => i < 3 ? { down: true, fireBuf: i === 1 ? 8 : 0 } : {}, (i: number) => ({ atkBuf: i === 8 ? 8 : 0 }), null); out.back = [w.F(0).dmg, w.F(1).dmg > 4];
    let vx = 0; w.duel('chenoa', 'shad', 100); w.run(70, (i: number) => i < 3 ? { down: true, fireBuf: i === 1 ? 8 : 0 } : {}, null, null); w.duel('chenoa', 'kinan', 90); w.run(60, (i: number) => i < 3 ? { down: true, fireBuf: i === 1 ? 8 : 0 } : {}, (i: number) => ({ fireBuf: i === 1 ? 8 : 0 }), () => { const s = w.S().shots[0]; if (s && s.vx > vx) vx = s.vx; }); out.shot = [w.F(0).dmg, vx];
    w.duel('kinan', 'mom', 24); mv('dash'); k.smash.tweak(1, { dmg: 0 }); w.run(70, () => ({}), null, null); out.slide = [w.F(0).dmg, w.F(1).dmg > 0]; return out; });
  expect(r).toMatchObject({ pogo: [true, true], ladder: [true, 0], fsmash: 2, nair: 2, belly: [true, true, true], hug: [true, true], back: [0, true], slide: [0, true] }); expect(r.shot[0]).toBe(0);
});

test('you always see yourself and who is who: YOU stands clear of the bars, no name lies on another or on you, no arrow lies on a fighter', async ({ browser }) => {
  for (const [w, h] of [[844, 390], [390, 844]]) { const page = await phone(browser, w, h); await open(page, '&look=0&touch=1');
    const r = await page.evaluate(() => { const w = window as Any, k = w.__k11; let seen = 0, over = 0, under = 0, shown = 0, arrows = 0, near = 0;
      w.go({ arena: 11, level: 'medium', players: ['kinan', 'mom', 'dad', 'shad', 'chenoa'].map((who, i) => ({ who, cpu: i > 0 })) }); k.smash.autopilot(true);
      for (let i = 0; i < 120; i++) { for (let j = 0; j < 5; j++) k.smash.tweak(j, { stocks: 3 }); k.step(20, {}); if (i % 12 === 5) k.smash.tweak(0, { y: w.S().cam.top + 14, vy: -2, onGround: false }); k.drawOnce(); const t = k.smash.tags(), s = w.S(); if (s.state !== 'fight') break; seen++;
        if (t.you && t.you.top < t.bars - 0.6) under++; shown += t.on.slice(1).filter((a: number) => a > 0.5).length; if (t.you) near++;
        for (const [x, y] of t.arrows) { arrows++; if (s.fighters.some((f: Any, n: number) => n > 0 && !f.out && f.ko === 0 && Math.abs((f.x + 5 - s.cam.x) * s.cam.z - x) < 5 && Math.abs((f.y + 8 - s.cam.top) * s.cam.z - y) < 5)) over++; } }
      return { seen, over, under, shown, arrows, near }; });
    expect(r.seen, JSON.stringify(r)).toBeGreaterThan(80); expect(r.near, 'of 120 pictures, YOU is in them (the rest: knocked out just then; it was 20 to 60, on the brick tower a leap was quicker than the picture)').toBeGreaterThan(95); expect(r.under, 'YOU under the bars').toBe(0); expect(r.over, 'arrows on fighters').toBeLessThanOrEqual(1); expect(r.shown).toBeGreaterThan(20); await page.context().close(); }
});

test('held upright the nearest rival is in the picture, and with one rival a bar is not as wide as the screen', async ({ browser }) => {
  const page = await phone(browser, 390, 844); await open(page, '&look=0&touch=1');
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, W = k.fit().w; let seen = 0, out = 0, z = 0;
    w.go({ arena: 0, level: 'medium', players: [{ who: 'kinan' }, { who: 'mom', cpu: true }] }); k.smash.autopilot(true); k.smash.tweak(0, { inv: 9999 });
    for (let i = 0; i < 100; i++) { for (const j of [0, 1]) k.smash.tweak(j, { stocks: 3, dmg: 0 }); k.step(15, {}); k.drawOnce(); const s = w.S(), e = k.smash.eye(), c = e && e.z ? e : s.cam; if (s.state !== 'fight') break; const [a, b] = s.fighters; if (a.ko > 0 || b.ko > 0 || Math.abs(a.x - b.x) > 150) continue; seen++; z += c.z; for (const f of [a, b]) { const x = (f.x + 5 - (c.x == null ? s.cam.x : c.x)) * c.z; if (x < 0 || x > W) out++; } }
    return { seen, out, z: z / Math.max(1, seen), W, wide: k.smash.tags?.().wide }; });
  expect(r.seen, JSON.stringify(r)).toBeGreaterThan(40); expect(r.out / r.seen, JSON.stringify(r)).toBeLessThan(0.1); expect(r.z, 'closer than before').toBeGreaterThan(1.7); expect(r.wide, 'one bar').toBeLessThanOrEqual(150); await page.context().close();
});

test('paper: your own fighter stands in front of everybody, and the floor keeps its colour while the camera moves', async ({ browser }) => {
  /* (always the screen without buttons: with them the camera stands higher, and the rows below were the doors of the houses) */
  const page = await (await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: false, isMobile: false, serviceWorkers: 'block' })).newPage(); await open(page, '', true); await page.evaluate(() => (window as Any).__k11.smash.menu());
  test.skip(!(await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2'))), 'no 3D in this browser'); await page.waitForFunction(() => !!(window as Any).__k11.kart.paper(), undefined, { timeout: 90_000 });
  await page.evaluate(() => { const w = window as Any; w.go({ arena: 5, players: ['kinan', 'mom', 'dad', 'shad', 'chenoa'].map((who, i) => ({ who, cpu: i > 0 })) }); w.__k11.step(30, {}); w.__k11.drawOnce(); }); await page.waitForTimeout(900);
  const front = await page.evaluate(() => { const k = (window as Any).__k11; k.drawOnce(); return k.smash.tags().front; }); expect(front.length).toBe(5); for (const z of front.slice(1)) expect(front[0]).toBeGreaterThan(z);
  /* two people, one runs, the camera follows: eight pictures two steps apart of the floor under their feet */
  const pics: string[] = []; await page.evaluate(() => { const w = window as Any; const k = w.__k11; w.go({ arena: 5, players: [{ who: 'kinan' }, { who: 'mom' }] }); k.step(60, {}); k.smash.tweak(0, { x: 230 }); w.draw = (n: number) => { k.freeze(false); k.smash.setInput(0, { right: true }); k.step(n, {}); k.freeze(true); k.drawOnce(); }; w.draw(10); }); await page.waitForTimeout(900);
  for (let i = 0; i < 8; i++) { await page.evaluate(() => (window as Any).draw(2)); await page.waitForTimeout(120); pics.push((await page.screenshot({ clip: { x: 200, y: 172, width: 440, height: 60 } })).toString('base64')); }
  /* the brown block under the green cover: how much of one row is brown, in the rows above the teeth of the cover. (Not the mean colour of a place in the picture: the camera rises a little while he runs, and the white line along the edge moved from one place to the next) */
  const brown = await page.evaluate(async (all) => { const out: number[] = []; for (const b of all) { const im = new Image(); im.src = 'data:image/png;base64,' + b; await im.decode(); const c = document.createElement('canvas'), W = c.width = im.width; c.height = im.height; const x = c.getContext('2d')!; x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, W, 40).data;
      let most = 0; for (let y = 0; y < 40; y++) { let n = 0; for (let i = y * W * 4; i < (y + 1) * W * 4; i += 4) if (d[i] > d[i + 1] + 18 && d[i + 1] > d[i + 2] && d[i] < 170) n++; most = Math.max(most, n / W); } out.push(Math.round(most * 100)); } return out; }, pics);
  expect(Math.max(...brown), 'per cent of a row of the floor that is brown, picture by picture: ' + brown.join(' ')).toBeLessThan(35);
});

/* 2026-12-26, the second review of the fight */
test('one attack again and again does not win every fight on Medium: a computer remembers what hit it', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, out: Any = {}; let a = 11; Math.random = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    /* the reviewer's player: walks up to him, does the one thing (Kinan the punch, Shad and Mom the big one, wound up a little), and comes back with the second jump and the leap */
    for (const who of ['kinan', 'shad', 'mom']) { let wins = 0; for (let i = 0; i < 16; i++) { const arena = [5, 0, 3][i % 3]; w.go({ arena, players: [{ who }, { who: ['mom', 'shad', 'dad', 'chenoa', 'kinan'].filter((q) => q !== who)[i % 4], cpu: true }] }); let tap = 0, st = 0;
      for (let t = 0; t < 45 * 200 && w.S().state === 'fight'; t++) { const f = w.F(0), q = w.F(1), dx = q.x - f.x, adx = Math.abs(dx), dy = q.y - f.y, o: Any = { left: false, right: false, up: false, down: false, jump: false, atk: false, shield: false }, on = arena === 5 ? [6, 20] : [5, 21];
        if (!f.ko && !f.out) { if (!f.onGround && (f.x < (on[0] + 6) * 16 - 4 || f.x > (on[1] + 7) * 16 || f.y > 176)) { o[f.x < 312 ? 'right' : 'left'] = true; if (f.vy > 1 && t > tap) { tap = t + 14; if (!st) { o.jumpBuf = 8; st = 1; } else { o.up = true; o.fireBuf = 10; o.upT = 12; st = 0; } } }
          else { st = 0; if (q.ko > 0 || q.out) { /* waits */ } else { if (dy < -26 && f.onGround && t > tap) { o.jumpBuf = 8; tap = t + 16; } if (who === 'kinan') { if (adx > 18) o[dx > 0 ? 'right' : 'left'] = true; else if (t > tap) { if (f.face !== (Math.sign(dx) || 1)) o[dx > 0 ? 'right' : 'left'] = true; o.atkBuf = 6; tap = t + 8; } }
            else { if (adx > 34) o[dx > 0 ? 'right' : 'left'] = true; else if (t > tap && !f.move) { k.smash.tweak(0, { face: Math.sign(dx) || 1 }); o.atkBuf = 6; tap = t + 6; } o.atk = adx < 46 && f.charge < 14; } } } }
        k.smash.setInput(0, o); k.step(1, {}); }
      if (!w.F(0).out && w.F(1).out) wins++; } out[who] = wins; } return out; });
  expect(r.kinan, JSON.stringify(r)).toBeLessThan(12); expect(r.kinan + r.shad + r.mom, 'of 48 (before: 43)').toBeLessThan(39);
});

test('Medium is the step between Easy and Hard: whoever tries this and that wins now and then; six times the same punch and he is told, and something else makes it good again', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11; let a = 5; Math.random = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const N = { left: false, right: false, up: false, down: false, jump: false, atk: false, shield: false };
    /* the review's child: looks up three times in a second, runs at the nearest, punches, shields, tries the special, holds the button, jumps */
    let wins = 0; for (let g = 0; g < 24; g++) { w.go({ arena: [0, 1, 3, 5, 9, 10][g % 6], level: 'medium', players: [{ who: 'kinan' }, { who: 'mom', cpu: true }, { who: 'shad', cpu: true }] }); let d: Any = null, q = 0, up = false;
      for (let t = 0; t < 60 * 240; t++) { const s = w.S(), m = s.fighters[0]; if (s.state !== 'fight' || m.out) break; const n = s.fighters.slice(1).filter((f: Any) => !f.out && f.ko === 0).sort((x: Any, y: Any) => Math.hypot(x.x - m.x, x.y - m.y) - Math.hypot(y.x - m.x, y.y - m.y))[0], I: Any = { ...N };
        if (n && !m.onGround && m.y > 165) { I.left = m.x > 312; I.right = m.x < 312; if (t % 12 === 0) I.jumpBuf = 8; if (t % 30 === 0) { I.up = true; I.upT = 16; I.fireBuf = 10; } }
        else if (n) { if (!d || t % 18 === 0) { d = { x: n.x - m.x, y: n.y - m.y }; q = Math.random(); up = d.y < -24 && Math.random() < 0.6; }
          if (Math.abs(d.x) < 26 && Math.abs(d.y) < 20) { if (q < 0.55) { if (t % 9 === 0) I.atkBuf = 8; I.left = d.x < 0 && m.face > 0; I.right = d.x > 0 && m.face < 0; } else if (q < 0.68) I.shield = true; else if (q < 0.8) { if (t % 18 === 3) I.fireBuf = 8; } else { I.atk = true; if (t % 18 === 1) I.atkBuf = 8; } }
          else { I.left = d.x < -10; I.right = d.x > 10; if (q > 0.9 && t % 18 === 5) I.fireBuf = 8; } if (up && t % 18 === 2) I.jumpBuf = 8; }
        k.smash.setInput(0, I); k.step(1, {}); }
      if (!w.F(0).out && w.S().state !== 'fight') wins++; }
    /* the same punch: the other one is put in front of him each time */
    w.go({ arena: 5, level: 'medium', players: [{ who: 'kinan' }, { who: 'mom', cpu: true }] }); const x = w.F(0).x, says: string[] = [], seen: number[] = [], el = document.getElementById('toast')!;
    const hit = (how: string): void => { const was = w.F(0).did.length; for (let n = 0; n < 6; n++) { k.smash.tweak(0, { x, vx: 0, face: 1, stun: 0, inv: 0, dmg: 0 }); k.smash.tweak(1, { x: x + 14, y: w.F(0).y, vx: 0, vy: 0, dmg: 0, stun: 20, inv: 0, guard: false }); k.smash.setInput(0, how === 'special' ? { ...N, fireBuf: 8 } : { ...N, up: how === 'up', down: how === 'down', atkBuf: 6 }); for (let i = 0; i < 40; i++) { k.step(1, {}); k.smash.setInput(0, { ...N }); } if (w.F(0).did.length > was) break; } if (!el.hidden) says.push(el.textContent || ''); seen.push(w.F(0).trick); };
    for (let i = 0; i < 6; i++) hit(''); const six = seen.slice(), said = says.filter((q) => /see that coming/.test(q)).length; for (const how of ['up', 'special', 'down']) hit(how); return { wins, six, said, after: w.F(0).trick, did: w.F(0).did }; });
  console.log(JSON.stringify(r)); expect(r.wins, 'of 24; on Easy 20, before 2').toBeGreaterThanOrEqual(4); expect(r.wins).toBeLessThan(18);
  expect(r.six.slice(0, 4), 'a few of the same are fine').toEqual([0, 0, 0, 0]); expect(r.six[5], JSON.stringify(r)).toBe(2); expect(r.said).toBeGreaterThan(0); expect(r.after, JSON.stringify(r)).toBe(0);
});
test('computers use what they have: a big one now and then, upwards at somebody above, the kick down only sometimes; and the floor stays in the picture', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, n: Any = { all: 0, dair: 0, up: 0, big: 0, t: 0, floor: 0, quiet: 0 };
    for (let i = 0; i < 6; i++) { w.go({ arena: [5, 0, 10][i % 3], level: i % 2 ? 'hard' : 'medium', players: ['kinan', 'mom', 'shad', 'chenoa', 'dad'].slice(i % 3, i % 3 + 3).map((who) => ({ who, cpu: true })) }); let was: Any[] = [], last = 0, sum = 0;
      for (let t = 0; t < 45 * 60 && w.S().state === 'fight'; t++) { k.step(1, {}); const s = w.S(); n.t++; if ((176 - s.cam.top) * s.cam.z > k.fit().h) n.floor++;
        const d = s.fighters.reduce((q: number, f: Any) => q + f.dmg, 0); if (d > sum) last = t; sum = d; n.quiet = Math.max(n.quiet, t - last);
        s.fighters.forEach((f: Any, j: number) => { if (f.move && f.move !== was[j]) { n.all++; if (f.move === 'dair') n.dair++; if (/^u(air|tilt)/.test(f.move)) n.up++; if (/smash/.test(f.move)) n.big++; } was[j] = f.move; }); } } return n; });
  expect(r.all, JSON.stringify(r)).toBeGreaterThan(150); expect(r.dair / r.all, JSON.stringify(r)).toBeLessThan(0.17); expect(r.up / r.all, JSON.stringify(r)).toBeGreaterThan(0.03); expect(r.big / r.all, JSON.stringify(r)).toBeGreaterThan(0.01);
  expect(r.floor / r.t, JSON.stringify(r)).toBeLessThan(0.08); expect(r.quiet, JSON.stringify(r)).toBeLessThan(45 * 14);
});

test('a name makes room for the word of a hit, and a bar turns to glass while somebody is behind it', async ({ browser }) => {
  const page = await phone(browser, 667, 375); await open(page, '&look=0&touch=1');
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, T = () => k.smash.tags(); w.go({ arena: 0, players: [{ who: 'kinan' }, { who: 'mom' }, { who: 'dad' }] });
    const show = (n: number, y: number) => { for (let i = 0; i < n; i++) { k.smash.tweak(1, { x: 300, y, vx: 0, vy: 0 }); k.step(1, {}); k.drawOnce(); } };
    show(30, 160); const before = T().on[1], clear = Math.min(...T().glass); const x = w.F(1).x; k.smash.tweak(0, { x: x - 18, y: w.F(1).y, face: 1, vx: 0 }); k.smash.setInput(0, { atkBuf: 8 }); let hit = 1; for (let i = 0; i < 34; i++) { k.step(1, {}); k.drawOnce(); if (w.F(1).dmg > 0) hit = Math.min(hit, T().on[1]); }
    const dmg = w.F(1).dmg; k.smash.tweak(0, { x: 200, vx: 0 }); show(120, 160); const after = T().on[1]; for (let i = 0; i < 90; i++) { k.smash.tweak(1, { x: 260, y: k.smash.eye().top + 4, vx: 0, vy: 0 }); k.step(1, {}); k.drawOnce(); } return { before, clear, hit, dmg, after, glass: Math.min(...T().glass) }; });
  expect(r.dmg, JSON.stringify(r)).toBeGreaterThan(0); expect(r.before, JSON.stringify(r)).toBeGreaterThan(0.9); expect(r.hit, JSON.stringify(r)).toBeLessThan(0.6); expect(r.after, JSON.stringify(r)).toBeGreaterThan(0.9); expect(r.clear).toBeGreaterThan(0.95); expect(r.glass, JSON.stringify(r)).toBeLessThan(0.5); await page.context().close();
});
