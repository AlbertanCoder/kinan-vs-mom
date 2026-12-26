import { expect, test, type Page } from '@playwright/test';

/* The big editor, step 6 (2026-12-25): his own Family Brawl stages and Family Kart tracks (builder/party.js, and "HIS OWN BRAWL STAGES
   AND KART TRACKS" in index.html). */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
const KEY = 'kinan-remaster-v1';
const SAVE = { unlocked: 1, beaten: [], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, beltSeen: 0, bTour: 1, bonus3dMoved: true };
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
let errors: string[] = [];
test.setTimeout(180_000);
test.beforeEach(() => { errors = []; });
test.afterEach(() => { expect(errors).toEqual([]); });

const run = <R, A>(page: Page, f: (k: Any, a: A) => R | Promise<R>, a?: A): Promise<R> => page.evaluate(([src, arg]) => new Function('k', 'a', `return (${src})(k, a)`)((window as Any).__k11, arg), [f.toString(), a] as [string, A]) as Promise<R>;
async function open(page: Page, more: Any = {}) {
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(([k, a]) => { if (!localStorage.getItem('seeded')) { localStorage.setItem('seeded', '1'); localStorage.setItem(k, a); localStorage.setItem(k + '-backup', a); } }, [KEY, JSON.stringify({ ...SAVE, ...more })]);
  await page.goto(BASE); await ready(page);
}
const ready = async (page: Page) => { await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; }); };
const list = async (page: Page) => { await run(page, (k) => { k.builder.menu(); }); await page.waitForFunction(() => !!(window as Any).KV_PARTY); await press(page, '[data-folder=party]'); };
const press = async (page: Page, q: string) => { await page.locator(q).first().waitFor({ state: 'attached' }); await page.evaluate((s) => (document.querySelector(s) as HTMLElement).click(), q); };
const saved = (page: Page): Promise<Any> => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), KEY);
const box = async (page: Page) => (await page.locator('#kpCv').boundingBox())!;
/* a square of the stage: column 0-26, rows above the floor */
const at = async (page: Page, x: number, up: number): Promise<[number, number]> => { const r = await box(page), s = r.width / 27; return [r.x + (x + 0.5) * s, r.y + (10 - up + 0.5) * s]; };
async function drag(page: Page, a: [number, number], b: [number, number]) { const p = await at(page, ...a), q = await at(page, ...b); await page.mouse.move(...p); await page.mouse.down(); await page.mouse.move(...q, { steps: 6 }); await page.mouse.up(); }
async function loop(page: Page, eight = false) {
  const r = await box(page), f = (t: number): [number, number] => { const a = t * 2 * Math.PI; return eight ? [Math.sin(a), Math.sin(2 * a) * 0.85] : [Math.cos(a), Math.sin(a) * (1 - 0.3 * Math.cos(2 * a))]; }, p = (t: number): [number, number] => { const q = f(t); return [r.x + r.width * (0.5 + q[0] * 0.4), r.y + r.height * (0.5 + q[1] * 0.38)]; };
  await page.mouse.move(...p(0)); await page.mouse.down(); for (let i = 1; i <= 50; i++) await page.mouse.move(...p(i / 50)); await page.mouse.up();
}
/* a place on the road, as a part of the lap, on the screen */
const road = (page: Page, f: number) => run(page, (k, q: number) => { const P = k.builder.party(), s = P.state().at, t = P.find(P.state().id), r = document.querySelector('#kpCv')!.getBoundingClientRect(), i = Math.round(q * t.pts.length) % t.pts.length; return [r.x + (t.pts[i][0] * s.k + s.ox) / s.z, r.y + (t.pts[i][1] * s.k + s.oy) / s.z] as [number, number]; }, f);

test('a Brawl stage made with a finger: the lesson, both sides at once, undo, saved, a fight, back to building, shared', async ({ page, browser }) => {
  await open(page); await list(page); await press(page, '#kpStage'); await expect(page.locator('#kpTip')).toContainText('shelf');
  await drag(page, [6, 3], [8, 3]); let a = (await saved(page)).myArenas[0]; const has = (x: number, u: number, k: number) => a.t.some((q: number[]) => q[0] === x && q[1] === u && q[2] === k);
  expect(has(7, 3, 7) && has(19, 3, 7), 'a shelf, and the same one on the other side').toBe(true); await expect(page.locator('#kpTip')).toContainText('Spring');
  await press(page, '[data-tool=spring]'); await drag(page, [11, 6], [11, 6]); a = (await saved(page)).myArenas[0]; expect(has(11, 1, 6) && has(15, 1, 6), 'a spring falls down to the floor').toBe(true); await expect(page.locator('#kpTip')).toContainText('Fight');
  await press(page, '[data-tool=block]'); await press(page, '#kpTwin'); await drag(page, [10, 1], [10, 2]); a = (await saved(page)).myArenas[0]; expect(has(10, 2, 2)).toBe(true); expect(has(16, 2, 2)).toBe(false);
  await press(page, '#kpUndo'); a = (await saved(page)).myArenas[0]; expect(has(10, 2, 2)).toBe(false); await press(page, '#kpMore'); expect((await saved(page)).myArenas[0].f).toEqual([3, 23]);
  await page.locator('#kpName').fill('Sock <Arena>'); await page.locator('#kpName').blur(); await press(page, '#kpShare'); await expect(page.locator('.screen')).toContainText('one fight'); await press(page, '#kwTry');
  await page.waitForFunction(() => (window as Any).__k11.smash.state()?.state === 'fight'); await page.locator('#menuBtn').click(); await press(page, '#mapBtnP'); await expect(page.locator('#kpBar')).toBeVisible();
  /* a whole fight: the other two are out, he wins; then it can be shared */
  await press(page, '#kpGo'); await page.waitForFunction(() => (window as Any).__k11.smash.state()?.state === 'fight'); await run(page, (k) => { k.smash.tweak(1, { stocks: 1, x: -400 }); k.smash.tweak(2, { stocks: 1, x: -400 }); k.step(3, {}); });
  await expect(page.locator('#smBuild')).toBeVisible({ timeout: 15000 }); await press(page, '#smBuild'); await expect(page.locator('#kpTip')).toBeHidden(); await press(page, '#kpShare'); await expect(page.locator('#kwTxt')).toHaveValue(/^KB[01]\./); const code = await page.locator('#kwTxt').inputValue(); a = (await saved(page)).myArenas[0]; expect(a.name).toBe('Sock Arena');
  const ctx = await browser.newContext(), two = await ctx.newPage(); await open(two); await list(two); await press(two, '#kpCode'); await two.locator('#kwIn').fill('hey ' + code); await press(two, '#kwOpen'); await expect(two.locator('.kwmail')).toContainText('Family Brawl stage'); await press(two, '#kwKeep');
  await two.waitForFunction(() => !!(window as Any).__k11.smash.state()); const b = (await saved(two)).myArenas[0]; for (const k of ['name', 'theme', 'f', 't']) expect(b[k]).toEqual(a[k]); expect(b.ok).toBeUndefined();
  await run(two, (k) => { k.smash.menu(); }); await press(two, '#smCpu'); await expect(two.locator('.arenabtn', { hasText: 'Sock Arena' })).toHaveCount(1); await ctx.close();
});

test('a Kart track drawn with a finger: ramps, boosts, ice, the start, bending it, a race to the end, shared', async ({ page, browser }) => {
  await open(page); await list(page); await press(page, '#kpTrack'); await expect(page.locator('[data-tool=ramp]')).toBeDisabled(); await loop(page); let t = (await saved(page)).myTracks[0]; expect(t.pts.length).toBeGreaterThan(6); await expect(page.locator('#kpTip')).toContainText('Ramp');
  for (const [tool, f] of [['ramp', 0.45], ['boost', 0.75], ['ice', 0.3]] as [string, number][]) { await press(page, `[data-tool=${tool}]`); await page.mouse.click(...(await road(page, f))); t = (await saved(page)).myTracks[0]; expect(t[tool].length, tool).toBe(1); }
  await press(page, '[data-tool=boost]'); await page.mouse.click(...(await road(page, 0.75))); expect((await saved(page)).myTracks[0].boost, 'the same spot again takes it off').toEqual([]); await press(page, '#kpUndo'); expect((await saved(page)).myTracks[0].boost.length).toBe(1);
  await press(page, '#kpMov'); await press(page, '#kpTurn'); await press(page, '#kpWide'); t = (await saved(page)).myTracks[0]; expect(t.mov).toEqual(['roomba', 1]);
  await press(page, '[data-tool=move]'); const p = await road(page, 0.5); await page.mouse.move(...p); await page.mouse.down(); await page.mouse.move(p[0] + 14, p[1] + 10, { steps: 4 }); await page.mouse.up(); expect((await saved(page)).myTracks[0].pts).not.toEqual(t.pts);
  await press(page, '#kpGo'); await page.waitForFunction(() => !!(window as Any).__k11.kart.state()); const s = await run(page, (k) => { const q = k.kart.state(); return { ramps: q.ramps.length, movers: q.movers.length, name: document.querySelector('.stagelbl, #stageLbl')?.textContent }; }); expect(s.ramps).toBe(1); expect(s.movers).toBe(1);
  await run(page, (k) => { k.kart.autopilot(true); for (let i = 0; i < 400 && k.kart.state() && k.kart.state().state !== 'done' && !k.kart.state().karts[0].done; i++) k.step(60, {}); k.kart.autopilot(false); }); await expect(page.locator('#kBuild')).toBeVisible({ timeout: 60000 });
  await press(page, '#kBuild'); await press(page, '#kpShare'); await expect(page.locator('#kwTxt')).toHaveValue(/^KT[01]\./); const code = await page.locator('#kwTxt').inputValue(); t = (await saved(page)).myTracks[0];
  const ctx = await browser.newContext(), two = await ctx.newPage(); await open(two); await two.goto(BASE + '#k=' + code); await expect(two.locator('.kwmail')).toContainText('Family Kart track'); await press(two, '#kwKeep'); await two.waitForFunction(() => !!(window as Any).__k11.kart.state()); const u = (await saved(two)).myTracks[0]; for (const k of ['pts', 'ramp', 'boost', 'ice', 'mov', 'w', 'size']) expect(u[k], k).toEqual(t[k]);
  await run(two, (k) => { k.kart.menu(); }); await press(two, '#kRace'); await expect(two.locator('.arenabtn[data-track^=t]')).toHaveCount(1); await ctx.close();
});

test('any doodle: a track that can be driven, or a reason why not; the computer drivers get round strange ones', async ({ page }) => {
  await open(page); await list(page);
  const r = await run(page, (k) => {
    const P = k.builder.party(), T = 2 * Math.PI, out: Any[] = []; let s = 11; const rnd = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
    for (let n = 0; n < 24; n++) { const a = Array.from({ length: 6 }, rnd), raw = []; for (let i = 0; i < 80; i++) { const t = i / 80, q = 0.6 + 0.3 * a[0] * Math.sin(2 * t * T + a[1] * 6) + 0.35 * a[2] * Math.sin(3 * t * T + a[3] * 6) + 0.2 * a[4] * Math.sin(7 * t * T + a[5] * 6); raw.push([200 + 170 * q * Math.cos(t * T) + rnd() * 5, 150 + 110 * q * Math.sin(t * T) + rnd() * 5]); } const w = [92, 112, 136][n % 3], x = P.fixLoop(raw, w); out.push(x.bad || P.faults(x.pts, w) || 'ok'); }
    return { out, dot: P.fixLoop([[1, 1], [2, 2]], 112), line: P.fixLoop(Array.from({ length: 40 }, (_, i) => [i * 5, 100]), 112) };
  });
  expect(r.out.filter((q: string) => q === 'ok').length, r.out.join(' ')).toBeGreaterThan(20); expect(r.dot.bad).toBe('small'); expect(r.line.bad || r.line.pts.length).toBeTruthy();
  /* the figure of eight, with everything on it: all five get round */
  await press(page, '#kpTrack'); await loop(page, true); expect((await saved(page)).myTracks[0].pts.length).toBeGreaterThan(6); await press(page, '#kpGo'); await page.waitForFunction(() => !!(window as Any).__k11.kart.state());
  const laps = await run(page, (k) => { k.kart.autopilot(true); let n = 0; for (; n < 240 && k.kart.state().karts.some((q: Any) => q.lap < 2 && !q.done); n++) k.step(30, {}); k.kart.autopilot(false); return k.kart.state()?.karts.map((q: Any) => q.lap); }); expect(laps.every((q: number) => q >= 2), String(laps)).toBe(true);
});

test('a fight on a wild stage comes to an end, and everybody starts on the floor', async ({ page }) => {
  const t: number[][] = []; for (let u = 1; u <= 5; u++) t.push([9, u, 2], [13, u, 2], [17, u, 2]); for (let x = 1; x < 26; x += 2) t.push([x, 7, 7]); t.push([11, 1, 6], [15, 1, 6], [13, 6, 6]);
  await open(page, { myArenas: [{ id: 'awild', name: 'Wild', theme: 0, f: [9, 17], t }] }); await run(page, (k) => { k.smash.start({ players: ['kinan', 'mom', 'dad', 'shad', 'chenoa'].map((who) => ({ who, cpu: true })), arena: 'awild', level: 'hard' }); });
  const f = await run(page, (k) => k.smash.state().fighters.map((q: Any) => q.x / 16 - 6)); for (const x of f) { expect(x).toBeGreaterThan(8.5); expect(x).toBeLessThan(18); }
  const end = await run(page, (k) => { let n = 0; for (; n < 700 && k.smash.state().state !== 'over'; n++) k.step(60, {}); return { n, s: k.smash.state().state }; }); expect(end.s).toBe('over');
});

test('broken things in a save or a code do no harm; looks open with the story; an online room only has the story ones', async ({ page }) => {
  await open(page, { myArenas: [null, 7, { id: 'a<b>', t: 1 }, { id: 'aok1', name: '<i>x', theme: 99, f: ['q', {}], t: [[1, 1, 9], [5, 5, 2], 'x', [5, 5, 7], [99, 1, 2]] }], myTracks: [{ id: 'tbad', pts: [[1, 'x']] }, { id: 'tok', theme: 'constructor', pts: 'no', mov: ['constructor', 3] }] });
  await list(page); const r = await run(page, (k) => { const P = k.builder.party(); return { a: P.list('a'), t: P.list('t') }; }); expect(r.a).toEqual([{ id: 'aok1', name: 'ix', theme: 0, f: [1, 25], t: [[5, 5, 2]] }]); expect(r.t.map((q: Any) => [q.id, q.theme, q.pts, q.mov])).toEqual([['tbad', 'bedroom', [], null], ['tok', 'bedroom', [], null]]);
  const bad = await run(page, async (k) => { const W = k.builder.worlds(), out = []; for (const [c, o] of [['T', { name: 'x', pts: [[1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 6], [7, 7]] }], ['T', 5], ['B', null]] as Any[]) { const q = await W.read(await W.code(c, o)); out.push(!!q.bad); } return out; }); expect(bad).toEqual([true, true, true]);
  await press(page, '[data-pedit=aok1]'); await press(page, '#kpLook'); expect(await page.locator('.btn[data-look]:disabled').count()).toBeGreaterThan(8); await expect(page.locator('.btn[data-look="1"]')).toContainText('🔒'); await press(page, '#kpLooksX');
  await run(page, (k) => { k.kart.menu(); }); await press(page, '#kRace'); await expect(page.locator('.arenabtn[data-track^=t]')).toHaveCount(0); await press(page, '#partyMake'); await expect(page.locator('#kpBar')).toBeVisible();
  await run(page, (k) => { k.smash.menu(); }); await press(page, '#smCpu'); await press(page, '[data-arena=aok1]'); await expect(page.locator('[data-arena=aok1]')).toHaveClass(/on/); await press(page, '#smGo'); await page.waitForFunction(() => (window as Any).__k11.smash.state()?.arena === 'aok1');
});

test('how it looks: the hour, the weather, the wall, the road, laps, things beside the road, a surprise; shared with all of it', async ({ page }) => {
  await open(page, { unlocked: 12, beaten: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] }); await list(page); await press(page, '#kpTrack'); await loop(page); const look = async (p: string, v: string) => { await press(page, `[data-page=${p}]`); await press(page, `[data-look="${v}"]`); await expect(page.locator(`.btn[data-look="${v}"]`)).toHaveClass(/go/); }, trk = async () => (await saved(page)).myTracks[0];
  await press(page, '#kpLook'); await look('time', '4'); await look('air', 'snow'); await look('wall', 'cake'); await look('road', '7'); await look('laps', '2'); await look('own', '1'); await look('cars', 'plow'); let t = await trk(); expect(t).toMatchObject({ sky: 4, air: 'snow', wl: 'cake', rc: 7, laps: 2, own: 1, mov: ['plow', 2] });
  await look('time', '0'); await look('laps', '3'); t = await trk(); expect('sky' in t || 'laps' in t, 'as it is: nothing is kept').toBe(false); await press(page, '#kpLooksX');
  await press(page, '[data-tool=thing]'); await expect(page.locator('#kpTip')).toContainText('Pick a thing'); await press(page, '[data-thing="21"]'); const c = await box(page), mid: [number, number] = [c.x + c.width / 2, c.y + c.height / 2]; const on = await road(page, 0.4);
  await page.mouse.click(...on); expect((await trk()).d, 'not on the road').toBeUndefined(); await page.mouse.click(...mid); expect((await trk()).d.map((q: number[]) => [q[0], q[3]])).toEqual([[21, 1]]); await expect(page.locator('#kpTip')).toContainText('bigger');
  await page.mouse.click(...mid); expect((await trk()).d[0][3]).toBe(2); await expect(page.locator('#kpTip')).not.toContainText('bigger'); await page.mouse.click(...mid); expect((await trk()).d[0][3]).toBe(0); await page.mouse.click(...mid); expect((await trk()).d).toBeUndefined(); await press(page, '#kpUndo'); expect((await trk()).d[0][3]).toBe(0);
  await press(page, '#kpLooksX'); await press(page, '#kpLook'); await press(page, '#kpDice'); t = await trk(); expect(t.d.length).toBeGreaterThan(8); const pts = t.pts; await press(page, '#kpDice'); expect((await trk()).pts, 'the road stays').toEqual(pts);
  /* a code carries it all, and what is not allowed in it is left out */
  const r = await run(page, async (k) => { const W = k.builder.worlds(), P = k.builder.party(), o = P.list('t')[0], pack = JSON.parse(JSON.stringify(o)); delete pack.id; const a = (await W.read(await W.code('T', pack))).party, b = (await W.read(await W.code('T', Object.assign({}, pack, { sky: 9, air: '<b>', wl: 'constructor', rc: 99, laps: 500, d: [[99, 1, 1, 1], ['x'], [1, 50, 50, 1]] })))).party; return { o, a, b, n: (await W.code('T', pack)).length }; });
  for (const q of ['sky', 'air', 'wl', 'rc', 'laps', 'own', 'd', 'theme', 'pts']) expect(r.a[q], q).toEqual(r.o[q]); expect([r.b.sky, r.b.air, r.b.wl, r.b.rc, r.b.laps, r.b.d]).toEqual([undefined, undefined, undefined, undefined, undefined, [[1, 50, 50, 1]]]); expect(r.n, 'the code stays short enough for a QR picture').toBeLessThan(2300);
});

test('a stage with moon gravity, other blocks and things on it: they stand on what is there; the look needs no new fight before sharing', async ({ page }) => {
  await open(page, { unlocked: 12, beaten: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], bLearn: { arena: 1 } }); await list(page); await press(page, '#kpStage'); const st = async () => (await saved(page)).myArenas[0];
  await drag(page, [6, 3], [8, 3]); await press(page, '[data-tool=thing]'); await press(page, '[data-thing="14"]'); await drag(page, [7, 7], [7, 7]); let a = await st(); expect(a.d, 'one on each side, each on its shelf').toEqual([[14, 7, 4, 1], [14, 19, 4, 1]]);
  await drag(page, [7, 4], [7, 4]); expect((await st()).d.map((q: number[]) => q[3])).toEqual([2, 2]); await press(page, '#kpLooksX'); await press(page, '[data-tool=rub]'); await drag(page, [7, 5], [7, 5]); expect((await st()).d).toBeUndefined(); await press(page, '#kpUndo'); expect((await st()).d.length).toBe(2);
  const sig = await run(page, (k) => { const o = k.builder.party().list('a')[0]; k.builder.party().tried(o); return JSON.stringify([o.theme, o.f, o.t]); }); await press(page, '#kpLook'); await press(page, '[data-page=time]'); await press(page, '[data-look="3"]'); await press(page, '[data-page=blocks]'); await press(page, '[data-look="4"]'); await press(page, '[data-page=moon]'); await press(page, '[data-look="1"]'); a = await st(); expect(a).toMatchObject({ sky: 3, tl: 4, moon: 1 }); expect(JSON.stringify([a.theme, a.f, a.t])).toBe(sig);
  await press(page, '#kpDice'); expect((await st()).t, 'the shelves stay').toEqual(a.t); await press(page, '#kpUndo');
  /* on the moon a jump goes higher */
  const top = await run(page, (k) => { const go = (id: string) => { k.smash.start({ players: [{ who: 'kinan' }, { who: 'mom', cpu: true }], arena: id, level: 'easy' }); for (let i = 0; i < 40 && k.smash.state().state !== 'fight'; i++) k.step(10, {}); k.smash.tweak(1, { x: -500, stocks: 9 }); k.step(30, {}); const y0 = k.smash.state().fighters[0].y; let m = y0; k.smash.tweak(0, { vy: -5, onGround: false }); for (let i = 0; i < 40; i++) { k.step(1, { jump: true }); m = Math.min(m, k.smash.state().fighters[0].y); } return y0 - m; }; return [go(0 as Any), go(k.builder.party().list('a')[0].id)]; }); expect(top[1]).toBeGreaterThan(top[0] * 1.25);
});

test('hills: he taps them on his road, three sizes and then gone; the start stays flat; the race drives over them', async ({ page }) => {
  const pts = Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 6.2832; return [Math.round(768 + Math.cos(a) * 560), Math.round(768 + Math.sin(a) * 470)]; });
  await open(page, { myTracks: [{ id: 'thill', name: 'Hilly', theme: 'playground', w: 1, size: 1536, pts, ramp: [], boost: [], ice: [], mov: null }] }); await list(page); await press(page, '[data-pedit=thill]'); await press(page, '[data-tool=up]');
  const tap = async (i: number) => { const r = await box(page), q = await page.evaluate((k) => { const w = (window as Any).KV_PARTY_AT; return w ? w(k) : null; }, i / 14); expect(q, 'where the road is on the screen').toBeTruthy(); await page.mouse.click(r.x + q[0], r.y + q[1]); };
  const up = async () => (await saved(page)).myTracks[0].up || [];
  await tap(6); expect((await up()).map((q: Any) => q[1])).toEqual([1]); await tap(6); await tap(6); expect((await up()).map((q: Any) => q[1])).toEqual([3]);
  await tap(0); expect(await up(), 'not at the start').toHaveLength(1); await tap(10); expect(await up()).toHaveLength(2);
  await run(page, (k) => { k.kart.start({ track: 'thill', players: [{ who: 'kinan' }, { who: 'mom', cpu: true }] }); }); const h = await run(page, (k) => { const l = k.kart.state().len; return [0, 6 / 14, 10 / 14].map((f) => Math.round(k.kart.hill(f * l).h)); });
  expect(h[0]).toBe(0); expect(h[1]).toBeGreaterThan(40); expect(h[2]).toBeGreaterThan(12);
  await run(page, (k) => { k.kart.autopilot(true); for (let i = 0; i < 400 && !k.kart.state().karts[0].done; i++) k.step(30, {}); }); expect(await run(page, (k) => k.kart.state().karts[0].done)).toBe(true); await run(page, (k) => { k.kart.autopilot(false); });
});

test('style: a stage or a track of his can be the original look or paper 3D, kept with it', async ({ page }) => {
  await open(page, { myArenas: [{ id: 'asty', name: 'Sty', theme: 0, f: [4, 22], t: [] }] }); await list(page); await press(page, '[data-pedit=asty]'); await press(page, '#kpLook'); await press(page, '[data-page=style]');
  await expect(page.locator('.btn[data-look="0"]')).toHaveClass(/go/); await press(page, '[data-look="1"]'); expect((await saved(page)).myArenas[0].old).toBe(1); await press(page, '#kpUndo'); expect((await saved(page)).myArenas[0].old).toBeFalsy();
});

test('the places of the racing story for a track of his own: open once he raced there, kept, raced, and never lost while the story files can not come', async ({ page }) => {
  const PTS = [[300, 300], [700, 250], [1200, 300], [1250, 800], [900, 1250], [300, 1200]], TRACK = { id: 'trally1', name: 'Rainy', theme: 'laprain', w: 1, size: 1536, pts: PTS };
  const SAVE = { unlocked: 30, beaten: [0, 1, 2, 3, 4, 5, 6], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, bTour: 1, bLearn: { track: 1 }, lap: { race: { 8: { ok: 1, place: 1, t: 5000 } } }, myTracks: [TRACK] };
  await page.addInitScript((s) => { if (localStorage.getItem('seeded')) return; localStorage.setItem('seeded', '1'); localStorage.setItem('kinan-remaster-v1', s); localStorage.setItem('kinan-fx', JSON.stringify({ pick: 'low' })); }, JSON.stringify(SAVE));
  const errs: string[] = []; page.on('pageerror', (e) => errs.push(e.message));
  const start = async () => { await page.goto(BASE); await page.waitForFunction(() => { const w = window as any; return !!w.__k11 && w.KinanLevels?.ready; }); };
  const edit = async () => { await page.evaluate(() => (document.querySelector('#buildBtn') as HTMLElement).click()); await page.locator('[data-folder="party"]').click(); };
  const theme = () => page.evaluate(() => JSON.parse(localStorage.getItem('kinan-remaster-v1')!).myTracks[0].theme);
  const race = () => page.evaluate(async () => {
    const k = (window as any).__k11, K = k.kart; (window as any).__kartAuto = true; for (let i = 0; i < 120 && !K.state(); i++) await new Promise((r) => setTimeout(r, 100));
    const R = K.raw(); k.freeze(true); for (let i = 0; i < 30; i++) k.step(20, {}); const far = R.karts[0].s; k.freeze(false); return [R.track.theme, !!R.lap, far > 0];
  });
  /* the story files can't come: the track is there, it can be raced, and its place is not forgotten */
  await page.route(/kart\/lap/, (r) => r.abort()); await start(); await edit(); await page.locator('[data-pplay]').click(); expect(await race()).toEqual(['playground', false, true]); expect(await theme()).toBe('laprain');
  /* and now they can */
  await page.unroute(/kart\/lap/); await start(); await edit(); await page.locator('[data-pedit]').click(); await page.locator('#kpLook').click();
  await expect(page.locator('[data-look="laprain"] .kpstrip')).toBeVisible(); await expect(page.locator('[data-look="laprain"]')).toHaveClass(/ go/);
  expect(await page.locator('[data-look^="lap"]').evaluateAll((a) => a.filter((b) => !(b as HTMLButtonElement).disabled).map((b) => (b as HTMLElement).dataset.look))).toEqual(['laprain', 'lapfarm', 'lapstreet', 'lapschool']);
  await expect(page.locator('[data-look="laplast"]')).toHaveText(/Rally race 12/); await page.locator('[data-look="lapschool"]').click(); expect(await theme()).toBe('lapschool');
  await page.locator('[data-page="wall"]').click(); await expect(page.locator('[data-look="lapschool"]')).toHaveText('As it is');
  await page.locator('#kpGo').click(); expect(await race()).toEqual(['lapschool', false, true]); expect(errs).toEqual([]);
});
