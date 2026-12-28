/* The flag survives a lost page (2026-12-23): a tablet that throws the page away in the middle of a Christmas level brings him back to
   his last flag. Restart starts over, a finished level forgets it, a broken note does no harm, the original levels know nothing of it. */
import { expect, test, type Page } from '@playwright/test';

const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html?devtools=1&xmas=1`;
type Flag = { id: string; x: number; y: number; got: number; boots: boolean; when: number };
type K11 = { xflag: (f?: Flag | null) => Flag | null; playLevel: (id: string) => unknown; storyStop: () => void; godMode: (on: boolean) => void; teleport: (x: number) => void; step: (n: number, hold?: Record<string, boolean>) => unknown;
  petWorld: () => { P: { x: number; y: number; h: number; boots?: boolean }; L: { levelId: string; goal: { x: number }; s2: { cps: { x: number; y: number }[] } } } };
type Win = { __k11: K11; KinanLevels?: { ready?: boolean } };
async function map(page: Page) {
  await page.goto(URL); await page.waitForFunction(() => { const w = window as unknown as Win; return !!(w.__k11 && w.KinanLevels && w.KinanLevels.ready); });
  await expect(page.locator('#owPlay')).toBeVisible();
  await page.evaluate(() => (window as unknown as { __k11: { filmSeen: () => void } }).__k11.filmSeen());   /* (the 3D opening has tests of its own: xmas-films.spec.ts) */
}
const at = (page: Page) => page.evaluate(() => { const w = (window as unknown as Win).__k11.petWorld(); return { id: w.L.levelId, x: Math.round(w.P.x) }; });
const toFlag = (page: Page, k: number) => page.evaluate((n) => { const g = (window as unknown as Win).__k11; g.storyStop(); g.godMode(true); const c = g.petWorld().L.s2.cps.filter((q) => q.x > 200)[n]; g.teleport(c.x); g.petWorld().P.y = c.y - g.petWorld().P.h; g.step(4, {}); return Math.round(c.x); }, k);

test('the page is gone in the middle of a level: PLAY goes on at the flag, Restart at the start, a clear forgets it', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await map(page); await page.locator('#owPlay').click(); await expect(page.locator('#stage')).toBeVisible();
  const start = await at(page), flag = await toFlag(page, 1);
  await map(page);   /* a fresh page: nothing but the save is left */
  await page.locator('#owPlay').click(); await expect(page.locator('#stage')).toBeVisible();
  let now = await at(page); expect(now.id).toBe(start.id); expect(Math.abs(now.x - flag)).toBeLessThan(20);
  await expect(page.locator('#toast')).toContainText('BACK AT YOUR FLAG');
  await page.locator('#menuBtn').click(); await page.locator('#restartBtn').click(); await page.waitForTimeout(600); await page.locator('#restartBtn').click();   /* (it asks: Sure? Tap again; a double tap is one tap) */
  await expect.poll(async () => (await at(page)).x).toBeLessThan(200);
  expect(await page.evaluate(() => (window as unknown as Win).__k11.xflag())).toBeNull();
  await toFlag(page, 0); expect(await page.evaluate(() => (window as unknown as Win).__k11.xflag())).not.toBeNull();
  await page.evaluate(() => { const g = (window as unknown as Win).__k11, w = g.petWorld(); g.teleport(w.L.goal.x + 4); g.step(6, {}); });
  expect(await page.evaluate(() => (window as unknown as Win).__k11.xflag())).toBeNull();
  await map(page);   /* (the map celebrates the win first) */
  await expect(async () => { if (await page.locator('#stage').isHidden()) await page.locator('#owPlay').click({ timeout: 1500 }); await expect(page.locator('#stage')).toBeVisible({ timeout: 1500 }); now = await at(page); }).toPass({ timeout: 30000 });
  expect(now.x).toBeLessThan(200); expect(errors).toEqual([]);
});

test('a note that makes no sense, or is old, or is of another level: he starts at the start', async ({ page }) => {
  test.setTimeout(90000);   /* (ten fresh pages, three seconds each: 29.5 s on this machine before anything went wrong) */
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await map(page); await page.locator('#owPlay').click(); await expect(page.locator('#stage')).toBeVisible(); const { id } = await at(page); await toFlag(page, 0);
  const good = (await page.evaluate(() => (window as unknown as Win).__k11.xflag())) as Flag;
  for (const bad of [{ ...good, x: 1234.5 }, { ...good, x: null }, { ...good, when: Date.now() - 3 * 864e5 }, { ...good, when: 'x' }, { ...good, id: id + '9' }, { id }, 'nonsense', 7, []]) {
    await page.evaluate((b) => { const s = JSON.parse(localStorage.getItem('kinan-remaster-v1') || '{}'); s.xflag = b; localStorage.setItem('kinan-remaster-v1', JSON.stringify(s)); localStorage.setItem('kinan-remaster-v1-backup', JSON.stringify(s)); }, bad);
    await map(page); await page.locator('#owPlay').click(); await expect(page.locator('#stage')).toBeVisible();
    expect((await at(page)).x, JSON.stringify(bad)).toBeLessThan(200);
  }
  expect(errors).toEqual([]);
});

test('an original level keeps no flag', async ({ page }) => {
  await map(page);
  const r = await page.evaluate(() => { const g = (window as unknown as Win).__k11; g.xflag(null); g.playLevel('1-2'); g.storyStop(); g.godMode(true); for (let i = 1; i < 30; i++) { g.teleport((g.petWorld().L.goal.x * i) / 31); g.step(5, {}); } return g.xflag(); });
  expect(r).toBeNull();
});
