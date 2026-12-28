import { expect, test, type Page } from '@playwright/test';

/* The screens around Family Brawl (2026-12-25, a strict review from outside): who fights whom is chosen, Mom comes first, the rules and the stages say their names, two players
   can bring computers, the pause menu begins with the fight, every move has its name on the Moves page. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
let errors: string[] = [];
test.setTimeout(150_000);
const ready = (page: Page) => page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; });
async function open(page: Page, save: Any = {}, more = '') {
  errors = []; page.on('pageerror', (e) => errors.push(e.message)); await page.route('**/*', (r) => (/^(http:\/\/127\.0\.0\.1|data:|blob:)/.test(r.request().url()) ? r.continue() : r.abort()));
  const s = JSON.stringify({ unlocked: 30, beaten: [0, 1, 2, 3], introSeen: true, portraitOk: true, wallet: 220, totalCandles: 320, ...save });
  await page.addInitScript((q) => { if (!localStorage.getItem('kinan-remaster-v1')) localStorage.setItem('kinan-remaster-v1', q); }, s); await page.goto(BASE + more); await ready(page);
}
const pick = async (page: Page, id = '#smCpu') => { await page.evaluate(() => (window as Any).__k11.smash.menu()); if (id !== '#smCpu') await page.locator('#homeMore').click(); await page.locator(id).click(); await expect(page.locator('#smGo')).toBeVisible(); };   /* (2026-12-28: one yellow button; the rest is behind More) */
/* the line: "You Kinan | Rival Mom | Rival Shad" (red and blue side by side with teams) */
const line = (page: Page) => page.evaluate(() => [...document.querySelectorAll('.place[data-place]')].map((e) => e.querySelector('small')!.textContent + ' ' + e.querySelector('b')!.textContent).join(' | '));
const saved = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('kinan-remaster-v1') || '{}').brawl);
const fighters = (page: Page) => page.evaluate(() => (window as Any).__k11.smash.state().fighters.map((f: Any) => [f.who, f.cpu ? 'cpu' : 'human', f.team].join(' ')));
/* everything in the list that is not whole in the window, or smaller than a thumb */
const bad = (page: Page, sel: string) => page.evaluate((q) => { const v = document.querySelector('.scrv')!.getBoundingClientRect(); return [...document.querySelectorAll(q)].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.left < 0 || r.right > innerWidth || r.top < v.top - 1 || r.bottom > v.bottom + 1 || r.width < 39.9 || r.height < 39.5); }).map((e) => (e.id || e.textContent) + ' ' + JSON.stringify(e.getBoundingClientRect())); }, sel);
test.afterEach(() => { expect(errors).toEqual([]); });

test('he chooses whom he fights: Mom first, a tap on a place and then on somebody, one more, one less; it is remembered', async ({ page }) => {
  await open(page); await pick(page); expect(await line(page)).toBe('You Kinan | Rival Mom | Rival Shad'); await expect(page.locator('h1.title')).toHaveText('Pick a fighter');
  await page.locator('[data-place="2"]').click(); await expect(page.locator('h1.title')).toHaveText('Pick a rival'); await expect(page.locator('.pickbtn.on')).toHaveAttribute('data-who', 'shad');
  await page.locator('.pickbtn[data-who="dad"]').click(); expect(await line(page)).toBe('You Kinan | Rival Mom | Rival Dad');
  await page.locator('.pickbtn[data-who="mom"]').click(); expect(await line(page), 'somebody who is in it already changes places').toBe('You Kinan | Rival Dad | Rival Mom');
  await page.locator('[data-add]').click(); expect(await line(page)).toBe('You Kinan | Rival Dad | Rival Mom | Rival Shad'); await page.locator('[data-add]').click(); await expect(page.locator('[data-add]')).toHaveCount(0);
  await page.locator('[data-place="0"]').click(); await expect(page.locator('#smOut')).toBeHidden(); await page.locator('.pickbtn[data-who="mom"]').click(); expect(await line(page), 'as Mom: Kinan takes her place').toBe('You Mom | Rival Dad | Rival Kinan | Rival Shad | Rival Chenoa');
  for (let i = 0; i < 3; i++) { await page.locator('[data-place="1"]').click(); await page.locator('#smOut').click(); } await page.locator('[data-place="1"]').click(); await expect(page.locator('#smOut'), 'somebody has to be left').toBeDisabled();
  expect(await saved(page)).toEqual({ p1: 'mom', rivals: ['chenoa'] }); await page.reload(); await ready(page); await pick(page); expect(await line(page)).toBe('You Mom | Rival Chenoa');
  await page.locator('#smGo').click(); expect(await fighters(page)).toEqual(['mom human 0', 'chenoa cpu 0']);
});

test('Surprise me: other rivals, as many as before, never himself and nobody twice', async ({ page }) => {
  await open(page); await pick(page); const seen = new Set<string>();
  for (let i = 0; i < 12; i++) { const was = await line(page); await page.locator('#smSurprise').click(); const now = await line(page); expect(now).not.toBe(was); const w = now.split(' | ').map((q) => q.split(' ')[1]); expect(w[0]).toBe('Kinan'); expect(new Set(w).size).toBe(3); seen.add(now); }
  expect(seen.size).toBeGreaterThan(3); const now = await line(page); await pick(page); expect(await line(page)).toBe(now);
});

test('teams: he says who is on his side; alone against one a helper comes along', async ({ page }) => {
  await page.setViewportSize({ width: 1180, height: 820 }); await open(page, { brawl: { rivals: ['mom'] } }); await pick(page); await page.locator('[data-teams="1"]').click();
  expect(await line(page)).toBe('You Kinan | Helper Shad | Rival Mom'); await page.locator('.s1 [data-add]').click(); expect(await line(page)).toBe('You Kinan | Helper Shad | Helper Chenoa | Rival Mom'); await expect(page.locator('h1.title')).toHaveText('Pick a helper');
  await page.locator('[data-place="1"]').click(); await expect(page.locator('#smOut'), 'the last rival stays').toBeDisabled(); await page.locator('#smGo').click(); expect(await fighters(page)).toEqual(['kinan human 1', 'shad cpu 1', 'chenoa cpu 1', 'mom cpu 2']);
  await pick(page); expect(await line(page)).toBe('You Kinan | Helper Shad | Helper Chenoa | Rival Mom');
});

test('an old save with only a number of computers keeps the number, and nonsense in the save is left out', async ({ page }) => {
  await open(page, { brawl: { p1: 'dad', cpuN: 3 } }); await pick(page); expect(await line(page)).toBe('You Dad | Rival Mom | Rival Kinan | Rival Shad');
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('kinan-remaster-v1')!); s.brawl = { p1: 'kinan', rivals: ['mom', 'nobody', 'mom', 7, 'dad'], mates: 'x', two: { rivals: [null, 'shad'], teams: 9 } }; for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, JSON.stringify(s)); });
  await page.reload(); await ready(page); await pick(page); expect(await line(page)).toBe('You Kinan | Rival Mom | Rival Dad');
});

test('two players: against each other, with computers, together, in teams', async ({ page }) => {
  await page.setViewportSize({ width: 1180, height: 820 }); await open(page); await page.keyboard.press('q'); await pick(page, '#smLocal'); expect(await line(page)).toBe('P1 Kinan | P2 Mom'); await expect(page.locator('#smSurprise')).toBeHidden(); await expect(page.locator('[data-level="easy"]')).toBeHidden();
  await page.locator('[data-place="1"]').click(); await expect(page.locator('h1.title')).toHaveText('Player 2'); await page.locator('.pickbtn[data-who="kinan"]').click(); expect(await line(page), 'both may be the same').toBe('P1 Kinan | P2 Kinan');
  await page.locator('[data-add]').click(); expect(await line(page)).toBe('P1 Kinan | P2 Kinan | Rival Mom'); await page.locator('[data-level="easy"]').click();
  await page.locator('[data-teams="2"]').click(); await page.locator('#smGo').click(); expect(await fighters(page)).toEqual(['kinan human 1', 'kinan human 1', 'mom cpu 2']); expect(await page.evaluate(() => { const s = (window as Any).__k11.smash.state(); return [s.level, s.teams]; })).toEqual(['easy', true]);
  await pick(page, '#smLocal'); await page.locator('[data-place="2"]').click(); await expect(page.locator('#smOut'), 'together they need somebody to fight').toBeDisabled(); await page.locator('[data-teams="1"]').click(); await page.locator('[data-place="2"]').click(); await page.locator('#smOut').click(); expect(await line(page)).toBe('P1 Kinan | P2 Kinan');
  await page.locator('#smGo').click(); expect(await fighters(page)).toEqual(['kinan human 1', 'kinan human 2']);
});

test('the line of places stays on the screen, however many there are, and every place is big enough for a thumb', async ({ page }) => {
  await open(page, { brawl: { rivals: ['mom', 'shad', 'chenoa'], teams: true } });
  for (const [width, height] of [[390, 844], [320, 568], [844, 390], [667, 375]]) { await page.setViewportSize({ width, height }); await pick(page); await page.waitForTimeout(150);
    expect(await bad(page, '.place'), `${width}x${height}, teams, room for one more`).toEqual([]); await page.locator('.s2 [data-add]').click(); await expect(page.locator('.place')).toHaveCount(5); expect(await bad(page, '.place,.pickbtn,#smOut,#smMoves'), `${width}x${height}, five`).toEqual([]); await page.locator('#smOut').click(); }
});

test('on a phone the rules have a tab of their own; a stage that is locked says its name and how to open it', async ({ page }) => {
  await open(page);
  for (const [width, height] of [[844, 390], [390, 844], [320, 568]]) { const at = `${width}x${height}`; await page.setViewportSize({ width, height }); await pick(page); await page.waitForTimeout(150);
    expect(await bad(page, '.pickbtn,.place,#smSurprise,#smMoves'), at).toEqual([]); await expect(page.locator('.ptab')).toHaveText(['Fighter', 'Rules', 'Stage']); await page.locator('.ptab', { hasText: 'Rules' }).click(); await expect(page.locator('h1.title')).toHaveText('The rules'); await page.waitForTimeout(150); expect(await bad(page, '[data-level]'), at).toEqual([]); }
  await page.setViewportSize({ width: 844, height: 390 }); await pick(page); await page.locator('.ptab', { hasText: 'Rules' }).click(); for (const q of ['[data-level="hard"]', '#itemsBtn', '[data-speed="fast"]']) await page.locator(q).click(); await pick(page); await expect(page.locator('[data-level="hard"]')).toHaveClass(/\bgo\b/); await expect(page.locator('#itemsBtn')).toHaveText('OFF'); await expect(page.locator('[data-speed="fast"]')).toHaveClass(/\b(go|on)\b/);
  const lock = page.locator('.arenabtn[data-arena="4"]'); await expect(lock).toBeDisabled(); await expect(lock.locator('.pn')).toHaveText(/\w{4}/); await expect(lock.locator('.plock')).toContainText(/6 levels/);
  await page.setViewportSize({ width: 1366, height: 768 }); await pick(page); await page.locator('.ptab', { hasText: 'Rules' }).click(); await page.waitForTimeout(150); expect(await bad(page, '[data-level],[data-teams],[data-speed],#itemsBtn'), 'all of them on their tab').toEqual([]);
});

test('the cards show speed, power, weight and reach, from the numbers they fight with', async ({ page }) => {
  await open(page); await pick(page); const w = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('.pickbtn')].map((b) => [(b as HTMLElement).dataset.who, [...b.querySelectorAll('.kstat i')].map((i) => i.textContent + ' ' + (i.nextElementSibling!.textContent!.match(/★/g) || []).length)])));
  expect(w.kinan).toEqual(['speed 5', 'power 1', 'weight 1', 'reach 1']); expect(w.dad).toContain('weight 5'); expect(w.chenoa).toContain('reach 5'); expect(w.dad).toContain('power 5');
});

const inFight = (page: Page, o: Any = {}) => page.evaluate((q) => { const k = (window as Any).__k11; k.smash.start({ arena: 0, speed: 'fast', items: false, players: [{ who: 'kinan' }, { who: 'mom', cpu: true }], ...q }); k.step(200, {}); }, o);
test('the pause menu of a fight: seven keys in the same order as in every game, nothing of the shop; after it the map has its own again', async ({ page }) => {
  await open(page); const big = () => page.evaluate(() => [...document.querySelectorAll('#menuMain .mbig .mitem.big')].filter((e) => (e as HTMLElement).getBoundingClientRect().width).map((e) => e.textContent!.trim()));
  await page.evaluate(() => (window as Any).__k11.smash.menu());
  for (const [width, height] of [[844, 390], [320, 568], [1180, 820]]) { await page.setViewportSize({ width, height }); await inFight(page); await page.locator('#menuBtn').click(); await expect(page.locator('#roomBtn')).toBeHidden(); expect(await big()).toEqual(['Resume', 'Rematch', 'Moves', 'Leave the fight', 'Settings', 'How to play', 'All games']); await expect(page.locator('#petsBtnP')).toBeHidden(); await expect(page.locator('#shopBtn')).toBeHidden();
    expect(await page.locator('#menuMain').evaluate((e) => e.scrollHeight - e.clientHeight), `${width}x${height}: all on one page`).toBeLessThanOrEqual(1); await page.locator('#menuX').click(); }
  await page.locator('#menuBtn').click(); await page.locator('#mapBtnP').click(); await page.waitForTimeout(400); await page.locator('#mapBtnP').click(); await expect(page.locator('#smGo')).toBeVisible();
  await page.evaluate(() => (window as Any).__k11.worldMap()); await page.waitForFunction(() => { const s = (window as Any).__k11.mapState(); return s.mounted && !s.busy; });   /* (2026-12-28: outside play the bar has these; the menu is the map's) */
  await page.locator('#menuBtn').click(); expect((await big()).map((t) => t.replace(/(Back to|Go back|Pick a|\d+ candle|Saving|New).*/, ''))).toEqual(['Resume', 'Levels', 'Shop', 'Pets', 'Settings', 'More', 'All games']); expect(await page.evaluate(() => ['movesBtn', 'restartBtn'].filter((id) => document.getElementById(id)!.closest('.mbig')))).toEqual([]); await page.locator('#moreBtn').click(); await expect(page.locator('#roomBtn')).toBeVisible(); await expect(page.locator('#restartBtn')).toBeHidden(); expect(await page.locator('#restartBtn').getAttribute('class')).not.toMatch(/\bbig\b/);
});

test('the Moves page: the specials, and every attack by the name it has in the fight; whole on every screen', async ({ page }) => {
  await open(page); await inFight(page); await page.locator('#menuBtn').click(); await page.locator('#movesBtn').click(); const rows = page.locator('.mvlist li:visible');
  for (const [width, height] of [[844, 390], [390, 844], [320, 568], [1180, 820], [1366, 768]]) { await page.setViewportSize({ width, height });
    for (const [tab, n] of [['sp', 4], ['at', 6]] as [string, number][]) { await page.locator(`#mvTabs [data-mt="${tab}"]`).click(); await expect(rows).toHaveCount(n);
      for (const who of ['shad', 'chenoa', 'mom', 'dad', 'kinan']) { await page.locator(`[data-mv="${who}"]`).click(); expect(await page.evaluate(() => { const m = document.querySelector('#menuMoves')!, t = document.querySelector('#movesTry')!.getBoundingClientRect(), last = [...m.querySelectorAll('.mvlist li')].map((e) => e.getBoundingClientRect().bottom).reduce((a, b) => Math.max(a, b)); return [m.scrollHeight - m.clientHeight <= 1, !t.height || last <= t.top + 1]; }), `${width}x${height} ${tab} ${who}: no scrolling, and nothing under the button`).toEqual([true, true]); } } }
  /* every name of the table he fights with is there, whoever it is; and the buttons are the right ones */
  for (const who of ['kinan', 'shad', 'chenoa', 'mom', 'dad']) { await page.locator(`[data-mv="${who}"]`).click(); const words = (await rows.locator('b').allTextContents()).join(' · ').toUpperCase(), names = await page.evaluate((w) => (window as Any).__k11.smash.names(w), who); for (const id of Object.keys(names).filter((q) => q !== 'jab2' && q !== 'usmash')) expect(words, `${who} ${id}`).toContain(names[id]); } await page.locator('#movesBack').click(); await page.locator('#resumeBtn').click();
  await inFight(page, { players: [{ who: 'kinan' }, { who: 'mom' }] });   /* (nobody comes at him) */
  const said = await page.evaluate(() => { const k = (window as Any).__k11, out: string[] = [];
    for (const o of [{ up: true }, { down: true }, {}]) { k.smash.setInput(0, { up: false, down: false, left: false, right: false, atk: false, ...o, atkBuf: 6 }); k.step(2, {}); out.push(k.smash.state().fighters[0].move); k.smash.setInput(0, { up: false, down: false }); k.step(60, {}); } return out; });
  expect(said).toEqual(['utilt', 'dtilt', 'jab']);
});

test('at the start everybody stands in the order of the bars, and looks at the others', async ({ page }) => {
  await open(page); const all = ['kinan', 'mom', 'shad', 'dad', 'chenoa'];
  for (const arena of [0, 3, 12]) for (const n of [2, 3, 4, 5]) { const f = await page.evaluate(([a, w]) => { const k = (window as Any).__k11; k.smash.start({ arena: a, players: (w as string[]).map((who, i) => ({ who, cpu: i > 0 })) }); return k.smash.state().fighters.map((q: Any, i: number) => [q.x, k.smash.faces()[i]]); }, [arena, all.slice(0, n)] as Any);
    const x = f.map((q: Any) => q[0]); expect(x, `${arena} ${n}`).toEqual([...x].sort((a, b) => a - b)); expect(f[0][1]).toBe(1); expect(f[n - 1][1]).toBe(-1); expect(Math.abs((x[0] + x[n - 1]) - (x[1] + x[n - 2])), 'the same way apart').toBeLessThan(2); }
});

/* gamepads that are only numbers: __pads[i].buttons[n].pressed, axes */
const pads = (page: Page) => page.addInitScript(() => { const w = window as Any; w.__pads = []; w.__pad = () => { const g = { connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) }; w.__pads.push(g); window.dispatchEvent(new Event('gamepadconnected')); return g; }; Object.defineProperty(navigator, 'getGamepads', { configurable: true, value: () => w.__pads }); });
test('two gamepads: a tablet offers "Two players", each one moves their own fighter, and nobody needs the buttons on the glass', async ({ browser }) => {
  const c = await browser.newContext({ viewport: { width: 1180, height: 820 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' }), page = await c.newPage(); await pads(page); await open(page, {}, '&touch=1'); await page.evaluate(() => (window as Any).__k11.smash.menu());
  const more = async () => { if (!(await page.locator('.hpop').count())) await page.locator('#homeMore').click(); await expect(page.locator('#smOnline')).toBeVisible(); };
  await more(); await expect(page.locator('#smLocal')).toHaveCount(0); await page.evaluate(() => (window as Any).__pad()); await more(); await expect(page.locator('#smLocal')).toHaveCount(0); await page.evaluate(() => (window as Any).__pad()); await more(); await expect(page.locator('#smLocal')).toHaveText('2 players');
  await page.locator('#smLocal').click(); await page.locator('#smGo').click(); await expect(page.locator('#pad .atk')).toBeHidden({ timeout: 9000 });
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, f = () => k.smash.state().fighters.map((q: Any) => q.x); k.step(230, {}); const a = f(); w.__pads[0].axes[0] = 1; k.step(20, {}); const b = f(); w.__pads[0].axes[0] = 0; k.step(20, {}); const c2 = f(); w.__pads[1].axes[0] = -1; k.step(20, {}); const d = f(); w.__pads[1].axes[0] = 0; k.step(20, {});
    w.__pads[1].buttons[0].pressed = true; k.step(2, {}); const hit = k.smash.state().fighters.map((q: Any) => q.move); w.__pads[1].buttons[0].pressed = false; k.step(40, {}); return { first: [b[0] - a[0], b[1] - a[1]], second: [d[0] - c2[0], d[1] - c2[1]], hit }; });
  expect(r.first[0], JSON.stringify(r)).toBeGreaterThan(12); expect(Math.abs(r.first[1])).toBeLessThan(2); expect(r.second[1]).toBeLessThan(-12); expect(Math.abs(r.second[0])).toBeLessThan(2); expect(r.hit).toEqual([null, 'jab']);
  await page.evaluate(() => { const w = window as Any; w.__pads.pop(); w.__k11.step(2, {}); }); await expect(page.locator('#pad .atk'), 'one is gone: the buttons are back').toBeVisible(); await c.close();
});

test('the end of a fight: the winner on the stage, everybody moves; the candles are counted there and in the menus after it', async ({ page }) => {
  await open(page); await page.evaluate(() => (window as Any).__k11.smash.menu()); const count = page.locator('.hud .stat').first();
  for (const [width, height] of [[844, 390], [390, 844], [320, 568], [1180, 820]]) { const at = `${width}x${height}`; await page.setViewportSize({ width, height }); await inFight(page, { players: ['kinan', 'mom', 'shad', 'chenoa', 'dad'].map((who, i) => ({ who, cpu: i > 0 })) });
    await page.evaluate(() => { const k = (window as Any).__k11; for (const i of [1, 2, 3, 4]) k.smash.tweak(i, { out: true, stocks: 0, outAt: i }); k.step(3, {}); }); await expect(page.locator('#smStage')).toBeVisible({ timeout: 20000 });
    const shot = () => page.locator('#smStage').evaluate((c) => (c as HTMLCanvasElement).toDataURL()), one = await shot(); await expect.poll(shot, { message: at + ': they move' }).not.toBe(one);
    expect(await page.evaluate(() => { const v = document.querySelector('.scrv') as Any, r = document.querySelector('#smStage')!.getBoundingClientRect(); return [v._pager.starts.length, r.width > 120, r.left >= 0 && r.right <= innerWidth]; }), at).toEqual([1, true, true]); }
  const purse = await page.evaluate(() => JSON.parse(localStorage.getItem('kinan-remaster-v1') || '{}').wallet); expect(purse).toBeGreaterThan(220); await expect(count).toContainText(String(purse)); await expect(count).toBeVisible(); await page.locator('#smLeave').click(); await expect(page.locator('#smCpu')).toBeVisible(); const bar = page.locator('#navCan'); await expect(bar).toBeVisible(); await expect(bar).toHaveText(String(purse)); await page.evaluate(() => (window as Any).__k11.kart.menu()); await expect(bar).toBeVisible(); await expect(bar).toHaveText(String(purse));
});

test('on a tablet held sideways the buttons of the fight are big enough for a thumb', async ({ browser }) => {
  const c = await browser.newContext({ viewport: { width: 1180, height: 820 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' }), page = await c.newPage(); await open(page, {}, '&touch=1'); await inFight(page);
  const w = await page.evaluate(() => ['.atk', '.pow', '.shieldb', '.jump'].map((q) => Math.round(document.querySelector('#pad ' + q)!.getBoundingClientRect().width))); expect(Math.min(...w), String(w)).toBeGreaterThanOrEqual(84);
  const r = await page.evaluate(() => [...document.querySelectorAll('#pad button')].map((e) => e.getBoundingClientRect()).filter((q) => q.width).map((q) => [q.left, q.top, q.right, q.bottom])); for (const [i, a] of r.entries()) { expect(a[0]).toBeGreaterThanOrEqual(0); expect(a[2]).toBeLessThanOrEqual(1180); expect(a[3]).toBeLessThanOrEqual(820); for (const b of r.slice(i + 1)) expect(a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1, 'no two on top of each other').toBe(false); }
  await c.close();
});

test('in an online room Mom is the first computer too, and what the room sends keeps its old shape', async ({ page }) => {
  await open(page); await page.route((u) => u.hostname !== '127.0.0.1', () => { /* no answer: it stays at "Connecting" */ }); await page.evaluate(() => (window as Any).__k11.smash.menu()); await page.locator('#homeMore').click(); await page.locator('#smOnline').click(); await page.locator('#smMake').click(); await expect(page.locator('#lobbyList')).toBeVisible();
  await expect(page.locator('#lobby .pickbtn .kstat')).toHaveCount(5); await page.locator('#lobby .pickbtn[data-who="kinan"]').click();
  await page.evaluate(() => { const k = (window as Any).__k11, w = window as Any; w.__sent = []; k.smash.room({ cpuN: 2, send: new Proxy({}, { get: (_t, n) => (m: Any) => w.__sent.push([n, m]) }) }); k.smash.startFight(); });
  expect(await fighters(page)).toEqual(['kinan human 0', 'mom cpu 0', 'shad cpu 0']); const sent = await page.evaluate(() => (window as Any).__sent.find((q: Any) => q[0] === 'start')?.[1]); expect(sent.players.map((p: Any) => [p.who, !!p.cpu])).toEqual([['kinan', false], ['mom', true], ['shad', true]]);
  await page.evaluate(() => (window as Any).__k11.smash.leave());
});

test('Button size in Settings counts in a fight: LARGE is bigger, SMALL smaller, nothing overlaps, and NORMAL is big enough for a thumb', async ({ browser }) => {
  const c = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' }), page = await c.newPage(); await open(page, {}, '&touch=1'); const size: Record<string, number[]> = {};
  for (const [w, h] of [[844, 390], [568, 320], [320, 568], [1180, 820]]) for (const z of ['small', 'normal', 'large']) {
    await page.setViewportSize({ width: w, height: h }); await page.evaluate((q) => { const s = JSON.parse(localStorage.getItem('kinan-remaster-v1') || '{}'); s.padSize = q; for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, JSON.stringify(s)); }, z); await page.reload(); await page.waitForFunction(() => (window as Any).__k11 && (window as Any).KinanLevels?.ready);
    await inFight(page, { players: [{ who: 'kinan' }, { who: 'mom', cpu: true }] }); await page.waitForTimeout(200);
    const r = await page.evaluate(() => { const B = [...document.querySelectorAll('#pad .dpad button, #pad .acts button')].map((e) => ({ k: (e as HTMLElement).dataset.k || '', r: e.getBoundingClientRect() })).filter((q) => q.r.width > 0), bad: string[] = [];
      B.forEach((a, i) => { if (a.r.left < 1 || a.r.right > innerWidth - 1 || a.r.bottom > innerHeight - 1 || a.r.top < innerHeight * 0.35) bad.push('edge ' + a.k); B.slice(i + 1).forEach((c) => { if (a.r.left < c.r.right - 1 && a.r.right > c.r.left + 1 && a.r.top < c.r.bottom - 1 && a.r.bottom > c.r.top + 1) bad.push(a.k + '/' + c.k); }); });
      const side = (q: string) => Math.min(...[...document.querySelectorAll(q)].map((e) => e.getBoundingClientRect()).filter((e) => e.width).map((e) => Math.min(e.width, e.height))); return { bad, n: B.length, acts: side('#pad .acts button'), all: side('#pad .dpad button, #pad .acts button') }; });
    expect(r.bad, `${w}x${h} ${z}`).toEqual([]); expect(r.n, `${w}x${h} ${z}`).toBe(8); expect(r.all, `${w}x${h} ${z}: every button`).toBeGreaterThan(43); (size[`${w}x${h}`] ||= []).push(r.acts); }
  for (const [k, [a, b, c]] of Object.entries(size)) { expect(b, k).toBeGreaterThanOrEqual(56); expect(a, k).toBeLessThan(b * 0.9); expect(c, k).toBeGreaterThan(k === '320x568' ? b - 1 : b * 1.15); }
  await c.close();
});

/* ---- the second round of the outside check (2026-12-26) ---- */
test('a new player has four stages, one of them sinks, and begins in the bedroom; the others say how they open; an old save keeps what it had', async ({ page }) => {
  await open(page, { unlocked: 1, beaten: [], wallet: 0, totalCandles: 0 }); await pick(page); await expect(page.locator('#smWhere')).toContainText('Bedroom');
  const st = () => page.evaluate(() => [...document.querySelectorAll('.arenabtn[data-arena]')].filter((b) => !(b as HTMLButtonElement).disabled && /^\d+$/.test((b as HTMLElement).dataset.arena!)).map((b) => [Number((b as HTMLElement).dataset.arena), b.classList.contains('sinkbtn')]));
  expect(await st()).toEqual([[0, false], [1, false], [2, false], [11, true]]); await expect(page.locator('.arenabtn[data-arena="3"] .plock')).toContainText('3 levels');
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('kinan-remaster-v1')!); s.unlocked = 30; s.beaten = [0, 1, 2, 3, 4, 5]; for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, JSON.stringify(s)); }); await page.reload(); await ready(page); await pick(page);
  expect((await st()).map((q) => q[0])).toEqual([0, 1, 2, 3, 4, 5, 11, 12]);
});

test('two players: the bars say P1 and P2, alone they do not', async ({ page }) => {
  await open(page); const words = (o: Any) => page.evaluate((q) => { const k = (window as Any).__k11, p = CanvasRenderingContext2D.prototype as Any, was = p.fillText, out: string[] = []; k.smash.menu(); k.smash.start({ arena: 0, players: [{ who: 'kinan' }, { who: 'chenoa' }, { who: 'mom', cpu: true }], ...q }); k.step(200, {});
    return new Promise<string[]>((r) => { p.fillText = function (t: string, ...a: Any[]) { out.push(String(t)); return was.call(this, t, ...a); }; setTimeout(() => { p.fillText = was; r([...new Set(out)]); }, 500); }); }, o);
  const two = await words({ local2: true }); expect(two).toContain('P1 KINAN'); expect(two).toContain('P2 CHENOA'); expect(two).toContain('MOM');
  const one = await words({ players: [{ who: 'kinan' }, { who: 'mom', cpu: true }] }); expect(one.filter((w) => /^P\d /.test(w))).toEqual([]); expect(one).toContain('MOM');
});

test('on tablets and laptops the pages are full, the stars stay inside their cards, and the buttons at the end stand in the middle', async ({ page }) => {
  await open(page, { brawl: { rivals: ['mom', 'shad'] } });
  for (const [width, height] of [[768, 1024], [820, 1180], [1180, 820], [1366, 768], [844, 390]]) { const at = `${width}x${height}`; await page.setViewportSize({ width, height }); await pick(page); await page.waitForTimeout(250);
    const m = await page.evaluate(() => { const v = document.querySelector('.scrv')!, V = v.getBoundingClientRect(), out: string[] = []; let low = 0; for (const c of document.querySelectorAll('.brawlpick .pickbtn')) { const r = c.getBoundingClientRect(); for (const e of c.querySelectorAll('.kstat i,.kstat span')) { const q = e.getBoundingClientRect(); if (q.width && (q.left < r.left + 1 || q.right > r.right - 1)) out.push(c.textContent!.slice(0, 8) + ' ' + Math.round(Math.max(r.left - q.left, q.right - r.right))); } }
      const end = (v as Any)._pager.starts[1] ?? 1e9; for (const e of v.querySelectorAll('button')) { const q = e.getBoundingClientRect(); if (q.width && q.top - V.top < end - 1) low = Math.max(low, q.bottom); } return { out, full: (low - V.top) / V.height }; });
    expect(m.out, at).toEqual([]); expect(m.full, at).toBeGreaterThan(0.6); expect(m.full, at).toBeLessThanOrEqual(1.01); await page.locator('.ptab', { hasText: 'Rules' }).click(); await page.waitForTimeout(120); expect(await bad(page, '[data-level],[data-teams],[data-speed],#itemsBtn'), `${at}: the rules on their tab`).toEqual([]);
    if (width === 844) continue; await inFight(page, { players: ['kinan', 'mom', 'shad', 'chenoa', 'dad'].map((who, i) => ({ who, cpu: i > 0 })) }); await page.evaluate(() => { const k = (window as Any).__k11; for (const i of [1, 2, 3, 4]) k.smash.tweak(i, { out: true, stocks: 0, outAt: i }); k.step(3, {}); }); await expect(page.locator('#smStage')).toBeVisible({ timeout: 20000 }); await page.waitForTimeout(250);
    const o = await page.evaluate(() => { const B = ['#smAgain', '#smPick', '#smLeave'].map((q) => document.querySelector(q)!.getBoundingClientRect()), l = Math.min(...B.map((r) => r.left)), r = Math.max(...B.map((q) => q.right)); return { mid: Math.abs((l + r) / 2 - innerWidth / 2), h: Math.min(...B.map((q) => q.height)), list: document.querySelector('.overlist')!.getBoundingClientRect().width, pages: (document.querySelector('.scrv') as Any)._pager.starts.length }; });
    expect(o.mid, at).toBeLessThan(12); expect(o.h, at).toBeGreaterThanOrEqual(56); expect(o.list, at).toBeGreaterThan(width * 0.4); expect(o.pages, at).toBe(1); }
});

test('the story\'s hearts and candles are not over the menus of the Brawl, on a phone held upright its top is one row; on the title they are back', async ({ page }) => {
  await open(page); await page.setViewportSize({ width: 390, height: 844 }); const hud = () => page.evaluate(() => ({ seen: [...document.querySelectorAll('.hud .hearts,.hud .stat')].filter((e) => (e as HTMLElement).getBoundingClientRect().width > 0).length, h: document.querySelector('.hud')!.getBoundingClientRect().height, bar: document.querySelectorAll('#navBar .navin button').length }));
  await page.evaluate(() => (window as Any).__k11.smash.menu()); for (const go of ['', '#smHow', '#smCpu']) { if (go === '#smHow') await page.locator('#homeMore').click(); if (go) await page.locator(go).click(); await page.waitForTimeout(120); const q = await hud(); expect(q.seen, go).toBe(0); expect(q.h, go).toBeLessThan(66); expect(q.bar, go).toBe(5); if (go) await page.locator('.scrhead .mback').click(); }
  await page.locator('#cardMom').click(); await page.setViewportSize({ width: 844, height: 390 }); await expect(page.locator('#navCan')).toBeVisible();   /* (2026-12-28: outside play the candles stand in the bar) */
});

test('no thin line of the next page shows over the page buttons of a phone', async ({ browser }) => {
  const c = await browser.newContext({ viewport: { width: 320, height: 568 }, deviceScaleFactor: 1.5, serviceWorkers: 'block' }), page = await c.newPage(); await open(page); await pick(page); await page.waitForTimeout(400);
  const box = await page.evaluate(() => { const v = document.querySelector('.scrv')!, V = v.getBoundingClientRect(), k = v.querySelector('.scrcurtain')!.getBoundingClientRect(); return { x: V.left + 2, y: k.top + 2, width: V.width - 4, height: V.bottom + 1.5 - k.top - 2 }; }); if (box.height < 4) { await c.close(); return; }   /* (2026-12-28: every tab is one page, so there is no next page to show through) */
  const png = (await page.screenshot({ clip: box })).toString('base64'); const red = await page.evaluate(async (b) => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const q = document.createElement('canvas'); q.width = i.width; q.height = i.height; const x = q.getContext('2d')!; x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, q.width, q.height).data; let a = 255, z = 0; for (let k = 0; k < d.length; k += 4) { a = Math.min(a, d[k]); z = Math.max(z, d[k]); } return z - a; }, png);
  expect(red, 'gold or white on the dark blue').toBeLessThan(25); await c.close();
});

test('How to play says how one drops through a shelf', async ({ page }) => {
  await open(page); await page.evaluate(() => (window as Any).__k11.smash.menu()); await page.locator('#homeMore').click(); await page.locator('#smHow').click(); await expect(page.locator('.howto')).toContainText('▼ twice on a shelf');
  for (const [width, height] of [[320, 568], [844, 390], [390, 844]]) { await page.setViewportSize({ width, height }); await page.waitForTimeout(200); expect(await page.evaluate(() => { const v = document.querySelector('.scrv') as Any; return [...v.querySelectorAll('.howto li')].every((e: Any) => e.scrollWidth <= e.clientWidth + 1 && e.getBoundingClientRect().height <= v.clientHeight + 1); }), `${width}x${height}`).toBe(true); }
});

test('where the fight is paper 3D the small pictures of the stages are too, and the winner stands in one; without the file the game paints them as before', async ({ browser }) => {
  test.setTimeout(150000); const look = async (file: boolean) => { const c = await browser.newContext({ viewport: { width: 844, height: 390 }, serviceWorkers: 'block' }), page = await c.newPage(); let asked = 0;
    await page.addInitScript(() => { localStorage.setItem('kinan-paper-test', '1'); localStorage.setItem('kinan-fx', JSON.stringify({ pick: 'high' })); }); await open(page); await page.route('**/brawl-stages.webp', (r) => { asked++; return file ? r.continue() : r.abort(); });
    await pick(page); await expect.poll(() => asked, { timeout: 40000 }).toBeGreaterThan(0); await page.waitForTimeout(1500);
    const one = await page.evaluate(() => [...document.querySelectorAll('.arenarow canvas[data-pick]')].slice(0, 15).map((e) => { const q = e as HTMLCanvasElement, d = q.getContext('2d')!.getImageData(0, 0, q.width, q.height).data, s = new Set<number>(); for (let i = 0; i < d.length; i += 4) s.add(d[i] >> 2 << 12 | d[i + 1] >> 2 << 6 | d[i + 2] >> 2); return s.size; }));
    await inFight(page, { arena: 11 }); await page.evaluate(() => { const k = (window as Any).__k11; k.smash.tweak(1, { out: true, stocks: 0, outAt: 1 }); k.step(3, {}); }); await expect(page.locator('#smStage')).toBeVisible({ timeout: 40000 }); const w = await page.locator('#smStage').evaluate((e) => (e as HTMLCanvasElement).width); await c.close(); return { one, w }; };
  const with3 = await look(true), without = await look(false); expect(with3.one.length).toBe(15); expect(with3.w).toBe(960); expect(without.w).toBe(480); expect(Math.min(...without.one), 'painted: never empty').toBeGreaterThan(5);
  expect(Math.min(...with3.one), `colours: ${with3.one} | ${without.one}`).toBeGreaterThan(Math.max(...without.one) * 1.3);
});
