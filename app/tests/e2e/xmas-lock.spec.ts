import { expect, test, type Page } from '@playwright/test';

/* The Christmas special was a wrapped present until Kinan opened it (2026-12-24). Then his phone still asked for the magic words, so since that
   evening it is open on every device: nothing says "wrapped", nothing asks for words, and every old link leads to the Christmas map. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html`;
const SAVE = { unlocked: 3, beaten: [], introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, pets: { ids: ['cat1'] } };

async function open(page: Page, query = '', save: object | null = SAVE, closed = false) {
  await page.addInitScript(([s, shut]) => {
    if (localStorage.getItem('seeded')) return; localStorage.setItem('seeded', '1'); if (s) localStorage.setItem('kinan-remaster-v1', s as string); if (shut) localStorage.setItem('kinan-xmas-open-v1', '0');
  }, [save && JSON.stringify(save), closed] as const);
  await page.goto(URL + query);
}
const errorsOf = (page: Page) => { const e: string[] = []; page.on('pageerror', (x) => e.push(String(x))); return e; };
const saved = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('kinan-remaster-v1') || '{}'));

test('no device asks for the magic words: with a save, with a device that was wrapped, and in the menu', async ({ page }) => {
  const errs = errorsOf(page);
  await open(page, '', { ...SAVE, xmas: { 'xmas-1': 1 } }, true);
  await page.locator('#xmasBtn').click(); await expect(page.locator('.hline').first()).toContainText('1 of'); await expect(page.locator('body')).not.toContainText(/still wrapped/i);
  await page.locator('#xmasGo').click();
  await expect(page.locator('.km-r')).toBeVisible({ timeout: 20_000 }); await expect(page.locator('#giftForm')).toHaveCount(0);
  const s = await saved(page); expect(s.xmas, 'finished levels stay finished').toEqual({ 'xmas-1': 1 }); expect(s.levelsBeaten['1-1']).toBe(1); expect(s.wallet).toBe(20);
  expect(errs).toEqual([]);
});

test('a brand new device: the title button is there, and Christmas 1 can be played', async ({ page }) => {
  const errs = errorsOf(page);
  await open(page, '?xmas=1', null);
  await expect(page.locator('.km-r')).toBeVisible({ timeout: 20_000 }); await expect(page.locator('#giftForm')).toHaveCount(0); await expect(page.locator('body')).not.toContainText(/magic words/i);
  await page.goto(URL); await expect(page.locator('body')).not.toContainText(/still wrapped/i);
  expect(errs).toEqual([]);
});

for (const q of ['?gift=nonsense', '?gift=wrap']) test(`an old link (${q}) leads to the Christmas map too`, async ({ page }) => {
  const errs = errorsOf(page);
  await open(page, q); await expect(page.locator('.km-r')).toBeVisible({ timeout: 20_000 });
  await expect(page.locator('#giftForm')).toHaveCount(0); expect(page.url()).not.toContain('gift'); expect(errs).toEqual([]);
});

test('Start over, damaged saves and a browser that keeps nothing: still open', async ({ page, context }) => {
  await open(page);
  await page.locator('#homeMore').click(); await page.locator('#newBtn').click(); await page.locator('#startOverYes').click(); await expect(page.locator('body')).not.toContainText(/still wrapped/i);
  await page.evaluate(() => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, '{broken'); });
  await page.reload(); await expect(page.locator('.homescr .hplay')).toBeVisible(); await expect(page.locator('body')).not.toContainText(/still wrapped/i);
  const p2 = await context.newPage(); await p2.addInitScript(() => { localStorage.clear(); Storage.prototype.setItem = () => { throw new Error('full'); }; });
  await p2.goto(`${URL}?xmas=1`); await expect(p2.locator('.km-r')).toBeVisible({ timeout: 20_000 }); await expect(p2.locator('#giftForm')).toHaveCount(0);
});
