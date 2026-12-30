import { expect, test, type Page } from '@playwright/test';

/* The big editor, step 3 (2026-12-25): the Power view, his own enemies, power-ups and drawings, the World panel (builder/makers.js). */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
const KEY = 'kinan-remaster-v1';
const SAVE = { unlocked: 1, beaten: [], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, beltSeen: 0, bTour: 1, bonus3dMoved: true, bah12: true, bLearn: { point: 1 } };
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
let errors: string[] = [];
test.setTimeout(150_000);
test.beforeEach(() => { errors = []; });
test.afterEach(() => { expect(errors).toEqual([]); });

const run = <R, A>(page: Page, f: (k: Any, a: A) => R, a?: A): Promise<R> => page.evaluate(([src, arg]) => new Function('k', 'a', `return (${src})(k, a)`)((window as Any).__k11, arg), [f.toString(), a] as [string, A]) as Promise<R>;
async function open(page: Page, all = true, save: object = SAVE) {
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(([k, a]) => { if (!localStorage.getItem('seeded')) { localStorage.setItem('seeded', '1'); localStorage.setItem(k, a); localStorage.setItem(k + '-backup', a); } }, [KEY, JSON.stringify(save)]);
  await page.goto(BASE); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready && !!w.KV_BUILDER; });
  if (all) await page.evaluate(() => { (window as Any).KV_TRY = 1; });
}
const press = async (page: Page, q: string) => { await page.locator(q).first().waitFor({ state: 'attached' }); await page.evaluate((s) => (document.querySelector(s) as HTMLElement).click(), q); };
const saved = (page: Page): Promise<Any> => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).builds.slice(-1)[0], KEY);
async function tap(page: Page, x: number, y: number, to?: number[]) {
  const at = (a: number, b: number) => run(page, (k, q: number[]) => { const s = k.builder.state(), r = document.querySelector('.stage canvas')!.getBoundingClientRect(); return [r.left + ((q[0] + 0.5) * 16 - s.cam) * s.zoom / 432 * r.width, r.top + ((q[1] + 0.5) * 16 - s.camY) * s.zoom / 432 * r.width]; }, [a, b]);
  const p = await at(x, y);
  if (!to) { await page.mouse.click(p[0], p[1]); return; }
  const e = await at(to[0], to[1]); await page.mouse.move(p[0], p[1]); await page.mouse.down(); await page.mouse.move((p[0] + e[0]) / 2, (p[1] + e[1]) / 2, { steps: 4 }); await page.mouse.move(e[0], e[1], { steps: 4 }); await page.mouse.up();
}
const mode = async (page: Page) => { await press(page, '#bOpts'); await press(page, '#bMode'); };
/* a small level in the Power view, with x (enemies, power-ups...) and more put in */
async function make(page: Page, o: Any = {}) {
  await run(page, (k, q: Any) => { k.builder.make('short'); const b = k.builder.build(); Object.assign(b.x, q.x || {}); if (q.foes) b.foes = q.foes; if (q.candles) b.candles = q.candles; k.builder.view(0, 0); }, o);
  await page.locator('#bOpts').waitFor();
  if (!(await page.locator('#pwPoint').count())) await mode(page);
  await expect(page.locator('#pwPoint')).toBeVisible();
}
/* a level played by hand: gifts and gaps too */
async function play(page: Page, o: Any = {}) {
  await make(page, o); await press(page, '#bPlay'); await page.waitForFunction(() => { return (window as Any).__k11.where?.(); });
}
const EVE = { id: 'e1', name: 'Eve', look: 'f:snowman', size: 1, speed: 1, move: 'stand', color: '', wings: false, item: '', stomp: 'gone', touch: 'hurt' };

test('Easy and Power are the same level: his tools stay, the switch loses nothing and is remembered', async ({ page }) => {
  await open(page); await run(page, (k) => k.builder.make('short'));
  const tools = await page.locator('#btools [data-tool], .btools [data-tool]').count(); expect(tools).toBe(10);
  const before = JSON.stringify(await run(page, (k) => k.builder.build()));
  await mode(page); await expect(page.locator('#pwWorld')).toBeVisible(); expect(await page.locator('.btools [data-tool]').count()).toBe(0);
  await mode(page); expect(await page.locator('.btools [data-tool]').count()).toBe(10);
  expect(JSON.stringify(await run(page, (k) => k.builder.build()))).toBe(before);
  await mode(page); expect((await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).bPower, KEY))).toBe(1);
});

test('at the start of the story: size, speed, the World panel and the enemy maker are open; the other makers show a lock and what opens them', async ({ page }) => {
  await open(page, false); await make(page, { foes: [[12, 10, 'sock']] });
  await tap(page, 12, 10); await expect(page.locator('.card')).toBeVisible(); await press(page, '[data-k=size][data-v="3"]');
  expect((await run(page, (k) => k.builder.build().foes[0]))[3].size).toBe(3); expect(await page.locator('[data-k=move]').count()).toBeGreaterThan(3); await expect(page.locator('.mlock')).toHaveCount(0);
  await press(page, '#cdOk'); await press(page, '#pwWorld'); await press(page, '[data-k=grav][data-v="0"]'); expect((await run(page, (k) => k.builder.build().x.place)).grav).toBe(0); await press(page, '#cdOk');
  await press(page, '#pwMake');
  for (const [k, n] of [['pows', 'Beat 1 castle '], ['art', 'Beat 2 castles '], ['boss', 'Beat 3 castles ']]) { await press(page, `[data-new=${k}]`); await expect(page.locator('#xSay')).toContainText('🔒 ' + n); }
  expect(await run(page, (k) => !!k.builder.build().x.pows)).toBe(false); await press(page, '[data-new=foes]'); await expect(page.locator('#mkBody')).toBeVisible(); expect(await run(page, (k) => !!k.builder.build().x.foes)).toBe(true);
});

test('tap a thing and its card opens; drag moves it; undo brings all of it back; an old copy of the game still sees a story enemy', async ({ page }) => {
  await open(page); await make(page, { foes: [[12, 10, 'snowman'], [18, 10, 'sock']] });
  await tap(page, 12, 10); await press(page, '[data-k=size][data-v="2"]'); await press(page, '[data-k=wings][data-v="1"]'); await press(page, '#cdOk');
  await tap(page, 12, 10, [14, 10]);
  const f = (await saved(page)).foes[0]; expect(f.slice(0, 3)).toEqual([14, 10, 'snowman']); expect(f[3]).toMatchObject({ size: 2, wings: true });
  await press(page, '#bUndo'); expect((await saved(page)).foes[0][0]).toBe(12); await press(page, '#bUndo'); await press(page, '#bUndo'); expect((await saved(page)).foes[0]).toEqual([12, 10, 'snowman']);
  await tap(page, 18, 10); await press(page, '#cdDel'); expect((await saved(page)).foes.length).toBe(1);
  await tap(page, 5, 12); await press(page, '[data-k=to][data-v="1"]'); await expect(page.locator('.card')).toBeVisible();
  await press(page, '#cdOk'); await tap(page, 14, 3); await expect(page.locator('#bPanel h3')).toContainText('This world');
});

test('an enemy made with taps: saved, put down twice, and a change changes them both', async ({ page }) => {
  await open(page); await make(page); await press(page, '#pwMake'); await press(page, '[data-new=foes]');
  await page.locator('#mkName').fill('<b>Zed</b>'); await page.locator('#mkName').blur(); await press(page, '[data-look="b:moose"]'); await press(page, '[data-k=size][data-v="0"]'); await press(page, '[data-k=color][data-v="1"]');
  await press(page, '[data-mt=moves]'); await press(page, '[data-k=move][data-v="1"]'); await press(page, '[data-mt=stomp]'); await press(page, '[data-k=stomp][data-v="1"]'); await press(page, '#mkPut');
  await tap(page, 12, 10); await tap(page, 16, 10);
  let b = await saved(page); expect(b.x.foes[0]).toMatchObject({ id: 'e1', name: 'bZed/b', look: 'b:moose', size: 0, move: 'hop', stomp: 'split' }); expect(b.foes.map((f: Any) => f[3])).toEqual(['e1', 'e1']);
  await press(page, '#pwMake'); await press(page, '[data-own="foes:e1"]'); await press(page, '#mkBin'); await press(page, '#mkBin'); b = await saved(page); expect(b.foes.length).toBe(0); expect(b.x.foes.length).toBe(0);
  await press(page, '#bUndo'); b = await saved(page); expect(b.foes.length).toBe(2); expect(b.x.foes.length).toBe(1);
  await page.reload(); await page.waitForFunction(() => !!(window as Any).KV_BUILDER && (window as Any).KinanLevels?.ready); expect((await saved(page)).x.foes[0].look).toBe('b:moose');
});

test('every look, every move and every stomp plays without an error', async ({ page }) => {
  await open(page); const px = '8'.repeat(256);
  const M = await run(page, (k) => { k.builder.make('short'); const q = k.builder.makers(); return { m: q.MOVE.map((z: Any) => z[0]), s: q.STOMP.map((z: Any) => z[0]), t: q.TOUCH.map((z: Any) => z[0]) }; });
  const looks = ['f:snowman', 'f:robot', 'b:mom', 'a:a1']; let n = 0;
  for (let i = 0; i < Math.max(M.m.length, M.s.length); i++) {
    const foes = looks.map((l, j) => ({ ...EVE, id: 'e' + (j + 1), look: l, move: M.m[(i + j) % M.m.length], stomp: M.s[(i + j) % M.s.length], touch: M.t[(i + j) % M.t.length], size: (i + j) % 4, speed: (i * 3 + j) % 4, wings: (i + j) % 3 === 0, color: j % 2 ? 'rainbow' : '', item: j % 2 ? 'cake' : '' }));
    await run(page, (k, q: Any) => { k.builder.make('short'); const b = k.builder.build(); b.x.foes = q.foes; b.x.art = [{ id: 'a1', name: 'x', px: q.px }]; b.foes = q.foes.map((f: Any, j: number) => [9 + j * 5, 10, 'sock', f.id]); }, { foes, px });
    await press(page, '#bPlay'); await page.waitForTimeout(150);
    n += await run(page, (k) => { let a = 0; for (let t = 0; t < 40; t++) { k.step(10, { right: true, jump: t % 4 < 2 }); a++; } return a; }); await page.waitForTimeout(80);
  }
  expect(n).toBeGreaterThan(200); expect(await run(page, (k) => String(k.builder.makers().err() || ''))).toBe('');
});

/* one fall onto the enemy next to him: what is left of it */
const stomp = async (page: Page, d: Any) => {
  await run(page, (k, q: Any) => { k.builder.make('short'); const b = k.builder.build(); b.start = [10, 1]; b.x.foes = [q]; b.foes = [[10, 10, 'sock', 'e1']]; }, { ...EVE, ...d });
  await press(page, '#bPlay'); await page.waitForTimeout(120);
  return run(page, (k) => { const h0 = k.builder.makers().peek().hp, o = { lost: 0, up: 0, least: 9, most: 0, mad: 0, foeHp: 9 }; for (let t = 0; t < 100; t++) { k.step(1, {}); const h = k.builder.makers().peek(); o.lost = Math.max(o.lost, h0 - h.hp); if (h.foes && !o.lost) o.up = Math.min(o.up, h.vy); o.least = Math.min(o.least, h.foes); o.most = Math.max(o.most, h.foes); o.mad = Math.max(o.mad, h.mad); if (h.foes) o.foeHp = Math.min(o.foeHp, h.foeHp); } return o; });
};
test('what a stomp does: gone, two little ones, angry, three stomps, a bounce, spikes, candles, wings', async ({ page }) => {
  await open(page);
  expect(await stomp(page, { stomp: 'gone' })).toMatchObject({ least: 0, most: 1, lost: 0 });
  expect((await stomp(page, { stomp: 'split' })).most).toBe(2);
  expect(await stomp(page, { stomp: 'angry' })).toMatchObject({ mad: 1, lost: 0 });
  expect((await stomp(page, { stomp: 'three' })).foeHp).toBe(1);
  const b = await stomp(page, { stomp: 'bounce' }); expect(b.least).toBe(1); expect(b.lost).toBe(0); expect(b.up).toBeLessThan(-4);
  expect((await stomp(page, { stomp: 'spiky' })).lost).toBe(1);
  expect(await stomp(page, { stomp: 'prize' })).toMatchObject({ least: 0, lost: 0 });
  expect(await stomp(page, { stomp: 'gone', touch: 'nice', wings: true })).toMatchObject({ lost: 0 });
});

test('a power-up from a gift block works, has its catch, and ends', async ({ page }) => {
  await open(page); await make(page); await press(page, '#pwMake'); await press(page, '[data-new=pows]');
  await press(page, '[data-k=does][data-v="1"]'); await press(page, '[data-k=time][data-v="0"]'); await press(page, '[data-mt=catch]'); await press(page, '[data-k=catch][data-v="1"]'); await press(page, '[data-mt=plook]'); await press(page, '[data-look="k:star"]'); await press(page, '#mkPut');
  await tap(page, 12, 7); const b = await saved(page); expect(b.x.pows[0]).toMatchObject({ does: ['float', 'high'], time: 0, catch: 'slow', look: 'k:star' }); expect(Object.values(b.gifts)).toEqual(['p:p1']);
  await press(page, '#bPlay'); await page.waitForTimeout(150);
  const r = await run(page, (k) => {
    const q = () => k.builder.makers().peek(), top = () => { k.step(30, {}); const y = q().y; let m = y; for (let i = 0; i < 70; i++) { k.step(1, { jump: i < 40, tapJump: i === 0 }); m = Math.min(m, q().y); } k.step(60, {}); return y - m; }, far = () => { const x = q().x; k.step(30, { right: true }); const d = q().x - x; k.step(30, { left: true, right: false }); k.step(20, { left: false }); return d; };
    const j0 = top(), w0 = far(); k.builder.makers().powerOn('p1'); const w1 = far(), j1 = top(), on = q().mine; k.step(320, {}); return { j0, j1, w0, w1, on, off: !q().mine };
  });
  expect(r.j1).toBeGreaterThan(r.j0 * 1.3); expect(r.w1).toBeLessThan(r.w0 * 0.8); expect(r).toMatchObject({ on: true, off: true });
});

test('every power and every catch runs without an error; the story and a plain level are not touched', async ({ page }) => {
  await open(page); const Q = await run(page, (k) => { k.builder.make('short'); const q = k.builder.makers(); return { d: q.DOES.map((z: Any) => z[0]), c: q.CATCH.map((z: Any) => z[0]) }; });
  await play(page, { x: { pows: Q.d.map((d: string, i: number) => ({ id: 'p' + (i + 1), name: d, look: 'k:cake', does: [d], time: 0, catch: Q.c[i % Q.c.length] })) }, foes: [[14, 10, 'sock'], [18, 10, 'sock']] });
  await run(page, (k, n: number) => { for (let i = 1; i <= n; i++) { k.builder.makers().powerOn('p' + i); k.step(60, { right: i % 2 > 0, left: i % 2 < 1, tapFire: true, jump: i % 3 > 0 }); } k.step(400, {}); }, Q.d.length); await page.waitForTimeout(100);
  await make(page); await press(page, '#bPlay'); await page.waitForTimeout(100); expect(await run(page, (k) => k.builder.makers().feel())).toBe(null);
});

test('the World: Moon jumps higher, a bouncy floor bounces, wind pushes but never off an edge, hearts', async ({ page }) => {
  await open(page);
  const jump = async (place: object) => { await run(page, (k, q: Any) => { k.builder.make('short'); k.builder.build().x.place = q; }, place); await press(page, '#bPlay'); await page.waitForTimeout(120); return run(page, (k) => { k.step(30, {}); const y = k.builder.makers().peek().y, x = k.builder.makers().peek().x; let t = y; for (let i = 0; i < 120; i++) { k.step(1, { jump: i < 60, tapJump: i === 0 }); t = Math.min(t, k.builder.makers().peek().y); } let hops = 0; for (let i = 0; i < 120; i++) { k.step(1, {}); if (k.builder.makers().peek().y < y - 3) hops++; } return { h: y - t, hops, x: k.builder.makers().peek().x - x, hp: k.builder.makers().peek().hp }; }); };
  const a = await jump({}), m = await jump({ grav: 0 }), hv = await jump({ grav: 3 }), bo = await jump({ bounce: 2 }), w = await jump({ wind: 4 }), one = await jump({ hearts: 1, ice: true, dark: true, sky: 'rain' });
  expect(m.h).toBeGreaterThan(a.h * 1.6); expect(hv.h).toBeLessThan(a.h); expect(a.hops).toBe(0); expect(bo.hops).toBeGreaterThan(20); expect(w.x).toBeGreaterThan(40); expect(Math.abs(a.x)).toBeLessThan(3); expect(one.hp).toBe(1);
});

test('the pixel paint: pen, mirror, fill, undo; the drawing becomes an enemy', async ({ page }) => {
  await open(page); await make(page); await press(page, '#pwMake'); await press(page, '[data-new=art]'); await press(page, '[data-pm]'); await press(page, '[data-ink="4"]');
  const box = (await page.locator('#pxPad').boundingBox())!, u = box.width / 16; await page.mouse.click(box.x + 2.5 * u, box.y + 5.5 * u);
  let px = (await saved(page)).x.art[0].px as string; expect(px.length).toBe(256); expect([px[5 * 16 + 2], px[5 * 16 + 13]]).toEqual(['4', '4']);
  await press(page, '[data-pt=fill]'); await page.mouse.click(box.x + 8.5 * u, box.y + 12.5 * u); px = (await saved(page)).x.art[0].px; expect(px.indexOf('.')).toBe(-1); await press(page, '#pxUndo'); expect(((await saved(page)).x.art[0].px as string).split('4').length).toBe(3);
  await press(page, '#pxFrom'); await press(page, '[data-from=snowman]'); expect(((await saved(page)).x.art[0].px as string).replace(/\./g, '').length).toBeGreaterThan(60);
  await press(page, '#pxFoe'); expect((await saved(page)).x.foes[0].look).toBe('a:a1'); await press(page, '#mkPut'); await tap(page, 12, 10); await press(page, '#bPlay'); await page.waitForTimeout(150); await run(page, (k) => k.step(60, { right: true }));
});

test('a broken save opens, plays and gives no more than the buttons do', async ({ page }) => {
  await open(page);
  await play(page, { x: { foes: [{ id: 'e1', look: 'f:nobody', size: 99, speed: 'x', move: 'teleport' }, 7, { id: 'e2', look: 'a:a9' }], pows: [{ id: 'p1', does: 'all', time: -4, look: {} }], art: [{ id: 'a1', px: 'zz' }], place: { grav: 1e9, wind: 'up', hearts: 500 } }, foes: [[12, 10, 'sock', 'e1'], [14, 10, 'sock', 'e2'], [16, 10, 'sock', 'gone'], [18, 10, 'nobody', { size: 7 }]] });
  await run(page, (k) => { k.builder.makers().powerOn('p1'); k.builder.makers().powerOn('nope'); k.step(200, { right: true }); }); expect(await run(page, (k) => k.builder.makers().peek().hp)).toBeLessThan(10);
});

for (const id of ['point', 'place', 'foemaker', 'powmaker', 'paint']) test(`the lesson "${id}" can be done from its first bubble to the flag`, async ({ page }) => {
  await open(page); await run(page, (k, l: string) => k.builder.startLesson(l), id);
  if (id === 'point') { await tap(page, 20, 10); await press(page, '[data-k=size][data-v="0"]'); await press(page, '#cdOk'); }
  if (id === 'place') { await press(page, '#pwWorld'); await press(page, '[data-k=grav][data-v="0"]'); await press(page, '#cdOk'); }
  if (id === 'foemaker') { await press(page, '[data-k=size][data-v="0"]'); await press(page, '[data-mt=moves]'); await press(page, '[data-k=move][data-v="6"]'); await press(page, '[data-k=item][data-v="1"]'); await press(page, '#mkPut'); await tap(page, 22, 10); }
  if (id === 'powmaker') { await press(page, '[data-k=does][data-v="1"]'); await press(page, '[data-mt=catch]'); await press(page, '[data-k=catch][data-v="1"]'); await press(page, '#mkPut'); await tap(page, 12, 7); }
  if (id === 'paint') { const box = (await page.locator('#pxPad').boundingBox())!, u = box.width / 16; await page.mouse.click(box.x + 4.5 * u, box.y + 6.5 * u); await press(page, '#pxFoe'); await press(page, '#mkPut'); await tap(page, 22, 10); }
  await expect(page.locator('.btools')).toContainText('Play'); await press(page, '#bPlay'); await page.waitForTimeout(150);
  /* he plays it: the gift first where there is one, then to the right with a jump at every edge and enemy */
  const won = await run(page, (k, l: string) => {
    if (l === 'powmaker') { const q = () => k.builder.makers().peek(); for (let r = 0; r < 5 && !q().mine; r++) { for (let n = 0; n < 60 && Math.abs(q().x - 197) > 4; n++) { const d = q().x < 197; k.step(2, { right: d, left: !d }); k.step(12, { left: false, right: false }); } for (let i = 0; i < 45; i++) k.step(1, { jump: i < 30, tapJump: i === 0 }); for (let i = 0; i < 420 && !q().mine; i++) k.step(1, { jump: false }); } if (!q().mine) return 'no power ' + JSON.stringify(q()); }
    for (let i = 0; i < 2600; i++) { const q = k.builder.makers().peek(); if (q.x > 560) return 'flag'; k.step(1, { right: true, jump: q.edge || q.air, tapJump: q.edge && !q.air }); } return JSON.stringify(k.builder.makers().peek());
  }, id);
  expect(won).toBe('flag'); await expect(page.locator('#lsBack')).toBeVisible({ timeout: 15_000 });
});
