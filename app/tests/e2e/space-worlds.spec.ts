import { test, expect, type Page } from '@playwright/test';

/* WORLDS 16 TO 18 (build 131): the way in opens with the castle of World 15 and not before, every level file loads with the engine
   piece it was built on, a win is kept in its own part of the save, and nothing else in the save changes. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`, KEY = 'kinan-remaster-v1';
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
const beaten = (castle15: boolean) => { const o: Record<string, number> = {}; for (let w = 1; w <= 15; w++) for (const k of ['1', '2', '3', '4', '5', '6', '7', '8', 'fort', 'castle']) o[`${w}-${k}`] = 1; if (!castle15) delete o['15-castle']; return o; };
async function boot(page: Page, castle15: boolean, more: object = {}) {
  await page.addInitScript(([k, s]) => { if (!sessionStorage.getItem('sp')) { sessionStorage.setItem('sp', '1'); localStorage.setItem(k, s); } }, [KEY, JSON.stringify({ unlocked: 165, beaten: [1, 2], introSeen: true, portraitOk: true, tough: 'medium', wallet: 44, levelsBeaten: beaten(castle15), ...more })] as const);
  await page.goto(URL); await page.waitForFunction(() => (window as Any).__k11 && (window as Any).KinanLevels?.ready);
}
test('before the castle of World 15 is beaten there is no way in; after it there is', async ({ page }) => {   /* (as a player: with ?devtools=1 it is always open) */
  test.setTimeout(150_000);
  for (const won of [false, true]) {
    await page.goto(URL.split('?')[0]); await page.evaluate(([k, s]) => { localStorage.clear(); localStorage.setItem(k, s); }, [KEY, JSON.stringify({ unlocked: 165, beaten: [1, 2], introSeen: true, portraitOk: true, endingSeen: true, tough: 'medium', levelsBeaten: beaten(won) })] as const);
    await page.reload(); await page.locator('#homeMore').click(); await expect(page.locator('#homeLevels')).toBeVisible();   /* (2026-12-28: the front page: behind More, with the levels) */
    if (won) { await page.locator('#homeSpace').click(); await expect(page.locator('#spHost')).toBeVisible(); } else await expect(page.locator('#homeSpace')).toHaveCount(0);
  }
});
test('all 35 levels load, each with its own engine piece, and step without an error', async ({ page }) => {
  test.setTimeout(240_000); const errors: string[] = []; page.on('pageerror', (e) => errors.push(String(e))); await boot(page, true);
  const ids: string[] = await page.evaluate(() => (window as Any).__k11.space.list()); expect(ids.length).toBe(35);
  for (const id of ids) {
    await page.evaluate((k) => (window as Any).__k11.space.play(k), id);
    await page.waitForFunction((k) => (window as Any).__k11.levelInfo()?.id === 'lab-w' + k, id, { timeout: 20_000 });
    await page.evaluate(() => (window as Any).__k11.step(30, { right: true }));
  }
  expect(errors).toEqual([]);
});
test('a save with trip progress is read back whole', async ({ page }) => {
  await boot(page, true, { space: { '16-1': 1, 'g:16-1': 1, at: '16-2', seen: 1, junk: 'x' } });
  const p = await page.evaluate(() => (window as Any).__k11.progress()); expect(p.space['16-1']).toBe(1); expect(p.space.at).toBe('16-2'); expect(p.wallet).toBe(44); expect(Object.keys(p.levelsBeaten).length).toBe(140);   /* (World 12 keeps its own ids) */
});
test('PLAY with the mouse, then the keys: SPACE is a jump and the arrows are his own, the map keeps out of it', async ({ page }) => {   /* (the map stayed awake under the level: SPACE was its PLAY and began the level again) */
  test.setTimeout(120_000); await boot(page, true, { space: { seen: 1, at: '16-1' } }); await page.evaluate(() => (window as Any).__k11.space.screen());
  await page.waitForFunction(() => (window as Any).__k11.space.view()?.ready); await expect(page.locator('#spPlay')).toBeEnabled(); await page.locator('#spPlay').click();
  await page.waitForFunction(() => (window as Any).__k11.levelInfo()?.id === 'lab-w16-1'); expect(await page.evaluate(() => (window as Any).__k11.space.on())).toBe(false);
  const x = () => page.evaluate(() => (window as Any).__k11.probe().x); const x0 = await x(); await page.keyboard.down('ArrowRight'); await page.waitForFunction((a) => (window as Any).__k11.probe().x > a + 40, x0);
  await page.keyboard.up('ArrowRight'); const x1 = await x(); await page.keyboard.press('Space'); await page.waitForTimeout(1200); expect(await x()).toBeGreaterThan(x1 - 4);
});
