import { test, expect } from '@playwright/test';
/* THE PAGES ONE STEP DEEPER (2026-12-29, docs/MENU_NOTES.md: the main pages were fine, a review gave 7.8 because of the ones behind them: the moves, the help, the
   Christmas book, a room online, the lists of the World Builder, a code from a friend, the questions). They follow the same rules as the main pages:
   three word sizes, the game's own drawn pictures and never a phone's emoji, no empty page, Back and the candles on the same spot */
type Any = any;
const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html?devtools=1`;
const SEED = { unlocked: 165, beaten: [0, 1, 2], stars: {}, introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', wallet: 482, muted: true, bonus3dMoved: true, bTour: 1, levelsBeaten: { '1-1': 1, '1-2': 1, '1-3': 1 } };
/* what is pressed to get there, one after the other, from the front page */
const PAGES: Record<string, string> = {
  'more of Kinan vs. Mom': '#homeMore', 'how tough': '#homeMore #homeTough', 'start over': '#homeMore #newBtn', 'the moves': '#titleBrawl #titleBrawl #smMoves',
  'how to play: Kart': '#titleKart #homeMore #kHow', 'how to play: Brawl': '#titleBrawl #homeMore #smHow', 'a race online': '#titleKart #homeMore #kOnline', 'a fight online': '#titleBrawl #homeMore #smOnline',
  'the Christmas book': '#xmasBtn #homeMore #homeBook', 'how to play: Christmas': '#xmasBtn #homeMore #xmHow', 'his levels': '#titleBuild #titleBuild [data-folder=work]', 'my worlds': '#titleBuild #titleBuild [data-folder=worlds]',
  'his races': '#titleBuild #titleBuild [data-folder=race]', 'his brawls': '#titleBuild #titleBuild [data-folder=brawl]', 'the films': '#titleBuild #titleBuild [data-folder=learn]', 'a code': '#titleBuild #titleBuild #bhCode', 'backup': '#titleBuild #titleBuild #kkGo',
  'sound': '#navSet #setTabs>:nth-child(2)', 'screen': '#navSet #setTabs>:nth-child(3)', 'save': '#navSet #setTabs>:nth-child(4)'
};
for (const [w, h] of [[844, 390], [667, 375], [390, 844], [820, 1180], [1366, 768]] as const) test(`the pages one step deeper follow the same rules (${w}x${h})`, async ({ browser }) => {
  test.setTimeout(150_000); const c = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1300, isMobile: w < 1300, serviceWorkers: 'block' }), page = await c.newPage(); await page.addInitScript((s) => { localStorage.clear(); localStorage.setItem('kinan-remaster-v1', s); }, JSON.stringify(SEED));
  const big = Math.min(w, h) >= 500, sizes = big ? [17, 21, 34] : [14, 16, h > 700 ? 24 : 20], bad: string[] = [], back: number[][] = [], candles: number[][] = [];
  for (const [name, steps] of Object.entries(PAGES)) {
    await page.goto(URL); await page.waitForFunction(() => !!(window as Any).__k11 && !!(window as Any).KV_BUILDER && !!document.querySelector('.hcard'));   /* (afresh each time: it remembers the last game) */
    for (const s of steps.split(' ')) { const b = page.locator(s).first(); await b.waitFor({ state: 'attached' }); await b.evaluate((e) => (e as HTMLElement).click()); await page.waitForTimeout(220); }
    await page.waitForTimeout(200);
    const r = await page.evaluate((ok) => { const out: string[] = [], W = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let words = 0;
      while (W.nextNode()) { const s = W.currentNode.textContent!.trim(), e = W.currentNode.parentElement!; if (!s || /^(SCRIPT|STYLE|OPTION|TEXTAREA)$/.test(e.tagName) || e.closest('.vs,.ep,.sr')) continue; const q = e.getBoundingClientRect(); if (q.width < 2 || q.height < 2 || q.bottom < 1 || q.top > innerHeight || getComputedStyle(e).visibility === 'hidden') continue; const m = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); if (!m || !(e.contains(m) || m.contains(e))) continue;
        if (/[\u{1F000}-\u{1FAFF}\u{23E9}-\u{23FA}⭐]/u.test(s)) out.push('emoji ' + s.slice(0, 24)); if (!/[A-Za-z0-9]/.test(s)) continue; words++; const f = Math.round(parseFloat(getComputedStyle(e).fontSize) * 10) / 10; if (!ok.includes(f) && !e.closest('.navcan')) out.push(`${f} ${s.slice(0, 24)}`); }
      const box = (q: string) => { const e = [...document.querySelectorAll(q)].find((x) => x.getBoundingClientRect().width > 2); if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top)]; };
      return { out, words, back: box('.scrhead .mback'), candles: box('.navcan') }; }, sizes);
    for (const q of r.out) bad.push(name + ': ' + q); if (r.words < 4) bad.push(name + ': empty'); if (r.back) back.push(r.back); if (r.candles) candles.push(r.candles);
  }
  expect(bad).toEqual([]); const spread = (L: number[][], i: number) => (L.length ? Math.max(...L.map((q) => q[i])) - Math.min(...L.map((q) => q[i])) : 0);
  expect(back.length).toBeGreaterThan(8); expect([spread(back, 0), spread(back, 1)].every((q) => q <= 5), 'Back stands still: ' + JSON.stringify(back)).toBe(true); expect([spread(candles, 0), spread(candles, 1)], 'so do the candles').toEqual([0, 0]); await c.close();
});

test('the locked stages and tracks: their own dark picture, the name on it, and Back turns the page round first', async ({ browser }) => {
  for (const [w, h] of [[844, 390], [390, 844], [1366, 768]] as const) { const c = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, serviceWorkers: 'block' }), page = await c.newPage(), at = `${w}x${h}`; await page.addInitScript((s) => localStorage.setItem('kinan-remaster-v1', s), JSON.stringify({ ...SEED, levelsBeaten: {} }));
    await page.goto(URL); await page.waitForFunction(() => !!(window as Any).__k11 && !!document.querySelector('.hcard'));
    for (const [g, go] of [['smash', '#smCpu'], ['kart', '#kRace']]) { await page.evaluate((q) => { (window as Any).__k11.goHome(); (window as Any).__k11[q].menu(); }, g); await page.locator(go).click(); await page.locator('[data-ptab="2"]').click(); await page.locator('#partyShut').click(); await page.waitForTimeout(400);
      const r = await page.evaluate(() => { const L = [...document.querySelectorAll<HTMLButtonElement>('.arenarow .arenabtn:disabled')].filter((e) => e.getBoundingClientRect().width > 2); return { n: L.length, pics: L.filter((e) => { const k = e.querySelector('canvas')!; if (k.getBoundingClientRect().width < e.getBoundingClientRect().width - 12) return false; const d = k.getContext('2d')!.getImageData(0, 0, k.width, k.height).data, s = new Set<number>(); for (let i = 0; i < d.length; i += 4 * 97) s.add(d[i] << 16 | d[i + 1] << 8 | d[i + 2]); return s.size > 3; }).length, names: L.filter((e) => { const p = e.querySelector('.pn')!, b = p.getBoundingClientRect(), m = document.elementFromPoint(b.left + 6, b.top + b.height / 2), z = getComputedStyle(p); return b.width > 20 && z.opacity === '1' && z.zIndex === '1' && !!m; }).length }; });
      expect(r.n, at).toBeGreaterThan(4); expect(r.pics, at + ' ' + g + ': each has its picture').toBe(r.n); expect(r.names, at).toBe(r.n);
      await page.locator('.scrhead .mback').click(); await expect(page.locator('.pk.shutview')).toHaveCount(0); await expect(page.locator('[data-ptab="2"]')).toBeVisible(); await expect(page.locator('.arenarow .arenabtn:disabled').first()).toBeHidden();
      await page.locator('.scrhead .mback').click(); await expect(page.locator('[data-ptab="2"]')).toHaveCount(0); }
    await c.close(); }
});
