import { expect, test, type Page } from '@playwright/test';

/* STILL A SECRET (index.html, nyeLockScreen): every device keeps the New Year's Eve special closed until the passcode was typed on it, once.
   The passcode is not kept in this repository: the tests that need it read KV_NYE and are skipped without it. No ?devtools=1 here: that is
   always open. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html`;
const WORD = process.env.KV_NYE ?? '';
const SAVE = { v: 1, unlocked: 3, beaten: [], introSeen: true, portraitOk: true, toughSet: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, pets: { ids: ['cat1'] } };
const STORY = /bedtime|midnight|new year|grown-?up|laggy|motherboard|sydney|taipei|put to bed|asleep/i;

async function open(page: Page, query = '', save: object = SAVE) {
  await page.addInitScript((s) => { if (!localStorage.getItem('seeded')) { localStorage.setItem('seeded', '1'); localStorage.setItem('kinan-remaster-v1', s); } }, JSON.stringify(save));
  await page.goto(URL + query); await expect(page.locator('#nyeBtn, .nylock, #owHost').first()).toBeVisible({ timeout: 30_000 });
}
const tapIn = async (page: Page, w: string) => { for (const c of w.toUpperCase().replace(/[^A-Z]/g, '')) await page.locator(`.nlkeys [data-k="${c}"]`).click(); };
const opened = (page: Page) => expect(page.locator('.nyfilm, #owHost.nyemap, .xe-skip').first()).toBeVisible({ timeout: 30_000 });
const seen = (page: Page) => page.evaluate(() => document.body.innerText);

test('a closed device: the title says TOP SECRET, nothing on the way gives the story away, and the lock stays shut', async ({ page }) => {
  const errs: string[] = []; page.on('pageerror', (e) => errs.push(String(e)));
  await open(page); await expect(page.locator('#nyeBtn')).toContainText('TOP SECRET'); expect(await seen(page)).not.toMatch(STORY);
  await page.locator('#titleMenuBtn').click(); expect(await seen(page)).not.toMatch(STORY); await page.locator('#partyBtn').click(); await expect(page.locator('#kartBtn')).toBeVisible(); await expect(page.locator('#nyeMenuBtn')).toBeHidden(); expect(await seen(page)).not.toMatch(STORY); await page.goto(URL);
  await page.locator('#nyeBtn').click(); await expect(page.locator('.nylock')).toBeVisible(); expect(await seen(page)).not.toMatch(STORY);
  await tapIn(page, 'PIZZAA'); await page.locator('#nlDel').click(); await expect(page.locator('#nlWord')).toHaveText('PIZZA_');
  await page.locator('#nlGo').click(); await expect(page.locator('#nlSay')).toContainText("that's not it"); await expect(page.locator('#nlWord')).not.toContainText('PIZZA');
  await page.locator('#nlPic').click(); await expect(page.locator('#nlSay')).toContainText('Top secret, bud');
  await page.waitForTimeout(6000);   /* (Laggy has finished: this WebKit freezes when a page is left in the middle of a voice) */
  for (const q of ['?nye=1', '?nye=pizza']) { await page.goto(URL + q); await expect(page.locator('.nylock')).toBeVisible(); expect(page.url()).not.toContain('nye'); }
  await page.locator('#nlBack').click(); await expect(page.locator('#nyeBtn')).toContainText('TOP SECRET');
  expect(errs).toEqual([]);
});

test('the lock fits every window, and its letters are big enough for a thumb', async ({ page }) => {
  await open(page, '?nye=1'); await expect(page.locator('.nylock')).toBeVisible();
  for (const [w, h] of [[360, 640], [640, 360], [375, 667], [667, 375], [390, 844], [844, 390], [820, 1180], [1180, 820], [1280, 720]] as const) {
    await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(300);
    expect(await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.nylock button,#nlWord,#nlSay,#nlPic')].filter((e) => { const r = e.getBoundingClientRect(); return r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || (!!e.dataset.k && (r.width < 36 || r.height < 36)); }).map((e) => e.id || e.dataset.k)), `${w}x${h}`).toEqual([]);
  }
});

test('the passcode, tapped: the door opens, and the device stays open through a reload, Start over and damaged saves; ?nye=0 closes it', async ({ page }) => {
  test.skip(!WORD, 'KV_NYE is not set'); test.setTimeout(150_000);
  await open(page); await page.locator('#nyeBtn').click(); await tapIn(page, WORD); await opened(page);
  const still = () => expect(page.locator('#nyeBtn')).toContainText("PAST MOM'S BEDTIME");
  await page.goto(URL); await still(); await page.locator('#titleMenuBtn').click(); await page.locator('#partyBtn').click(); await expect(page.locator('#nyeMenuBtn')).toBeVisible();
  await page.goto(URL); await page.locator('#newBtn').click(); await page.locator('#startOverYes').click(); await page.goto(URL); await still();
  await page.evaluate(() => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, '{broken'); }); await page.reload(); await still();
  await page.evaluate(() => localStorage.removeItem('kinan-nye-open-v1')); await page.goto(URL);
  await page.goto(`${URL}?nye=0`); await expect(page.locator('#nyeBtn')).toContainText('TOP SECRET'); await page.reload(); await expect(page.locator('#nyeBtn')).toContainText('TOP SECRET');
});

test('the passcode on a real keyboard: small letters, spaces and signs do not matter; pasted and in the address it works too', async ({ page, context }) => {
  test.skip(!WORD, 'KV_NYE is not set'); test.setTimeout(120_000);
  await open(page, '?nye=1'); await page.keyboard.type('pizza'); await page.keyboard.press('Enter'); await expect(page.locator('#nlSay')).toContainText("that's not it");
  await page.locator('[data-k="A"]').click(); await page.keyboard.press('Enter'); await expect(page.locator('#nlWord')).not.toContainText('A');   /* (Enter after a tap means OK, not the letter again) */
  await page.keyboard.type(WORD.toLowerCase().split('').join(' ') + '!'); await opened(page);
  await page.goto(`${URL}?nye=0`); await page.locator('#nyeBtn').click();
  await page.evaluate((w) => { const e = new Event('paste', { bubbles: true }); Object.assign(e, { clipboardData: { getData: () => ` ${w.toLowerCase()}. ` } }); document.dispatchEvent(e); }, WORD); await opened(page);
  const p2 = await context.newPage(); await p2.goto(`${URL}?nye=0`); await p2.goto(`${URL}?nye=${encodeURIComponent(WORD.toLowerCase())}`); await opened(p2); expect(p2.url()).not.toContain('nye');
});

test('a browser that keeps nothing still opens, for this visit', async ({ page }) => {
  test.skip(!WORD, 'KV_NYE is not set');
  await page.addInitScript(() => { Storage.prototype.setItem = () => { throw new Error('full'); }; });
  await page.goto(`${URL}?nye=1`); await expect(page.locator('.nylock')).toBeVisible(); await tapIn(page, WORD); await opened(page);
});
