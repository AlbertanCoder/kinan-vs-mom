import { expect, test, type Browser, type Page } from '@playwright/test';

/* Family Brawl's rules and flow (2026-12-25, a strict review from outside): the sinking stages forgive, the 3-2-1 can be read, the Supers are worth the same, the computers
   answer only what they have seen, the game's difficulty counts here too, nobody waits once he is out, the up special leads home, soft flashes, Moves and Practice, buttons
   that step aside. Measured inside the page, one step of the fight at a time, Math.random seeded. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
let errors: string[] = [];
test.setTimeout(150_000);
async function ready(page: Page) { await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; }); }
async function open(page: Page, more = '', save: Any = {}) {
  errors = []; page.on('pageerror', (e) => errors.push(e.message));
  const s = JSON.stringify({ unlocked: 60, beaten: Array.from({ length: 60 }, (_, i) => i + 1), introSeen: true, portraitOk: true, toughSet: true, levelsBeaten: { '1-1': 1 }, ...save });
  await page.addInitScript((q) => { if (!localStorage.getItem('kinan-remaster-v1')) localStorage.setItem('kinan-remaster-v1', q);
    let a = 7; (window as Any).__seed = (v: number) => { a = v >>> 0; }; Math.random = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }, s);
  await page.goto(BASE + more); await ready(page);
  await page.evaluate(() => { const w = window as Any, k = w.__k11; w.fight = (o: Any) => { k.smash.start({ speed: 'fast', items: false, level: 'medium', ...o }); for (let i = 0; i < 400 && k.smash.state().state === 'countdown'; i++) k.step(1, {}); };
    w.f = (i: number) => k.smash.state().fighters[i]; w.hold = (o: Any) => k.smash.setInput(0, { left: false, right: false, up: false, down: false, jump: false, atk: false, shield: false, ...o }); });
}
const phone = async (browser: Browser, save: Any = {}) => { const c = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' }), page = await c.newPage(); await open(page, '&touch=1', save); return page; };   /* sideways in his hands, thumbs on the glass */
const goPick = async (page: Page) => { if (!(await page.locator('#titleBrawl').evaluate((c) => c.classList.contains('on')))) await page.locator('#titleBrawl').click(); await page.locator('#smCpu').click(); await expect(page.locator('#smGo')).toBeVisible(); };
const level = (page: Page) => page.evaluate(() => [document.querySelector('[data-level].go')?.getAttribute('data-level'), document.querySelectorAll('.place[data-place]').length - 1, document.querySelector('.pickbtn.on')?.getAttribute('data-who')].join(' '));
test.afterEach(() => { expect(errors).toEqual([]); });

test('on the river, the cake volcano and the mud pit nobody loses a heart by walking off, or by holding back too late', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, out: Any[] = [];
    for (const arena of [12, 13, 14]) for (const dir of [-1, 1]) for (const how of ['nothing', 'back', 'jump']) { w.fight({ arena, players: [{ who: 'kinan' }, { who: 'mom' }] }); const y0 = w.f(0).y; let off = false;
      for (let i = 0; i < 200 && !off; i++) { w.hold(dir > 0 ? { right: true } : { left: true }); k.step(1, {}); off = !w.f(0).onGround && w.f(0).y > y0 + 1; }
      w.hold({}); k.step(8, {}); const ret = dir > 0 ? { left: true } : { right: true }; if (how !== 'nothing') w.hold(ret); if (how === 'jump') w.hold({ ...ret, jump: true, jumpBuf: 8 });
      let safe = false; for (let i = 0; i < 110 && !safe; i++) { k.step(1, {}); safe = w.f(0).onGround; } out.push({ arena, dir, how, off, safe, stocks: w.f(0).stocks }); } return out; });
  for (const q of r) { expect(q.off, JSON.stringify(q)).toBe(true); expect(q.stocks, JSON.stringify(q)).toBe(3); expect(q.safe, JSON.stringify(q)).toBe(true); }
});

test('the 3-2-1: everybody stands there steadily, and the number is big and clear of the names', async ({ page }) => {
  await open(page); await page.evaluate(() => { const w = window as Any; w.__k11.smash.start({ arena: 0, speed: 'fast', players: ['kinan', 'shad', 'chenoa', 'mom', 'dad'].map((who, i) => ({ who, cpu: i > 0 })) }); });
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, cv = document.querySelector('#cv') as HTMLCanvasElement, x = cv.getContext('2d') as CanvasRenderingContext2D, seen: number[] = [];
    k.step(60, {}); k.kart.frameMs(1); const box = k.smash.count ? k.smash.count() : null; for (let i = 0; i < 14; i++) { k.step(1, {}); k.kart.frameMs(1); const st = k.smash.state(), C = st.cam, f = st.fighters[1], px = (cv.width - 432) / 2;
      const X = Math.round((f.x - C.left) * C.z + px), d = x.getImageData(X, Math.round(cv.height * 0.3), 12, Math.round(cv.height * 0.45)).data; let red = 0; for (let j = 0; j < d.length; j += 4) if (d[j] > 200 && d[j + 1] > 110 && d[j + 2] < 90) red++; seen.push(red); } return { box, seen }; });
  expect(Math.min(...r.seen), `Shad's vest, step after step: ${r.seen}`).toBeGreaterThan(Math.max(...r.seen) * 0.7); expect(Math.max(...r.seen)).toBeGreaterThan(5);
  expect(r.box, 'a place of its own for the number').toBeTruthy(); expect(r.box.px).toBeGreaterThanOrEqual(34); expect(r.box.y).toBeLessThanOrEqual(r.box.low);
});

test('every Super is worth about one knockout against three rivals who are hurt', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, W = ['kinan', 'shad', 'chenoa', 'mom', 'dad'], out: Any = {};
    for (const who of W) { let ko = 0; const n = 22; for (let i = 0; i < n; i++) { w.__seed(i * 31 + 5); w.fight({ arena: i % 11, level: 'hard', teams: true, players: [{ who, team: 1 }, ...W.filter((q) => q !== who).slice(0, 3).map((q) => ({ who: q, cpu: true, team: 2 }))] });
      const at = [w.f(0), w.f(1)]; [1, 0].forEach((s, j) => k.smash.tweak(s, { x: at[j].x, y: at[j].y }));   /* among them, not at the end of the row (since 2026-12-25 player 1 starts on the left) */
      for (const s of [1, 2, 3]) k.smash.tweak(s, { dmg: 80 }); k.step(30 + i * 7, {}); const me = w.f(0), near = k.smash.state().fighters.slice(1).filter((f: Any) => f.ko === 0).sort((a: Any, b: Any) => Math.abs(a.x - me.x) - Math.abs(b.x - me.x))[0];
      k.smash.tweak(0, { meter: 100, inv: 400, dmg: 0, face: near && near.x < me.x ? -1 : 1 }); const s0 = k.smash.state().fighters.map((f: Any) => f.stocks); k.smash.setInput(0, { fireBuf: 10 }); k.step(240, {}); k.smash.state().fighters.forEach((f: Any, j: number) => { if (j) ko += s0[j] - f.stocks; }); }
      out[who] = ko / n; } return out; });
  for (const who of Object.keys(r)) { expect(r[who], JSON.stringify(r)).toBeGreaterThan(0.75); expect(r[who], JSON.stringify(r)).toBeLessThan(2); }
});

test('a computer on Hard needs a moment to see a punch, expects the next one, and answers a big hit that missed; Easy lets it pass', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, out: Any = {};
    for (const level of ['easy', 'hard']) { let quick = 99, wary = 0, answered = 0; const n = 24, put = (x1: number, o: Any) => { k.smash.tweak(0, { x: 300, y: 160, vx: 0, onGround: true, dmg: 0, inv: 0, face: 1, ...o }); k.smash.tweak(1, { x: x1, y: 160, vx: 0, onGround: true, dmg: 0, stun: 0 }); };
      for (let i = 0; i < n; i++) { const pl = [{ who: 'kinan' }, { who: 'mom', cpu: true }]; w.__seed(i * 17 + 3); w.fight({ arena: 5, level, players: pl }); put(326, {}); w.hold({ atkBuf: 6 });
        for (let t = 1, t0 = 0; t < 14; t++) { k.step(1, {}); if (w.f(0).move && !t0) t0 = t; if (t0 && w.f(1).guard) { quick = Math.min(quick, t - t0); break; } }   /* the very first punch */
        let up = false; for (let t = 0; t < 120; t++) { if (t % 20 === 0) w.hold({ atkBuf: 6 }); put(328, {}); k.step(1, {}); up = up || w.f(1).guard; } if (up) wary++;   /* and again, and again */
        w.fight({ arena: 5, level, players: pl }); put(345, { face: -1, charge: 40 }); w.hold({ atk: true }); k.step(16, {}); w.hold({}); k.step(46, {}); if (w.f(0).dmg > 0) answered++; }
      out[level] = { quick, wary, answered }; } return out; });
  expect(r.hard.quick, `nobody reads his thumbs: ${JSON.stringify(r)}`).toBeGreaterThan(9); expect(r.hard.wary, JSON.stringify(r)).toBeGreaterThan(11); expect(r.easy.wary, JSON.stringify(r)).toBeLessThan(5); expect(r.hard.answered, JSON.stringify(r)).toBeGreaterThan(r.easy.answered + 5);
});

test('Easy on the title screen is Easy in the brawl and in the race; what he picks there is remembered', async ({ page }) => {
  await open(page, '', { tough: 'easy' }); await goPick(page); expect(await level(page)).toBe('easy 2 kinan');
  await page.locator('.pickbtn[data-who="shad"]').click(); await page.locator('[data-place="2"]').click(); await page.locator('#smOut').click(); await page.reload(); await ready(page); await goPick(page); expect(await level(page)).toBe('easy 1 shad');
  await page.evaluate(() => (document.querySelector('[data-level="hard"]') as HTMLElement).click()); await page.reload(); await ready(page); await goPick(page); expect(await level(page)).toBe('hard 1 shad');
  const s = await page.evaluate(() => JSON.parse(localStorage.getItem('kinan-remaster-v1') || '{}')); expect(s.brawl).toEqual({ p1: 'shad', rivals: ['mom'], level: 'hard' }); expect(s.tough).toBe('easy');
  await page.evaluate(() => (window as Any).__k11.kart.menu()); await page.locator('#kRace').click(); await expect(page.locator('.kartlvl.on')).toHaveAttribute('data-lvl', 'easy');
});

test('once he is out the fight runs faster, the pad makes room for two buttons, and the rest is worked out at once', async ({ browser }) => {
  const page = await phone(browser);
  const out = () => page.evaluate(() => { const w = window as Any, k = w.__k11; w.fight({ arena: 0, players: [{ who: 'kinan' }, { who: 'shad', cpu: true }, { who: 'mom', cpu: true }] }); k.smash.tweak(0, { stocks: 1, x: -900 }); k.step(80, {}); const t = k.smash.state().t; k.step(20, {}); return k.smash.state().t - t; });
  expect(await out(), 'three steps in the time of one (the short stop at a hit is not counted)').toBeGreaterThan(35); await expect(page.locator('#fbSkip')).toBeVisible(); await expect(page.locator('#pad .jump')).toBeHidden(); expect(await page.evaluate(() => (window as Any).__k11.smash.state().state)).toBe('fight');
  await page.locator('#fbSkip').click(); await expect(page.locator('#smAgain')).toBeVisible(); await expect(page.locator('#fightBar')).toBeHidden();
  expect(await page.evaluate(() => [...document.querySelectorAll('body > canvas')].filter((c) => (c as HTMLElement).style.zIndex === '50').length), 'no confetti for a computer').toBe(0);
  await out(); await page.locator('#fbAgain').click(); await expect.poll(() => page.evaluate(() => (window as Any).__k11.smash.state()?.state)).toBe('countdown'); await expect(page.locator('#pad .jump')).toBeVisible(); await page.context().close();
});

test('off the stage the up special leads home even when the thumb slid across the wrong arrow; only who really holds away goes there', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, out = { slide: 0, held: 0, stage: 0, n: 0 };
    for (const who of ['kinan', 'shad', 'chenoa', 'mom', 'dad']) for (const side of [-1, 1]) { out.n++; const home = side > 0 ? 'left' : 'right', away = side > 0 ? 'right' : 'left';
      for (const how of ['slide', 'held', 'stage']) { w.fight({ arena: 5, level: 'easy', players: [{ who }, { who: 'mom' }] }); if (how !== 'stage') k.smash.tweak(0, { x: side > 0 ? 540 : 50, y: 140, vx: 0, vy: 1, onGround: false, held: true, airJumps: 0 });
        w.hold({ [home]: true }); k.step(6, {}); w.hold({ [away]: true }); k.step(how === 'held' ? 13 : 4, {}); w.hold({ [away]: how === 'held', up: true, upT: 16, fireBuf: 10 }); k.step(2, {}); if (Math.sign(w.f(0).vx) === (how === 'slide' ? -side : side)) out[how as 'slide']++; } } return out; });
  expect(r).toEqual({ slide: r.n, held: r.n, stage: r.n, n: r.n });
});

test('five fighters: never more than two soft flashes in a second, and none with less movement', async ({ page }) => {
  await open(page);
  const run = () => page.evaluate(() => { const w = window as Any, k = w.__k11, f = document.querySelector('#flash') as HTMLElement, at: number[] = []; let now = 0, soft = true; const add = f.classList.add.bind(f.classList); f.classList.add = (...c: string[]) => { if (c.includes('on')) { at.push(now); soft = soft && f.classList.contains('soft'); } add(...c); };
    for (let q = 0; q < 4; q++) { w.__seed(q + 40); w.fight({ arena: q, players: ['kinan', 'shad', 'chenoa', 'mom', 'dad'].map((who) => ({ who, cpu: true })) }); for (let i = 0; i < 1500 && k.smash.state().state === 'fight'; i++) { now++; k.step(1, {}); } now += 99; }
    return { n: at.length, most: Math.max(0, ...at.map((t) => at.filter((u) => u >= t && u < t + 60).length)), soft }; });
  const a = await run(); expect(a.n).toBeGreaterThan(5); expect(a.most, JSON.stringify(a)).toBeLessThanOrEqual(2); expect(a.soft).toBe(true);
  await page.emulateMedia({ reducedMotion: 'reduce' }); await page.reload(); await ready(page); await page.evaluate(() => { const w = window as Any, k = w.__k11; w.fight = w.fight || ((o: Any) => { k.smash.start({ speed: 'fast', items: false, level: 'medium', ...o }); k.step(160, {}); }); });
  expect((await run()).n).toBe(0);
});

test('Moves shows every fighter with the buttons of this device; Practice: a rival who stands, no heart is lost', async ({ browser }) => {
  const page = await phone(browser); await goPick(page); await expect(page.locator('#smMoves')).toBeVisible(); await page.locator('#smMoves').click(); await expect(page.locator('#menuMoves')).toBeVisible();
  for (const [who, name] of [['kinan', 'Balloon Lift'], ['dad', 'Vac Truck'], ['chenoa', 'Send It Back']]) { await page.locator(`[data-mv="${who}"]`).click(); await expect(page.locator('#movesBody')).toContainText(name); await expect(page.locator('.mvlist[data-ml="sp"] li:visible')).toHaveCount(4); }
  await expect(page.locator('.mvlist[data-ml="sp"]')).toContainText('▲'); expect(await page.evaluate(() => { const b = document.querySelector('#menuMoves') as HTMLElement; return b.scrollHeight - b.clientHeight; }), 'one page, nothing to scroll').toBeLessThanOrEqual(1);
  await page.locator('#movesTry').click(); await expect(page.locator('#fbLeave')).toBeVisible();
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11; k.step(260, {}); const x = w.f(1).x; k.step(120, {}); const still = Math.abs(w.f(1).x - x); for (const i of [0, 1]) { k.smash.tweak(i, { x: -900 }); k.step(3, {}); } const s = k.smash.state(); return { who: s.fighters[0].who, still, stocks: s.fighters.map((f: Any) => f.stocks), falls: s.fighters.map((f: Any) => f.falls), state: s.state }; });
  expect(r).toEqual({ who: 'chenoa', still: 0, stocks: [3, 3], falls: [1, 1], state: 'fight' });
  await page.evaluate(() => { const w = window as Any; w.__k11.step(60, {}); w.__k11.smash.tweak(1, { dmg: 77 }); }); await page.locator('#fbReset').click(); expect(await page.evaluate(() => (window as Any).f(1).dmg)).toBeLessThan(30);
  await page.locator('#menuBtn').click(); await page.locator('#movesBtn').click(); await expect(page.locator('#menuMoves')).toBeVisible(); await page.locator('#movesBack').click(); await page.locator('#resumeBtn').click(); await page.locator('#fbLeave').click(); await expect(page.locator('#smCpu')).toBeVisible(); await page.context().close();
});

test('the buttons turn faint when he is behind them, and on a sinking stage the simple look comes closer', async ({ browser }) => {
  const page = await phone(browser, { lite: true });
  const at = (x: number, y: number) => page.evaluate(([x, y]) => { const w = window as Any, k = w.__k11; for (let i = 0; i < 24; i++) { k.smash.tweak(0, { x, y, vx: 0, vy: 0 }); k.smash.tweak(1, { x: x + 12, y, vx: 0, vy: 0 }); k.kart.frameMs(1); } return (document.querySelector('#pad') as HTMLElement).className; }, [x, y]);
  await page.evaluate(() => (window as Any).fight({ arena: 0, players: [{ who: 'kinan' }, { who: 'shad' }] }));
  expect(await at(70, 215)).toContain('faintl'); expect(await at(312, 120)).not.toContain('faint');
  const z = await page.evaluate(() => { const w = window as Any, k = w.__k11; w.fight({ arena: 12, players: [{ who: 'kinan' }, { who: 'shad' }] }); for (let i = 0; i < 40; i++) { k.step(1, {}); k.kart.frameMs(1); } return k.smash.eye()?.z || 0; });
  expect(z).toBeGreaterThan(1.2);
  expect(await page.evaluate(() => getComputedStyle(document.querySelector('.pad button.atk') as Element).backgroundColor)).not.toBe('rgb(255, 138, 61)'); await page.context().close();
});
