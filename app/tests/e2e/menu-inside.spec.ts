import { test, expect, type Page } from '@playwright/test';
/* THE MENU INSIDE A GAME and the pages it opens (2026-12-28, a blind review of the new menus: 7.6, "the menus reached from inside a game are not release quality"): the shop had nothing on
   its first page, Pets did nothing, Escape went round in circles, a card started its game on the first tap once a key had been pressed, and every game had its buttons somewhere else */
const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html?devtools=1`;
const SEED = { unlocked: 165, beaten: [], beltSeen: 12, endingSeen: true, bonus3dMoved: true, bah12: true, s2JapanSeen: true, s2FinalSeen: true, introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', wallet: 482, muted: true, levelsBeaten: { '1-1': 1, '1-2': 1, '1-3': 1 }, wmap: { w: 1, at: 3 }, pets: { ids: ['cat1', 'dog1'], names: {}, equippedCat: 'cat1', equippedDog: 'dog1' } };
const boot = async (page: Page, w = 1366, h = 768) => {
  await page.setViewportSize({ width: w, height: h }); await page.addInitScript((s) => { if (!localStorage.getItem('kinan-remaster-v1')) localStorage.setItem('kinan-remaster-v1', s); }, JSON.stringify(SEED));
  await page.goto(URL); await page.waitForFunction(() => !!(window as any).__k11 && (window as any).KinanLevels.ready);
};
const level = async (page: Page, id = '1-4') => { await page.evaluate((q) => (window as any).__k11.playLevel(q), id); await expect(page.locator('#stage')).toBeVisible(); await page.waitForTimeout(500); };
const big = (page: Page) => page.evaluate(() => [...document.querySelectorAll('#menuMain .mbig .mitem.big')].map((e) => ({ e, r: e.getBoundingClientRect() })).filter((q) => q.r.width > 1).sort((a, b) => a.r.top > b.r.top + 40 ? 1 : b.r.top > a.r.top + 40 ? -1 : a.r.left - b.r.left).map((q) => q.e.id));

test('the shop opened in a level: its things on the first page, only Back on top, and Escape goes back one step at a time', async ({ page }) => {
  for (const [w, h] of [[844, 390], [667, 375], [390, 844], [1366, 768]]) {
    await boot(page, w, h); await level(page); await page.keyboard.press('Escape'); await expect(page.locator('#menu')).toBeVisible(); await page.locator('#shopBtn').click();
    await expect(page.locator('#petsBack')).toBeVisible(); await expect(page.locator('.hud')).toBeHidden(); await expect(page.locator('#navBar')).toBeHidden();
    expect(await page.evaluate(() => (document.querySelector('#screen .scrv') as any)._pager.starts.length), `${w}x${h}: one page`).toBe(1);
    await page.locator('.shoptabs [data-shop=hat]').click(); await expect(page.locator('.shopcard[data-item="hat:cap"]')).toBeInViewport({ ratio: 0.95 }); await expect(page.locator('.scrright .wallet')).toBeVisible();
    await page.locator('#roomSign').click(); await expect(page.locator('#roomCv')).toBeVisible(); await page.keyboard.press('Escape'); await expect(page.locator('.shoptabs')).toBeVisible();   /* the room, back in the shop */
    await page.keyboard.press('Escape'); await expect(page.locator('#menu')).toBeVisible(); await expect(page.locator('#resumeBtn')).toBeVisible(); await expect(page.locator('#stage')).toBeVisible();
    await page.locator('#howBtn').click(); await expect(page.locator('.howtabs')).toBeVisible(); await page.keyboard.press('Escape'); await expect(page.locator('#resumeBtn')).toBeVisible();
    await page.locator('#settingsBtn').click(); await page.keyboard.press('Escape'); await expect(page.locator('#resumeBtn')).toBeVisible(); await page.keyboard.press('Escape'); await expect(page.locator('#menu')).toBeHidden(); expect(await page.evaluate(() => (window as any).__k11.paused ?? false)).toBe(false);
  }
});

test('the same four places in a level, a race and a fight; pets say where they are changed', async ({ page }) => {
  await boot(page); await level(page); await page.keyboard.press('Escape'); expect(await big(page)).toEqual(['resumeBtn', 'mapBtnP', 'shopBtn', 'restartBtn']);
  await expect(page.locator('#petsBtnP')).toHaveText('Pets: on the map'); await page.locator('#petsBtnP').click(); await expect(page.locator('#toast')).toContainText('Pets can be changed'); expect(await page.evaluate(() => { const r = document.querySelector('#toast')!.getBoundingClientRect(); return !!document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2).length && Number(getComputedStyle(document.querySelector('#toast')!).zIndex) > Number(getComputedStyle(document.querySelector('#menu')!).zIndex); }), 'the words are in front of the menu').toBe(true); await page.keyboard.press('Escape');
  await page.evaluate(() => (window as any).__k11.kart.start({ track: 'bedroom', players: [{ who: 'kinan' }] })); await page.waitForTimeout(5500);   /* (after the countdown: before it nothing is lost, so nothing asks) */ await page.locator('#menuBtn').click();
  expect(await big(page)).toEqual(['resumeBtn', 'mapBtnP', 'resetKartBtn', 'restartBtn']); await expect(page.locator('#petsBtnP')).toBeHidden(); await expect(page.locator('#jumpBtnP')).toBeHidden(); expect(await page.locator('#mapBtnP').getAttribute('data-sub')).toBe('Another ride, another track');
  await page.locator('#titleBtnP').click(); await expect(page.locator('#titleBtnP')).toHaveText('Sure? Tap again'); await page.waitForTimeout(400); await page.locator('#titleBtnP').click(); await expect(page.locator('.homescr')).toBeVisible();
  await page.evaluate(() => (window as any).__k11.smash.start({ arena: 0, players: [{ who: 'kinan' }, { who: 'mom', cpu: true }] })); await page.waitForTimeout(400); await page.locator('#menuBtn').click();
  expect(await big(page)).toEqual(['resumeBtn', 'mapBtnP', 'movesBtn', 'restartBtn']); await expect(page.locator('#resetKartBtn')).toBeHidden();
});

test('leaving a level before its first flag asks once, starting over always does', async ({ page }) => {
  await boot(page); await level(page); await page.keyboard.press('Escape');
  for (const q of ['#restartBtn', '#titleBtnP', '#mapBtnP']) { await page.locator(q).click(); await expect(page.locator(q)).toHaveText('Sure? Tap again'); await expect(page.locator('#menu')).toBeVisible(); }
  await page.waitForTimeout(400); await page.locator('#mapBtnP').click(); await expect(page.locator('#screen.owmode')).toBeVisible();
});

test('a tap on another card only shows that game, also after a key; left and right stay in their row', async ({ page }) => {
  await boot(page); await expect(page.locator('.homescr')).toBeVisible(); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Escape'); await page.waitForTimeout(200); if (await page.locator('#menu').isVisible()) await page.keyboard.press('Escape');
  for (const [q, name] of [['#titleKart', 'Family Kart'], ['#titleBrawl', 'Family Brawl'], ['#cardMom', 'Kinan vs. Mom']]) { await page.waitForTimeout(250); await page.locator(q).click(); await page.waitForTimeout(250); await expect(page.locator('.htitle')).toHaveText(name); await expect(page.locator('.homescr')).toBeVisible(); }
  await page.locator('#homeMore').focus(); await page.keyboard.press('ArrowRight'); expect(await page.evaluate(() => document.activeElement!.id)).toBe('homeMore'); await expect(page.locator('.htitle')).toHaveText('Kinan vs. Mom');
  await page.locator('#startBtn').focus(); await page.keyboard.press('ArrowLeft'); expect(await page.evaluate(() => document.activeElement!.id)).toBe('startBtn');
});

test('drawings instead of emoji on the menus, and the words stay the same', async ({ page }) => {
  await boot(page); await page.locator('#titleBrawl').click(); await page.locator('#smCpu').click(); const b = page.locator('button', { hasText: 'Surprise me' }); await expect(b).toBeVisible(); await expect(b.locator('.ep')).toHaveCount(1); expect(await b.textContent()).toContain('🎲');
  const left = await page.evaluate(() => { const out: string[] = [], w = document.createTreeWalker(document.querySelector('#screen')!, NodeFilter.SHOW_TEXT); for (let n = w.nextNode(); n; n = w.nextNode()) { const e = n.parentElement!; if (!e.closest('.ep,option') && e.getBoundingClientRect().width > 1 && /[🎉🔨🏆🛞⛽📱🔒🎲🔴🔵🎁💾📤✅]/u.test(n.textContent!)) out.push(n.textContent!); } return out; }); expect(left).toEqual([]);
  await page.locator('#navShop').click(); await page.locator('.shoptabs [data-shop=mine]').click(); await expect(page.locator('.hatbtn img')).toHaveCount(await page.locator('.hatbtn').count());
});

test('MENU in a game is big enough for a thumb', async ({ browser }) => {
  for (const [w, h] of [[844, 390], [390, 844], [1180, 820]]) { const c = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true }), page = await c.newPage(); await boot(page, w, h); await level(page); const r = (await page.locator('#menuBtn').boundingBox())!; expect(r.height, `${w}x${h}`).toBeGreaterThanOrEqual(40); expect(r.y).toBeGreaterThanOrEqual(0); expect(r.x + r.width).toBeLessThanOrEqual(w); await c.close(); }
});
