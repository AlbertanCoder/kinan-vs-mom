import { test, expect, type Browser, type Page } from '@playwright/test';
/* The front door of the World Builder (builder/home.js, 2026-12-29). Shad: "What if you wanted to just make a family brawl? How do you do that? Or your own racing
   game? It doesn't feel like you can." So: from the opening screen a race or a brawl of his own is a few taps away, on every screen, and everything has its name. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`, KEY = 'kinan-remaster-v1';
const SAVE = { unlocked: 60, beaten: [1, 2, 3], introSeen: true, portraitOk: true, tough: 'medium', levelsBeaten: { '1-1': 1 }, bTour: 1 };
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
test.setTimeout(150_000);
const SIZES = [[667, 375], [568, 320], [844, 390], [375, 667], [390, 844], [820, 1180], [1366, 768]] as const;
async function open(browser: Browser, w: number, h: number, save: object = {}) {
  const touch = w < 1100, cx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch, serviceWorkers: 'block' }), page = await cx.newPage(), errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(([k, s]) => { if (!localStorage.getItem('seeded')) { localStorage.setItem('seeded', '1'); localStorage.setItem(k, s); } }, [KEY, JSON.stringify({ ...SAVE, ...save })] as const);
  await page.goto(BASE + (touch ? '&touch=1' : '')); await page.waitForFunction(() => !!(window as Any).__k11 && (window as Any).KinanLevels?.ready); return { page, errors, done: () => cx.close() };
}
const saved = (page: Page): Promise<Any> => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), KEY);
/* what is wrong with the buttons of the page: not whole, too small for a finger, words cut off */
const wrong = (page: Page, q: string) => page.evaluate((s) => [...document.querySelectorAll<HTMLElement>(s)].filter((n) => n.getClientRects().length).flatMap((n) => {
  const r = n.getBoundingClientRect(), v = n.closest('.scrv')?.getBoundingClientRect(), t = n.textContent!.trim().slice(0, 20) || n.id, bad: string[] = [];
  if (r.left < 0 || r.right > innerWidth + 1 || v && (r.top < v.top - 2 || r.bottom > v.bottom + 2)) bad.push(t + ' is not whole on the page'); if (r.height < 38 || r.width < 38) bad.push(`${t} ${Math.round(r.width)}x${Math.round(r.height)}`);
  for (const b of n.querySelectorAll<HTMLElement>('b,small,span')) if (b.getClientRects().length && !b.closest('.bhcard') && b.scrollWidth > b.clientWidth + 1 && getComputedStyle(b).display !== 'inline') bad.push(t + ': words cut off'); return bad;
}), q);

test('the front door: a level, a race and a brawl on one page, on every screen, also when he has made things', async ({ browser }) => {
  for (const [w, h] of SIZES) {
    const { page, errors, done } = await open(browser, w, h); await page.locator('#titleBuild').click(); await page.locator('#buildGo').click(); await expect(page.locator('.bhpick .gtile')).toHaveText([/A level/, /A race/, /A brawl/]); await page.waitForTimeout(300);
    expect(await wrong(page, '.bhome button'), `${w}x${h} empty`).toEqual([]);
    for (const k of ['race', 'brawl']) { await page.locator(`[data-folder=${k}]`).click(); await page.waitForTimeout(150); expect(await wrong(page, '.bstart button'), `${w}x${h} ${k}`).toEqual([]); await page.locator('[data-ready="0"]').click(); await expect(page.locator('#kpName')).toBeVisible(); await page.locator('#kpBack').click(); expect(await wrong(page, '.bstart button'), `${w}x${h} ${k}, one made`).toEqual([]); await expect(page.locator('.bcard')).toHaveCount(1); await page.locator('#bBack').click(); }
    await page.locator('[data-folder=work]').click(); await page.waitForTimeout(150); expect(await wrong(page, '.bstart button'), `${w}x${h} level`).toEqual([]); await page.locator('[data-new]').click(); await page.locator('#bDone').click(); await expect(page.locator('.bcard')).toHaveCount(1); await page.locator('#bBack').click(); await page.waitForTimeout(200);
    expect(await wrong(page, '.bhome button'), `${w}x${h} full`).toEqual([]); expect(await page.locator('.bhcard:visible').count()).toBeGreaterThanOrEqual(2); expect(errors).toEqual([]); await done();
  }
});

test('from the opening screen to a race of his own: five taps; and a brawl of his own', async ({ browser }) => {
  const { page, errors, done } = await open(browser, 844, 390);
  for (const q of ['#titleBuild', '#buildGo', '[data-folder=race]', '[data-ready="1"]', '#kpGo']) await page.locator(q).click(); await page.waitForFunction(() => !!(window as Any).__k11.kart.state(), null, { timeout: 30_000 });
  expect((await saved(page)).myTracks).toHaveLength(1); await page.evaluate(() => (window as Any).__k11.builder.home());
  for (const q of ['[data-folder=brawl]', '[data-ready="1"]', '#kpGo']) await page.locator(q).click(); await page.waitForFunction(() => !!document.querySelector('.stage.smashmode'), null, { timeout: 30_000 });
  expect((await saved(page)).myArenas[0].t.length).toBeGreaterThan(10); expect(errors).toEqual([]); await done();
});

test('every ready-made race can be driven to the end by the computer, and every ready-made brawl is a whole stage', async ({ browser }) => {
  const { page, errors, done } = await open(browser, 1280, 720); await page.locator('#titleBuild').click(); await page.locator('#buildGo').click();
  for (const i of [0, 1, 2]) { await page.locator('[data-folder=race]').click(); await page.locator(`[data-ready="${i}"]`).click(); const t = (await saved(page)).myTracks[i]; expect(t.pts.length).toBeGreaterThan(8); expect(await page.evaluate((q) => { const p = (window as Any).__k11.builder.party(); return p.faults(q.pts, p.wide(q)); }, t)).toBe(''); await page.locator('#kpGo').click(); await page.waitForFunction(() => !!(window as Any).__k11.kart.state());
    const laps = await page.evaluate(() => { const k = (window as Any).__k11; k.kart.autopilot(true); for (let n = 0; n < 240 && k.kart.state().karts.some((q: Any) => q.lap < 2 && !q.done); n++) k.step(30, {}); k.kart.autopilot(false); return k.kart.state().karts.map((q: Any) => q.lap); }); expect(laps.every((q: number) => q >= 2), `${t.name}: ${laps}`).toBe(true); await page.evaluate(() => (window as Any).__k11.builder.home()); }
  expect(new Set((await saved(page)).myTracks.map((t: Any) => t.name)).size).toBe(3);
  for (const i of [0, 1, 2]) { await page.locator('[data-folder=brawl]').click(); await page.locator(`[data-ready="${i}"]`).click(); await page.evaluate(() => (window as Any).__k11.builder.home()); }
  expect((await saved(page)).myArenas.map((a: Any) => a.name)).toEqual(['Three shelves', 'Bouncy castle', 'Tiny island']); expect(errors).toEqual([]); await done();
});

test('"Keep building": the last thing first, one tap opens it; Back goes the way he came; a stage from the story, chosen from its picture', async ({ browser }) => {
  const { page, errors, done } = await open(browser, 1366, 768); await page.locator('#titleBuild').click(); await page.locator('#buildGo').click(); await page.locator('[data-folder=race]').click(); await page.locator('[data-ready="0"]').click(); await page.locator('#kpBack').click(); await page.locator('#bBack').click();
  await page.locator('[data-folder=work]').click(); await page.locator('#bCopyOpen').click(); await page.locator('#bBack').click(); await expect(page.locator('[data-new]')).toBeVisible(); await page.locator('#bCopyOpen').click(); await page.locator('[data-copy="1"]').click(); await expect(page.locator('#btools')).toBeVisible(); await page.locator('#bDone').click(); await page.locator('#bBack').click();
  await expect(page.locator('.bhcard b')).toHaveText([/Living Room/, 'Speedy loop']); await page.locator('.bhcard').nth(1).click(); await expect(page.locator('#kpName')).toHaveValue('Speedy loop'); await page.locator('#kpBack').click(); await expect(page.locator('#screen h1.title')).toHaveText('Make a race');
  await page.locator('#bBack').click(); await page.locator('#bBack').click(); await expect(page.locator('.hline')).toHaveText(/2 so far/); expect(errors).toEqual([]); await done();
});

test('every tool and every button of the level maker has its name; the rare tools are one step deeper and still there', async ({ browser }) => {
  for (const [w, h] of [[667, 375], [375, 667], [1366, 768]] as const) {
    const { page, errors, done } = await open(browser, w, h); await page.evaluate(() => (window as Any).__k11.builder.make('short')); await page.waitForTimeout(200);
    expect(await page.locator('.btool:visible b').allTextContents()).toEqual(['Ground', 'Bricks', 'Gift', 'Shelf', 'Bouncy', 'Candle', 'Enemy', 'Start', 'Finish', 'Eraser', 'More']); expect(await page.locator('.bpicb b').allTextContents()).toEqual(['Undo', 'Redo', 'Zoom out', 'Zoom in', 'Look', 'Options', 'Play here', 'Done']);
    expect(await wrong(page, '.btool,.bbot .bopt'), `${w}x${h}`).toEqual([]);
    for (const id of ['fill', 'copy', 'move']) { await page.locator('#bMore').click(); await page.locator(`[data-basic=${id}]`).click(); expect(await page.evaluate(() => (window as Any).__k11.builder.state().tool)).toBe(id); await expect(page.locator('#bMore')).toHaveClass(/on/); }
    await page.locator('#bOpts').click(); for (const id of ['#bSize', '#bSafe', '#bMode', '#bWeigh']) await expect(page.locator(id)).toBeVisible(); await page.locator('#bSafe').click(); await expect(page.locator('#bSafe')).toHaveAttribute('aria-pressed', 'true'); await page.keyboard.press('Escape'); expect(errors).toEqual([]); await done();
  }
});
