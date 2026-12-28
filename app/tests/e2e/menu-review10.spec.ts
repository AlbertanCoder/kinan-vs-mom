import { test, expect, type Browser, type Page } from '@playwright/test';
/* THE EIGHTH BLIND REVIEW of the menus (2026-12-28, 8.1): the fight's Rules had no top edge, the arrow keys jumped into the bar and turned the page by themselves, the Original showed candy canes
   after Christmas, the building screen had pictures without names and no menu on phones, tabs and help stood bare on the picture */
const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html?devtools=1`;
const SEED = { unlocked: 165, beaten: [0, 1, 2], stars: {}, introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', wallet: 482, muted: true, bonus3dMoved: true, levelsBeaten: { '1-1': 1, '1-2': 1, '1-3': 1 }, wmap: { w: 1, at: 2 } };
const boot = async (page: Page) => {
  await page.addInitScript((s) => { if (!localStorage.getItem('kinan-remaster-v1')) localStorage.setItem('kinan-remaster-v1', s); }, JSON.stringify(SEED));
  await page.goto(URL); await page.waitForFunction(() => !!(window as any).__k11 && (window as any).KinanLevels.ready && !!(window as any).KV_BUILDER);
};
const open = async (browser: Browser, w: number, h: number) => { const c = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w !== 1366, isMobile: w !== 1366, serviceWorkers: 'block' }), page = await c.newPage(); await boot(page); return { c, page }; };
const fight = async (page: Page) => { await page.evaluate(() => (window as any).__k11.smash.menu()); await page.evaluate(() => (document.querySelector('#smCpu') as HTMLElement).click()); await expect(page.locator('#smGo')).toBeVisible(); };

test('the rules of the fight and of the race: the whole panel is on the page, its frame too, on every size', async ({ browser }) => {
  test.setTimeout(120_000);
  for (const [w, h] of [[1366, 768], [844, 390], [667, 375], [390, 844], [360, 640], [820, 1180]] as const) {
    const { c, page } = await open(browser, w, h);
    for (const [game, panel] of [['smash', '#smRules'], ['kart', '#kRules .kopts']] as const) {
      if (game === 'smash') await fight(page); else { await page.evaluate(() => { (window as any).__k11.goHome(); (window as any).__k11.kart.menu(); }); await page.evaluate(() => (document.querySelector('#kRace') as HTMLElement).click()); await page.waitForTimeout(500); }
      await page.locator('[data-ptab="1"]').click(); await page.waitForTimeout(250);
      const r = await page.evaluate((s) => { const p = document.querySelector(s)!.getBoundingClientRect(), v = document.querySelector('.scrv')!.getBoundingClientRect(); return { top: p.top - v.top, foot: v.bottom - p.bottom }; }, panel);
      expect(r.top, `${game} ${w}: room for the frame above`).toBeGreaterThanOrEqual(5); expect(r.foot, `${game} ${w}: room for the frame below`).toBeGreaterThanOrEqual(3);
    }
    await c.close();
  }
});

test('arrow keys on a page with tabs: left and right stay out of the bar, down does not turn the page', async ({ page }) => {
  await boot(page); await fight(page); await page.locator('#smGo').focus();
  for (let i = 0; i < 8; i++) { await page.keyboard.press('ArrowLeft'); expect(await page.evaluate(() => !!document.activeElement!.closest('#navBar'))).toBe(false); }
  await expect(page.locator('.ptab.on')).toHaveText('Fighter');
  for (let i = 0; i < 8; i++) await page.keyboard.press('ArrowDown');
  await expect(page.locator('.ptab.on')).toHaveText('Fighter');
});

test('the Original: candles, also right after a visit to Christmas; one press of an arrow does one thing', async ({ page }) => {
  await boot(page); await page.locator('#xmasBtn').click(); await page.locator('.hplay').click(); await expect(page.locator('#owHost .km-canvas')).toBeVisible({ timeout: 40_000 });
  await page.evaluate(() => (window as any).__k11.goHome()); await page.evaluate(() => (document.querySelector('#classicBtn') as HTMLElement).click()); await expect(page.locator('#wmap')).toBeVisible();
  await expect(page.locator('#cnt .candle-ico')).toHaveCount(1); await expect(page.locator('#cnt .cane, #scoreEl .cane')).toHaveCount(0);
  const at = () => page.locator('#wmInfo .wmk').textContent(), lit = () => page.evaluate(() => document.activeElement!.id || document.activeElement!.tagName);
  await page.evaluate(() => (document.activeElement as HTMLElement).blur()); const a = await at(), f = await lit(); await page.keyboard.press('ArrowLeft'); await expect.poll(at).not.toBe(a); expect(await lit()).toBe(f);
  await page.locator('.mtool').first().focus(); const b = await at(), g = await lit(); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(700); expect(await at()).toBe(b); expect(await lit()).not.toBe(g);
});

test('building: every piece has its name on a phone too, and there is a way to the menu on every size', async ({ browser }) => {
  for (const [w, h] of [[844, 390], [667, 375], [390, 844], [360, 640], [1180, 820], [1366, 768]] as const) {
    const { c, page } = await open(browser, w, h); await page.evaluate(() => (window as any).__k11.builder.make('short')); await page.waitForTimeout(400);
    const ph = Math.min(w, h) < 500, names = await page.evaluate(() => [...document.querySelectorAll('#btools [data-tool]')].map((e) => { const s = getComputedStyle(e, '::after'); return e.classList.contains('pht') ? e.textContent!.replace(/\W/g, '') : s.display === 'none' ? '' : s.content.replace(/"/g, ''); })); expect(names.filter(Boolean).length, w + ' names').toBe(ph ? 7 : 13);
    const ways = await page.evaluate(() => ['#menuBtn', '#bBarMenu', '.phm'].filter((q) => { const e = document.querySelector(q); return !!e && e.getBoundingClientRect().width > 1; })); expect(ways, w + ' one menu button').toHaveLength(1);
    await page.locator(ways[0]).click(); if (ph) await page.locator('#bBarMenu').click(); await expect(page.locator('#menu')).toBeVisible(); await c.close();
  }
});

test('help is in Settings too, and Back leads back there', async ({ page }) => {
  await boot(page); await page.locator('#navSet').click(); await page.locator('#setHowBtn').click(); await expect(page.locator('.howto')).toBeVisible(); await page.locator('.scrhead .mback').click(); await expect(page.locator('#menuSettings')).toBeVisible();
});
