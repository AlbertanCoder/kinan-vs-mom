import { expect, test, type Page } from '@playwright/test';

/* Dad's Joke Book (2026-12-23, Shad: "Robin's hilarious. Dad humor level jokes"): stand still beside Dad in a Christmas level and
   he tells another one; the book in the menu keeps them, with the gold puzzle pieces and the golden candy canes. */
const SAVE = 'kinan-remaster-v1', URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
type Any = Record<string, unknown>;
type W = Window & { __k11: { playLevel: (id: string) => void; storyStop: () => void; step: (n: number, h: Any) => void; teleport: (x: number) => void; petWorld: () => { P: Record<string, number | boolean>; L: { xcast: { who: string; x: number; y: number; jk?: unknown; o: { act?: string } }[] } } } };
const SEED = { unlocked: 3, beaten: [], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, pets: { ids: ['cat1'] }, xmas: { 'xmas-1': 1, 'xmas-2': 1, pz_song: 1 }, goldenCandles: { 'xmas-2': 1 }, voices: false };
async function open(page: Page, extra: Any = {}) {
  await page.addInitScript(([k, v]) => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem(k, v); sessionStorage.setItem('seeded', '1'); } }, [SAVE, JSON.stringify({ ...SEED, ...extra })]);
  await page.goto(URL);
  await page.waitForFunction(() => !!(window as unknown as W).__k11 && !!document.querySelector('#xmasBtn') && !!(window as unknown as { KinanLevels?: { ready: boolean } }).KinanLevels?.ready);
}
const saved = (page: Page) => page.evaluate((k) => Object.keys((JSON.parse(localStorage.getItem(k) || '{}') as { jokes?: Any }).jokes || {}).sort(), SAVE);
/* beside Dad, everybody else quiet: n frames without moving; the line ends when the talking is stopped */
const beside = (page: Page, frames: number, move = false) => page.evaluate(([n, mv]) => {
  const k = (window as unknown as W).__k11, { P, L } = k.petWorld(), d = L.xcast.find((c) => c.who === 'dad' && !c.o.act)!;
  k.storyStop(); k.teleport(d.x - 14); P.y = d.y - (P.h as number); P.vx = 0; P.vy = 0; P.inv = 900;
  for (let i = 0; i < (n as number); i++) { k.storyStop(); if (mv) { P.x = d.x - 14 + (i % 2 ? 6 : -6); P.vx = i % 2 ? 1 : -1; } k.step(1, {}); if (d.jk) return true; }
  return false;
}, [frames, move] as const);

test('standing still beside Dad gets a joke, running past does not, and the save keeps it', async ({ page }) => {
  await open(page);
  await page.evaluate(() => (window as unknown as W).__k11.playLevel('xmas-2'));
  await page.waitForTimeout(500);
  expect(await beside(page, 120, true), 'moving about beside him: no joke').toBe(false);
  expect(await saved(page)).toEqual([]);
  for (const n of ['xj01', 'xj02', 'xj03']) {
    expect(await beside(page, 400), 'a joke after a moment: ' + n).toBe(true);
    await page.evaluate(() => { const k = (window as unknown as W).__k11; k.storyStop(); k.step(3, {}); });
    expect(await saved(page)).toContain(n);
  }
  await page.reload();
  await page.waitForFunction(() => !!(window as unknown as W).__k11);
  expect(await saved(page)).toEqual(['xj01', 'xj02', 'xj03']);
});

test('the Christmas book: three pages, the joke read again by a tap, nothing to scroll, Back goes back', async ({ page }) => {
  await open(page, { jokes: { xj01: 1, xj05: 1, junk: 1 } });
  await page.locator('#xmasBtn').click(); await page.locator('#homeMore').click(); await page.locator('#homeBook').click();   /* 2026-12-28: under More of the special */
  await expect(page.locator('#bookTabs')).toContainText('2 of 40');
  await expect(page.locator('#bookBody .bk')).toHaveCount(40);
  await expect(page.locator('#bookBody .bk.got')).toHaveCount(2);
  await page.locator('[data-j="xj05"]').click();
  await expect(page.locator('#bookSay')).toContainText('toilet paper');
  await expect(page.locator('[data-j="xj02"]')).toBeDisabled();
  await page.locator('.bktab[data-tab="pieces"]').click();
  await expect(page.locator('#bookBody .bk')).toHaveCount(16);
  await expect(page.locator('#bookBody .bk.got')).toHaveText(/SINGING CHIMNEYS/);
  await page.locator('.bktab[data-tab="canes"]').click();
  await expect(page.locator('#bookBody .bk')).toHaveCount(28);
  await expect(page.locator('#bookBody .bk.got')).toHaveText(/1-2/);
  expect(await page.evaluate(() => { const m = document.querySelector('#menuBook')!; return m.scrollHeight - m.clientHeight; })).toBeLessThanOrEqual(1);
  await page.locator('#bookBack').click();
  await expect(page.locator('#menu')).toBeHidden(); await expect(page.locator('#xmasGo')).toBeVisible();
});

test('somebody who has never been to the Christmas special has an empty book, and none in the menu of the map', async ({ page }) => {
  await open(page, { xmas: {}, goldenCandles: {} });
  await page.locator('#startBtn').click(); await expect(page.locator('#owHost .km-canvas')).toBeVisible(); await page.locator('#menuBtn').click();
  await expect(page.locator('#settingsBtn')).toBeVisible();
  await expect(page.locator('#bookBtn')).toBeHidden();
});

test('a 2 does not look like an 8, a 5 like an S or a C like an O (the clear characters are laid over the font)', async ({ page }) => {
  await open(page);
  const far = await page.evaluate(async () => {
    await document.fonts.load("400 28px 'Pixelify Sans'", '25C8SO'); await document.fonts.load("700 28px 'Pixelify Sans'", '25C8SO');
    const px = (ch: string, w: number) => { const c = document.createElement('canvas'); c.width = c.height = 40; const g = c.getContext('2d')!; g.font = w + " 28px 'Pixelify Sans'"; g.fillText(ch, 6, 30); return Array.from(g.getImageData(0, 0, 40, 40).data).filter((_, i) => i % 4 === 3).map((a) => (a > 127 ? 1 : 0)); };
    const out: number[] = [];
    for (const w of [400, 700]) for (const [a, b] of ['28', '5S', 'CO']) { const p = px(a, w), q = px(b, w); let d = 0, n = 0; for (let i = 0; i < p.length; i++) { if (p[i] !== q[i]) d++; n += p[i]; } out.push(d / n); }
    return out;
  });
  for (const d of far) expect(d).toBeGreaterThan(0.24);
});
