/* THE TWO 3D FILMS OF THE SPECIAL (2026-12-24, film/): the opening plays once, when PLAY is pressed on Christmas 1; the ending after
   Christmas 24. Whatever happens to them (skipped, no file, no 3D, a phone that gave up in the middle) the special goes on. */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, type Page } from '@playwright/test';

const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html?devtools=1&xmas=1`;
type P = { xopen: boolean; wallet: number; hat: string; xmas: Record<string, number> };
type K11 = { progress: () => P; levelInfo: () => { id: string | null }; petWorld: () => { L: { talk: { x: number; done?: boolean }[] } }; xmasOpenBox: (n: number) => void; film: () => string | null };
type Win = { __k11: K11; KinanLevels?: { ready?: boolean } };
const p = (page: Page) => page.evaluate(() => { const q = (window as unknown as Win).__k11.progress(); return { xopen: q.xopen, wallet: q.wallet, hat: q.hat, gift: q.xmas.gift4 || 0 }; });
const left = (page: Page) => page.evaluate(() => ({ boxes: document.querySelectorAll('.xo,.xe').length, film: (window as unknown as Win).__k11.film(), note: localStorage.getItem('kv-film') }));
const NOTHING = { boxes: 0, film: null, note: null };
const FAKE = (name: string, how: string) => `window.${name}={play(o){const b=document.createElement('div');b.className='${name === 'XmasOpening' ? 'xo' : 'xe'}';document.body.appendChild(b);window.__asked={three:o.three,clip:o.clip('SHAD','Merry Christmas, bud! Everybody is coming to my place. Pack the truck, and bring the PRESENTS!')};setTimeout(()=>{b.remove();o.onDone('${how}');o.onDone('${how}');},400);return{stop(){}}}};`;
async function map(page: Page) {
  await page.goto(URL); await page.waitForFunction(() => { const w = window as unknown as Win; return !!(w.__k11 && w.KinanLevels && w.KinanLevels.ready); });
  await expect(page.locator('#owPlay')).toBeVisible({ timeout: 45_000 });
}
const inLevel = (page: Page, ms = 60_000) => page.waitForFunction(() => (window as unknown as Win).__k11.levelInfo().id === 'xmas-1', undefined, { timeout: ms });
const said = (page: Page) => page.evaluate(() => (window as unknown as Win).__k11.petWorld().L.talk.filter((t) => t.x <= 16).map((t) => !!t.done));
function watch(page: Page) { const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message)); return errors; }
test.setTimeout(180_000);

test('the real opening: PLAY on Christmas 1 starts it, it covers the whole screen, Skip goes to the level, once', async ({ page }) => {
  const errors = watch(page); await map(page);
  await page.locator('#owPlay').click();
  const skip = page.locator('.xo-skip'); await expect(skip).toBeVisible({ timeout: 90_000 });
  const v = page.viewportSize()!, b = (await page.locator('.xo canvas').first().boundingBox())!;
  expect(b.width).toBeCloseTo(v.width, 0); expect(b.height).toBeCloseTo(v.height, 0);
  expect(await page.locator('.xo > i').evaluateAll((q) => q.map((e) => (e as HTMLElement).offsetHeight))).toEqual([0, 0]);   /* no black strips */
  expect((await skip.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await skip.click(); await inLevel(page);
  expect((await p(page)).xopen).toBe(true); expect(await left(page)).toEqual(NOTHING);
  await map(page);   /* (the page again) */
  expect((await p(page)).xopen).toBe(true);
  await page.locator('#owPlay').click(); await inLevel(page, 6000);
  expect(errors).toEqual([]);
});

test('the opening watched to its end: what was said in it is not said again; a film that says so twice counts once', async ({ page }) => {
  await page.route(/film\/xmas-opening\.js/, (r) => r.fulfill({ contentType: 'text/javascript', body: FAKE('XmasOpening', 'done') }));
  await map(page); await page.locator('#owPlay').click(); await inLevel(page);
  expect(await said(page)).toEqual([true, true]);
  const asked = await page.evaluate(() => (window as unknown as { __asked: { three: string; clip: string } }).__asked);
  expect(asked.clip).toMatch(/^audio\/talk\/[0-9a-f]{8}\.mp3$/); expect((await page.request.get(new globalThis.URL(asked.three, URL).href)).status()).toBe(200);
  expect(await left(page)).toEqual(NOTHING); expect((await p(page)).xopen).toBe(true);
});

test('no opening file: PLAY starts the level as before, and it is asked for again next time', async ({ page }) => {
  await page.route(/film\//, (r) => r.abort());
  await map(page); await page.locator('#owPlay').click(); await inLevel(page);
  expect((await p(page)).xopen).toBe(false); expect(await left(page)).toEqual(NOTHING);
  await expect(page.locator('#stage')).toBeVisible();
});

test('a phone that gave up in the middle of a film goes on without it, once', async ({ page }) => {
  await page.route(/film\/xmas-opening\.js/, (r) => r.fulfill({ contentType: 'text/javascript', body: FAKE('XmasOpening', 'done') }));
  await map(page); await page.evaluate(() => localStorage.setItem('kv-film', 'opening'));
  await page.locator('#owPlay').click(); await inLevel(page);
  expect((await p(page)).xopen).toBe(false); expect(await left(page)).toEqual(NOTHING);
});

test('the real ending: Skip gives the top hat and 100 once, then the small box from Shad; without the file, the present as before', async ({ page }) => {
  const errors = watch(page); await map(page);
  const go = () => page.evaluate(() => (window as unknown as Win).__k11.xmasOpenBox(3));
  await go(); const skip = page.locator('.xe-skip'); await expect(skip).toBeVisible({ timeout: 90_000 });
  const v = page.viewportSize()!, b = (await page.locator('.xe canvas').first().boundingBox())!;
  expect(b.width).toBeCloseTo(v.width, 0); expect(b.height).toBeCloseTo(v.height, 0);
  await skip.click(); await expect(page.locator('#xpTitle')).toHaveText('To Kinan. From Shad.');
  await expect(page.locator('#xpSay')).toContainText('THE MIDNIGHT TOP HAT is yours, and 100 candy canes!'); await expect(page.locator('#xpBtn')).toBeInViewport({ ratio: 1 });
  expect(await p(page)).toMatchObject({ wallet: 100, hat: 'topper', gift: 1 }); expect(await left(page)).toEqual(NOTHING);
  await go(); await expect(skip).toBeVisible({ timeout: 90_000 }); await page.keyboard.press('Escape'); await expect(page.locator('#xpTitle')).toHaveText('To Kinan. From Shad.');
  expect((await p(page)).wallet).toBe(100);   /* (once) */
  await page.route(/film\//, (r) => r.abort()); await map(page); await go();
  await expect(page.locator('#xpTitle')).toContainText('A box from everybody', { timeout: 20_000 }); expect(await left(page)).toEqual(NOTHING);
  expect(errors).toEqual([]);
});

test('every line of both films has its recording in the game, and both files are kept for playing offline', () => {
  const root = join(process.cwd(), '..'), sw = readFileSync(join(root, 'sw.js'), 'utf8');
  for (const [f, n] of [['xmas-opening.js', 15], ['xmas-ending.js', 9]] as const) {
    const t = readFileSync(join(root, 'film', f), 'utf8'), block = t.slice(t.indexOf('const LINES = {'), t.indexOf('};', t.indexOf('const LINES = {'))), ids = [...block.matchAll(/'([0-9a-f]{8})'\]/g)].map((m) => m[1]);
    expect(ids.length).toBe(n); for (const h of ids) expect(existsSync(join(root, 'audio/talk', h + '.mp3')), h).toBe(true);
    expect(sw).toContain(`'./film/${f}'`);
  }
});
