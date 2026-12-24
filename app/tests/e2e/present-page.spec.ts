import { expect, test } from '@playwright/test';

/* Kinan's present lives in a folder of the same site as the game (2026-12-24). The game's offline helper (sw.js) used to keep every page whose address
   ends in "/" or "/index.html" as the game's own offline copy: after a look at another page of the site, the game without internet was that page. */
const HOME = `http://127.0.0.1:${process.env.KVM_PORT || 4174}`;
test.use({ serviceWorkers: 'allow' });
test.setTimeout(200_000);

test('another page of this site never becomes the offline copy of the game', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'only Chromium takes a service worker offline here');
  await page.goto(HOME + '/index.html');
  await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 150_000 });
  await page.goto(HOME + '/app/index.html');   /* (any other page in a folder) */
  await page.waitForTimeout(800);
  await context.setOffline(true);
  await page.goto(HOME + '/index.html');
  await expect(page.locator('#startBtn')).toBeVisible({ timeout: 30_000 });
  expect(await page.evaluate(() => (window as unknown as { KV_BUILD?: string }).KV_BUILD)).toBeTruthy();
  await context.setOffline(false);
});
