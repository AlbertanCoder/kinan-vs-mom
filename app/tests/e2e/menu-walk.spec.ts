import { expect, test, type Page } from '@playwright/test';

/* 2026-12-23 (Shad: "easier to navigate, nicer to look at", "Phone, tablet, or computer"): a walk through every menu screen at
   the five sizes that matter. On each one, everything that can be tapped must be wholly on the screen, not cut by its board,
   at least 40 px high and 40 px wide, with its words inside it, and no two may lie on top of each other. The menu's own pages never
   scroll; the other screens page with ◀ ▶ (every page is walked). ◀ Back is top left and ✕ top right on every page. */
const URL_ = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
const SIZES = [
  { name: 'phone sideways', width: 844, height: 390, touch: true },
  { name: 'phone upright', width: 390, height: 844, touch: true },
  { name: 'tablet sideways', width: 1180, height: 820, touch: true },
  { name: 'tablet upright', width: 820, height: 1180, touch: true },
  { name: 'laptop', width: 1280, height: 720, touch: false },
];

type Look = { bad: string[]; seen: number };
/* what is wrong with the screen as it stands (nothing: an empty list) */
async function look(page: Page, root: string): Promise<Look> {
  return page.evaluate((rootSel) => {
    const bad: string[] = [], W = window.innerWidth, H = window.innerHeight;
    const root = document.querySelector(rootSel) as HTMLElement;
    const shown = (e: Element) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden'; };
    const name = (e: Element) => (e.id ? '#' + e.id : e.className) + ' "' + (e.textContent || '').trim().slice(0, 24) + '"';
    let list = Array.from(root.querySelectorAll('button:not(.rspot),a[href],input,textarea')).filter(shown);   /* (the things in the room have a finger's space round them and a check of their own: room-shop.spec.ts) */
    /* a paged screen: only what this page shows (the pager covers the rest) */
    const v = root.querySelector('.scrv') as HTMLElement | null, cur = root.querySelector('.scrcurtain') as HTMLElement | null;
    if (v) {
      const q = v.getBoundingClientRect(), end = cur && cur.offsetHeight > 0 ? cur.getBoundingClientRect().top : q.bottom;
      list = list.filter((e) => { if (!v.contains(e)) return true; const r = e.getBoundingClientRect(); return r.bottom > q.top + 1 && r.top < Math.min(end, q.bottom) - 1; });
      for (const e of list) if (v.contains(e)) { const r = e.getBoundingClientRect(); if (r.top < q.top - 1 || r.bottom > q.bottom + 1) bad.push('cut by its page: ' + name(e)); }
    }
    const boxes: { e: Element; r: DOMRect }[] = [];
    for (const e of list) {
      const lab = (e as HTMLElement).tagName === 'INPUT' ? e.closest('label') : null, r = (lab || e).getBoundingClientRect();
      if (r.left < -0.5 || r.top < -0.5 || r.right > W + 0.5 || r.bottom > H + 0.5) bad.push('off the screen: ' + name(e) + ' ' + [r.left, r.top, r.right, r.bottom].map(Math.round));
      if (r.height < 40) bad.push('only ' + r.height.toFixed(1) + ' px high: ' + name(e));
      if (r.width < 40) bad.push('only ' + r.width.toFixed(1) + ' px wide: ' + name(e));
      if (e.tagName === 'BUTTON' && ((e as HTMLElement).scrollWidth > (e as HTMLElement).clientWidth + 2 || (e as HTMLElement).scrollHeight > (e as HTMLElement).clientHeight + 3)) bad.push('its words do not fit: ' + name(e));
      for (let p = e.parentElement; p && p !== root.parentElement; p = p.parentElement) {   /* cut by a box around it? */
        if (p === v || (v && v.contains(p) && p.contains(e) && p.classList.contains('scrc'))) break;
        if (getComputedStyle(p).overflowY === 'visible') continue;
        const q = p.getBoundingClientRect(); if (r.top < q.top - 1 || r.bottom > q.bottom + 1 || r.left < q.left - 1 || r.right > q.right + 1) { bad.push('cut by .' + p.className + '#' + p.id + ': ' + name(e)); break; }
      }
      for (const b of boxes) {
        const w = Math.min(r.right, b.r.right) - Math.max(r.left, b.r.left), h = Math.min(r.bottom, b.r.bottom) - Math.max(r.top, b.r.top);
        if (w > 2 && h > 2 && !b.e.contains(e)) bad.push('on top of each other: ' + name(b.e) + ' and ' + name(e));
      }
      boxes.push({ e, r });
    }
    for (const m of Array.from(root.querySelectorAll('.mpage')).filter(shown) as HTMLElement[]) if (m.scrollHeight > m.clientHeight + 1) bad.push('the page scrolls: #' + m.id + ' ' + m.scrollHeight + ' in ' + m.clientHeight);
    for (const t of Array.from(root.querySelectorAll('.mtitle,.scrhead h1')).filter(shown) as HTMLElement[]) if (t.scrollWidth > t.clientWidth + 2) bad.push('the sign is cut: ' + t.textContent);
    if (document.documentElement.scrollWidth > W + 1) bad.push('the page is wider than the screen');
    return { bad, seen: list.length };
  }, root);
}

const SEED = (worlds: number) => `(() => {
  const lb = {}; KinanLevels.list().filter((id) => Number(id.split('-')[0]) <= ${worlds} && !/^x/.test(id)).forEach((id) => { lb[id] = 1; });
  const esc = {}; for (let i = 1; i <= ${worlds}; i++) esc[i] = 1;
  localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 1, beaten: [], introSeen: true, portraitOk: true, levelsBeaten: lb, escapes: esc, beltSeen: ${worlds}, endingSeen: true, bonus3dMoved: true, bah12: true, s2JapanSeen: true, s2FinalSeen: true,
    wmap: { w: 1, at: 1 }, wallet: 146, totalCandles: 900, goldenCandles: { '1-1': 1 }, pets: { ids: ['cat1', 'dog1'], on: [] }, owned: ['outfit:dino'], outfit: 'classic' }));
})()`;

for (const size of SIZES) {
  test(`every menu screen fits: ${size.name} (${size.width}x${size.height})`, async ({ browser }) => {
    test.setTimeout(150_000);
    const ctx = await browser.newContext({ viewport: { width: size.width, height: size.height }, hasTouch: size.touch, isMobile: size.touch, serviceWorkers: 'block' });
    const page = await ctx.newPage(), errors: string[] = [], bad: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const open = async () => { await page.goto(URL_); await page.waitForFunction(() => (window as any).__k11 && (window as any).KinanLevels?.ready && document.querySelector('#menuBtn')); await page.waitForTimeout(250); };
    const tap = async (sel: string) => { await page.locator(sel).first().click(); await page.waitForTimeout(120); };
    const check = async (what: string, root: string, least = 1) => {
      const r = await look(page, root); bad.push(...r.bad.map((b) => what + ': ' + b)); if (r.seen < least) bad.push(`${what}: only ${r.seen} buttons`);
    };
    /* Back top left, ✕ top right: the same spot on every full page of the menu (the small panel over the game and its More have their own, which is the same for the two) */
    let backAt = '', xAt = '', kind = '';
    const far = (a: string, b: string) => { const [p, q] = [a, b].map((t) => t.split(',').map(Number)); return !(Math.abs(p[0] - q[0]) <= 8 && Math.abs(p[1] - q[1]) <= 8); };
    const corners = async (what: string) => {
      const at = await page.evaluate(() => { const c = (s: string) => { const e = Array.from(document.querySelectorAll(s)).find((q) => q.getBoundingClientRect().width > 1); const r = e && e.getBoundingClientRect(); return r ? Math.round(r.left) + ',' + Math.round(r.top + r.height / 2) : ''; }; return { back: c('#menu .mback'), x: c('#menuX') }; });
      const k = /^menu/.test(what) ? 'panel' : 'page'; if (k !== kind) { kind = k; backAt = xAt = ''; }
      if (!xAt) xAt = at.x; if (far(at.x, xAt)) bad.push(`${what}: ✕ moved from ${xAt} to ${at.x}`);
      if (at.back) { if (!backAt) backAt = at.back; if (far(at.back, backAt)) bad.push(`${what}: Back moved from ${backAt} to ${at.back}`); }
    };
    const pages = async (what: string) => {   /* every page of a paged screen */
      for (let i = 1; i < 40; i++) {
        await check(`${what}, page ${i}`, '#screen');
        const next = page.locator('#screen .pager button:has-text("▶")'); if (!(await next.count()) || !(await next.isVisible()) || (await next.isDisabled())) return;
        await next.click(); await page.waitForTimeout(80);
      }
    };
    /* a brand-new player */
    await open(); await check('title, new save', '#screen', 2);
    /* a player with worlds behind him: everything is on the menu */
    await page.evaluate(SEED(15)); await open();
    await check('title', '#screen', 3);
    await tap('#homeMore'); await check('more', '.hpop', 4); await tap('#homeTough'); await check('how tough', '.hpop', 4); await tap('.hpop .hx');
    await check('the bar', '#navBar', 5);
    /* the map has THE MENU with everything on it */
    await tap('#startBtn'); await page.waitForFunction(() => { const s = (window as any).__k11.mapState(); return s.mounted && !s.busy; });
    await tap('#menuBtn'); await check('menu', '#menu', 8); await corners('menu'); await tap('#moreBtn'); await check('menu, more', '#menu', 3); await corners('menu, more'); await tap('#moreBack');
    await tap('#settingsBtn');
    const tabs = await page.locator('#setTabs .settab:visible').count();
    if (tabs) for (const k of ['game', 'sound', 'picture', 'save']) { await tap(`.settab[data-tab="${k}"]`); await check('settings, ' + k, '#menu', 3); }
    else await check('settings', '#menu', 16);
    await corners('settings');
    if (tabs) await tap('.settab[data-tab="save"]');
    await tap('#moveSaveBtn'); await check('move my save', '#menu', 4); await corners('move my save');
    await tap('#moveEnter'); await check('enter a save code', '#menu', 3);
    await tap('#moveBack'); if (!(await page.locator('#menuSettings').isVisible())) await tap('#moveBack');
    await tap('#menuBack');
    await tap('#jumpBtnP'); await expect(page.locator('#jumpBody button[data-w]').first()).toBeVisible();   /* (the first time it says "Loading the map…" for a moment) */
    await check('jump to a world', '#menu', 12); await corners('jump to a world');
    const n = await page.locator('#jumpBody button[data-w]').count();
    for (let i = 0; i < n; i++) { await page.locator('#jumpBody button[data-w]').nth(i).click(); await check(`levels of world ${i + 1}`, '#menu', 3); if (!i) await corners('levels'); await tap('#jumpBack'); }
    await tap('#jumpBack');
    await tap('#titleBtnP'); if (await page.locator('#menu').isVisible()) await tap('#titleBtnP'); await expect(page.locator('.homescr')).toHaveCount(1);
    await tap('#navPets'); await check('pets', '#screen', 6); await tap('#navRoom'); await check('the room', '#screen', 1);
    await tap('#navShop'); await pages('shop'); await tap('#navSet'); await check('settings from the bar', '#menu', 6); await tap('#navGames');
    await tap('#homeMore'); await tap('#homeHow'); await pages('how to play'); await tap('#navGames');
    await tap('#homeMore'); await tap('#newBtn'); await check('start over', '#screen', 2); await tap('#startOverNo');
    /* in a level: the pause is the same menu, with Restart level on it */
    await page.evaluate(() => (window as any).__k11.playLevel('1-2')); await page.waitForTimeout(600);
    await tap('#menuBtn'); await check('pause', '#menu', 8); await expect(page.locator('#restartBtn')).toBeVisible();
    await tap('#settingsBtn'); await check('pause, settings', '#menu', 6);
    expect([...errors.map((e) => 'page error: ' + e), ...bad]).toEqual([]);
    await ctx.close();
  });
}

test('arrow keys walk the menu, Enter opens, Escape goes back, and the focus can be seen', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto(URL_); await page.waitForFunction(() => (window as any).__k11 && (window as any).KinanLevels?.ready);
  await page.evaluate(SEED(4)); await page.goto(URL_); await page.waitForFunction(() => (window as any).__k11 && (window as any).KinanLevels?.ready);
  await page.locator('#startBtn').click(); await page.waitForFunction(() => { const s = (window as any).__k11.mapState(); return s.mounted && !s.busy; }); await page.locator('#menuBtn').click();
  const at = () => page.evaluate(() => (document.activeElement as HTMLElement).id);
  /* (2026-12-28: Resume is as wide as the menu, three keys and three keys under it) */
  await page.locator('#jumpBtnP').focus(); await page.keyboard.press('ArrowUp'); expect(await at()).toBe('resumeBtn'); await page.locator('#jumpBtnP').focus();
  await page.keyboard.press('ArrowRight'); expect(await at()).toBe('shopBtn');
  await page.keyboard.press('ArrowRight'); expect(await at()).toBe('petsBtnP');
  await page.keyboard.press('ArrowLeft'); await page.keyboard.press('ArrowLeft'); expect(await at()).toBe('jumpBtnP');
  await page.keyboard.press('ArrowDown'); expect(await at()).toBe('settingsBtn');
  await page.keyboard.press('ArrowRight'); expect(await at()).toBe('moreBtn'); await page.keyboard.press('ArrowLeft'); expect(await at()).toBe('settingsBtn');
  expect(await page.evaluate(() => { const s = getComputedStyle(document.activeElement as Element); return s.outlineStyle === 'solid' && parseFloat(s.outlineWidth) >= 3; })).toBe(true);
  await page.keyboard.press('Enter'); await expect(page.locator('#menuSettings')).toBeVisible();   /* (also while someone on the map is still talking: the key is the menu's) */
  /* on a slider ◀ ▶ change it; ▲ ▼ move on */
  await page.locator('.settab[data-tab="sound"]').click(); await page.locator('#volMusic').focus(); const v0 = await page.locator('#volMusic').inputValue();
  await page.keyboard.press('ArrowLeft'); expect(await page.locator('#volMusic').inputValue()).not.toBe(v0); expect(await at()).toBe('volMusic');
  await page.keyboard.press('ArrowDown'); expect(await at()).toBe('volSfx'); await page.keyboard.press('ArrowDown'); expect(await at()).toBe('volVo');   /* (three bars, one under the other) */
  await page.keyboard.press('Escape'); await page.waitForTimeout(100);
  await expect(page.locator('#menuSettings')).toBeHidden();
});

test('a gamepad walks the menu: the cross moves, A opens, B goes back, Start opens and closes it, also in a level', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.addInitScript(() => {
    const pad = { id: 'test pad', index: 0, connected: true, mapping: 'standard', axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, touched: false, value: 0 })) };
    (window as any).__pad = pad; navigator.getGamepads = () => ((window as any).__padOn ? [pad] : []) as any;
  });
  await page.goto(URL_); await page.waitForFunction(() => (window as any).__k11 && (window as any).KinanLevels?.ready);
  await page.evaluate(SEED(4)); await page.goto(URL_); await page.waitForFunction(() => (window as any).__k11 && (window as any).KinanLevels?.ready);
  await page.evaluate(() => { (window as any).__padOn = true; window.dispatchEvent(new Event('gamepadconnected')); });
  const drawn = () => page.evaluate(() => new Promise((q) => { let n = 0; const f = () => (++n > 3 ? q(0) : requestAnimationFrame(f)); f(); }));   /* (the game reads the pad once a picture: a busy machine may draw none in 90 ms) */
  const press = async (n: number) => { await page.evaluate((k) => { (window as any).__pad.buttons[k].pressed = true; }, n); await page.waitForTimeout(90); await drawn(); await page.evaluate((k) => { (window as any).__pad.buttons[k].pressed = false; }, n); await page.waitForTimeout(90); await drawn(); };
  const at = () => page.evaluate(() => (document.activeElement as HTMLElement).id), A = 0, B = 1, START = 9, DOWN = 13, RIGHT = 15;
  /* the front page: the cross goes along the games and up to the yellow button, Start opens the settings, B comes home */
  await page.locator('#cardMom').focus(); await press(RIGHT); expect(await at()).toBe('xmasBtn'); await press(RIGHT); expect(await at()).toBe('titleKart'); await press(12); expect(await at()).toBe('kRace');
  await press(START); await expect(page.locator('#menuSettings')).toBeVisible(); await press(B); await expect(page.locator('#menu')).toBeHidden(); await expect(page.locator('.homescr')).toHaveCount(1);
  await page.locator('#navPets').click(); await expect(page.locator('.petcard').first()).toBeVisible(); await press(B); await expect(page.locator('.homescr')).toHaveCount(1);
  await page.evaluate(() => (window as any).__k11.worldMap()); await page.waitForFunction(() => { const s = (window as any).__k11.mapState(); return s.mounted && !s.busy; });
  await press(START); await expect(page.locator('#menuMain')).toBeVisible();
  await page.locator('#jumpBtnP').focus();
  await press(RIGHT); expect(await at()).toBe('shopBtn'); await press(14); expect(await at()).toBe('jumpBtnP');
  await press(DOWN); expect(await at()).toBe('settingsBtn');
  await press(A); await expect(page.locator('#menuSettings')).toBeVisible();
  await press(B); await expect(page.locator('#menuMain')).toBeVisible();
  await press(START); await expect(page.locator('#menu')).toBeHidden();
  await page.evaluate(() => (window as any).__k11.playLevel('1-2')); await page.waitForTimeout(900);
  await press(START); await expect(page.locator('#menu')).toBeVisible(); await expect(page.locator('#restartBtn')).toBeVisible();
  await page.waitForTimeout(300); await press(START); await expect(page.locator('#menu')).toBeHidden();
});
