import { test, expect, type Browser, type Page } from '@playwright/test';
/* THE BUILDING SCREEN ON A PHONE (2026-12-28): five reviews in a row named it: 28 small buttons, words of 11 px. Now: seven tools, Pieces, Menu, Undo, Play, and an arrow only where there is more to see */
type Any = any;
const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html?devtools=1`;
const SEED = { unlocked: 165, beaten: [0, 1, 2], stars: {}, introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', wallet: 482, muted: true, bonus3dMoved: true, bTour: 1, levelsBeaten: { '1-1': 1, '1-2': 1, '1-3': 1 } };
const SIZES = [[844, 390], [667, 375], [568, 320], [390, 844], [360, 640], [320, 568]] as const;
const open = async (browser: Browser, w: number, h: number) => {
  const c = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, serviceWorkers: 'block' }), page = await c.newPage(), said: string[] = []; page.on('pageerror', (e) => said.push(e.message));
  await page.addInitScript((s) => { if (!localStorage.getItem('kinan-remaster-v1')) localStorage.setItem('kinan-remaster-v1', s); }, JSON.stringify(SEED));
  await page.goto(URL); await page.waitForFunction(() => !!(window as Any).__k11 && (window as Any).KinanLevels.ready && !!(window as Any).KV_BUILDER);
  await page.evaluate(() => (window as Any).__k11.builder.make('medium')); await page.waitForTimeout(350); return { page, done: async () => { expect(said).toEqual([]); await c.close(); } };
};
/* what is wrong with the buttons one can see: too small, off the screen, one on another, words under 14 px, words that are cut */
const faults = (page: Page, box: string) => page.evaluate((q) => {
  const B = [...document.querySelectorAll<HTMLElement>(q + ' button')].filter((e) => e.getBoundingClientRect().width > 0 && getComputedStyle(e).visibility !== 'hidden'), bad: string[] = [], name = (e: HTMLElement) => e.id || e.dataset.tool || e.textContent!.trim();
  for (const e of B) { const r = e.getBoundingClientRect(); if (r.width < 44 || r.height < 44) bad.push(`${name(e)} ${Math.round(r.width)}x${Math.round(r.height)}`); if (r.left < 0 || r.top < 0 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5) bad.push(name(e) + ' is off the screen');
    for (const t of e.querySelectorAll('b')) { if (parseFloat(getComputedStyle(t).fontSize) < 14) bad.push(name(e) + ' has small words'); if (t.scrollWidth > t.clientWidth + 1) bad.push(name(e) + ' is cut: ' + t.textContent); }
    for (const o of B) if (o !== e) { const a = o.getBoundingClientRect(); if (r.left < a.right - 1 && a.left < r.right - 1 && r.top < a.bottom - 1 && a.top < r.bottom - 1) bad.push(name(e) + ' lies on ' + name(o)); } }
  return { bad, n: B.length };
}, box);

test('few buttons, big enough, with words one can read, on every phone', async ({ browser }) => {
  test.setTimeout(120_000);
  for (const [w, h] of SIZES) {
    const { page, done } = await open(browser, w, h), at = `${w}x${h}`;
    const bar = await faults(page, '#btools'); expect(bar.bad, at).toEqual([]); expect(bar.n, at + ': how many').toBeLessThanOrEqual(14);
    await page.locator('.phm').tap(); await expect(page.locator('.phbox')).toBeVisible(); const menu = await faults(page, '.phbox'); expect(menu.bad, at + ' menu').toEqual([]);
    await page.keyboard.press('Escape'); await expect(page.locator('.phbox')).toBeHidden(); await expect(page.locator('#menu')).toBeHidden(); await done();
  }
});

test('everything is still there: the other pieces under Pieces, the level under Menu', async ({ browser }) => {
  for (const [w, h] of [[844, 390], [390, 844]] as const) {
    const { page, done } = await open(browser, w, h), tool = () => page.evaluate(() => (window as Any).__k11.builder.state().tool);
    for (const t of ['shelf', 'spring', 'start', 'fill', 'copy', 'move']) { await page.locator('#bMore').tap(); await page.locator(`#bPanel [data-basic="${t}"]`).tap(); expect(await tool()).toBe(t); await expect(page.locator('#bPanel')).toBeHidden(); await expect(page.locator('#bMore'), 'the piece in his hand shows on the button').toHaveClass(/on/); }
    await page.locator('[data-tool="brick"]').tap(); expect(await tool()).toBe('brick'); await expect(page.locator('#bMore b')).toHaveText('Pieces');
    await page.locator('.phm').tap(); await page.locator('#bLook').tap(); await expect(page.locator('#bPanel')).toBeVisible();
    expect(await page.evaluate(() => getComputedStyle(document.querySelector('.phbot')!).visibility), 'nothing half covered behind the card').toBe('hidden'); await page.locator('#blOk').tap(); await expect(page.locator('.phbot')).toBeVisible();
    await page.locator('.phm').tap(); await page.locator('#bSafe').tap(); await expect(page.locator('#bSafe')).toHaveAttribute('aria-pressed', 'true'); await page.locator('#bKeep').tap();
    await page.locator('.phm').tap(); await page.locator('#bDone').tap(); await expect(page.locator('.bcard').first()).toBeVisible(); await done();
  }
});

test('an arrow stands only where there is more of the level', async ({ browser }) => {
  const { page, done } = await open(browser, 844, 390); await page.evaluate(() => (window as Any).__k11.builder.view(0, 0)); await page.waitForTimeout(150);
  await expect(page.locator('#bLeft')).toBeHidden(); await expect(page.locator('#bRight')).toBeVisible(); await page.locator('#bRight').tap(); await expect(page.locator('#bLeft')).toBeVisible();
  await page.evaluate(() => (window as Any).__k11.builder.view(99999, 0)); await expect(page.locator('#bRight')).toBeHidden(); await done();
});
