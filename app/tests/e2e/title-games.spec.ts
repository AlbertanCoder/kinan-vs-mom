/* 2026-12-28, Shad: "Each game has its own button or navigation. And it'll be easy to find each game ... a brand new, beautiful, modern game UI."
   The opening screen: a shelf with a card for every game, always in the same order; the chosen one fills the screen, with ONE yellow button that is always in the
   same place; and a bar (Games, Shop, Room, Pets, Settings) that is the same on every page. */
import { expect, test, type Page } from '@playwright/test';
const HERE = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html`, URL = HERE + '?devtools=1';
type Win = { __k11: unknown; KinanLevels?: { ready?: boolean } };
const SIZES = [[1920, 1080], [1366, 768], [1180, 820], [820, 1180], [768, 1024], [932, 430], [844, 390], [740, 360], [667, 375], [568, 320], [430, 932], [390, 844], [360, 640], [320, 568]];
const BAR = ['#navGames', '#navShop', '#navRoom', '#navPets', '#navSet'], NEW = { portraitOk: true, introSeen: true };
const OLD = { unlocked: 30, beaten: [], introSeen: true, portraitOk: true, wallet: 220, totalCandles: 320, worldsName: true, toughSet: true, tough: 'medium', bonus3dMoved: true, bah12: true, goldenCandles: { '1-1': 1 }, builds: [], levelsBeaten: { '1-1': 1, '1-2': 1, '12-1': 1 }, wmap: { w: 12, at: 1 } };
async function open(page: Page, save: object, at = URL): Promise<string[]> {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.addInitScript((s) => { if (!localStorage.getItem('kinan-remaster-v1')) localStorage.setItem('kinan-remaster-v1', s); }, JSON.stringify(save));
  await page.goto(at); await page.waitForFunction(() => (window as unknown as Win).KinanLevels?.ready && document.querySelector('.hcard')); return errors;
}
const cards = (page: Page) => page.evaluate(() => [...document.querySelectorAll('.hcard')].map((c) => c.id));
/* what is wrong with the screen for the game that is chosen */
const wrong = (page: Page, bar: string[]) => page.evaluate((nav) => {
  const out: string[] = [], box = (e: Element) => e.getBoundingClientRect(), on = document.querySelector('.hcard.on') as HTMLElement, shelf = document.querySelector('#homeShelf') as HTMLElement, S = box(shelf);
  const acts = [...document.querySelectorAll<HTMLElement>('.hacts button')], name = document.querySelector('.htitle') as HTMLElement, line = document.querySelector('.hline') as HTMLElement, all: [string, HTMLElement][] = [['its name', name], ['the chosen card', on], ...acts.map((b): [string, HTMLElement] => ['#' + b.id, b]), ...nav.map((q): [string, HTMLElement] => [q, document.querySelector(q) as HTMLElement])]; if (innerHeight > 340) all.push(['its line', line]);   /* (the very smallest screen has no room for it: name, button and games come first) */
  for (const [q, e] of all) { const r = box(e); if (!r.width || r.left < -0.5 || r.right > innerWidth + 0.5 || r.top < -0.5 || r.bottom > innerHeight + 0.5) out.push(q + ' is not whole: ' + [r.left, r.top, r.right, r.bottom].map(Math.round)); if (e.tagName === 'BUTTON' && (r.height < 40 || r.width < 40)) out.push(q + ' is small: ' + Math.round(r.width) + 'x' + Math.round(r.height)); if (e.tagName === 'BUTTON' && e.scrollWidth > e.clientWidth + 1) out.push(q + ' is too narrow for its words'); }
  const can = document.querySelector('#navCan') as HTMLElement; if (can.offsetParent) all.push(['the candles', can]);
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const r = box(all[i][1]), s = box(all[j][1]); if (r.left < s.right - 1 && s.left < r.right - 1 && r.top < s.bottom - 1 && s.top < r.bottom - 1) out.push(all[i][0] + ' stands on ' + all[j][0]); }
  for (const e of acts) { const r = box(e); if (r.bottom > S.top + 1 && r.top < S.bottom - 1 && r.right > S.left && r.left < S.right) out.push('#' + e.id + ' stands on the shelf'); }
  const a = box(document.querySelector('.hcard:not(.on)') as Element); for (const c of document.querySelectorAll<HTMLElement>('.hcard')) { const b = c.querySelector('b') as HTMLElement; if (!c.classList.contains('on') && (Math.abs(c.offsetWidth - (document.querySelector('.hcard') as HTMLElement).offsetWidth) > 1.5 || Math.abs(box(c).height - a.height) > 1.5)) out.push('#' + c.id + ' is not as big as the others'); if (b.scrollWidth > b.clientWidth + 1 || box(b).bottom > box(c).bottom + 0.5) out.push('#' + c.id + ': its name is cut'); if (parseFloat(getComputedStyle(b).fontSize) < 11) out.push('#' + c.id + ': small print'); }
  if (document.querySelectorAll('.hplay').length !== 1) out.push('yellow buttons: ' + document.querySelectorAll('.hplay').length);
  return out;
}, bar);

for (const [name, save] of [['a new game', NEW], ['a long game', OLD]] as [string, object][]) test(`${name}: every game has its own card, and each one is whole on every screen`, async ({ page }) => {
  test.setTimeout(240000); const errors = await open(page, save), list = ['cardMom', 'xmasBtn', 'titleKart', 'titleBrawl', 'titleBuild', 'nyeBtn', ...(name === 'a new game' ? [] : ['cardOld'])];
  expect(await cards(page)).toEqual(list);
  for (const [width, height] of SIZES) {
    await page.setViewportSize({ width, height }); const plays: number[][] = [];
    for (const id of list) {
      const card = page.locator('#' + id); await card.scrollIntoViewIfNeeded(); if (!(await card.evaluate((c) => c.classList.contains('on')))) await card.click(); await expect(card).toHaveClass(/\bon\b/);
      await expect.poll(() => wrong(page, BAR), { message: `${width}x${height} #${id}` }).toEqual([]);
      plays.push(await page.locator('.hplay').evaluate((b) => { const r = b.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top + r.height / 2)]; }));
    }
    for (const p of plays) expect(Math.abs(p[1] - plays[0][1]), `${width}x${height}: the yellow button stays where it is ${JSON.stringify(plays)}`).toBeLessThan(30);
  }
  expect(errors).toEqual([]);
});

test('the public page: every game that is out has its card (the special too, since live build 136), and none of them is locked', async ({ page }) => {
  const errors = await open(page, OLD, HERE);
  for (const id of await cards(page)) { const card = page.locator('#' + id); if (!(await card.evaluate((c) => c.classList.contains('on')))) await card.click(); await page.waitForTimeout(150); const text = await page.locator('body').innerText(), more = await page.evaluate(() => [...document.querySelectorAll('.homescr [aria-label], .homescr [title]')].map((e) => (e.getAttribute('aria-label') || '') + ' ' + (e.getAttribute('title') || '')).join(' ')); expect(text + more, id).toMatch(/bedtime/i); expect(text + more, id).not.toMatch(/new year|midnight|secret|passcode/i); await expect(page.locator('#kLap')).toHaveCount(id === 'titleKart' ? 1 : 0);   /* (the racing story is out: a button of its own, build 135) */ }
  expect(errors).toEqual([]);
});

test('a tap shows a game, the second tap or the yellow button opens it, and Back comes home to it', async ({ page }) => {
  const errors = await open(page, OLD);
  for (const [card, play, at] of [['#xmasBtn', '#xmasGo', '#owHost .km-canvas'], ['#titleKart', '#kRace', '#kGo'], ['#titleBrawl', '#smCpu', '#smGo'], ['#titleBuild', '#buildGo', '#bBack']]) {
    await page.locator(card).click(); await expect(page.locator(play)).toBeVisible(); await expect(page.locator('.homescr')).toHaveCount(1); await page.waitForTimeout(120);
    if (play === '#kRace') await page.locator(card).click(); else await page.locator(play).click();   /* (one of them with the second tap) */
    await expect(page.locator('.homescr')).toHaveCount(0); await expect(page.locator(at).first()).toBeVisible();
    await page.goto(URL); await page.waitForFunction(() => (window as unknown as Win).KinanLevels?.ready); await expect(page.locator(card)).toHaveClass(/\bon\b/);   /* the game he played last is the one that waits for him */
  }
  await page.locator('#cardMom').click(); await expect(page.locator('#startBtn')).toHaveText('Continue'); await page.locator('#startBtn').click(); await expect(page.locator('#owHost .km-canvas')).toBeVisible(); expect(errors).toEqual([]);
});

test('the bar is the same on every page, and it says where he is; in a level there is only the game', async ({ page }) => {
  const errors = await open(page, OLD), at = () => page.evaluate(() => [...document.querySelectorAll('#navBar button.on')].map((b) => b.id).join());
  const spot = await page.locator('#navSet').boundingBox();
  for (const id of ['navShop', 'navRoom', 'navPets', 'navSet', 'navGames']) { await page.locator('#' + id).click(); await expect.poll(at).toBe(id); for (const b of BAR) await expect(page.locator(b)).toBeVisible(); expect(await page.locator('#navSet').boundingBox()).toEqual(spot); }
  await expect(page.locator('.homescr')).toHaveCount(1); await expect(page.locator('#navCan')).toHaveText('220');
  await page.evaluate(() => (window as unknown as { __k11: { playLevel: (id: string) => void } }).__k11.playLevel('1-1')); await expect(page.locator('#navBar')).toBeHidden(); expect(errors).toEqual([]);
});

test('the shop: one shelf at a time, each on one page, and his candles are there on every screen; Escape goes back to the games', async ({ page }) => {
  test.setTimeout(240000); const errors = await open(page, { ...OLD, owned: ['hat:cap'] });
  for (const [width, height] of [[1366, 768], [1366, 650], [1024, 600], [1180, 820], [820, 1180], [844, 390], [844, 340], [667, 331], [568, 320], [390, 844], [414, 736], [390, 664], [320, 568]]) {
    await page.setViewportSize({ width, height }); await page.locator('#navShop').click(); await expect(page.locator('.shoptabs .on')).toHaveText('Outfits');
    for (const [k, n] of [['outfit', 7], ['hat', 10], ['trail', 5], ['costume', 4]] as const) {
      await page.locator(`[data-shop="${k}"]`).click(); await expect(page.locator('.shopgrid:visible')).toHaveCount(1); await expect(page.locator('.shopcard:visible')).toHaveCount(n);
      expect(await page.evaluate(() => { const v = document.querySelector('#screen .scrv') as HTMLElement; return v.scrollHeight - v.clientHeight < 4 && ![...document.querySelectorAll('.pgn')].some((e) => (e as HTMLElement).offsetParent); }), `${width}x${height} ${k}: one page`).toBe(true);
      expect(await page.evaluate(() => [...document.querySelectorAll('.shopcard, .shoptabs button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > innerWidth + 0.5 || r.left < -0.5 || r.height < 40 || e.scrollWidth > e.clientWidth + 1); }).map((e) => e.textContent)), `${width}x${height} ${k}`).toEqual([]);
    }
    expect(await page.evaluate(() => [...document.querySelectorAll('#navCan, .scrright .wallet')].filter((e) => e.getBoundingClientRect().width > 1).map((e) => parseInt(e.textContent!, 10))), `${width}x${height}: his candles`).toEqual([220]);
    await page.keyboard.press('Escape'); await expect(page.locator('.homescr')).toHaveCount(1);
  }
  /* buying keeps him on the shelf he is at */
  await page.setViewportSize({ width: 1366, height: 768 }); await page.locator('#navShop').click(); await page.locator('[data-shop="trail"]').click(); const c = page.locator('[data-item="trail:sparkle"]'); await c.click(); await c.click(); await expect(c).toContainText('Wearing'); await expect(page.locator('.shoptabs .on')).toHaveText('Sparkles'); await expect(page.locator('#navCan')).toHaveText('140'); expect(errors).toEqual([]);
});

test('with the arrow keys: along the shelf, up to the yellow button, Enter plays; the pictures move', async ({ page }) => {
  const errors = await open(page, OLD); await page.evaluate(() => { const k = (window as unknown as { __k11: { builder: { make: (s: string) => void } } }).__k11; k.builder.make('short'); }); await page.reload(); await page.waitForFunction(() => (window as unknown as Win).KinanLevels?.ready && document.querySelector('.hcard'));
  await page.locator('#cardMom').focus(); const seen: string[] = []; for (let i = 0; i < 4; i++) { await page.keyboard.press('ArrowRight'); await page.waitForTimeout(80); seen.push(await page.evaluate(() => (document.querySelector('.hcard.on') as HTMLElement).id)); }
  expect(seen).toEqual(['xmasBtn', 'titleKart', 'titleBrawl', 'titleBuild']); await expect(page.locator('.hline')).toHaveText('Your own levels, races and brawls\u00a0· 1 so far');
  const a = await page.evaluate(() => (document.querySelector('#titleCv') as HTMLCanvasElement).toDataURL()); await expect.poll(() => page.evaluate(() => (document.querySelector('#titleCv') as HTMLCanvasElement).toDataURL())).not.toBe(a);
  await page.keyboard.press('ArrowUp'); await expect.poll(() => page.evaluate(() => document.activeElement!.id)).toBe('buildGo'); await page.keyboard.press('Enter'); await expect(page.locator('#bBack')).toBeVisible(); expect(errors).toEqual([]);
});
