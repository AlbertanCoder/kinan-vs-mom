import { expect, test, type Page } from '@playwright/test';

/* The how-to films (builder/films.js): the real Builder working by itself. A film is only right when every step it shows really happened. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`, KEY = 'kinan-remaster-v1';
const SAVE = { unlocked: 12, beaten: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, bTour: 1, bonus3dMoved: true, bah12: true };
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
let errors: string[] = [];
test.beforeEach(async ({ page }) => {
  errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(([k, s]) => { (window as Any).KV_TRY = 1; if (!localStorage.getItem('seeded')) { localStorage.setItem('seeded', '1'); localStorage.setItem(k, s); } }, [KEY, JSON.stringify(SAVE)] as const);
  await page.goto(BASE); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; });
  await page.evaluate(() => (window as Any).__k11.builder.menu()); await page.locator('[data-folder=learn]').click(); await expect(page.locator('.fmcard').first()).toBeVisible();
});
test.afterEach(() => { expect(errors).toEqual([]); });
const films = (page: Page, f: string, ...a: Any[]) => page.evaluate(([n, x]) => (window as Any).__k11.builder.films()[n as string](...(x as Any[])), [f, a] as const);
const saved = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), KEY);

for (const power of [0, 1]) test(`every lesson is a film: the hand does each step for real, and nothing of his changes (the ${power ? 'Power' : 'Easy'} view used last)`, async ({ page }) => {
  test.setTimeout(420_000); await page.evaluate(([k, v]) => { const s = JSON.parse(localStorage.getItem(k)!); s.bPower = v; localStorage.setItem(k, JSON.stringify(s)); }, [KEY, power] as const); await page.reload(); await page.waitForFunction(() => !!(window as Any).__k11 && (window as Any).KinanLevels?.ready); await page.evaluate(() => (window as Any).__k11.builder.menu()); await page.locator('[data-folder=learn]').click(); await expect(page.locator('.fmcard').first()).toBeVisible();
  const before = await saved(page), ids: string[] = await films(page, 'all'); expect(ids.length).toBeGreaterThan(34 - 1); expect(before.bPower).toBe(power); await films(page, 'speed', 14); const bad: string[] = [];
  for (const id of ids) { await films(page, 'watch', id); await page.waitForFunction(() => (window as Any).__k11.builder.films().state().end, null, { timeout: 100_000 }).catch(() => bad.push(id + ' never ended')); const s: Any = await films(page, 'state'); if (!s.done?.length || s.done.some((d: boolean) => !d)) bad.push(id + ' ' + JSON.stringify(s.done)); await films(page, 'stop'); }
  expect(bad).toEqual([]); const after = await saved(page); for (const k of ['builds', 'myTracks', 'myArenas', 'myWorlds', 'bLearn', 'wallet', 'bPower']) expect(after[k] || null, k).toEqual(before[k] || null); expect(Object.keys(after.bFilm).length).toBe(ids.length);
});

test('a film can be paused, skipped and stopped; at the end he tries it himself', async ({ page }) => {
  await page.locator('[data-shelf="1"]').click(); await page.locator('[data-film=ladder]').click(); await expect(page.locator('#fmTxt')).toContainText('Too high'); await page.locator('#fmPause').click(); const a = await page.locator('.fmhand').getAttribute('style'); await page.waitForTimeout(700); expect(await page.locator('.fmhand').getAttribute('style')).toBe(a);
  await page.locator('#fmStop').click(); await expect(page.locator('#fmBox')).toHaveCount(0); await expect(page.locator('.fmcard').first()).toBeVisible();
  await films(page, 'speed', 12); await page.locator('[data-film=ladder]').click(); await expect(page.locator('#fmMine')).toBeVisible({ timeout: 30_000 }); await page.locator('#fmMine').click(); await expect(page.locator('#bTourMsg')).toContainText('Too high');
});

test('the words never lie over the place the hand works on, held upright and sideways', async ({ page }) => {
  test.setTimeout(120_000);
  for (const [w, h] of [[390, 844], [844, 390]] as const) { await page.setViewportSize({ width: w, height: h }); await films(page, 'speed', 3); await films(page, 'watch', 'first');
    const hit = await page.evaluate(async () => { let n = 0; for (let i = 0; i < 120 && !document.querySelector('.fmend'); i++) { const q = document.querySelector('.fmhand.fmdown i'), c = document.querySelector('.fmcap'); if (q && c) { const a = q.getBoundingClientRect(), b = c.getBoundingClientRect(), x = a.left + a.width / 2, y = a.top + a.height / 2; if (x > b.left && x < b.right && y > b.top && y < b.bottom) n++; } await new Promise((r) => setTimeout(r, 50)); } return n; }); expect(hit, `${w}x${h}`).toBe(0); await films(page, 'stop'); await page.evaluate(() => (window as Any).__k11.builder.menu()); }
});
