import { test, expect, type Page } from '@playwright/test';
/* THE SIXTH BLIND REVIEW of the menus (2026-12-28, 8.1): the shop's "again: buy" waited for ever, also after he had left, so one careless press cost 100 candles; the arrow keys changed the
   difficulty just by walking past it; the Builder's front page was "the weakest screen"; a message of the shop followed him into his room */
const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html?devtools=1`;
const SEED = { unlocked: 165, beaten: [], stars: {}, introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', wallet: 482, muted: true, bonus3dMoved: true, levelsBeaten: { '1-1': 1, '1-2': 1 }, wmap: { w: 1, at: 2 } };
const boot = async (page: Page, w = 1366, h = 768) => {
  await page.setViewportSize({ width: w, height: h }); await page.addInitScript((s) => { if (!localStorage.getItem('kinan-remaster-v1')) localStorage.setItem('kinan-remaster-v1', s); }, JSON.stringify(SEED));
  await page.goto(URL); await page.waitForFunction(() => !!(window as any).__k11 && (window as any).KinanLevels.ready);
};
const save = (page: Page) => page.evaluate(() => { const s = JSON.parse(localStorage.getItem('kinan-remaster-v1')!); return { wallet: s.wallet, owned: s.owned || [], tough: s.tough }; });
const at = (page: Page) => page.evaluate(() => { const e = document.activeElement as HTMLElement; return e.dataset.tough || e.id || e.dataset.tab || e.tagName; });

test('the shop asks once more, and forgets the question: after four seconds and when he leaves the page', async ({ page }) => {
  await boot(page); await page.locator('#navShop').click(); const card = page.locator('.shopcard:not(.own):visible').first(), id = await card.getAttribute('data-item'), it = page.locator(`[data-item="${id}"]`);
  await it.click(); await expect(it).toContainText('again: buy'); await page.locator('#navPets').click(); await page.locator('#navShop').click(); await expect(it).not.toContainText('again: buy'); await it.click(); expect((await save(page)).owned).toEqual([]);
  await expect(it).toContainText('again: buy'); await page.waitForTimeout(4400); await expect(it).not.toContainText('again: buy'); await it.click(); expect((await save(page)).wallet).toBe(482);
  await it.click(); await expect(it).toHaveClass(/own/); expect((await save(page)).wallet).toBeLessThan(482);   /* two presses, one after the other: his */
});

test('"you need more candles" stays in the shop', async ({ page }) => {
  await boot(page); await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('kinan-remaster-v1')!); s.wallet = 3; localStorage.setItem('kinan-remaster-v1', JSON.stringify(s)); }); await page.reload(); await page.waitForFunction(() => !!(window as any).__k11 && (window as any).KinanLevels.ready);
  await page.locator('#navShop').click(); await page.locator('.shopcard:not(.own):visible').first().click(); await expect(page.locator('.toast')).toBeVisible(); await expect(page.locator('.toast')).toContainText('more candles'); await page.locator('#navRoom').click(); await expect(page.locator('.toast')).toBeHidden();
});

test('arrow keys walk over the difficulty and never change it; Enter does', async ({ page }) => {
  await boot(page);
  for (const inLevel of [false, true]) {
    if (inLevel) { await page.locator('#navGames').click(); await page.evaluate(() => (window as any).__k11.playLevel('1-2')); await expect(page.locator('#stage')).toBeVisible(); await page.waitForTimeout(500); await page.keyboard.press('Escape'); await page.locator('#settingsBtn').click(); } else await page.locator('#navSet').click();
    const row = page.locator('#menuSettings .toughrow'); await expect(row).toBeVisible(); await row.locator('[data-tough=easy]').focus();
    const before = (await save(page)).tough; for (const k of ['ArrowRight', 'ArrowRight', 'ArrowLeft', 'ArrowLeft']) await page.keyboard.press(k); expect(await at(page)).toBe('easy'); expect((await save(page)).tough).toBe(before);
    await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight'); expect(await at(page)).toBe('hard'); await page.keyboard.press('Enter'); expect((await save(page)).tough).toBe('hard');
    await page.keyboard.press('ArrowLeft'); await page.keyboard.press('Enter'); expect((await save(page)).tough).toBe('medium');
    /* up and down: the row is on the way, whatever stands above it. The pages: above it in a level, down the left on the front page's Settings, where he comes in on the one he is on */
    await page.keyboard.press('ArrowDown'); expect(['easy', 'medium', 'hard']).not.toContain(await at(page)); await page.keyboard.press('ArrowUp'); expect(await at(page)).toBe('medium');
    let tab = ''; for (let i = 0; i < 4 && !tab; i++) { await page.keyboard.press(inLevel ? 'ArrowUp' : 'ArrowLeft'); tab = await page.evaluate(() => (document.activeElement as HTMLElement).closest('.settabs') ? 'tab' : ''); } expect(tab).toBe('tab'); expect(await page.evaluate(() => (document.activeElement as HTMLElement).dataset.tab)).toBe('game');
  }
});

test("the Builder's front page: everything on the first page, nothing smaller than a thumb, a count only where there is something", async ({ browser }) => {
  for (const [w, h] of [[844, 390], [667, 375], [390, 844], [360, 640], [1180, 820], [1366, 768]]) {
    const c = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1200, isMobile: w < 1200 }), page = await c.newPage(); await boot(page, w, h);
    await page.evaluate(() => { const k = (window as any).__k11; k.builder.make('short'); k.builder.menu(); }); await page.waitForTimeout(400);
    const r = await page.evaluate(() => { const v = document.querySelector('.scrv')!, q = v.getBoundingClientRect(), all = [...document.querySelectorAll<HTMLElement>('.bfolders button,.bnew button,.buildgrid button,.buildgrid input,.buildgrid select')].filter((e) => e.getClientRects().length);
      return { pages: (v as any)._pager.starts.length, low: all.filter((e) => e.getBoundingClientRect().height < 40).map((e) => e.textContent!.slice(0, 20) + Math.round(e.getBoundingClientRect().height)), out: all.filter((e) => { const b = e.getBoundingClientRect(); return b.right > innerWidth + 1 || b.bottom > q.bottom + 2 || b.left < -1; }).map((e) => e.textContent!.slice(0, 20)),
        cut: [...document.querySelectorAll<HTMLElement>('.buildgrid .btn,.bfolders button')].filter((e) => e.scrollWidth > e.clientWidth + 2).map((e) => e.textContent!.slice(0, 20)), over: all.filter((e) => { const b = e.getBoundingClientRect(), p = e.closest('li'); return p && b.right > p.getBoundingClientRect().right + 1; }).map((e) => e.textContent!.slice(0, 20)), tabs: [...document.querySelectorAll('.bfolders button')].map((e) => e.textContent!.trim()) }; });
    expect(r, `${w}x${h}`).toEqual({ pages: 1, low: [], out: [], cut: [], over: [], tabs: ['Working on it 1', 'Finished', 'My worlds', 'Brawl + Kart', expect.stringMatching(/^How-to films \d+$/)] }); await c.close();
  }
});

test('"Move my save" has its Back, its name and both buttons in sight on every size, and Back goes to the Save page', async ({ page }) => {
  await boot(page);
  for (const [w, h] of [[1366, 768], [844, 390], [667, 375], [390, 844], [360, 640]]) {
    await page.setViewportSize({ width: w, height: h }); await page.locator('#navGames').click(); await page.locator('#navSet').click(); await page.locator('[data-tab=save]').click(); await page.locator('#moveSaveBtn').click();
    for (const q of ['#moveBack', '#menuMove .mtitle', '#moveQr', '#moveCopy', '#moveEnter']) await expect(page.locator(q), q + ' ' + w + 'x' + h).toBeInViewport({ ratio: 0.98 });
    const under = await page.evaluate(() => { const n = document.querySelector('#moveEnter')!.getBoundingClientRect(), e = document.elementFromPoint(n.left + n.width / 2, n.bottom - 4); return !!e && !!e.closest('#moveEnter'); }); expect(under, 'nothing lies over the last button ' + w + 'x' + h).toBe(true);
    await page.locator('#moveBack').click(); await expect(page.locator('#moveSaveBtn')).toBeVisible();
  }
});

test("a level's card shows the level itself, a change shows on it too, and with room every piece has its word", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 }); await boot(page);
  await page.evaluate(() => { const k = (window as any).__k11; k.builder.make('short'); k.builder.menu(); });
  const card = page.locator('.bcard:not(.bcnew) canvas'); await expect(card).toHaveClass(/real/);
  const look = () => card.evaluate((c) => { const x = c as HTMLCanvasElement, d = x.getContext('2d')!.getImageData(0, 0, x.width, x.height).data, s = new Set<number>(); let h = 0; for (let i = 0; i < d.length; i += 4) { const v = d[i] << 16 | d[i + 1] << 8 | d[i + 2]; s.add(v); h = (h * 31 + v) | 0; } return { colours: s.size, h }; });
  const one = await look(); expect(one.colours, 'the room, not a few flat colours').toBeGreaterThan(60); expect(await page.evaluate(() => (window as any).__k11.builder.state()), 'nothing is left open behind the list').toBeFalsy();
  await page.locator('[data-edit]').click(); await expect(page.locator('#btools')).toBeVisible();
  const words = await page.locator('.btools [data-tool]').evaluateAll((l) => l.map((e) => { const r = e.getBoundingClientRect(); return [getComputedStyle(e, '::after').content.replace(/"/g, ''), r.width >= 60 && r.height >= 60, e.scrollWidth <= e.clientWidth + 1]; }));
  expect(words.map((w) => w[0])).toEqual(['Ground', 'Bricks', 'Gift', 'Shelf', 'Bouncer', 'Candle', 'Enemy', 'Start', 'Finish', 'Eraser', 'Fill', 'Copy', 'Scroll']); expect(words.every((w) => w[1] && w[2])).toBe(true);
  await page.locator('.btools [data-tool=brick]').click(); const box = (await page.locator('#cv').boundingBox())!; await page.mouse.move(box.x + box.width * 0.35, box.y + box.height * 0.5); await page.mouse.down(); await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5, { steps: 4 }); await page.mouse.up();
  await page.locator('#bDone').click(); await expect(card).toHaveClass(/real/); expect((await look()).h).not.toBe(one.h);
});
