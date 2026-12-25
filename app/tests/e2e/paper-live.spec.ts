/* Family Kart and Family Brawl in the paper look on the live game (build 98): whole games at every size, a kept save, LITE, an open page that is updated */
import { expect, test, type Page } from '@playwright/test';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = any;
const KEY = 'kinan-remaster-v1', WHO = ['kinan', 'mom', 'dad', 'shad', 'chenoa'];
let errors: string[] = [];
test.beforeEach(() => { errors = []; }); test.afterEach(() => { expect(errors).toEqual([]); });
const SAVE = { unlocked: 12, beaten: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], stars: { 1: 3, 2: 2 }, bestScore: { 1: 4200 }, totalCandles: 77, hat: 'party', introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1, '2-3': 1 }, bTour: 1, lite: false };
const run = (page: Page, f: (k: Any, a: Any) => Any, a: Any = null): Promise<Any> => page.evaluate(([s, q]) => (0, eval)('(' + s + ')')((window as Any).__k11, q), [f.toString(), a] as Any);
async function open(page: Page, more: Any = {}, paper = '1') {
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(([k, a, o]) => { if (localStorage.getItem('seeded')) return; localStorage.setItem('seeded', '1'); localStorage.setItem(k, a); if (o) localStorage.setItem('kinan-paper-test', '1'); }, [KEY, JSON.stringify({ ...SAVE, ...more }), paper] as string[]);
  await page.goto(`http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; });
}
const seen = (page: Page) => page.evaluate(() => { const c = document.querySelector('.papercv') as HTMLElement | null; return !!c && c.style.display !== 'none'; });
const files = async (page: Page) => { await run(page, (k) => k.kart.menu()); try { await page.waitForFunction(() => !!(window as Any).__k11.kart.paper(), null, { timeout: 30000 }); return true; } catch { return false; } };

for (const [name, width, height] of [['phone sideways', 844, 390], ['phone upright', 390, 844], ['tablet', 1080, 810], ['laptop', 1366, 768]] as const) {
  test('a whole race and a whole brawl: ' + name, async ({ page }) => {
    test.setTimeout(300000); await page.setViewportSize({ width, height }); await open(page); const has = await files(page);
    await run(page, (k, w: Any) => { k.kart.start({ track: 0, players: w.map((who: string, i: number) => ({ who, cpu: i > 0 })), level: 'medium' }); k.step(260, {}); k.kart.autopilot(true); }, WHO); await page.waitForTimeout(600);
    if (has) expect(await run(page, (k) => k.kart.paper())).toMatchObject({ on: true, why: '' }); expect(await seen(page)).toBe(has);
    expect(await run(page, (k) => { let n = 0; for (; n < 400 && k.kart.state() && k.kart.state().state !== 'over' && !k.kart.state().karts[0].done; n++) k.step(60, {}); return !k.kart.state() || k.kart.state().karts[0].done; }), 'three laps').toBe(true);
    await run(page, (k) => { for (let n = 0; n < 7 && k.kart.state(); n++) k.step(60, {}); k.kart.autopilot(false); k.smash.menu(); }); await page.waitForTimeout(300); expect(await seen(page), 'gone in the menu').toBe(false);
    for (const arena of [0, 11]) {
      await run(page, (k, a: Any) => { k.smash.start({ players: a.w.map((who: string, i: number) => ({ who, cpu: i > 0 })), arena: a.arena, level: 'medium' }); k.step(200, {}); }, { arena, w: WHO }); await page.waitForTimeout(400); expect(await seen(page)).toBe(has);
      expect(await run(page, (k) => { let n = 0; for (; n < 900 && k.smash.state() && k.smash.state().state !== 'over'; n++) k.step(60, {}); return !k.smash.state() || k.smash.state().winner >= 0; }), 'somebody wins').toBe(true);
    }
    await run(page, (k) => { for (let n = 0; n < 5 && k.smash.state(); n++) k.step(60, {}); k.kart.menu(); }); await page.waitForTimeout(300); expect(await seen(page)).toBe(false);
    const s = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), KEY); expect(s).toMatchObject({ unlocked: 12, beaten: SAVE.beaten, hat: 'party', totalCandles: 77 }); expect(!!s.lite, 'the rest of the game keeps FULL').toBe(false);
  });
}

test('every track and every stage opens in paper', async ({ page }) => {
  test.setTimeout(240000); await open(page); test.skip(!(await files(page)), 'no 3D in this browser');
  for (let i = 0; i < 6; i++) { await run(page, (k, a: Any) => { k.kart.start({ track: a.i, players: a.w.map((who: string, n: number) => ({ who, cpu: n > 0 })), level: 'medium' }); k.step(300, {}); }, { i, w: WHO }); await page.waitForTimeout(200); const p = await run(page, (k) => k.kart.paper()); expect([i, p.on, p.why]).toEqual([i, true, '']); expect(await seen(page)).toBe(true); }
  for (let i = 0; i < 15; i++) { await run(page, (k, a: Any) => { k.smash.start({ arena: a.i, players: a.w.map((who: string, n: number) => ({ who, cpu: n > 0 })), level: 'medium' }); k.step(200, {}); }, { i, w: WHO }); await page.waitForTimeout(150); const p = await run(page, (k) => k.kart.paper()); expect([i, p.on, p.why]).toEqual([i, true, '']); }
});

test('LITE keeps the look of before and fetches nothing; a slow device goes back to it in these two games only', async ({ page }) => {
  await open(page, { lite: true, liteChosen: true }); await run(page, (k, w: Any) => { k.kart.menu(); k.kart.start({ track: 0, players: w.map((who: string, i: number) => ({ who, cpu: i > 0 })), level: 'medium' }); k.step(260, {}); }, WHO);
  await page.waitForTimeout(800); expect(await run(page, (k) => k.kart.paper())).toBeNull(); expect(await page.evaluate(() => !!(window as Any).KV_PAPER)).toBe(false);
  await page.evaluate(([k]) => { const s = JSON.parse(localStorage.getItem(k)!); s.lite = false; s.liteChosen = false; localStorage.removeItem("kinan-fx"); localStorage.setItem(k, JSON.stringify(s)); }, [KEY]); await page.reload(); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; }); if (!(await files(page))) return;
  await run(page, (k, w: Any) => { k.kart.start({ track: 0, players: w.map((who: string, i: number) => ({ who, cpu: i > 0 })), level: 'medium' }); k.step(300, {}); }, WHO); await page.waitForTimeout(300); expect(await seen(page)).toBe(true);
  expect(await run(page, (k) => { let n = 9; for (let i = 0; i < 4 && n; i++) n = k.kart.paperPace(45, 6000); return n; })).toBe(0); await expect.poll(() => seen(page), { timeout: 8000 }).toBe(false); expect(await run(page, (k) => k.kart.state().state)).toBe('race');
  expect(await page.evaluate((k) => !!JSON.parse(localStorage.getItem(k)!).lite, KEY)).toBe(false);
});

test('the 3D picture is taken away in the middle of a race: it goes on in the look of before', async ({ page }) => {
  await open(page); test.skip(!(await files(page)), 'no 3D in this browser'); await run(page, (k, w: Any) => { k.kart.start({ track: 3, players: w.map((who: string, i: number) => ({ who, cpu: i > 0 })), level: 'medium' }); k.step(300, {}); }, WHO); await page.waitForTimeout(300); expect(await seen(page)).toBe(true);
  await page.evaluate(() => { (document.querySelector('.papercv') as HTMLCanvasElement).getContext('webgl2')!.getExtension('WEBGL_lose_context')!.loseContext(); }); await expect.poll(() => seen(page), { timeout: 8000 }).toBe(false);
  expect(await run(page, (k) => { k.step(60, {}); return k.kart.state().state; })).toBe('race');
});
