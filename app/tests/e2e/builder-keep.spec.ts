import { expect, test, type Browser, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';

/* Keep my things (builder/keep.js): everything he made in one file, and back on any device. It adds; it never replaces or deletes. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`, KEY = 'kinan-remaster-v1';
const SAVE = { unlocked: 12, beaten: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, bTour: 1, bonus3dMoved: true, bah12: true };
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
async function start(page: Page, save: Any = SAVE) {
  page.on('pageerror', (e) => { throw e; }); await page.addInitScript(([k, s]) => { if (!localStorage.getItem('seeded')) { localStorage.setItem('seeded', '1'); localStorage.setItem(k, s); } }, [KEY, JSON.stringify(save)] as const);
  await page.goto(BASE); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; }); await page.evaluate(() => (window as Any).__k11.builder.menu()); await expect(page.locator('#kkGo')).toBeVisible();
}
const run = (page: Page, f: (k: Any, a: Any) => Any, a: Any = null): Promise<Any> => page.evaluate(([s, q]) => (0, eval)('(' + s + ')')((window as Any).__k11, q), [f.toString(), a] as Any);
const saved = (page: Page): Promise<Any> => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), KEY);
const other = async (browser: Browser, save: Any = SAVE) => { const c = await browser.newContext(), p = await c.newPage(); await start(p, save); return p; };
/* an old copy of a story stage, a new level, a world with both, a stage and a track with a hill */
const make = (page: Page) => run(page, (k) => {
  k.builder.copy(2); k.builder.make('short'); k.builder.menu(); const P = JSON.parse(localStorage.getItem('kinan-remaster-v1')!); void P; return null;
}).then(() => page.evaluate((k) => {
  const p = JSON.parse(localStorage.getItem(k)!), [a, b] = p.builds; a.name = 'Old copy'; b.name = 'New one'; a.folder = 'done';
  p.builds.push({ ...b, id: 'twin', name: 'New one 2' });   /* two of the same on purpose: both come along */
  p.myWorlds = [{ id: 'wabc', name: 'My land', look: 2, lv: [{ b: a.id, at: [0, 4] }, { b: b.id, at: [3, 2] }], castle: null, secret: null, done: { [a.id]: 1 }, found: 0 }];
  p.myArenas = [{ id: 'aone', name: 'Boing', theme: 0, f: [5, 21], t: [[8, 3, 7], [9, 3, 7]] }];
  p.myTracks = [{ id: 'tone', name: 'Zoom', theme: 'playground', w: 1, size: 1536, pts: Array.from({ length: 10 }, (_, i) => [Math.round(768 + 480 * Math.cos(i * 0.6283)), Math.round(768 + 420 * Math.sin(i * 0.6283))]), up: [[0.5, 2]], old: 1 }];
  localStorage.setItem(k, JSON.stringify(p));
}, KEY)).then(() => page.reload()).then(() => page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; })).then(() => run(page, (k) => k.builder.menu())).then(() => expect(page.locator('#kkGo')).toBeVisible());

test('a file from one device: everything is there on the other one, plays, and comes only once', async ({ page, browser }) => {
  test.setTimeout(120_000); await start(page); await make(page); await expect(page.locator('.kkdot')).toHaveText('6'); await page.locator('#kkGo').click(); await expect(page.locator('.kkbox').first()).toContainText('3 levels, 1 world, 1 stage, 1 track');
  const file = await page.evaluate(async () => { const K = (window as Any).__k11.builder.keep(); return K.text(await K.code()); });
  const two = await other(browser, { ...SAVE, wallet: 3 }); await run(two, (k) => { k.builder.make('medium'); k.builder.menu(); }); const before = await saved(two);
  await two.locator('#kkGo').click(); await two.setInputFiles('#kkIn', { name: 'mine.txt', mimeType: 'text/plain', buffer: Buffer.from(file) }); await expect(two.locator('.kkone')).toContainText('3 levels, 1 world, 1 stage, 1 track'); await two.locator('#kkAdd').click();
  const p = await saved(two), q = await saved(page); expect(p.wallet).toBe(3); expect(p.builds[0]).toEqual(before.builds[0]); expect(p.builds.map((b: Any) => b.name).slice(1)).toEqual(['Old copy', 'New one', 'New one 2']); expect(p.builds[1].folder).toBe('done');
  for (const i of [0, 1]) { const strip = (b: Any) => { const o = { ...b }; for (const n of ['id', 'made', 'from', 'folder', 'mail', 'name', 'won', 'best', 'ts']) delete o[n]; return o; }; expect(strip(p.builds[i + 1])).toMatchObject({ g: strip(q.builds[i]).g, foes: strip(q.builds[i]).foes, candles: strip(q.builds[i]).candles }); }
  expect(p.myWorlds[0]).toMatchObject({ name: 'My land', look: 2, lv: [{ b: p.builds[1].id }, { b: p.builds[2].id }], done: { [p.builds[1].id]: 1 } }); expect(p.myArenas[0]).toMatchObject({ name: 'Boing', t: [[8, 3, 7], [9, 3, 7]] }); expect(p.myTracks[0]).toMatchObject({ name: 'Zoom', up: [[0.5, 2]], old: 1 });
  await run(two, (k, c: string) => { void k.builder.worlds().enter(c); }, file); await expect(two.locator('.kkone')).toContainText('You have all of it already'); expect((await saved(two)).builds.length).toBe(4);
  await run(two, (k) => { k.builder.play(1); k.step(30, { right: true }); }); await expect(two.locator('#stageLbl')).toHaveCount(1); await two.context().close();
});

test('saving the file: the download opens again, and the number goes away until he makes something new', async ({ page }) => {
  await start(page); await make(page); await page.locator('#kkGo').click(); await page.waitForTimeout(400);
  await page.evaluate(() => { (navigator as Any).canShare = undefined; }); const wait = page.waitForEvent('download'); await page.locator('#kkFile').click(); const d = await wait; expect(d.suggestedFilename()).toMatch(/^kinan-builder-\d{4}-\d\d-\d\d\.txt$/); expect(readFileSync((await d.path())!, 'utf8')).toMatch(/KA[01]\.[\w-]+\.[0-9a-z]{7}/);
  await expect(page.locator('.kkbox').first()).toContainText('All safe'); await page.locator('#kkBack').click(); await expect(page.locator('.kkdot')).toHaveCount(0); await run(page, (k) => { k.builder.make('short'); k.builder.menu(); }); await expect(page.locator('.kkdot')).toHaveText('1');
});

test('broken, cut off, foreign and full: told in plain words, and nothing he has is touched', async ({ page }) => {
  test.setTimeout(120_000); await start(page); await make(page); const code: string = await page.evaluate(async () => (window as Any).__k11.builder.keep().code()), before = JSON.stringify((await saved(page)).builds);
  const say = async (t: string) => { await run(page, (k) => k.builder.keep().open()); await page.setInputFiles('#kkIn', { name: 'x.txt', mimeType: 'text/plain', buffer: Buffer.from(t) }); };
  await say(code.slice(0, -40)); await expect(page.locator('#kkSay')).toContainText(/missing|work/); await say('hello'); await expect(page.locator('#kkSay')).toContainText('work'); await say(code.replace(/.{20}(.{8})$/, 'AAAAAAAAAAAAAAAAAAAA$1')); await expect(page.locator('#kkSay')).toContainText('missing or wrong');
  const evil = await page.evaluate(async () => (window as Any).__k11.builder.worlds().code('A', { v: 1, lv: [null, 7, { w: 5 }, { name: '<img src=x onerror=alert(1)>', w: 9e9, theme: 0 }], w: [{ name: '<b>', lv: [{ b: 'nope' }] }, 4], a: ['x', { f: 'q' }], t: [{ pts: [[1, 2]] }] })); await say(evil); await expect(page.locator('.kkone')).toContainText('broken'); expect(await page.locator('.kkone img').count()).toBe(0);
  await page.locator('#kkNo').click(); expect(JSON.stringify((await saved(page)).builds)).toBe(before);
  /* fifty levels already: it says so, and adds what there is room for */
  const full = await run(page, () => { const p = JSON.parse(localStorage.getItem('kinan-remaster-v1')!); const b = p.builds[1], L = Array.from({ length: 49 }, (_, i) => ({ ...b, id: 'z' + i, name: 'L' + i, candles: [[10 + i % 30, 5], [3 + (i / 30 | 0), 4]] })); p.builds = L; p.myWorlds = []; p.myArenas = []; p.myTracks = []; return p; });
  const c = await page.context().browser()!.newContext(), two = await c.newPage(); await start(two, full); await two.locator('#kkGo').click(); await two.setInputFiles('#kkIn', { name: 'x.txt', mimeType: 'text/plain', buffer: Buffer.from(code) }); await expect(two.locator('.kkone')).toContainText('No room for 2'); await two.locator('#kkAdd').click(); const p = await saved(two); expect(p.builds.length).toBe(50); expect(p.builds.slice(0, 49).map((b: Any) => b.name)).toEqual(full.builds.map((b: Any) => b.name)); await c.close();
});
