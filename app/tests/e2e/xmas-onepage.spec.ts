/* Small phones (2026-12-23): the title and Shad's letters are one page on every window, PLAY is on the screen, nothing sticks out,
   the bar above a level is one row, and whoever uses fingers on a computer gets the touch buttons. */
import { expect, test, type Page } from '@playwright/test';

const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html?devtools=1`;
type K11 = { playLevel: (id: string) => unknown; storyStop: () => void; tough: (k: string) => void; xmasPresent: (n: number) => void; xmasLast: () => void };
type Win = { __k11: K11; KinanLevels?: { ready?: boolean } };
const SMALL: [number, number][] = [[320, 568], [360, 560], [375, 553], [390, 600], [568, 320], [640, 304], [667, 331], [740, 292], [756, 308], [802, 293], [840, 312], [844, 390]];
const ready = (page: Page) => page.waitForFunction(() => { const w = window as unknown as Win; return !!(w.__k11 && w.KinanLevels && w.KinanLevels.ready); });
/* how many pages, and does everything stand inside the board? */
const see = (page: Page, must: string[]) => page.evaluate((m) => {
  const v = (document.querySelector('.scrv') || document.querySelector('.app') as HTMLElement).getBoundingClientRect(),   /* (2026-12-28: the front page is no board, it is the whole window) */
    pg = [...document.querySelectorAll('.pgn')].find((e) => (e as HTMLElement).offsetParent);
  return { pages: pg ? pg.textContent : 'one', out: m.filter((q) => { const e = document.querySelector(q) as HTMLElement | null; if (!e || !e.offsetParent) return true; const r = e.getBoundingClientRect(); return r.top < v.top - 2 || r.bottom > v.bottom + 3 || r.left < v.left - 1 || r.right > v.right + 1; }) };
}, must);
const seed = (page: Page) => page.addInitScript(() => {
  if (localStorage.getItem('seeded')) return; localStorage.setItem('seeded', '1'); localStorage.setItem('kinan-xmas-open-v1', '1');
  const xmas: Record<string, number> = {}; for (let i = 1; i <= 29; i++) xmas['xmas-' + i] = 1;
  localStorage.setItem('kinan-remaster-v1', JSON.stringify({ v: 1, xmas, wallet: 845, introSeen: true, xmap: { w: 1, at: 0 }, levelsBeaten: { '1-1': 1 } }));
});

test('the title is one page on every small window: PLAY, the Christmas special and the difficulty are there', async ({ page }) => {
  for (const full of [false, true]) {
    if (full) { await seed(page); await page.evaluate(() => localStorage.clear()); }
    for (const [width, height] of SMALL) {
      await page.setViewportSize({ width, height }); await page.goto(URL); await ready(page); await expect(page.locator('#startBtn')).toBeVisible();
      await expect.poll(() => see(page, ['#startBtn', '#xmasBtn', '#homeTough', '#navSet']), { message: `${width}x${height}` }).toEqual({ pages: 'one', out: [] });
    }
  }
});

test("Shad's letters are one page: the picture, the words and the button together", async ({ page }) => {
  await seed(page); await page.setViewportSize({ width: 844, height: 390 }); await page.goto(URL + '&xmas=1'); await ready(page);
  for (let n = 0; n < 5; n++) {
    await page.setViewportSize({ width: 844, height: 390 });
    await page.evaluate((k) => { const g = (window as unknown as Win).__k11; if (k === 4) g.xmasLast(); else g.xmasPresent(k); }, n);
    if (n < 4) await expect(async () => { if (!(await page.locator('.xpcard').count())) await page.locator('#xpBtn').click({ timeout: 800 }); expect(await page.locator('.xpcard').count()).toBe(1); }).toPass({ timeout: 20000 });
    for (const [width, height] of SMALL) {
      await page.setViewportSize({ width, height });
      await expect.poll(() => see(page, ['.xpcanvas', n < 4 ? '.xpcard' : '.xpsay']), { message: `letter ${n + 1}, ${width}x${height}` }).toEqual({ pages: 'one', out: [] });
    }
  }
});

test('the Christmas map upright: PLAY and the present stand on the board', async ({ page }) => {
  await seed(page);
  for (const [width, height] of [[320, 568], [353, 745], [360, 640], [375, 667], [390, 844]]) {
    await page.setViewportSize({ width, height }); await page.goto(URL + '&xmas=1'); await ready(page); await expect(page.locator('#owPlay')).toBeVisible(); await expect(page.locator('#xmasGift')).toBeVisible();
    const r = await page.evaluate(() => { const b = (document.querySelector('.screen') as HTMLElement).getBoundingClientRect(); return b.right - (document.querySelector('#owPlay') as HTMLElement).getBoundingClientRect().right; });
    expect(r, `${width}x${height}`).toBeGreaterThan(4);
  }
});

test('the bar above a level is one row on a small phone sideways, with five hearts and a long name', async ({ page }) => {
  await seed(page); await page.setViewportSize({ width: 568, height: 320 }); await page.goto(URL + '&xmas=1'); await ready(page);
  const tall = await page.evaluate(async () => { const g = (window as unknown as Win).__k11, out: number[] = []; g.tough('easy'); for (let i = 1; i <= 29; i++) { g.playLevel('xmas-' + i); await new Promise((r) => setTimeout(r, 40)); out.push((document.querySelector('.hud') as HTMLElement).getBoundingClientRect().height); } return Math.max(...out); });
  expect(tall).toBeLessThan(44);
});

test('a computer with a touch screen: the first finger brings the buttons, a key puts them away', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1366, height: 768 }, hasTouch: true, isMobile: false }), page = await context.newPage();
  await page.addInitScript(() => { const m = window.matchMedia.bind(window); window.matchMedia = ((q: string) => (/hover:hover/.test(q) ? { matches: true, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} } : m(q))) as typeof window.matchMedia; });
  await page.goto(URL + '&xmas=1'); await ready(page); await page.evaluate(() => (window as unknown as Win).__k11.playLevel('xmas-1'));
  await expect(page.locator('.pad')).toBeHidden(); await page.mouse.click(600, 400); await expect(page.locator('.pad')).toBeHidden();
  await page.touchscreen.tap(600, 300); await expect(page.locator('.pad')).toBeVisible();
  await page.keyboard.press('ArrowRight'); await expect(page.locator('.pad')).toBeHidden(); await context.close();
});
