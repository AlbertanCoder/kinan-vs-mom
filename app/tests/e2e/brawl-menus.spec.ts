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
const pick = async (page: Page, id = '#smCpu') => { await page.evaluate(() => (window as Any).__k11.smash.menu()); await page.locator(id).click(); await expect(page.locator('#smGo')).toBeVisible(); };
/* the line: "You Kinan | Rival Mom | Rival Shad" (red and blue side by side with teams) */
const line = (page: Page) => page.evaluate(() => [...document.querySelectorAll('.place[data-place]')].map((e) => e.querySelector('small')!.textContent + ' ' + e.querySelector('b')!.textContent).join(' | '));
const saved = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('kinan-remaster-v1') || '{}').brawl);
const fighters = (page: Page) => page.evaluate(() => (window as Any).__k11.smash.state().fighters.map((f: Any) => [f.who, f.cpu ? 'cpu' : 'human', f.team].join(' ')));
/* everything in the list that is not whole in the window, or smaller than a thumb */
const bad = (page: Page, sel: string) => page.evaluate((q) => { const v = document.querySelector('.scrv')!.getBoundingClientRect(); return [...document.querySelectorAll(q)].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.left < 0 || r.right > innerWidth || r.top < v.top - 1 || r.bottom > v.bottom + 1 || r.width < 39.5 || r.height < 39.5); }).map((e) => (e.id || e.textContent) + ' ' + JSON.stringify(e.getBoundingClientRect())); }, sel);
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

test('page 1 says the rules on a phone and leads to them; a stage that is locked says its name and how to open it', async ({ page }) => {
  await open(page);
  for (const [width, height] of [[844, 390], [390, 844], [320, 568]]) { const at = `${width}x${height}`; await page.setViewportSize({ width, height }); await pick(page); await page.waitForTimeout(150);
    expect(await bad(page, '.pickbtn,.place,#smSurprise,#smSum,#smMoves'), at).toEqual([]); await expect(page.locator('#smSum')).toHaveText('Medium · Items'); await page.locator('#smSum').click(); await expect(page.locator('h1.title')).toHaveText('The rules'); await page.waitForTimeout(150); expect(await bad(page, '[data-level]'), at).toEqual([]); }
  await page.setViewportSize({ width: 844, height: 390 }); await pick(page); await page.locator('#smSum').click(); await page.locator('[data-level="hard"]').click(); await page.locator('#itemsBtn').click(); await page.locator('[data-speed="fast"]').click(); await expect(page.locator('#smSum')).toHaveText('Hard · No items · Fast');
  const lock = page.locator('.arenabtn[data-arena="4"]'); await expect(lock).toBeDisabled(); await expect(lock.locator('.pn')).toHaveText(/\w{4}/); await expect(lock.locator('.plock')).toContainText(/Beat stage 5/);
  await page.setViewportSize({ width: 1366, height: 768 }); await pick(page); await expect(page.locator('#smSum')).toBeHidden(); await page.waitForTimeout(150); expect(await bad(page, '[data-level],[data-teams],[data-speed],#itemsBtn'), 'there they are on page 1').toEqual([]);
});

test('the cards show speed, power, weight and reach, from the numbers they fight with', async ({ page }) => {
  await open(page); await pick(page); const w = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('.pickbtn')].map((b) => [(b as HTMLElement).dataset.who, [...b.querySelectorAll('.kstat i')].map((i) => i.textContent + ' ' + (i.nextElementSibling!.textContent!.match(/★/g) || []).length)])));
  expect(w.kinan).toEqual(['speed 5', 'power 1', 'weight 1', 'reach 1']); expect(w.dad).toContain('weight 5'); expect(w.chenoa).toContain('reach 5'); expect(w.dad).toContain('power 5');
});

const inFight = (page: Page, o: Any = {}) => page.evaluate((q) => { const k = (window as Any).__k11; k.smash.start({ arena: 0, speed: 'fast', items: false, players: [{ who: 'kinan' }, { who: 'mom', cpu: true }], ...q }); k.step(200, {}); }, o);
test('the pause menu of a fight: Resume, Rematch, Moves and Leave are the big ones; after it Pets and Shop are back', async ({ page }) => {
  await open(page); const big = () => page.evaluate(() => [...document.querySelectorAll('#menuMain .mbig .mitem')].filter((e) => (e as HTMLElement).getBoundingClientRect().width).map((e) => e.textContent!.trim()));
  await page.evaluate(() => (window as Any).__k11.smash.menu());
  for (const [width, height] of [[844, 390], [320, 568], [1180, 820]]) { await page.setViewportSize({ width, height }); await inFight(page); await page.locator('#menuBtn').click(); expect(await big()).toEqual(['Resume', 'Rematch', 'Moves', 'Leave the fight']); await expect(page.locator('#petsBtnP')).toBeHidden(); await expect(page.locator('#shopBtn')).toBeHidden();
    expect(await page.locator('#menuMain').evaluate((e) => e.scrollHeight - e.clientHeight), `${width}x${height}: all on one page`).toBeLessThanOrEqual(1); await page.locator('#menuX').click(); }
  await page.locator('#menuBtn').click(); await page.locator('#mapBtnP').click(); await page.waitForTimeout(400); await page.locator('#mapBtnP').click(); await expect(page.locator('#smCpu')).toBeVisible();
  await page.locator('#menuBtn').click(); expect(await big()).toEqual(['Resume', 'World map', 'Pets', 'Shop']); expect(await page.evaluate(() => [...document.querySelectorAll('#menuMore .mitem')].slice(0, 3).map((e) => e.id))).toEqual(['restartBtn', 's2QuitBtn', 'movesBtn']); await expect(page.locator('#restartBtn')).toBeHidden(); expect(await page.locator('#restartBtn').getAttribute('class')).not.toMatch(/\bbig\b/);
});

test('the Moves page: the specials, and every attack by the name it has in the fight; whole on every screen', async ({ page }) => {
  await open(page); await inFight(page); await page.locator('#menuBtn').click(); await page.locator('#movesBtn').click(); const rows = page.locator('.mvlist li:visible');
  for (const [width, height] of [[844, 390], [390, 844], [320, 568], [1180, 820], [1366, 768]]) { await page.setViewportSize({ width, height });
    for (const [tab, n] of [['sp', 4], ['at', 6]] as [string, number][]) { await page.locator(`#mvTabs [data-mt="${tab}"]`).click(); await expect(rows).toHaveCount(n);
      expect(await page.evaluate(() => { const m = document.querySelector('#menuMoves')!, t = document.querySelector('#movesTry')!.getBoundingClientRect(), last = [...m.querySelectorAll('.mvlist li')].map((e) => e.getBoundingClientRect().bottom).reduce((a, b) => Math.max(a, b)); return [m.scrollHeight - m.clientHeight <= 1, !t.height || last <= t.top + 1]; }), `${width}x${height} ${tab}: no scrolling, and nothing under the button`).toEqual([true, true]); } }
  /* he does them, and the word over his fist is the word of the page */
  const words = (await rows.allTextContents()).join(' ').toUpperCase(); await page.locator('#movesBack').click(); await page.locator('#resumeBtn').click();
  const said = await page.evaluate(() => { const k = (window as Any).__k11, out: string[] = [], put = (o: Any) => { k.smash.tweak(0, { x: 300, vx: 0, vy: 0, face: 1, dmg: 0, stun: 0, inv: 0, ...o }); k.smash.tweak(1, { x: 316, y: k.smash.state().fighters[0].y, vx: 0, vy: 0, dmg: 0, stun: 0, inv: 0 }); };
    for (const o of [{ up: true }, { down: true }, {}]) { put({}); k.smash.setInput(0, { up: false, down: false, left: false, right: false, atk: false, ...o, atkBuf: 6 }); k.step(2, {}); out.push(k.smash.state().fighters[0].move); k.step(60, {}); } return out; });
  expect(said).toEqual(['utilt', 'dtilt', 'jab']); for (const w of ['UPPER', 'TRIP', 'JAB', 'SMASH!', 'DASH', 'SPIN', 'KICK', 'FLIP', 'SPIKE']) expect(words).toContain(w);
});

test('at the start everybody stands in the order of the bars, and looks at the others', async ({ page }) => {
  await open(page); const all = ['kinan', 'mom', 'shad', 'dad', 'chenoa'];
  for (const arena of [0, 3, 12]) for (const n of [2, 3, 4, 5]) { const f = await page.evaluate(([a, w]) => { const k = (window as Any).__k11; k.smash.start({ arena: a, players: (w as string[]).map((who, i) => ({ who, cpu: i > 0 })) }); return k.smash.state().fighters.map((q: Any, i: number) => [q.x, k.smash.faces()[i]]); }, [arena, all.slice(0, n)] as Any);
    const x = f.map((q: Any) => q[0]); expect(x, `${arena} ${n}`).toEqual([...x].sort((a, b) => a - b)); expect(f[0][1]).toBe(1); expect(f[n - 1][1]).toBe(-1); expect(Math.abs((x[0] + x[n - 1]) - (x[1] + x[n - 2])), 'the same way apart').toBeLessThan(2); }
});
