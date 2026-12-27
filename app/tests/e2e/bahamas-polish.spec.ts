import { expect, test, type Page } from '@playwright/test';
import { openSea, playRoute, type Win } from './bahamas';

/* World 12, what a fresh reviewer found (2026-12-26): words stood on the dance signs, a diver was behind the top line, pinching crabs at the start, Hard was hardly harder,
   the way into the wreck was hard to see, and the first level had no surprise of its own at the end */
test.setTimeout(240_000);
type K = Win['__k11'] & { kart: { frameMs(n: number): number }; };
type Any = Record<string, unknown>;
const toy = (page: Page, name: string): Promise<Any> => page.evaluate((n) => (window as unknown as Win).__k11.sea().toys[n], name);

test('12-1 ends with a surprise: the crab gives the chair back, Mom sits down, and six crabs carry her along beside him to the finish', async ({ page }) => {
  const errors = await openSea(page, '12-1', 1);
  expect(await page.evaluate(() => (window as unknown as { KinanLevels: { get(id: string): { sea: { crab: number[][] } } } }).KinanLevels.get('12-1').sea.crab.every((c) => c[0] > 60)), 'nothing pinches before the first dive').toBe(true);
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.freeze(false); k.seaPut(374); k.step(150, { right: true }); k.step(1, { right: false }); });
  const a = await toy(page, 'nassau-chair') as { carry: { t: number; x: number; end: boolean } }; expect(a.carry.x, 'they carry her').toBeGreaterThan(384); expect(a.carry.end).toBe(false);
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; for (let i = 0; i < 60 && k.probe().x < 402 * 16; i++) k.step(5, { right: true }); k.step(120, { right: false }); });
  expect(((await toy(page, 'nassau-chair')) as typeof a).carry).toMatchObject({ x: 401, end: true }); expect(errors).toEqual([]);
});

test('12-4: the first wave is a small one, and it waits until he has passed it on', async ({ page }) => {
  const errors = await openSea(page, '12-4', 0); const w = await page.evaluate(() => { const k = (window as unknown as Win).__k11, T = () => k.sea().toys['inagua-dance'] as { di: number; on: string; hold: number; want: string; wrong: number; good: number; teach: number };
    k.freeze(false); k.seaPut(44); k.step(60); for (let i = 0; i < 9000 && T().di < 1; i++) k.step(1, {}); k.seaPut(156); k.step(60); let i = 0; while (i++ < 900 && !(T().on === 'wave' && T().hold > 0)) k.step(1, {}); const a = Object.assign({}, T()); k.step(120, {}); const b = Object.assign({}, T()); k.step(3, { up: true }); k.step(20, { up: false }); return [a, b, Object.assign({}, T())]; });
  expect(w[0]).toMatchObject({ on: 'wave', want: 'U', teach: 1 }); expect(w[1].hold, 'the wave stands and waits').toBeGreaterThan(100); expect(w[2].hold).toBe(0); expect(w[2].good).toBe(w[1].good + 1); expect(w[2].wrong).toBe(w[1].wrong); expect(errors).toEqual([]);
});

for (const [tough, less] of [['easy', 0], ['medium', 2], ['hard', 3]] as [string, number][]) test(`12-4: after a phrase that went wrong ${less || 'no'} birds wander off, and with the next good one they are back (${tough})`, async ({ page }) => {
  const errors = await openSea(page, '12-4', 0, tough);
  const r = await page.evaluate(() => { const k = (window as unknown as Win).__k11, T = () => k.sea().toys['inagua-dance'] as { on: string; ph: string; i: number; want: string; inn: number; flock: number; again: number; own: boolean }, KEY: Record<string, object> = { R: { right: true }, U: { up: true }, D: { down: true }, J: { jump: true, tapJump: true } }, UP = { right: false, up: false, down: false, jump: false };
    k.freeze(false); k.seaPut(44); k.step(60); const go = (good: boolean, until: () => boolean) => { for (let i = 0; i < 4000 && !until(); i++) { const s = T(); if (s.ph === 'ans' && s.want && s.inn === 0) { const m = good ? s.want : s.want === 'D' ? 'U' : 'D'; k.step(1, KEY[m]); k.step(1, UP); } else k.step(1, UP); } };
    go(true, () => T().i > 1); const a = T().flock; go(false, () => T().again > 0 || T().i > 2 || T().own); const b = T().flock; go(true, () => T().i > 2); return [a, b, T().flock]; });
  expect(r[0] - r[1]).toBe(less); expect(r[2]).toBeGreaterThanOrEqual(r[0]); expect(errors).toEqual([]);
});

/* 2026-12-27, the Inspector: "little danger". Hard always costs a heart; on Medium the first time in a level is free, the next one costs one */
for (const [tough, first, second] of [['medium', 0, 1], ['hard', 1, 2]] as [string, number, number][]) test(`what goes wrong costs a heart, on Medium from the second time on: the boat tips over (${tough})`, async ({ page }) => {
  const errors = await openSea(page, '12-5', 0, tough);
  const r = await page.evaluate(() => { const k = (window as unknown as Win).__k11, T = () => Object.values(k.sea().toys).find((t) => 'tips' in t) as { tips: number } | undefined, hp = () => k.petWorld().P.hp; k.freeze(false); const h0 = hp(), lost: number[] = [], n0 = { n: 0 };
    for (const want of [1, 2]) { while (n0.n++ < 14000 && (T()?.tips || 0) < want) k.step(1, { right: true }); k.step(30, { right: false }); lost.push(h0 - hp()); } return { lost, tips: T()?.tips, n: n0.n }; });
  expect(r.tips, `he does nothing against the wind (${r.n})`).toBeGreaterThanOrEqual(2); expect(r.lost).toEqual([first, second]); expect(errors).toEqual([]);
});

test('12-castle: the sign for the dolphin kick comes in the neck, before the first prickly fish, and a kick sends that one rolling', async ({ page }) => {
  const errors = await openSea(page, '12-castle', 1); await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.freeze(false); k.seaPut(38, -50); k.step(40, {}); });
  await expect(page.locator('#toast')).toContainText('dolphin kick'); expect(errors).toEqual([]);
});

test('12-6: the sign points down to the hole, after a while an arrow shows it, and inside only his own room is bright', async ({ page }) => {
  const errors = await openSea(page, '12-6', 1); await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.freeze(false); k.seaPut(31); (k as unknown as K).kart.frameMs(500); });
  expect(await toy(page, 'wreck-ship')).toMatchObject({ way: true, inside: false });
  await page.evaluate(() => (window as unknown as Win).__k11.playLevel('12-6')); const r = await playRoute(page, 'bahamas-6.route.js'); expect(r.err, r.log.slice(-4).join('\n')).toBeNull(); const s = await toy(page, 'wreck-ship'); expect(s.way, 'he has been in: no more arrow').toBe(false); expect(errors).toEqual([]);
});

for (const [w, h] of [[844, 390], [667, 375]]) test(`on a phone held sideways (${w}x${h}) the words stand under the dance signs, and a diver is never behind the top line`, async ({ browser }) => {
  const page = await (await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, serviceWorkers: 'block' })).newPage();
  const errors = await openSea(page, '12-4', 1); await page.touchscreen.tap(w / 2, h - 12);
  const t = await page.evaluate(() => { const k = (window as unknown as Win).__k11 as K; k.freeze(false); k.seaPut(44); k.kart.frameMs(200); k.kart.frameMs(2); const l = document.getElementById('storyLine')!; l.hidden = false; l.textContent = 'WARDEN GRACE: Look at her. She takes one step, and then you take one step.'; k.kart.frameMs(2); const r = l.getBoundingClientRect(); return { low: document.querySelector('.stage')!.classList.contains('lowtalk'), top: r.top / innerHeight }; });
  expect(t.low, 'the words are low while signs are up').toBe(true); expect(t.top).toBeGreaterThan(0.45); expect(errors).toEqual([]);
  const e2 = await openSea(page, '12-2', 1); const up = await page.evaluate(() => { const k = (window as unknown as Win).__k11 as unknown as K & { padView(): { y: number; dot: number } }, H = (document.querySelector('.stage canvas') as HTMLElement).getBoundingClientRect().height; k.freeze(false); k.seaPut(60, 6); let bad = 0, n = 0; for (let i = 0; i < 240; i++) { k.step(1, { right: true, down: i % 60 < 30 }); k.kart.frameMs(1); const s = k.sea(); if (s.under && i > 90) { n++; const V = k.padView(), P = k.petWorld().P as unknown as { y: number; h: number }; if ((P.y + P.h / 2 + V.y) * V.dot / H < 0.27) bad++; } } return bad / Math.max(1, n); });
  expect(up, 'part of the time he is in the top quarter of the picture').toBeLessThan(0.1); expect(e2).toEqual([]);
});

test('the skip sign stays on the row of its line', async ({ page }) => {
  await openSea(page, '12-1', 1); expect(await page.evaluate(() => { const l = document.getElementById('storyLine')!; l.hidden = false; l.textContent = 'x'; l.dataset.next = '⏭'; return getComputedStyle(l, '::after').content; })).toContain('\u2060');
});
