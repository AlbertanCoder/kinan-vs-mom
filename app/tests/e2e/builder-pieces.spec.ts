import { expect, test, type Page } from '@playwright/test';

/* The big editor, step 1 (2026-12-24): the pieces of the story's worlds in the Builder, their lessons, the locks, his levels from
   before, and the Builder with no internet. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
const KEY = 'kinan-remaster-v1';
const SAVE = { unlocked: 1, beaten: [], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, beltSeen: 0, bTour: 1, bonus3dMoved: true, bah12: true };
/* a level saved by the Builder of before, kept word for word */
const OLD = { name: 'My level 1', theme: 0, w: 60, h: 15, g: '~0ic.16o', candles: [[8, 9], [9, 9]], foes: [[20, 10, 'sock'], [30, 10, 'lego']], gifts: {}, start: [2, 10], goal: [56, 10], folder: 'work', look: { bg: 0, ground: 0, song: 'stage', time: 'own' }, id: 'bold1', checkpoint: [25, 10] };
type Piece = [string, number, number, number, number, number?, number?];
type Build = typeof OLD & { e?: number; x?: { c: number[][]; t: Piece[]; mv: Record<string, boolean> }; boss?: number | null };
type Lesson = { mark: number[] | null; drag: number[] | null; paint: boolean };
type State = { cam: number; camY: number; zoom: number; tour: number | null; undo: number; tool: string };
type Dev = {
  builder: { make: (s: string) => number; edit: (k: number) => void; play: (k: number, o?: object) => void; tool: (t: string) => void; state: () => State; view: (x: number, y: number) => void; lessons: () => string[]; lesson: () => Lesson[]; cell: (x: number, y: number) => number; menu: () => void };
  step: (n: number, h: object) => void; freeze: (on: boolean) => void; where: () => { x: number; y: number; onGround: boolean }; tough: () => unknown;
};
type Win = Window & { __k11: Dev; KinanLevels: { ready: boolean }; KV_BUILDER?: unknown; KV_TRY?: number };
let errors: string[] = [];
test.setTimeout(120_000);
test.beforeEach(() => { errors = []; });
test.afterEach(() => { expect(errors).toEqual([]); });

const ready = (page: Page) => page.waitForFunction(() => { const w = window as unknown as Win; return !!w.__k11 && w.KinanLevels?.ready && !!w.KV_BUILDER; });
async function open(page: Page, save: object = SAVE) {
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(([k, a]) => { if (!localStorage.getItem('seeded')) { localStorage.setItem('seeded', '1'); localStorage.setItem(k, a); localStorage.setItem(k + '-backup', a); } }, [KEY, JSON.stringify(save)]);
  await page.goto(BASE); await ready(page);
}
const press = (page: Page, q: string) => page.evaluate((s) => (document.querySelector(s) as HTMLElement).click(), q);
const builds = (page: Page): Promise<Build[]> => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).builds, KEY);
const state = (page: Page): Promise<State> => page.evaluate(() => (window as unknown as Win).__k11.builder.state());
const tool = (page: Page, id: string) => page.evaluate((t) => (window as unknown as Win).__k11.builder.tool(t), id);
const allOpen = (page: Page) => page.evaluate(() => { (window as unknown as Win).KV_TRY = 1; });
/* the middle of a square, on the screen */
const at = (page: Page, x: number, y: number) => page.evaluate(([tx, ty]) => {
  const s = (window as unknown as Win).__k11.builder.state(), r = document.querySelector('.stage canvas')!.getBoundingClientRect();
  return [r.left + ((tx + 0.5) * 16 - s.cam) * s.zoom / 432 * r.width, r.top + ((ty + 0.5) * 16 - s.camY) * s.zoom / 432 * r.width];
}, [x, y]);
async function drag(page: Page, x0: number, y0: number, x1: number, y1: number) {
  const a = await at(page, x0, y0), b = await at(page, x1, y1);
  await page.mouse.move(a[0], a[1]); await page.mouse.down(); if (x0 !== x1 || y0 !== y1) await page.mouse.move(b[0], b[1], { steps: 5 }); await page.mouse.up();
}

test('every piece: made with a finger, saved, still there after closing the game, and it plays', async ({ page }) => {
  await open(page); await allOpen(page);
  await page.evaluate(() => (window as unknown as Win).__k11.builder.make('long'));
  const put = async (id: string, cam: number, ...d: number[]) => { await tool(page, id); await page.evaluate((c) => (window as unknown as Win).__k11.builder.view(c * 16, 0), cam); await drag(page, d[0], d[1], d[2] ?? d[0], d[3] ?? d[1]); };
  await put('hill', 4, 8, 10, 13, 8); await put('ladder', 4, 20, 10, 20, 6); await put('vine', 4, 22, 10, 22, 6);
  await put('rope', 20, 30, 5, 30, 9); await put('bars', 20, 33, 6, 39, 6); await put('ring', 20, 42, 6);
  await put('mover', 40, 46, 8, 54, 8); await put('belt', 40, 56, 11, 47, 11); await put('draft', 40, 58, 10, 60, 4);
  await put('water', 60, 66, 10, 70, 8); await put('lava', 60, 73, 11, 75, 11); await put('skate', 60, 77, 10, 82, 10);
  await put('pipe', 80, 86, 10); await put('pipe', 80, 92, 10); await put('door', 80, 96, 10); await put('door', 80, 100, 10); await put('flag', 80, 104, 10);
  await put('ice', 40, 47, 13, 52, 13); await put('crate', 80, 88, 8); await put('crack', 80, 89, 8); await put('board', 80, 90, 8); await put('iceblock', 80, 91, 8);
  await press(page, '#bDone');
  const b = (await builds(page))[0];
  expect(b.e).toBe(2);
  const kinds = b.x!.t.map((t) => t[0]);
  for (const k of ['ladder', 'vine', 'rope', 'bars', 'ring', 'mover', 'belt', 'draft', 'water', 'lava', 'skate', 'flag']) expect(kinds.filter((q) => q === k), k).toHaveLength(1);
  const pipes = b.x!.t.filter((t) => t[0] === 'pipe'), doors = b.x!.t.filter((t) => t[0] === 'door');
  expect(pipes.map((p) => p.slice(1))).toEqual([[86, 9, 2, 2, 92, 9], [92, 9, 2, 2, 86, 9]]);
  expect(doors.map((p) => p.slice(1))).toEqual([[96, 9, 1, 2, 100, 11], [100, 9, 1, 2, 96, 11]]);
  expect(b.x!.t.find((t) => t[0] === 'belt')![5], 'dragged to the left: it runs to the left').toBe(-1);
  const codes = new Set(b.x!.c.map((q) => q[3])); for (const c of [10, 20, 21, 22, 23, 24]) expect(codes.has(c), `code ${c}`).toBe(true);
  /* the game closed and opened: word for word the same */
  await page.reload(); await ready(page); await allOpen(page);
  await page.evaluate(() => (window as unknown as Win).__k11.builder.edit(0)); await press(page, '#bDone');
  expect((await builds(page))[0].x).toEqual(b.x);
  /* zoomed out it is drawn too, and it plays from the start to well past the middle */
  await page.evaluate(() => (window as unknown as Win).__k11.builder.edit(0)); await press(page, '#bZoom'); await press(page, '#bZoom'); await page.waitForTimeout(300); await page.evaluate(() => (window as unknown as Win).__k11.freeze(true)); await press(page, '#bPlay');
  const x = await page.evaluate(() => { const k = (window as unknown as Win).__k11, a = k.where().x; for (let i = 0; i < 40; i++) k.step(10, { right: true, tapJump: i % 4 === 0, jump: i % 4 < 2 }); return [a, k.where().x]; });
  expect(x[1]).toBeGreaterThan(x[0] + 100);
});

test('undo, redo, the sponge and two fingers', async ({ page }) => {
  await open(page); await allOpen(page);
  await page.evaluate(() => (window as unknown as Win).__k11.builder.make('short'));
  await page.evaluate(() => (window as unknown as Win).__k11.builder.view(0, 0));
  const things = async () => { await press(page, '#bPlay'); await press(page, '#bBackBtn'); await page.evaluate(() => (window as unknown as Win).__k11.builder.view(0, 0)); return (await builds(page))[0].x!.t.map((t) => t[0]); };
  await tool(page, 'ladder'); await drag(page, 10, 10, 10, 7); await tool(page, 'water'); await drag(page, 14, 10, 18, 8);
  expect((await state(page)).undo).toBe(2);
  await press(page, '#bUndo'); await press(page, '#bUndo'); await press(page, '#bRedo');
  expect(await things()).toEqual(['ladder']);
  await tool(page, 'erase'); await drag(page, 10, 8, 10, 8); expect(await things()).toEqual([]);
  /* two fingers move the picture and never leave a half-made piece behind */
  await tool(page, 'water'); await page.evaluate(() => (window as unknown as Win).__k11.builder.view(160, 0));
  const from = await state(page);
  await page.evaluate(() => {
    const c = document.querySelector('.stage canvas')!, r = c.getBoundingClientRect(), go = (type: string, id: number, x: number, y: number) => c.dispatchEvent(new PointerEvent(type, { pointerId: id, pointerType: 'touch', isPrimary: id === 5, clientX: r.left + x * r.width, clientY: r.top + y * r.height, bubbles: true, buttons: 1 }));
    go('pointerdown', 5, 0.4, 0.6); go('pointermove', 5, 0.45, 0.6); go('pointerdown', 6, 0.7, 0.6);
    for (let k = 1; k <= 5; k++) { go('pointermove', 5, 0.45 + k * 0.03, 0.6); go('pointermove', 6, 0.7 + k * 0.03, 0.6); }
    go('pointerup', 6, 0.85, 0.6); go('pointerup', 5, 0.6, 0.6);
  });
  const to = await state(page); expect(to.cam).toBeLessThan(from.cam - 30); expect(to.undo).toBe(from.undo);
  expect(await things()).toEqual([]);
});

test('every lesson: the marked place is enough to finish it, and his own level waits', async ({ page }) => {
  await open(page); await allOpen(page);
  await page.evaluate(() => (window as unknown as Win).__k11.builder.make('short'));
  const own = (await builds(page))[0], ids = await page.evaluate(() => (window as unknown as Win).__k11.builder.lessons().filter((k) => ['boss', 'robot', 'point', 'place', 'foemaker', 'powmaker', 'paint', 'rules', 'goal', 'story'].indexOf(k) < 0));   /* the boss maker's two: builder-boss.spec.ts */
  expect(ids).toHaveLength(20);
  for (const id of ids) {
    await tool(page, id); await press(page, '#xLesson');
    const steps = await page.evaluate(() => (window as unknown as Win).__k11.builder.lesson());
    for (const s of steps.slice(0, -1)) {
      const m = s.mark!, d = s.drag;
      if (s.paint) for (let y = m[1]; y <= m[3]; y++) await drag(page, m[0], y, m[2], y); else if (d) await drag(page, d[0], d[1], d[2], d[3]); else await drag(page, m[0], m[1], m[0], m[1]);
    }
    expect([id, (await state(page)).tour]).toEqual([id, steps.length - 1]);
    await press(page, '#bPlay'); await press(page, '#bBackBtn'); await press(page, '#bDone');   /* 💾 in a lesson: back to his own level */
    expect((await state(page)).tool).toBe(id);
  }
  expect(await builds(page)).toEqual([own]);
});

test('a lesson won: the ladder', async ({ page }) => {
  await open(page); await allOpen(page);
  await page.evaluate(() => (window as unknown as Win).__k11.builder.make('short'));
  await tool(page, 'ladder'); await press(page, '#xLesson'); await drag(page, 19, 10, 19, 4); await page.evaluate(() => (window as unknown as Win).__k11.freeze(true)); await press(page, '#bPlay');
  await page.evaluate(() => {
    const k = (window as unknown as Win).__k11;
    for (let i = 0; i < 1500 && !document.querySelector('#lsBack'); i++) { const w = k.where(), on = w.x > 18.6 * 16 && w.x < 20 * 16 && w.y > 3.1 * 16; k.step(1, { right: !on, up: on }); }
    k.freeze(false);
  });
  await expect(page.locator('#lsBack')).toBeAttached({ timeout: 15_000 });
  await press(page, '#lsKeep'); expect((await builds(page)).map((b) => b.name)).toEqual(['My level 1', 'Ladder level']);
});

test('the locks: closed until he has met it in the story, with a hint; nothing of before is closed', async ({ page }) => {
  await open(page, { ...SAVE, levelsBeaten: { '1-1': 1 } });
  await page.evaluate(() => (window as unknown as Win).__k11.builder.make('short'));
  await expect(page.locator('.btool[data-tool]')).toHaveCount(10);
  await press(page, '#bMore'); await expect(page.locator('[data-basic]'), 'fill, copy and scroll: one step deeper').toHaveCount(3);
  await expect(page.locator('[data-piece=board]'), 'kick boards are in 1-1').not.toHaveClass(/locked/);
  /* 2026-12-27, the Inspector: "many pieces are locked, water only after 13-1". What every level needs is open from the start, the rest opens with the levels he finishes */
  for (const id of ['hill', 'crate', 'ladder', 'water', 'mover', 'door', 'flag', 'ice']) await expect(page.locator(`[data-piece=${id}]`), id).not.toHaveClass(/locked/);
  for (const id of ['belt', 'rope', 'lava', 'skate', 'iceblock']) await expect(page.locator(`[data-piece=${id}]`), id).toHaveClass(/locked/);
  await press(page, '[data-piece=belt]'); await expect(page.locator('#xSay')).toContainText('Finish 2 more levels of the story to open this');
  expect((await state(page)).tool).not.toBe('ladder');
  await press(page, '[data-tab=foes]'); await expect(page.locator('[data-pick=sock]')).toHaveCount(1); await expect(page.locator('[data-shut="foe:kitsune"]')).toHaveCount(1);
});

test('a level from before stays as it was; a copy of it takes the new pieces', async ({ page }) => {
  await open(page, { ...SAVE, builds: [OLD] }); await allOpen(page);
  await page.evaluate(() => (window as unknown as Win).__k11.builder.edit(0));
  await press(page, '#bMore'); await expect(page.locator('#xRenew')).toHaveCount(1); await press(page, '#xNo'); await press(page, '#bDone');
  expect((await builds(page))[0]).toEqual(OLD);
  await page.evaluate(() => (window as unknown as Win).__k11.builder.edit(0)); await press(page, '#bMore'); await press(page, '#xRenew'); await press(page, '#xOk');
  const [a, c] = await builds(page); expect(a).toEqual(OLD); expect(c.e).toBe(2); expect(c.x!.t).toEqual([]); expect(c.checkpoint, 'it comes along as it is').toEqual(OLD.checkpoint); expect(c.foes).toEqual(OLD.foes);
  /* the old jump in the old one and in its copy (2026-12-25: he copied a level and could not get up his own steps any more); a level made new has the new jump */
  await page.evaluate(() => (window as unknown as Win).__k11.builder.make('short'));
  const jump = (k: number) => page.evaluate((n) => { const q = (window as unknown as Win).__k11; q.freeze(true); q.builder.play(n, { safe: true }); q.step(80, { jump: false }); const y0 = q.where().y; let top = y0; for (let i = 0; i < 70; i++) { q.step(1, { tapJump: i === 0, jump: true }); top = Math.min(top, q.where().y); } q.freeze(false); return (y0 - top) / 16; }, k);
  const h = [await jump(0), await jump(1), await jump(2)]; expect(h[0]).toBeGreaterThan(4.8); expect(h[1]).toBe(h[0]); expect(h[2]).toBeGreaterThan(4); expect(h[2]).toBeLessThan(4.7);
});

test.describe('no internet', () => {
  test.use({ serviceWorkers: 'allow' });
  test('the Builder opens and builds with the network gone', async ({ page, context, browserName }) => {
    test.skip(browserName !== 'chromium', 'Playwright only lets a page go offline behind a service worker in Chromium');
    await page.goto(BASE.replace('?devtools=1', '')); await page.evaluate(() => navigator.serviceWorker.ready);
    await page.waitForFunction(async () => { for (const n of await caches.keys()) if (await (await caches.open(n)).match('./builder/builder.js')) return !!navigator.serviceWorker.controller; return false; }, null, { timeout: 60_000 });
    await context.setOffline(true); await page.goto(BASE); await ready(page);
    expect(await page.evaluate(() => fetch('/docs/?x=' + Math.random()).then((r) => r.ok, () => false)), 'really offline').toBe(false);
    await allOpen(page); await page.evaluate(() => (window as unknown as Win).__k11.builder.make('short')); await expect(page.locator('#bMore')).toBeAttached();
    if (await page.locator('#bTourSkip').count()) { await press(page, '#bTourSkip'); await press(page, '#bTourSkip'); /* (it asks once) */ } await press(page, '#bMore'); await press(page, '[data-piece=boss]'); await page.evaluate(() => (window as unknown as Win).__k11.builder.view(256, 0)); await drag(page, 28, 9, 28, 9); await expect(page.locator('#mkShow')).toBeAttached(); await press(page, '#mkOk');   /* the boss maker too */
    await press(page, '#bPlay'); await expect(page.locator('#bBackBtn')).toBeVisible();
    await context.setOffline(false);
  });
});
