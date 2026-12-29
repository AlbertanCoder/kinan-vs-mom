/* 2026-12-27, Shad, playing the live game: Family Brawl, the racing and the World Builder were "so tucked away" in the menu; "it deserves its own title".
   The opening screen offers the four games side by side, all the same size; Christmas stays as easy to find as it was. */
import { expect, test, type Page } from '@playwright/test';
const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html?devtools=1`;
type Win = { __k11: unknown; KinanLevels?: { ready?: boolean } };
const GAMES = ['#startBtn', '#titleKart', '#titleBrawl', '#titleBuild'], SIZES = [[1920, 1080], [1366, 768], [1180, 820], [820, 1180], [768, 1024], [932, 430], [844, 390], [740, 360], [667, 375], [568, 320], [430, 932], [390, 844], [360, 640], [320, 568]];
const OLD = { unlocked: 30, beaten: [], introSeen: true, portraitOk: true, wallet: 220, totalCandles: 320, worldsName: true, toughSet: true, tough: 'medium', bonus3dMoved: true, goldenCandles: { '1-1': 1 }, builds: [], levelsBeaten: { '1-1': 1, '1-2': 1, '12-1': 1 }, wmap: { w: 12, at: 1 } };
async function open(page: Page, save: object, when: string): Promise<string[]> {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.clock.setFixedTime(new Date(when));
  await page.addInitScript((s) => { if (!localStorage.getItem('kinan-remaster-v1')) localStorage.setItem('kinan-remaster-v1', s); }, JSON.stringify(save));
  await page.goto(URL); await page.waitForFunction(() => (window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready); return errors;
}
/* what is wrong with the page as it stands: a game that isn't whole, isn't as big as the others, or whose words don't fit; anything that covers anything */
const wrong = (page: Page, games: string[], more: string[]) => page.evaluate(([gs, ms]) => {
  const out: string[] = [], v = document.querySelector('.scrv') as HTMLElement & { _pager: { starts: number[] } }, V = v.getBoundingClientRect(), box = (q: string) => (document.querySelector(q) as HTMLElement).getBoundingClientRect(), all = [...gs, ...ms];
  if (v._pager.starts.length !== 1) out.push('pages: ' + v._pager.starts.length);
  for (const q of all) { const e = document.querySelector(q) as HTMLElement | null; if (!e) { out.push('no ' + q); continue; } const r = e.getBoundingClientRect(); if (r.left < 0 || r.right > innerWidth || r.top < V.top - 1 || r.bottom > V.bottom + 1) out.push(q + ' is not whole'); if (r.height < 40 || r.width < 60) out.push(q + ' is small: ' + Math.round(r.width) + 'x' + Math.round(r.height)); if (e.scrollWidth > e.clientWidth + 1) out.push(q + ' is too narrow for its words'); }
  if (out.some((o) => o.startsWith('no '))) return out;
  const a = box(gs[0]); for (const q of gs) { const r = box(q); if (Math.abs(r.width - a.width) > 1.5 || Math.abs(r.height - a.height) > 1.5) out.push(q + ' is not as big as the first'); }
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const r = box(all[i]), s = box(all[j]); if (r.left < s.right - 1 && s.left < r.right - 1 && r.top < s.bottom - 1 && s.top < r.bottom - 1) out.push(all[i] + ' stands on ' + all[j]); }
  for (const q of gs) for (const t of document.querySelectorAll<HTMLElement>(q + ' b,' + q + ' small')) { if (!t.offsetParent) continue; const r = t.getBoundingClientRect(), b = box(q), rg = document.createRange(); rg.selectNodeContents(t); const w = rg.getBoundingClientRect(); if (w.left < b.left || w.right > b.right || w.bottom > b.bottom || r.top < b.top) out.push(q + ': "' + t.textContent + '" is cut'); if (parseFloat(getComputedStyle(t).fontSize) < 12) out.push(q + ': small print'); }
  return out;
}, [games, more]);

for (const [name, save, more] of [['a new game', { portraitOk: true, introSeen: true }, []], ['a long game', OLD, ['#newBtn']]] as [string, object, string[]][])
  for (const [season, when] of [['Christmas', '2026-12-27T12:00:00'], ['February', '2027-02-10T12:00:00']]) test(`${name} in ${season === 'Christmas' ? 'the Christmas season' : season}: the four games, whole and as big as each other, on every screen`, async ({ page }) => {
    test.setTimeout(90000); const errors = await open(page, save, when), xmas = season === 'Christmas';
    await expect(page.locator('#screen .gtile b')).toHaveText([name === 'a new game' ? 'Kinan vs. Mom' : 'Kinan vs. Worlds', 'Family Kart', 'Family Brawl', 'World Builder']);
    await expect(page.locator('#xmasBtn')).toHaveCount(xmas ? 1 : 0);
    for (const [width, height] of SIZES) { await page.setViewportSize({ width, height }); await expect.poll(() => wrong(page, GAMES, ['#titleMenuBtn', '[data-tough="easy"]', '[data-tough="medium"]', '[data-tough="hard"]', ...more, ...(xmas ? ['#xmasBtn'] : [])]), { message: `${width}x${height}` }).toEqual([]); }
    /* nothing on it tells about what isn't out yet */
    expect(await page.locator('body').innerText()).not.toMatch(/new year|last lap|midnight/i); expect(errors).toEqual([]);
  });

test('each game opens with one tap, and Back comes home; the pictures move', async ({ page }) => {
  const errors = await open(page, OLD, '2026-12-27T12:00:00');
  const pics = () => page.evaluate(() => [...document.querySelectorAll<HTMLCanvasElement>('.gtpic')].map((c) => c.toDataURL()));
  const a = await pics(); expect(a.length).toBe(4); expect(new Set(a).size).toBe(4); await expect.poll(async () => { const b = await pics(); return b.filter((q, i) => q !== a[i]).length; }).toBe(4);
  for (const [tile, back, sign] of [['#titleKart', '#kBack', /Family Kart/], ['#titleBrawl', '#smBack', /Family Brawl/], ['#titleBuild', '#bBack', /What do you want to make/]] as [string, string, RegExp][]) {
    await page.locator(tile).click(); await expect(page.locator('#screen h1.title')).toHaveText(sign); await page.locator(back).click(); await expect(page.locator('#titleBrawl')).toBeVisible();
  }
  await page.locator('#startBtn').click(); await expect(page.locator('#owHost .km-canvas')).toBeVisible(); expect(errors).toEqual([]);
});

test('the Tab key goes through the games in their order, and the ones he made are counted', async ({ page }) => {
  const errors = await open(page, OLD, '2026-12-27T12:00:00');
  await page.evaluate(() => { const k = (window as unknown as { __k11: { builder: { make: (s: string) => void } } }).__k11; k.builder.make('short'); }); await page.reload(); await page.waitForFunction(() => (window as unknown as Win).KinanLevels?.ready);
  await expect(page.locator('#titleBuild small')).toHaveText('Your own levels, races and brawls · 1 so far');
  await page.locator('#startBtn').focus(); const seen = new Set<string>(); for (let i = 0; i < 3; i++) { seen.add(await page.evaluate(() => document.activeElement!.id)); await page.keyboard.press('Tab'); } seen.add(await page.evaluate(() => document.activeElement!.id));
  expect([...seen]).toEqual(['startBtn', 'titleKart', 'titleBrawl', 'titleBuild']); expect(errors).toEqual([]);
});
