/* A tap on a stop of the world map (2026-12-25, the review: "tapping a stop does nothing"): Kinan walks there stop by stop, as far as the path is open;
   a tap on the stop he stands on plays it. The arrows and PLAY work as before. */
import { expect, test } from '@playwright/test';

/* eslint-disable @typescript-eslint/no-explicit-any */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
test.setTimeout(120_000);
test('tap a stop: he walks there; tap where he stands: the level starts; a closed stop stops him', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(String(e)));
  await page.addInitScript(() => localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 60, beaten: [1, 2, 3, 4], introSeen: true, portraitOk: true, toughSet: true, wmap: { w: 1, at: 0 }, levelsBeaten: { '1-1': 1, '1-2': 1, '1-3': 1 } })));
  await page.goto(BASE); await page.waitForFunction(() => { const w = window as any; return w.__k11 && w.KinanLevels && w.KinanLevels.ready; });
  await page.evaluate(() => document.getElementById('startBtn')!.click()); await page.waitForFunction(() => { const K = (window as any).KINAN; return !!K && K.state().mounted && !K.state().fly; }, undefined, { timeout: 60_000 });
  const where = (i: number) => page.evaluate((n) => { const K = (window as any).KINAN, w = K.cur(), v = K.view(), c = document.querySelector('.km-screen canvas')!.getBoundingClientRect(), s = K.spot(), a = w.stops[K.state().at].at, q = c.width / v[0], t = w.stops[n].at; return [s[0] + (t[0] - a[0]) * q, s[1] + (t[1] - a[1]) * q, w.stops[n].state]; }, i) as Promise<[number, number, string]>;
  await page.waitForTimeout(700); expect(await page.evaluate(() => (window as any).KINAN.state().at)).toBe(0);
  await page.evaluate(() => (window as any).KINAN.speed(4));
  const two = await where(2); await page.mouse.click(two[0], two[1]);
  await expect.poll(() => page.evaluate(() => { const s = (window as any).KINAN.state(); return s.walking ? -1 : s.at; }), { timeout: 20_000 }).toBe(2);
  const shut = await page.evaluate(() => (window as any).KINAN.state().stops.findIndex((s: any) => s.state === 'locked')); expect(shut).toBeGreaterThan(2);
  await page.waitForTimeout(900); const far = await where(shut), box = (await page.locator('.km-screen canvas').boundingBox())!;
  if (far[0] > box.x + 8 && far[0] < box.x + box.width - 8 && far[1] > box.y + 40 && far[1] < box.y + box.height - 40) { await page.mouse.click(far[0], far[1]); await page.waitForTimeout(3500); }
  const now = await page.evaluate(() => (window as any).KINAN.state()); expect(now.at).toBeLessThan(shut); expect(now.walking).toBe(false);
  await page.waitForTimeout(900); const here = await where(now.at); await page.mouse.click(here[0], here[1]);
  await page.waitForFunction(() => !!(window as any).__k11.state && document.getElementById('screen')!.hidden, undefined, { timeout: 30_000 });
  expect(errors).toEqual([]);
});
