import { expect, test } from '@playwright/test';

/* The Inspector's small faults of 2026-12-27: the tracks stood on page 2, the pictures of "Jump to a world" were cut thin, the cross covered the lower left of the picture */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
const beaten = (n: number) => { const o: Record<string, number> = {}; for (let k = 1; k <= n; k++) for (const s of ['1', '2', '3', '4', 'fort', '5', '6', '7', '8', 'castle']) o[`${k}-${s}`] = 1; return o; };
const SAVE = { unlocked: 165, introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', bonus3dMoved: true, muted: true, worldsName: true, bah12: true, s2JapanSeen: true, s2FinalSeen: true, endingSeen: true, beltSeen: 12, levelsBeaten: beaten(15), wmap: { w: 15, at: 0 } };
let errors: string[] = [];
test.beforeEach(async ({ page }) => { errors = []; page.on('pageerror', (e) => errors.push(e.message)); await page.addInitScript((s) => localStorage.setItem('kinan-remaster-v1', s), JSON.stringify(SAVE)); });
test.afterEach(() => { expect(errors).toEqual([]); });
const go = async (page: Any, w: number, h: number) => { await page.setViewportSize({ width: w, height: h }); await page.goto(BASE); await page.waitForFunction(() => (window as Any).__k11 && (window as Any).KinanLevels?.ready); };

for (const [w, h] of [[1366, 768], [1024, 768], [768, 1024]]) test(`Family Kart: the open tracks stand on one page, the locked ones behind one card, on one page too (${w}x${h})`, async ({ page }) => {
  await go(page, w, h); await page.locator('#titleKart').click(); await page.locator('#kRace').click(); await page.locator('.ptab', { hasText: 'Track' }).click(); await expect(page.locator('.picbtn[data-track]').first()).toBeVisible(); await page.waitForTimeout(500);
  const see = () => page.evaluate(() => { const B = [...document.querySelectorAll('.picbtn[data-track]')].map((b) => b.getBoundingClientRect()).filter((q) => q.width > 1); return { n: B.length, inside: B.filter((q) => q.width > 40 && q.top >= 0 && q.bottom <= innerHeight + 1 && q.right <= innerWidth + 1).length, pager: [...document.querySelectorAll('button')].filter((b) => /Page/.test(b.parentElement!.textContent || '') && b.getBoundingClientRect().width > 0 && getComputedStyle(b.parentElement!).visibility !== 'hidden').length }; });
  const a = await see(); expect(a.n).toBeGreaterThanOrEqual(6); expect(a.inside).toBe(a.n); await page.locator('#partyShut').click(); await expect(page.locator('#partyShut')).toHaveText(/Your tracks/); const b = await see(); expect(b.inside).toBe(b.n); expect(a.n + b.n, 'every track is in one of the two').toBeGreaterThanOrEqual(16);
  await page.locator('#partyShut').click(); expect((await see()).n).toBe(a.n);
});

for (const [w, h] of [[844, 390], [390, 844], [1366, 768]]) test(`the arrows beside the track and the stage change it without leaving the page (${w}x${h})`, async ({ page }) => {
  for (const [id, race] of [['#titleKart', '#kRace'], ['#titleBrawl', '#smCpu']]) {
    await go(page, w, h); await page.locator(id).click(); await page.locator(race).click(); const where = page.locator('.wherebtn').first(), [l, r] = [page.locator('.whs').first(), page.locator('.whs').nth(1)]; await expect(where).toBeVisible();
    if (h < 420) { await expect(l).toBeHidden(); const n = (await where.innerText()).trim(); await where.click(); await expect(page.locator('.ptab.on')).toHaveText(id === '#titleKart' ? 'Track' : 'Stage'); expect(n.length).toBeGreaterThan(3); continue; }   /* (2026-12-28: held sideways the name alone, one tap from all the pictures) */
    const a = (await where.innerText()).trim(); await r.click(); await expect(where).not.toHaveText(a); await l.click(); await expect.poll(async () => (await where.innerText()).trim()).toBe(a);
    for (const b of [l, r]) { const q = (await b.boundingBox())!; expect(Math.min(q.width, q.height)).toBeGreaterThanOrEqual(36); expect(q.x).toBeGreaterThanOrEqual(0); expect(q.x + q.width).toBeLessThanOrEqual(w); }
    expect(await where.evaluate((e) => e.scrollWidth - e.clientWidth), 'the name is not cut').toBeLessThanOrEqual(1);
  }
});

for (const [w, h] of [[844, 390], [667, 375], [390, 844], [820, 1180], [1366, 768]]) test(`Jump to a world: fifteen pictures with their names under them, all on the page, nothing cut (${w}x${h})`, async ({ page }) => {
  await go(page, w, h); await page.evaluate(() => { document.querySelector<HTMLElement>('#menuBtn')!.click(); document.querySelector<HTMLElement>('#jumpBtnP')!.click(); }); await expect(page.locator('.jworld')).toHaveCount(15);
  const r = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.jworld')].map((e) => { const q = e.getBoundingClientRect(), v = e.querySelector('.jview')!.getBoundingClientRect(); return { name: e.innerText.replace(/\s+/g, ' '), h: v.height, wide: v.width / v.height, out: q.bottom > innerHeight + 1 || q.right > innerWidth + 1, cut: [...e.querySelectorAll<HTMLElement>('b,span,small')].some((s) => s.scrollWidth > s.clientWidth + 1) }; }));
  for (const c of r) { expect(c.h, c.name).toBeGreaterThan(40); expect(c.wide, c.name + ': a picture, not a strip').toBeLessThan(3.4); expect(c.out, c.name).toBe(false); expect(c.cut, c.name).toBe(false); }
});

test('held sideways the arms of the cross for up and down are hardly there until they are of use; every arm still works', async ({ page, hasTouch }) => {
  test.skip(!hasTouch, 'no touch pad on a computer'); await go(page, 844, 390); await page.evaluate(() => (window as Any).__k11.playLevel('12-5')); const box = page.locator('#pad .xplus'); await expect(box).toBeVisible(); await page.evaluate(() => (window as Any).__k11.freeze(true));
  const see = () => page.evaluate(() => ['.xh', '.xu', '.xd'].map((s) => +getComputedStyle(document.querySelector('#pad ' + s)!).opacity)); await page.waitForTimeout(400); const a = await see(); expect(a[0]).toBe(1); expect(a[1]).toBeLessThan(0.5); expect(a[2]).toBeLessThan(0.5);
  await page.evaluate(() => document.querySelector('.dpad [data-k="down"]')!.classList.add('useful')); await expect.poll(async () => (await see())[2]).toBe(1);
  const s = (await box.boundingBox())!; expect(Math.min(s.width, s.height), 'as big as it was').toBeGreaterThan(140);
});
