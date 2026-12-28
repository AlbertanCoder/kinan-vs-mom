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

/* the second blind review (7.9), 2026-12-28 */
test('keyboard: Enter on the front page plays; in the shop a second Enter buys, a held one does not; the light stays on the pet', async ({ page }) => {
  await boot(page); await expect(page.locator('.homescr')).toBeVisible(); await page.keyboard.press('Enter'); await expect(page.locator('#owHost .km-canvas')).toBeVisible(); await page.goto(URL); await page.waitForFunction(() => !!(window as any).__k11 && (window as any).KinanLevels.ready);
  const purse = () => page.evaluate(() => JSON.parse(localStorage.getItem('kinan-remaster-v1')!).wallet), at = () => page.evaluate(() => { const f = document.activeElement as HTMLElement; return f.dataset.item || f.dataset.equip || f.id || f.tagName; });
  await page.locator('#navShop').click(); await page.keyboard.press('ArrowDown'); await page.locator('.shopcard[data-item="outfit:hoodie"]').focus();
  await page.keyboard.down('Enter'); await page.keyboard.down('Enter'); await page.keyboard.down('Enter'); await page.keyboard.up('Enter'); expect(await at()).toBe('outfit:hoodie'); expect(await purse()).toBe(482); await expect(page.locator('.shopcard[data-item="outfit:hoodie"]')).toContainText('Tap again');
  await page.keyboard.press('Enter'); await expect.poll(purse).toBe(422); expect(await at()).toBe('outfit:hoodie');
  await page.locator('#navPets').click(); await page.locator('.petcard[data-equip=cat1]').focus(); await page.keyboard.press('Enter'); expect(await at()).toBe('cat1'); await expect(page.locator('.petcard[data-equip=cat1]')).toContainText('Tap to take along'); await page.keyboard.press('Enter'); await expect(page.locator('.petcard[data-equip=cat1]')).toContainText('With you');
});

test('leaving goes where the button says: another ride, another fighter; a page of the map menu comes back to that menu', async ({ page }) => {
  await boot(page); await page.locator('#titleBrawl').click(); await page.locator('#titleKart').click(); await page.waitForTimeout(250); await page.locator('#kRace').click(); await page.keyboard.press('Enter'); await expect(page.locator('#stage')).toBeVisible(); await page.waitForTimeout(400);
  const leave = async () => { await page.locator('#menuBtn').click(); await page.locator('#mapBtnP').click(); await page.waitForTimeout(400); if (await page.locator('#menu').isVisible()) await page.locator('#mapBtnP').click(); };
  await leave(); await expect(page.locator('#kGo')).toBeVisible(); await page.keyboard.press('Escape'); await expect(page.locator('.htitle')).toHaveText('Family Kart');
  await page.locator('#titleBrawl').click(); await page.waitForTimeout(250); await page.locator('#smCpu').click(); await page.locator('#smGo').click(); await expect(page.locator('#stage')).toBeVisible(); await page.waitForTimeout(400); await leave(); await expect(page.locator('#smGo')).toBeVisible();
  await page.evaluate(() => (window as any).__k11.worldMap()); await page.waitForFunction(() => { const s = (window as any).__k11.mapState(); return s.mounted && !s.busy; });
  for (const [b, q] of [['#petsBtnP', '.petgrid'], ['#shopBtn', '.shoptabs'], ['#roomBtn', '#roomCv']]) { if (!(await page.locator('#menu').isVisible())) await page.locator('#menuBtn').click(); await page.locator(b).click(); await expect(page.locator(q)).toBeVisible(); await page.keyboard.press('Escape'); await expect(page.locator('#resumeBtn')).toBeVisible(); await expect(page.locator('#owHost .km-canvas')).toBeVisible(); }
});

test('small phones: all five riders and what they are good at on the first page, nothing out of its card; more games than fit show an arrow', async ({ browser }) => {
  test.setTimeout(120000);
  for (const [w, h] of [[360, 640], [390, 844], [667, 375], [844, 390]]) { const c = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true }), page = await c.newPage(); await boot(page, w, h);
    const shelf = await page.evaluate(() => { const s = document.querySelector('#homeShelf')!; return [s.scrollWidth - s.clientWidth > 12, [...document.querySelectorAll('.hedge')].filter((e) => e.getBoundingClientRect().width > 1).length > 0]; }); if (w > h) expect(shelf[1], `${w}x${h}`).toBe(shelf[0]);
    for (const [game, go] of [['kart', '#kRace'], ['smash', '#smCpu']]) { await page.evaluate((g) => (window as any).__k11[g].menu(), game); await page.locator(go).click(); await expect(page.locator('.pickbtn').first()).toBeVisible(); await page.waitForTimeout(300);
      const bad = await page.evaluate(() => { const v = document.querySelector('.scrv')!.getBoundingClientRect(), out: string[] = []; const l = [...document.querySelectorAll('.pickbtn')]; if (l.length !== 5) out.push('cards ' + l.length); for (const b of l) { const r = b.getBoundingClientRect(); if (r.bottom > v.bottom + 1) out.push((b as HTMLElement).dataset.who + ' on another page'); for (const e of b.querySelectorAll('.kstat span,.kstat i')) { const q = e.getBoundingClientRect(); if (q.width && (q.right > r.right + 1 || q.left < r.left - 1)) out.push((b as HTMLElement).dataset.who + ' out of the card'); } } return out; }); expect(bad, `${w}x${h} ${go}`).toEqual([]); }
    await c.close(); }
});

/* the third blind review (7.3), 2026-12-28 */
const phone = async (browser: any, w: number, h: number) => { const c = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true }), page = await c.newPage(); await boot(page, w, h); return { c, page }; };
test('choosing on a phone: three tabs with names, each one page; what belongs to another tab takes no tap', async ({ browser }) => {
  test.setTimeout(150000);
  for (const [w, h] of [[390, 844], [844, 390], [667, 375], [360, 640]]) for (const [game, go, tabs, heads] of [['kart', '#kRace', ['Ride', 'Rules', 'Track'], ['Pick a ride', 'The rules', 'Pick a track']], ['smash', '#smCpu', ['Fighter', 'Rules', 'Stage'], ['Pick a fighter', 'The rules', 'Pick a stage']]] as [string, string, string[], string[]][]) {
    const { c, page } = await phone(browser, w, h), at = `${game} ${w}x${h}`; await page.evaluate((g: string) => (window as any).__k11[g].menu(), game); await page.locator(go).click(); await expect(page.locator('.ptab'), at).toHaveText(tabs);
    const state = () => page.evaluate(() => [...document.querySelectorAll('.scrv button.on,.scrv button.go')].map((e) => (e as HTMLElement).outerHTML.slice(0, 160)).join('|') + document.querySelector('.scrright')!.textContent);
    for (const [i, t] of tabs.entries()) {
      await page.locator('.ptab', { hasText: t }).click(); await expect(page.locator('.ptab.on'), at).toHaveText(t); await expect(page.locator('#screen .scrhead h1.title'), at).toHaveText(heads[i]); if (w > 360) await expect(page.locator('.pgstep'), `${at} ${t}: one page`).toBeHidden();
      const free = await page.evaluate(() => { const v = document.querySelector('.scrv')!, V = v.getBoundingClientRect(), q = v.querySelector('.scrcurtain')!.getBoundingClientRect(), out: number[][] = []; if (q.height > 4) for (let x = V.left + 12; x < V.right - 8; x += 24) for (const y of [q.top + 3, Math.min(V.bottom, q.bottom) - 3]) out.push([x, y]); return out; });
      const live = await page.evaluate((l: number[][]) => l.filter(([x, y]) => { const e = document.elementFromPoint(x, y); return !!e && !!e.closest('.scrc button'); }).length, free); expect(live, `${at} ${t}: buttons nobody sees`).toBe(0);
      if (free.length) { const was = await state(); for (const [x, y] of [free[0], free[free.length >> 1], free[free.length - 1]]) await page.touchscreen.tap(x, y); await page.waitForTimeout(60); expect(await state(), `${at} ${t}: a tap on nothing`).toBe(was); await expect(page.locator('.ptab.on')).toHaveText(t); }
    }
    expect(await page.evaluate(() => [...document.querySelectorAll('.ptab,.scrright button,.scrhead button')].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 1).flatMap((a, i, l) => l.slice(i + 1).filter((b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1)).length), `${at}: nothing over the tabs`).toBe(0); await c.close();
  }
});

test('the arrow keys come back up to the tab he is on, from every page; Escape on the games stays there', async ({ page }) => {
  await boot(page); const at = () => page.evaluate(() => (document.activeElement as HTMLElement).id);
  for (const id of ['navShop', 'navRoom', 'navSet']) { await page.locator('#' + id).click(); await page.waitForTimeout(200); for (let i = 0; i < 2; i++) await page.keyboard.press('ArrowDown'); expect(await at(), id).not.toBe(id); for (let i = 0; i < 6; i++) await page.keyboard.press('ArrowUp'); expect(await at(), id).toBe(id); }
  await page.keyboard.press('Escape'); await expect(page.locator('#roomCv')).toBeVisible(); await page.keyboard.press('Escape'); await expect(page.locator('.homescr')).toBeVisible();   /* one step at a time: Settings, the room he came from, the games */
  for (let i = 0; i < 3; i++) { await page.keyboard.press('Escape'); await expect(page.locator('.homescr')).toBeVisible(); await expect(page.locator('#menu')).toBeHidden(); }
});

test('the map: Levels closes to the map, MENU stands on the right for somebody new too, what he saves for is as high as a thumb', async ({ browser }) => {
  { const { c, page } = await phone(browser, 844, 390); await page.evaluate(() => { (window as any).__k11.worldMap(); }); await page.waitForFunction(() => { const s = (window as any).__k11.mapState(); return s.mounted && !s.busy; }); await page.evaluate(() => (window as any).__k11.storyStop());
    const r = await page.evaluate(() => { const b = document.querySelector('#nextUp')!.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2; let n = 0; for (let d = -30; d <= 30; d++) { const e = document.elementFromPoint(x, y + d); if (e && e.closest('#nextUp')) n++; } return n; }); expect(r).toBeGreaterThanOrEqual(36);
    await page.locator('#owJump').click(); await expect(page.locator('#menuJump')).toBeVisible(); await page.keyboard.press('Escape'); await expect(page.locator('#menu')).toBeHidden(); await expect(page.locator('#owHost .km-canvas')).toBeVisible(); await c.close(); }
  { const c = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }), page = await c.newPage(); await page.addInitScript(() => localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 1, beaten: [], introSeen: true, portraitOk: true, toughSet: true, muted: true }))); await page.goto(URL); await page.waitForFunction(() => !!(window as any).__k11 && (window as any).KinanLevels.ready);
    await page.evaluate(() => (window as any).__k11.worldMap()); await expect(page.locator('#owHost .km-canvas')).toBeVisible(); const r = (await page.locator('#menuBtn').boundingBox())!; expect(r.x + r.width).toBeGreaterThan(360); await c.close(); }
});

test('The 2026 Original: its map is one of the pages, nothing lies over anything, PLAY and all its tools are there on every screen', async ({ browser }) => {
  test.setTimeout(90000);
  for (const [w, h] of [[844, 390], [667, 375], [390, 844], [360, 640], [1180, 820], [1366, 768]]) { const { c, page } = await phone(browser, w, h), at = `${w}x${h}`; await page.locator('#cardOld').click(); await page.waitForTimeout(250); await page.locator('#classicGo').click(); await expect(page.locator('#wmPlay')).toBeVisible(); await page.waitForTimeout(500);
    const r = await page.evaluate(() => { const l = [...document.querySelectorAll('.mapscr .wmcan canvas,#wmInfo,#wmPrev,#wmNext,#wmPlay,.mtool,.maptop,.lvchips')].map((e) => ({ n: e.id || e.className.toString(), r: e.getBoundingClientRect() })).filter((q) => q.r.width > 1), over: string[] = [], out: string[] = [], thin: string[] = [];
      l.forEach((a, i) => { if (a.r.right > innerWidth + 1 || a.r.bottom > innerHeight + 1 || a.r.left < -1) out.push(a.n); if (/mtool|wmP|wmN/.test(a.n) && a.r.height < 40) thin.push(a.n + a.r.height); for (const b of l.slice(i + 1)) if (a.r.left < b.r.right - 1 && b.r.left < a.r.right - 1 && a.r.top < b.r.bottom - 1 && b.r.top < a.r.bottom - 1) over.push(a.n + ' + ' + b.n); });
      const words = [...document.querySelectorAll('.mapscr *')].filter((e) => e.children.length === 0 && (e.textContent || '').trim() && e.getBoundingClientRect().width > 1).map((e) => [parseFloat(getComputedStyle(e).fontSize), e.textContent!.trim().slice(0, 16)] as [number, string]).filter((q) => q[0] > 0 && q[0] < 12);   return { over, out, thin, words, tools: l.filter((q) => /mtool/.test(q.n)).length || [...document.querySelectorAll('.mtool')].filter((e) => e.getBoundingClientRect().width > 1).length }; });
    expect(r, at).toEqual({ over: [], out: [], thin: [], words: [], tools: 4 }); await c.close(); }
});

test('a warning is red, not the gold of Resume; the seven games fit on a phone held sideways without an arrow', async ({ browser }) => {
  const { c, page } = await phone(browser, 844, 390); expect(await page.evaluate(() => [...document.querySelectorAll('.hedge')].filter((e) => e.getBoundingClientRect().width > 1).length)).toBe(0); expect(await page.evaluate(() => [...document.querySelectorAll('.hcard')].every((e) => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }))).toBe(true);
  await level(page); await page.locator('#menuBtn').click(); await page.locator('#restartBtn').click(); await expect(page.locator('#restartBtn')).toHaveText('Sure? Tap again'); await page.waitForTimeout(250); const [r, g, b] = await page.evaluate(() => getComputedStyle(document.querySelector('#restartBtn')!).backgroundColor.match(/\d+/g)!.map(Number)); expect(r).toBeGreaterThan(180); expect(g).toBeLessThan(90); expect(b).toBeLessThan(100); await c.close();
});

test('closed stages and tracks say their name and what opens them, and beating levels opens the stages (somebody new never sees The 2026 Original)', async ({ page }) => {
  await boot(page); const pick = async (g: string, go: string) => { await page.evaluate((q) => (window as any).__k11[q].menu(), g); await page.locator(go).click(); }; await pick('smash', '#smCpu');
  await expect(page.locator('[data-arena="3"]')).toBeEnabled(); await expect(page.locator('[data-arena="4"]')).toBeDisabled(); await expect(page.locator('[data-arena="4"] .plock')).toContainText('6 levels'); await expect(page.locator('.pgnew .phead', { hasText: 'Beat levels in Kinan vs. Mom' })).toHaveCount(1);
  await pick('kart', '#kRace'); await expect(page.locator('[data-track="3"]')).toBeDisabled(); await expect(page.locator('[data-track="3"] .pn')).toHaveText('Saskatoon Snow Run'); await expect(page.locator('.pgnew .phead', { hasText: 'Finish Bricktown Loop' })).toHaveCount(1);
});
