import { expect, test, type Page } from '@playwright/test';

/* STILL WRAPPED (index.html): the Christmas special is a present. Each device keeps it closed until it is opened there once, by
   the present's PLAY link (?gift=...) or by typing the magic words. The words are not kept in this repository: the tests that
   need them read KV_GIFT and are skipped without it. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html`;
const WORDS = process.env.KV_GIFT ?? '';
const SAVE = { unlocked: 3, beaten: [], introSeen: true, portraitOk: true, toughSet: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, pets: { ids: ['cat1'] } };

async function open(page: Page, query = '', save: object = SAVE) {
  await page.addInitScript((s) => {
    if (!localStorage.getItem('seeded')) { localStorage.setItem('seeded', '1'); localStorage.setItem('kinan-remaster-v1', s); }
  }, JSON.stringify(save));
  await page.goto(URL + query);
}
const errorsOf = (page: Page) => { const e: string[] = []; page.on('pageerror', (x) => e.push(String(x))); return e; };

test('a wrapped device: every way in shows the present, and the original game is open', async ({ page }) => {
  const errs = errorsOf(page);
  await open(page, '', { ...SAVE, xmas: { 'xmas-1': 1 } });   /* somebody who played the older Christmas levels is locked out too */
  await expect(page.locator('#xmasBtn')).toContainText('Still wrapped');
  await page.locator('#xmasBtn').click();
  await expect(page.locator('#giftForm')).toBeVisible();
  await page.locator('#xpCanvas').click();
  await expect(page.locator('#giftSay')).toContainText('No peeking');
  await page.goto(`${URL}?xmas=1`);
  await expect(page.locator('#giftForm')).toBeVisible();
  await page.locator('#giftBack').click();
  await expect(page.locator('#startBtn')).toBeVisible();
  await page.locator('#titleMenuBtn').click();
  await expect(page.locator('#bookBtn')).toBeHidden();
  expect(errs).toEqual([]);
});

test('wrong words and a wrong link stay shut, and say what to do', async ({ page }) => {
  await open(page, '?gift=nonsense');
  await expect(page.locator('#giftSay')).toContainText('Look inside your present');
  expect(page.url()).not.toContain('gift');
  await page.locator('#giftCode').click();
  await page.keyboard.type('open sesame');
  await expect(page.locator('#giftCode')).toHaveValue('open sesame');
  await page.keyboard.press('Enter');
  await expect(page.locator('#giftSay')).toContainText('not it');
  await expect(page.locator('#giftForm')).toBeVisible();
});

test('the whole wrapped screen fits the window', async ({ page }) => {
  await open(page, '?xmas=1');
  await expect(page.locator('#giftForm')).toBeVisible();
  for (const [w, h] of [[360, 640], [640, 360], [390, 844], [844, 390], [820, 1180], [1180, 820]] as const) {
    await page.setViewportSize({ width: w, height: h });
    await page.waitForTimeout(250);
    const out = await page.evaluate(() => ['#giftCode', '#giftForm button', '#giftBack', '#giftSay', '#xpCanvas'].filter((s) => {
      const r = document.querySelector(s)!.getBoundingClientRect();
      return r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1;
    }));
    expect(out, `${w}x${h}`).toEqual([]);
  }
});

test.describe('on an opened device', () => {
test.use({ serviceWorkers: 'allow' });
test('an opened device stays open: reload, no internet, Start over, both saves damaged; ?gift=wrap closes it', async ({ page, context, browserName }) => {
  test.skip(!WORDS, 'KV_GIFT is not set'); test.setTimeout(150_000);
  await open(page, '?xmas=1');
  await page.locator('#giftCode').fill(` ${WORDS.toLowerCase()} `);
  await page.locator('#giftForm button').click();
  await expect(page.locator('.km-r')).toBeVisible({ timeout: 20000 });
  await page.goto(URL);
  await expect(page.locator('#xmasBtn')).not.toContainText('wrapped');
  if (browserName === 'chromium') {
    await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 120_000 });
    await context.setOffline(true);
    await page.reload();
    await expect(page.locator('#xmasBtn')).not.toContainText('wrapped');
    await context.setOffline(false);
  }
  await page.locator('#newBtn').click();
  await page.locator('#startOverYes').click();
  await expect(page.locator('#xmasBtn')).not.toContainText('wrapped');
  await page.evaluate(() => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, '{broken'); });
  await page.reload();
  await expect(page.locator('#xmasBtn')).not.toContainText('wrapped');
  await page.goto(`${URL}?gift=wrap`);
  await expect(page.locator('#xmasBtn')).toContainText('Still wrapped');
  await page.reload();
  await expect(page.locator('#xmasBtn')).toContainText('Still wrapped');
});
});

test('the PLAY link opens the map at once and leaves the address; a browser that keeps nothing keeps the link', async ({ page, context }) => {
  test.skip(!WORDS, 'KV_GIFT is not set');
  await open(page, `?gift=${encodeURIComponent(WORDS)}`);
  await expect(page.locator('.km-r')).toBeVisible({ timeout: 20000 });
  expect(page.url()).not.toContain('gift');
  const p2 = await context.newPage();
  await p2.addInitScript(() => { localStorage.clear(); Storage.prototype.setItem = () => { throw new Error('full'); }; });
  await p2.goto(`${URL}?gift=${encodeURIComponent(WORDS)}`);
  await expect(p2.locator('.km-r')).toBeVisible({ timeout: 20000 });
  expect(p2.url()).toContain('gift');
  await p2.reload();
  await expect(p2.locator('.km-r')).toBeVisible({ timeout: 20000 });
});
