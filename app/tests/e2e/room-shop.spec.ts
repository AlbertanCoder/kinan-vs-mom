import { expect, test, type Page } from '@playwright/test';

/* KINAN'S ROOM (2026-12-25; a blind play-test: "the shop is bought out in World 5, after that candles are only hearts"): thirty things to
   save for, one or two from every world. Also here: the sign "Snow globe: 120 more", the end card's line, "Start a brand-new game?" on one
   page, and the little picture of the counter in Worlds 12 to 15. */
const URL_ = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`, KEY = 'kinan-remaster-v1';
/* eslint-disable @typescript-eslint/no-explicit-any */
const castles = (n: number) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`${i + 1}-castle`, 1]));
const saveOf = (worlds: number, wallet: number, more: object = {}) => ({ unlocked: 1, beaten: [], introSeen: true, portraitOk: true, wallet, totalCandles: wallet, owned: [], levelsBeaten: { '1-1': 1, ...castles(worlds) }, beltSeen: Math.min(12, worlds),
  escapes: Object.fromEntries(Array.from({ length: Math.min(10, worlds) }, (_, i) => [i + 1, 1])), endingSeen: worlds > 10, s2FinalSeen: worlds > 14, wmap: { w: 1, at: 0 }, pets: { ids: ['cat1', 'dog1'], names: {}, equippedCat: 'cat1', equippedDog: 'dog1' }, bonus3dMoved: true, bah12: true, ...more });
async function boot(page: Page, save: object, size = { width: 844, height: 390 }): Promise<string[]> {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.setViewportSize(size);
  await page.addInitScript(([k, s]) => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem(k, s); } }, [KEY, JSON.stringify(save)]);
  await page.goto(URL_); await page.waitForFunction(() => (window as any).__k11 && (window as any).KinanLevels?.ready);
  return errors;
}
const room = async (page: Page) => { await page.locator('#navRoom').click(); /* (2026-12-28: in the bar on every page) */ await expect(page.locator('#roomGo')).toBeAttached(); };
const saved = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), KEY);
const spot = (page: Page, id: string) => page.locator(`.rspot[data-id=${id}]`);

test('the whole room costs 60 to 70 % of the candles that lie in Worlds 1 to 15, every world has something, and prices rise', async ({ page }) => {
  test.setTimeout(150_000);
  const errors = await boot(page, saveOf(15, 0)); await room(page);
  const cost = await page.locator('.rspot i').evaluateAll((l) => l.map((e) => Number(e.textContent)));
  expect(cost.length).toBe(30); expect(cost.every((n) => n > 0)).toBe(true);
  const total = cost.reduce((a, b) => a + b, 0);
  const there = await page.evaluate(async () => {
    const K = (window as any).KinanLevels, k = (window as any).__k11; let n = 0;
    const gifts = (d: any): number => ((d.tiles || {}).gift || []).reduce((s: number, g: any) => s + (!g[2] || g[2] === 'candle' ? 1 : /candles/.test(String(g[2])) ? 5 : 0), 0) + (d.secrets || []).filter((s: any) => /candles/i.test(String(s.prize))).length * 5 + (d.areas || []).reduce((s: number, a: any) => s + gifts(a), 0);
    for (const id of K.list()) { if (/^xmas|^lab|^ny-/.test(id)) continue; await k.playLevel(id); n += k.levelInfo().candles + gifts(K.get(id)); }
    return n;
  });
  expect(there).toBeGreaterThan(15000);
  expect(total / there, `${total} of ${there}`).toBeGreaterThan(0.6); expect(total / there, `${total} of ${there}`).toBeLessThan(0.7);
  expect(errors).toEqual([]);
});

test('a thing is a shadow until its castle is beaten; the first tap shows it, the second buys it, and it is still there after a reload', async ({ page }) => {
  const errors = await boot(page, saveOf(2, 250, { owned: ['hat:cap'] })); await room(page);
  await spot(page, 'scope').click(); await expect(page.locator('#rbLine')).toHaveText(/^Beat World 9 and it goes on sale\./); await expect(page.locator('#roomGo')).toHaveText(/Play$/);
  await expect(page.locator('.rspot i').filter({ hasText: /^World 3$/ })).toHaveCount(1); await expect(page.locator('.rspot i').filter({ hasText: /^World/ })).toHaveCount(1);   /* the next world says which one it is */
  await spot(page, 'globe').click(); await expect(page.locator('#rbName')).toHaveText('Snow globe'); expect((await saved(page)).wallet).toBe(250);
  await page.waitForTimeout(300); await spot(page, 'globe').click();
  await expect(spot(page, 'globe')).toHaveClass(/own/); await expect(page.locator('#roomN')).toHaveText('1 of 30'); await expect(page.locator('#cnt b')).toHaveText('130');
  expect(await saved(page)).toMatchObject({ wallet: 130, owned: ['hat:cap', 'room:globe'] });
  /* too dear: how many more, and he can choose to save for it: then the title, the menu's shop and the end card count down to it */
  await spot(page, 'shoes').click(); await expect(page.locator('#rbNeed')).toContainText('270 more'); await page.waitForTimeout(550); await page.locator('#roomGo').click(); await expect(page.locator('#roomGo')).toHaveText(/Saving for it/);
  await page.reload(); await page.waitForFunction(() => (window as any).__k11 && (window as any).KinanLevels?.ready);
  await expect(page.locator('#nextUp')).toHaveText('Light-up shoes: 270 more');
  /* (2026-12-28: the front page shows only his candles; what he saves for stands on the map, and leads to the room) */
  await page.locator('#startBtn').click(); await expect(page.locator('#owHost .km-canvas')).toBeVisible(); await expect(page.locator('#nextUp')).toBeHidden(); /* (2026-12-29: a phone's map has the place, the candles and MENU only) */ await page.setViewportSize({ width: 1180, height: 820 }); await expect(page.locator('#nextUp')).toBeVisible(); await page.locator('#nextUp').click(); await expect(spot(page, 'globe')).toHaveClass(/own/);
  expect(errors).toEqual([]);
});

test('an old save with thousands of candles buys everything in one go; the family says something at half and at the end, and the title gets its golden frame', async ({ page }) => {
  const errors = await boot(page, saveOf(15, 20000));
  /* (2026-12-28, the new front page: the name of the game and its card get a golden edge) */
  const gold = () => page.evaluate(() => document.querySelectorAll('.htitle.gold, #cardMom.gold').length === 2 && [...document.querySelectorAll('.htitle.gold img, .htitle.gold span')].some((e) => /255, 210, 63/.test(getComputedStyle(e).filter + getComputedStyle(e).color)) ? 1 : 0);
  expect(await gold()).toBe(0);
  await room(page);
  const ids = await page.locator('.rspot').evaluateAll((l) => l.map((e) => (e as HTMLElement).dataset.id!));
  for (let i = 0; i < ids.length; i++) {
    await page.evaluate((id) => (document.querySelector(`.rspot[data-id=${id}]`) as HTMLElement).click(), ids[i]); await expect(page.locator('#roomGo')).toHaveText('Buy it!'); await page.waitForTimeout(520); await page.locator('#roomGo').click();
    if (i === 14) { await expect(page.locator('#rbName')).toHaveText('MOM'); await expect(page.locator('#rbLine')).toContainText('Half full'); }
  }
  await expect(page.locator('#roomN')).toHaveText('30 of 30'); await expect(page.locator('#rbName')).toHaveText('SHAD'); await expect(page.locator('#rbLine')).toContainText('everything');
  for (let i = 0; i < 4; i++) { await page.waitForTimeout(520); await page.locator('#roomGo').click(); }
  await expect(page.locator('#roomBar')).not.toHaveClass(/says/);
  const s = await saved(page); expect(s.owned.length).toBe(30); expect(s.wallet).toBe(20000 - 14690);
  await page.locator('#navGames').click(); await expect.poll(gold).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});

test('a wish works in the levels and can be switched off: the shoes leave coloured lights', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('kinan-look', '0'));   /* (colours are counted: the original picture has none of these; the new look arrives when it is loaded) */
  const errors = await boot(page, saveOf(2, 10, { owned: ['room:shoes'], lite: true, liteChosen: true }));
  const lights = () => page.evaluate(async () => {
    const k = (window as any).__k11; await k.playLevel('2-1'); k.godMode(); k.clearFoes(); k.step(100, { right: true });
    return new Promise<number>((done) => requestAnimationFrame(() => requestAnimationFrame(() => {
      const c = document.querySelector('#cv') as HTMLCanvasElement, d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data; let n = 0;
      for (let i = 0; i < d.length; i += 4) for (const [r, g, b] of [[90, 208, 106], [90, 184, 255], [199, 138, 255]]) if (Math.abs(d[i] - r) < 36 && Math.abs(d[i + 1] - g) < 36 && Math.abs(d[i + 2] - b) < 36) n++;
      k.step(1, { right: false }); done(n);
    })));
  });
  const on = await lights();
  await page.goto(URL_); await page.waitForFunction(() => (window as any).__k11 && (window as any).KinanLevels?.ready); await room(page);
  await spot(page, 'shoes').click(); await expect(page.locator('#roomGo')).toHaveText('It is ON'); await page.locator('#roomGo').click(); await expect(page.locator('#roomGo')).toHaveText('It is OFF');
  expect((await saved(page)).roomOff).toEqual({ shoes: 1 });
  await page.goto(URL_); await page.waitForFunction(() => (window as any).__k11 && (window as any).KinanLevels?.ready);
  const off = await lights(); expect(on, `with ${on}, without ${off}`).toBeGreaterThan(off + 12);
  expect(errors).toEqual([]);
});

for (const [name, width, height] of [['phone sideways', 844, 390], ['phone upright', 390, 844], ['small phone upright', 360, 640], ['tablet', 1180, 820], ['laptop', 1366, 768]] as const) {
  test(`${name}: the room is one page, everything in it is big enough for a finger and on the screen`, async ({ page }) => {
    const errors = await boot(page, saveOf(8, 700), { width, height }); await room(page); await page.waitForTimeout(300);
    const walk = async () => page.evaluate(() => {
      const bad: string[] = [], box = document.querySelector('.roombox')!.getBoundingClientRect(), v = document.querySelector('.screen .scrv') as HTMLElement; let n = 0;
      if (v.scrollHeight > v.clientHeight + 1) bad.push('more than one page');
      for (const e of Array.from(document.querySelectorAll('.rspot'))) { const r = e.getBoundingClientRect(); if (!r.width) continue; n++; if (Math.min(r.width, r.height) + 10 < (innerWidth < 380 ? 36 : 40)) bad.push('small: ' + (e as HTMLElement).dataset.id + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)); if (r.left < box.left - 1 || r.right > box.right + 1 || r.top < box.top - 1 || r.bottom > box.bottom + 1) bad.push('outside: ' + (e as HTMLElement).dataset.id); }
      for (const q of ['#roomBack', '#roomGo', '#roomSwap']) { const r = document.querySelector(q)!.getBoundingClientRect(); if (r.width && (r.height < 40 || r.width < 60 || r.bottom > innerHeight || r.right > innerWidth)) bad.push(q + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)); }
      const w = document.querySelector('.rbw') as HTMLElement; if (w.scrollHeight > w.clientHeight + 2 || document.querySelector('#roomBar')!.getBoundingClientRect().bottom > innerHeight) bad.push('the words do not fit'); return { bad, n };
    });
    const one = await walk(); expect(one.bad).toEqual([]); let n = one.n;
    if (await page.locator('#roomSwap').isVisible()) { await page.locator('#roomSwap').click(); await page.waitForTimeout(150); const two = await walk(); expect(two.bad).toEqual([]); n += two.n; }
    expect(n).toBe(30); expect(errors).toEqual([]);
  });
}

test('keyboard and gamepad: from the menu into the room, along the things, buy one, and back', async ({ page }) => {
  await page.addInitScript(() => {
    const pad = { id: 'test pad', index: 0, connected: true, mapping: 'standard', axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, touched: false, value: 0 })) };
    (window as any).__pad = pad; navigator.getGamepads = () => ((window as any).__padOn ? [pad] : []) as any;
  });
  const errors = await boot(page, saveOf(1, 200), { width: 1280, height: 720 });
  const at = () => page.evaluate(() => { const e = document.activeElement as HTMLElement; return e.dataset.id || e.id; });
  await page.locator('#navShop').focus(); await page.keyboard.press('ArrowRight'); expect(await at()).toBe('navRoom'); await page.keyboard.press('Enter');
  await spot(page, 'dino').focus(); await page.keyboard.press('ArrowRight'); expect(await at()).toBe('globe'); await expect(page.locator('#rbName')).toHaveText('Snow globe');
  await page.keyboard.press('Enter'); await page.waitForTimeout(300); expect((await saved(page)).owned).toEqual([]); await page.keyboard.press('Enter'); await expect(spot(page, 'globe')).toHaveClass(/own/);
  await page.evaluate(() => { (window as any).__padOn = true; window.dispatchEvent(new Event('gamepadconnected')); });
  const press = async (n: number) => { for (const v of [true, false]) { await page.evaluate(([k, on]) => { (window as any).__pad.buttons[k as number].pressed = on; }, [n, v] as const); await page.waitForTimeout(110); } };
  await press(14); expect(await at()).toBe('dino'); await press(0); await page.waitForTimeout(300); await press(0); await expect(spot(page, 'dino')).toHaveClass(/own/);
  await press(1); await expect(page.locator('#startBtn')).toBeVisible();
  expect(await saved(page)).toMatchObject({ wallet: 0, owned: ['room:globe', 'room:dino'] }); expect(errors).toEqual([]);
});

test('the shop leads to the room and back; a price he can pay is marked; its own things and prices are as before', async ({ page }) => {
  const errors = await boot(page, saveOf(1, 65), { width: 1366, height: 768 });
  await page.locator('#navShop').click();
  await expect(page.locator('.shopcard[data-item="outfit:hoodie"]')).toHaveClass(/can/); await expect(page.locator('.shopcard[data-item="outfit:dino"]')).toHaveClass(/save/);
  expect(await page.locator('.shopcard small').evaluateAll((l) => l.reduce((s, e) => s + (parseInt(e.textContent!, 10) || 0), 0))).toBe(2030);   /* (what he wears says so instead of a price) */
  await page.locator('#navRoom').click(); await expect(page.locator('#roomN')).toHaveText('0 of 30'); await page.locator('#navShop').click(); await expect(page.locator('.shopcard').first()).toBeVisible();   /* (side by side in the bar) */
  await page.locator('#navGames').click(); await expect(page.locator('#nextUp')).toHaveText('Brick dinosaur: 15 more');
  /* from the map the sign in the shop leads to the room, and Back goes the same way home */
  await page.locator('#startBtn').click(); await expect(page.locator('#owHost .km-canvas')).toBeVisible(); await page.locator('#menuBtn').click(); await page.locator('#shopBtn').click(); await page.locator('#roomSign').click(); await expect(page.locator('#roomN')).toBeVisible();
  await page.locator('#roomBack').click(); await expect(page.locator('#roomSign')).toBeVisible(); await page.locator('#petsBack').click(); await expect(page.locator('#owHost .km-canvas')).toBeVisible();
  expect(errors).toEqual([]);
});

test('LEVEL CLEAR says how much is missing now; a Christmas level does not, and its shop and room talk about candy canes', async ({ page }) => {
  const errors = await boot(page, saveOf(1, 20));
  const end = async (id: string) => { await page.evaluate(async (l) => { const k = (window as any).__k11; await k.playLevel(l); k.godMode(); k.clearFoes(); const g = k.levelInfo().goal; k.place(g.x - 40, 100); for (let n = 0; n < 300 && !k.levelInfo().cleared; n++) k.step(2, { right: true }); k.step(1, { right: false }); }, id); return page.locator('#toast').innerText(); };
  const t = await end('1-2'), got = Number(/· (\d+) candles?/.exec(t)![1]); expect(t).toContain(`Brick dinosaur: ${80 - 20 - got} more`);
  await expect(page.locator('#nextUp')).toBeHidden();
  await page.evaluate(async () => { const k = (window as any).__k11; await k.playLevel('xmas-1'); k.step(5); });
  await page.locator('#menuBtn').click(); await page.locator('#shopBtn').click(); await expect(page.locator('.wallet .candle-ico')).toHaveClass(/cane/);
  await page.locator('#roomSign').click(); await expect(page.locator('.screen .wallet')).toContainText('candy canes'); expect(await page.locator('#screen').innerText()).not.toMatch(/\bcandles?\b/i);
  await spot(page, 'dino').click(); await expect(page.locator('#rbNeed .candle-ico')).toHaveClass(/cane/);
  await page.locator('#roomBack').click(); await expect(page.locator('.wallet .candle-ico')).toHaveClass(/cane/); expect(errors).toEqual([]);
});

test('a damaged save: the two new fields come back clean, and nothing he owns is lost', async ({ page }) => {
  const errors = await boot(page, saveOf(2, 500, { owned: ['room:dino', 'hat:cap'], roomGoal: { a: 1 }, roomOff: ['x'] })); await room(page);
  await spot(page, 'globe').click(); await page.waitForTimeout(300); await spot(page, 'globe').click(); await expect(spot(page, 'globe')).toHaveClass(/own/);
  const s = await saved(page); expect(s.owned).toEqual(['room:dino', 'hat:cap', 'room:globe']); expect(s.roomGoal).toBeUndefined(); expect(s.roomOff).toBeUndefined(); expect(errors).toEqual([]);
});

for (const [width, height] of [[844, 390], [667, 375], [568, 320], [390, 844]] as const) {
  test(`"Start a brand-new game?" is one page at ${width}x${height}: the question with its Yes and No`, async ({ page }) => {
    await boot(page, saveOf(3, 640), { width, height }); await page.locator('#homeMore').click(); await page.locator('#newBtn').click();
    await expect(page.locator('#startOverNo')).toBeInViewport({ ratio: 1 }); await expect(page.locator('#startOverYes')).toBeInViewport({ ratio: 1 }); await expect(page.locator('.screen .pager')).toBeHidden();
    await page.locator('#startOverYes').click(); const s = await saved(page); expect(s.owned).toEqual([]); expect(s.wallet).toBe(0);
  });
}

test('Worlds 13 to 15: the counter shows the treat he collects there; World 1 keeps the candle', async ({ page }) => {
  const errors = await boot(page, saveOf(15, 10)), seen = new Set<string>();
  for (const [id, word] of [['13-1', 'pieces of sushi'], ['14-1', 'churros'], ['15-1', 'croissants']]) {
    await page.evaluate((l) => (window as any).__k11.playLevel(l), id); await expect(page.locator('#cnt')).toHaveAttribute('title', new RegExp('of \\d+ ' + word)); await expect(page.locator('#cnt .candle-ico')).toHaveCount(0);
    seen.add((await page.locator('#cnt img.treat-ico').getAttribute('src'))!);
  }
  expect(seen.size).toBe(3);
  await page.evaluate(() => (window as any).__k11.playLevel('1-1')); await expect(page.locator('#cnt')).toHaveAttribute('title', /candles/); await expect(page.locator('#cnt .candle-ico')).toHaveCount(1); expect(errors).toEqual([]);
});
