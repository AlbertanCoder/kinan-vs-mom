import { test, expect, type Page } from '@playwright/test';
/* THE SEVENTH BLIND REVIEW of the menus (2026-12-28, 8.3): the pause menu opened by key had nothing chosen, so Enter did nothing; two buttons asked "Sure?" at the same time; pale words on the
   fight pages; the Builder's older windows; a message that covered the whole bar of a phone held sideways */
const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html?devtools=1`;
const SEED = { unlocked: 165, beaten: [], stars: {}, introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', wallet: 482, muted: true, bonus3dMoved: true, levelsBeaten: { '1-1': 1, '1-2': 1, '1-3': 1 }, wmap: { w: 1, at: 2 } };
const boot = async (page: Page, w = 1366, h = 768) => {
  await page.setViewportSize({ width: w, height: h }); await page.addInitScript((s) => { if (!localStorage.getItem('kinan-remaster-v1')) localStorage.setItem('kinan-remaster-v1', s); }, JSON.stringify(SEED));
  await page.goto(URL); await page.waitForFunction(() => !!(window as any).__k11 && (window as any).KinanLevels.ready && !!(window as any).KV_BUILDER);
};
const lit = (page: Page) => page.evaluate(() => document.activeElement!.id);

test('the pause menu opens with Resume chosen: Escape, then Enter or Space, goes on (a level, the map, a race)', async ({ page }) => {
  test.setTimeout(90_000); await boot(page); const menu = page.locator('#menu');
  const twice = async () => { for (const k of ['Enter', 'Space']) { await page.keyboard.press('Escape'); await expect(menu).toBeVisible(); expect(await lit(page)).toBe('resumeBtn'); await page.keyboard.press(k); await expect(menu).toBeHidden(); } };
  await page.evaluate(() => (window as any).__k11.playLevel('1-4')); await expect(page.locator('#stage')).toBeVisible(); await page.waitForTimeout(700); await twice();
  await page.evaluate(() => (window as any).__k11.worldMap()); await page.waitForTimeout(900); await twice();
  await page.evaluate(() => (window as any).__k11.kart.start({ track: 0, players: [{ who: 'kinan' }] })); await page.waitForTimeout(1500); await twice();
});

test('one button asks at a time, and says what it will do', async ({ page }) => {
  await boot(page); await page.evaluate(() => (window as any).__k11.playLevel('1-4')); await page.waitForTimeout(700); await page.locator('#menuBtn').click();
  const again = page.locator('#restartBtn'), leave = page.locator('#titleBtnP'); await again.click(); await expect(again).toContainText(/Sure\? (Tap|Press) to restart/);
  await leave.click(); await expect(leave).toContainText(/Sure\? (Tap|Press) to leave/); await expect(again).toHaveText('Restart'); await expect(page.locator('#menu .sure')).toHaveCount(1);
});

test('the words of the fight and race pages stand on a solid board, and so do the rivals', async ({ page }) => {
  for (const [w, h] of [[390, 844], [844, 390], [1366, 768]]) {
    await boot(page, w, h); const solid = (q: string) => page.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => e.getBoundingClientRect().width > 1).map((e) => { const c = getComputedStyle(e).backgroundColor.match(/[\d.]+/g)!.map(Number); return c.length < 4 || c[3] > 0.95; }), q);
    await page.evaluate(() => (window as any).__k11.smash.menu()); await page.locator('#smCpu').click(); await page.waitForTimeout(300);
    const r = await solid('.btn.place,.pickinfo'); expect(r.length).toBeGreaterThan(3); expect(r).not.toContain(false);
    await page.locator('.ptabs button', { hasText: 'Stage' }).click(); await page.locator('#partyShut').click(); const p = await solid('.phead'); expect(p.length).toBeGreaterThan(0); expect(p).not.toContain(false);
  }
});

test('an unlocked prize hat says "Wear it", the one on his head "Wearing", a locked one what opens it', async ({ page }) => {
  await boot(page); await page.locator('#navShop').click(); await page.locator('.shoptabs [data-shop=hat]').click(); const party = page.locator('.shopcard[data-hat=party]');
  await expect(party).toContainText('Wear it'); await expect(page.locator('.shopcard.on:visible')).toContainText('Wearing'); await expect(page.locator('.shopcard[data-hat=halo]')).toContainText('Beat 27 levels'); await party.click(); await expect(party).toContainText('Wearing');
});

test('a message in the menus leaves the bar free on a phone', async ({ page }) => {
  for (const [w, h] of [[844, 390], [390, 844]]) {
    await boot(page, w, h); await page.locator('#navPets').click(); await page.locator('.petcard.locked:visible').first().click(); await expect(page.locator('.toast')).toBeVisible();
    const over = await page.evaluate(() => { const t = document.querySelector('.toast')!.getBoundingClientRect(), n = document.querySelector('#navBar')!.getBoundingClientRect(); return !(t.bottom <= n.top || t.top >= n.bottom) || t.top < 0 || t.bottom > innerHeight || t.left < 0 || t.right > innerWidth; }); expect(over, `${w}x${h}`).toBe(false);
    /* and it does not lie on the pet that was tapped, wherever that one stands */
    for (const which of ['first', 'last'] as const) { const card = page.locator('.petcard:visible')[which](); await card.click(); await page.waitForTimeout(150); expect(await card.evaluate((e) => { const r = e.getBoundingClientRect(), t = document.querySelector('.toast')!.getBoundingClientRect(); return r.top < t.bottom && r.bottom > t.top && r.left < t.right && r.right > t.left; }), `${w}x${h} ${which}`).toBe(false); }
  }
});

test("the Builder's windows: everything inside the screen, thumb-high buttons, and the way back from a try", async ({ page }) => {
  test.setTimeout(120_000);
  for (const [w, h] of [[1366, 768], [1180, 820], [844, 390], [390, 844], [667, 375], [360, 640]]) {
    await boot(page, w, h); await page.evaluate(() => (window as any).__k11.builder.make('medium'));
    for (const q of ['#bLook', '#bSize', '#bHelpBtn', '#bMore']) {
      if (!await page.locator(q).count()) continue;
      await page.evaluate((s) => (document.querySelector(s) as HTMLElement).click(), q); await expect(page.locator('#bPanel')).toBeVisible();
      const bad = await page.evaluate(() => { const p = document.querySelector('#bPanel')!, r = p.getBoundingClientRect(), o: string[] = []; if (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1) o.push('window ' + [r.left, r.top, r.right, r.bottom].map(Math.round)); for (const b of p.querySelectorAll('button')) { const q = b.getBoundingClientRect(); if (q.width > 1 && (q.height < 38 || q.width < 38)) o.push(b.id + b.textContent!.slice(0, 12) + ' ' + Math.round(q.width) + 'x' + Math.round(q.height)); if (b.matches('.go') && q.bottom > r.bottom + 1) o.push('cut off: ' + b.textContent); } return o; });
      expect(bad, `${q} ${w}x${h}`).toEqual([]); await page.evaluate(() => (document.querySelector('#bPanel .bopt.go:last-child, #bPanel #xClose, #bPanel .go') as HTMLElement).click());
    }
    await page.evaluate(() => (document.querySelector('#bPlay') as HTMLElement).click()); const back = page.locator('#bBackBtn'); await expect(back).toBeVisible(); expect((await back.boundingBox())!.height).toBeGreaterThanOrEqual(40);
  }
});

test('Settings inside a level: the same window as on the front page, without the page that only the front page can use', async ({ page }) => {
  await boot(page); await page.locator('#navSet').click(); await page.locator('.settab[data-tab=save]').click(); await expect(page.locator('#moveSaveBtn')).toBeVisible(); await page.locator('#navGames').click();
  await page.evaluate(() => (window as any).__k11.playLevel('1-4')); await page.waitForTimeout(700); await page.locator('#menuBtn').click(); await page.locator('#settingsBtn').click();
  await expect(page.locator('.settab[data-tab=save]')).toBeHidden(); await expect(page.locator('.settab.on')).toHaveText('Game'); await expect(page.locator('#toughSet')).toBeVisible();
  const r = await page.evaluate(() => { const t = [...document.querySelectorAll('.settab:not([hidden])')].map((e) => e.getBoundingClientRect()), g = document.querySelector('#menuSettings .setgrid')!.getBoundingClientRect(); return { down: t.every((q, i) => !i || q.top >= t[i - 1].bottom - 1), left: t[0].right <= g.left + 1 }; }); expect(r).toEqual({ down: true, left: true });
});

test('the front page: the yellow button stays in one place, whichever game is chosen and however many lines stand under it', async ({ browser }) => {
  for (const [w, h] of [[390, 844], [844, 390], [820, 1180], [1180, 820], [1280, 720], [1366, 768]] as const) {
    const c = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1200, isMobile: w < 1200, serviceWorkers: 'block' }), page = await c.newPage(); await boot(page, w, h); const at = new Set<string>();
    for (const id of ['xmasBtn', 'titleKart', 'titleBrawl', 'titleBuild', 'cardOld', 'cardMom']) { await page.evaluate((q) => document.getElementById(q)!.click(), id); await expect(page.locator('#' + id)).toHaveClass(/\bon\b/); await page.waitForTimeout(600); at.add(await page.locator('.hplay').evaluate((e) => { const r = e.getBoundingClientRect(); return Math.round(r.left) + ',' + Math.round(r.top); })); }
    expect([...at], w + 'x' + h).toHaveLength(1); await c.close();
  }
});
