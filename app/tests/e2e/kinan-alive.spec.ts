/* Kinan is alive in the new look (2026-12-25, the review: "Kinan himself barely moves"): he runs and walks with his arms, jumps, falls, breathes and
   looks around. In the original look he is drawn as he always was. */
import { expect, test, type Page } from '@playwright/test';

/* eslint-disable @typescript-eslint/no-explicit-any */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
test.setTimeout(150_000);
async function play(page: Page, look: 0 | 1) {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(String(e)));
  await page.addInitScript(() => localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 60, beaten: Array.from({ length: 60 }, (_, i) => i + 1), introSeen: true, portraitOk: true, toughSet: true, levelsBeaten: { '1-1': 1 } })));
  await page.goto(BASE + '&look=' + look); await page.waitForFunction(() => { const w = window as any; return w.__k11 && w.KinanLevels && w.KinanLevels.ready; });
  await page.evaluate(() => (window as any).__k11.playLevel('1-1')); await page.waitForFunction(() => { const w = window as any; return w.__k11.state && w.__k11Draw; }, undefined, { timeout: 60_000 }); await page.waitForTimeout(look ? 2500 : 800);
  const seen = await page.evaluate(() => {
    const k = (window as any).__k11, all = (n: number, keys: any) => { const s = new Set<string>(); for (let i = 0; i < n; i++) { k.freeze(false); k.step(1, keys); k.freeze(true); k.drawOnce(); s.add((window as any).__k11Draw.pose || 'old'); } return [...s]; };
    all(200, { left: false, right: false, up: false, down: false, jump: false });
    const wait = all(420, {}), run = all(60, { right: true }), jump = all(1, { right: false, jump: true, tapJump: true }).concat(all(30, { jump: true })), fall = all(40, { jump: false }); return { wait, run, jump, fall };
  });
  return { seen, errors };
}

test('the new look: a stride of eight pictures, a leap, a fall, and he breathes while he waits', async ({ page }) => {
  const { seen, errors } = await play(page, 1);
  expect(seen.run.filter((q) => /^(run|walk)\d$/.test(q)).length).toBeGreaterThanOrEqual(8);
  expect(seen.jump).toContain('leap'); expect([...seen.jump, ...seen.fall].some((q) => /^fall/.test(q))).toBe(true);
  expect(seen.wait).toContain('rest00'); expect(seen.wait).toContain('rest10'); expect(seen.wait.some((q) => /^rest\d-?1$/.test(q))).toBe(true);
  expect(errors).toEqual([]);
});

test('the original look: nothing new in the way he is drawn', async ({ page }) => {
  const { seen, errors } = await play(page, 0);
  expect(new Set([...seen.wait, ...seen.run, ...seen.jump, ...seen.fall])).toEqual(new Set(['old'])); expect(errors).toEqual([]);
});
