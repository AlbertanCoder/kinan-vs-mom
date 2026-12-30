import { expect, test, type Page } from '@playwright/test';

/* NO LOCK ANY MORE (index.html, nyeOpen): since build 136 the New Year's Eve special is open on every device, without a passcode.
   No ?devtools=1 here: these are pages as a player gets them. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html`;
const SAVE = { v: 1, unlocked: 3, beaten: [], introSeen: true, portraitOk: true, toughSet: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, pets: { ids: ['cat1'] } };

async function seed(page: Page, keys: Record<string, unknown>) {
  await page.addInitScript((s) => { if (!localStorage.getItem('seeded')) { localStorage.setItem('seeded', '1'); for (const [k, v] of Object.entries(JSON.parse(s))) localStorage.setItem(k, JSON.stringify(v)); } }, JSON.stringify(keys));
}
const inside = async (page: Page) => { await expect(page.locator('.nyfilm, #owHost.nyemap, .xe-skip').first()).toBeVisible({ timeout: 30_000 }); await expect(page.locator('.nylock')).toHaveCount(0); };
const openTitle = async (page: Page) => { const b = page.locator('#nyeBtn'); await expect(b).toContainText("PAST MOM'S BEDTIME", { timeout: 30_000 }); await expect(b).not.toContainText(/TOP SECRET|passcode/i); await expect(b).not.toHaveClass(/shut/); };

for (const [what, keys] of [
  ['a brand-new device', {}],
  ['an old save from before the special', { 'kinan-remaster-v1': SAVE }],
  ['a device that was still locked', { 'kinan-remaster-v1': { ...SAVE, nye: {} }, 'kinan-nye-open-v1': 0 }],
  ['a device opened with the passcode, with his progress', { 'kinan-remaster-v1': { ...SAVE, nye: { open: 1, key: 1, 'ny-1': 1, at: 2 } }, 'kinan-nye-open-v1': 1 }],
] as const) test(`${what}: the button is open, and a tap goes in without a passcode`, async ({ page }) => {
  const errs: string[] = []; page.on('pageerror', (e) => errs.push(String(e)));
  await seed(page, keys); await page.goto(URL); await openTitle(page);
  if ('kinan-remaster-v1' in keys) { const s = await page.evaluate(() => JSON.parse(localStorage.getItem('kinan-remaster-v1')!)); expect(s.levelsBeaten).toEqual({ '1-1': 1 }); expect(s.wallet).toBe(20); if ('ny-1' in ((keys['kinan-remaster-v1'] as { nye?: object }).nye ?? {})) expect(s.nye['ny-1']).toBe(1); }
  await page.locator('#nyeBtn').click(); await inside(page); expect(errs.filter((e) => !/access control checks/.test(e))).toEqual([]);
});

test('it stays open: a reload, Start over, damaged saves, and links that used to close or open it', async ({ page }) => {
  test.setTimeout(150_000); await seed(page, { 'kinan-remaster-v1': SAVE });
  await page.goto(URL); await openTitle(page); await page.reload(); await openTitle(page);
  await page.locator('#titleMenuBtn').click(); await page.locator('#partyBtn').click(); await expect(page.locator('#nyeMenuBtn')).toBeVisible();
  await page.goto(`${URL}?nye=0`); await openTitle(page); expect(page.url()).not.toContain('nye'); await page.reload(); await openTitle(page);
  await page.locator('#newBtn').click(); await page.locator('#startOverYes').click(); await page.goto(URL); await openTitle(page);
  await page.evaluate(() => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, '{broken'); }); await page.reload(); await openTitle(page);
  for (const q of ['?nye=1', '?nye=pizza']) { await page.goto(URL + q); await inside(page); }
});

test('a browser that keeps nothing gets in too', async ({ page }) => {
  await page.addInitScript(() => { Storage.prototype.setItem = () => { throw new Error('full'); }; });
  await page.goto(URL); await openTitle(page); await page.locator('#nyeBtn').click(); await inside(page);
});

test("Annie's own link has only her world: no button, on the title or in the menu", async ({ page }) => {
  await page.goto(`${URL}?world=9&guest=annie`); await expect(page.locator('#titleMenuBtn')).toBeVisible({ timeout: 30_000 }); await expect(page.locator('#nyeBtn')).toHaveCount(0);
  await page.locator('#titleMenuBtn').click(); await page.locator('#partyBtn').click(); await expect(page.locator('#kartBtn')).toBeVisible(); await expect(page.locator('#nyeMenuBtn')).toBeHidden();
});
