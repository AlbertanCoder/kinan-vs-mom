import { expect, test, type Page } from '@playwright/test';

/* Effects: Auto, Low, Medium and High (2026-12-24). They change how it looks, never how it plays; Auto keeps watching; a phone that
   is too old for the game is told so instead of getting a game that ignores his fingers. */
const URL0 = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html`, BASE = URL0 + '?devtools=1';
const KEY = 'kinan-remaster-v1';
const SAVE = { unlocked: 1, beaten: [], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, wallet: 0, totalCandles: 0, beltSeen: 0, bonus3dMoved: true, bah12: true, pets: { ids: [] } };
type Fx = { state: () => { pick: string; lv: string; cap: number; up: boolean; hi: { on: boolean } | null }; judge: (l: number[][], idle: number) => string; idle: (ms: number) => void; feed: (dt: number, work: number, n: number) => void; between: () => void; set: (p: string) => Promise<unknown>; frame: (n: number) => number };
type Win = Window & { __k11: { fx: Fx; freeze: (b: boolean) => void; step: (n: number, h: object) => void; playLevel: (id: string) => void; storyStop: () => void; where: () => { x: number; y: number }; foes: () => { x: number; y: number }[] }; KinanLevels: { ready: boolean } };
let errors: string[] = [];
test.setTimeout(120_000);
test.beforeEach(() => { errors = []; });
test.afterEach(() => { expect(errors).toEqual([]); });
const ready = (page: Page) => page.waitForFunction(() => { const w = window as unknown as Win; return !!w.__k11 && w.KinanLevels?.ready; });
async function open(page: Page) {
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(([k, a]) => { if (!localStorage.getItem('seeded')) { localStorage.setItem('seeded', '1'); localStorage.setItem(k, a); } }, [KEY, JSON.stringify(SAVE)]);
  await page.goto(BASE); await ready(page);
}
const fx = (page: Page) => page.evaluate(() => (window as unknown as Win).__k11.fx.state());

test('Auto: Low Power Mode is not slow, a slow stretch steps down at once, an easy one steps up only between levels', async ({ page }) => {
  await open(page);
  const seen = await page.evaluate(() => {
    const f = (window as unknown as Win).__k11.fx, many = (dt: number, w: number) => Array.from({ length: 120 }, () => [dt, w]);
    return { saver: f.judge(many(33.3, 4), 33), saverUnknown: f.judge(many(33.3, 4), 0), slowPhone: f.judge(many(33.3, 4), 16.7), busy: f.judge(many(16.7, 15), 16.7), slow: f.judge(many(45, 20), 16.7), easy: f.judge(many(16.7, 2), 16.7), easy120: f.judge(many(8.3, 2), 8.3) };
  });
  expect(seen).toEqual({ saver: 'fine', saverUnknown: 'fine', slowPhone: 'slow', busy: 'slow', slow: 'slow', easy: 'easy', easy120: 'easy' });
  const feed = (dt: number, work: number, n: number) => page.evaluate(([a, b, c]) => (window as unknown as Win).__k11.fx.feed(a, b, c), [dt, work, n]);
  await page.evaluate(() => (window as unknown as Win).__k11.fx.idle(16.7));
  expect((await fx(page)).lv).toBe('medium');
  await feed(16.7, 2, 1000);
  expect(await fx(page)).toMatchObject({ lv: 'medium', up: true });
  await page.evaluate(() => (window as unknown as Win).__k11.playLevel('1-1'));
  await expect.poll(async () => (await fx(page)).hi?.on).toBe(true);
  expect((await fx(page)).lv).toBe('high');
  /* too much for this one: down, and it does not try again */
  await feed(45, 20, 134);   /* two stretches of three seconds */
  expect(await fx(page)).toMatchObject({ lv: 'medium', cap: 2 });
  await feed(16.7, 2, 2000); await page.evaluate(() => (window as unknown as Win).__k11.fx.between());
  expect((await fx(page)).lv).toBe('medium');
  await page.reload(); await ready(page);
  expect(await fx(page)).toMatchObject({ pick: 'auto', lv: 'medium', cap: 2 });
});

test('his own choice stays, on this device, whatever Auto would say', async ({ page }) => {
  await open(page);
  for (const [pick, word] of [['high', 'High'], ['medium', 'Medium'], ['low', 'Low'], ['auto', 'Auto']]) {
    await page.evaluate(() => (document.querySelector('#fxBtn') as HTMLElement).click());
    expect((await fx(page)).pick).toBe(pick);
    await expect(page.locator('#fxBtn')).toContainText(word);
    await page.evaluate(() => (window as unknown as Win).__k11.fx.feed(45, 20, 480));
    if (pick !== 'auto') expect((await fx(page)).lv).toBe(pick);
    if (pick === 'low') { await page.reload(); await ready(page); expect(await fx(page)).toMatchObject({ pick: 'low', lv: 'low' }); }
  }
});

test('Low, Medium and High: three different pictures, exactly the same game', async ({ page }) => {
  await open(page);
  for (const id of ['1-2', '9-2', '13-6', 'xmas-1']) {
    const run = (m: string) => page.evaluate(async ([lv, how]) => {
      const k = (window as unknown as Win).__k11; await k.fx.set(how); Math.random = () => 0.37; let T = 1e6; Date.now = () => 1.7e12 + T; performance.now = () => T;
      k.freeze(false); k.freeze(true); k.fx.frame(5040); k.playLevel(lv); k.fx.frame(5040); k.storyStop();
      const t: string[] = [];
      for (let i = 0; i < 60; i++) { T += 167; k.step(10, { tapJump: i % 5 === 0, right: i % 9 !== 8, jump: i % 5 < 2, left: false, down: i % 31 === 30 }); const w = k.where(); t.push(w.x.toFixed(2) + ',' + w.y.toFixed(2) + ' ' + k.foes().map((f) => Math.round(f.x) + ':' + Math.round(f.y)).join()); }
      return t;
    }, [id, m]);
    await run('medium');   /* (the first time in a level some things are said that are not said again) */
    const medium = await run('medium');
    expect(await run('low'), id).toEqual(medium);
    expect(await run('high'), id).toEqual(medium);
  }
  expect((await fx(page)).hi?.on).toBe(true);
  await expect(page.locator('.fxover')).toBeVisible();
  await page.evaluate(() => (window as unknown as Win).__k11.fx.set('low'));
  await expect(page.locator('.fxover')).toBeHidden();
});

/* 2026-12-25: with the new look of Worlds 1 to 15 High was asked for and saved, but nothing of it was drawn: it looked like Medium */
for (const look of [1, 0]) test(`High shows its light in ${look ? 'the new look' : 'the original look'}, and Medium takes it away again`, async ({ page }) => {
  await page.addInitScript((v) => localStorage.setItem('kinan-look', String(v)), look);
  await open(page);
  const lit = () => page.evaluate(() => { const c = document.querySelector('.fxover') as HTMLCanvasElement | null; if (!c || c.hidden || !c.width) return 0; const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let q = 3; q < d.length; q += 160) if (d[q] > 0) n++; return n / (d.length / 160); });
  for (const id of ['1-1', '3-2', '8-2', '13-1']) {
    await page.evaluate(async (lv) => { const k = (window as unknown as Win).__k11; await k.fx.set('high'); k.playLevel(lv); k.storyStop(); }, id);
    if (look) await page.waitForFunction(() => !!(window as unknown as { KV_LOOK?: unknown }).KV_LOOK);
    await expect.poll(async () => (await fx(page)).hi?.on, { message: id }).toBe(true);
    await expect.poll(lit, { message: id + ': light on the picture' }).toBeGreaterThan(0.05);
    await page.evaluate(() => (window as unknown as Win).__k11.fx.set('medium'));
    await expect.poll(lit, { message: id + ': Medium' }).toBe(0);
  }
});

test('a phone with no pointer events (an iPhone 6) gets a friendly message at once', async ({ browser }) => {
  const c = await browser.newContext({ viewport: { width: 375, height: 667 }, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 12_5_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/12.1.2 Mobile/15E148 Safari/604.1' });
  const page = await c.newPage();
  await page.addInitScript(() => { delete (window as unknown as { PointerEvent?: unknown }).PointerEvent; });
  await page.goto(URL0);
  await expect(page.locator('#oldBrowserPanel')).toBeVisible();
  await expect(page.locator('#oldBrowserPanel')).toContainText('iPhone 6s or newer');
  await c.close();
});
