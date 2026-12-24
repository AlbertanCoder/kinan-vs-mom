import { expect, test, type Page } from '@playwright/test';

/* 2026-12-24, Shad after playing the Christmas levels: "The controls aren't really what I expected... it didn't feel as organic or as easy
   to navigate or play as the original... jumping on top of a block to get a Santa hat felt harder than it should have been."
   Christmas has to move, jump and look like Worlds 1 to 3: the same buttons in the same places, the same run and jump, a calm picture,
   a step up for a jump that is a hair short, prizes that come down to him, no throw off a block, no talk that takes the controls. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Hold = { left?: boolean; right?: boolean; jump?: boolean; tapJump?: boolean };
type Dev = { playLevel: (id: string) => void; godMode: (on: boolean) => void; clearFoes: () => void; storyStop: () => void; place: (x: number, y: number) => void; step: (n: number, h: Hold) => void;   /* (what is held stays held: O lets go) */
  tileAt: (c: number, r: number) => number; prizes: () => { x: number; y: number; kind?: string }[];
  petWorld: () => { P: { x: number; y: number; w: number; h: number; vx: number; vy: number; onGround: boolean; hat?: unknown; power?: string }; L: { w: number; up?: number; gifts: Record<string, string> }; camX: number; camY: number } };
type Win = Window & { __k11: Dev; KinanLevels: { ready: boolean; list: () => { id: string; areas?: unknown[] }[] } };
test.setTimeout(90_000);
async function open(page: Page) {
  await page.addInitScript(() => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify({ unlocked: 60, beaten: [], introSeen: true, portraitOk: true, difficulty: 'medium' })); });
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
}
const start = (page: Page, id: string) => page.evaluate((id) => { const k = (window as unknown as Win).__k11; k.playLevel(id); k.godMode(true); k.clearFoes(); k.storyStop(); }, id);

test('the buttons are the ones of the original, in the same places', async ({ page }, info) => {
  test.skip(!/touch|phone|mobile|tablet/.test(info.project.name), 'touch buttons');
  await open(page);
  const pad = () => page.evaluate(() => [...document.querySelectorAll<HTMLElement>('#pad .win')].map((e) => { const r = e.getBoundingClientRect(); return { k: e.dataset.k || e.id, x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), o: getComputedStyle(e).opacity }; }).filter((q) => q.w > 0 && ['left', 'right', 'jump'].includes(q.k)));
  await start(page, '1-1'); await page.waitForTimeout(400); const first = await pad(); expect(first.map((q) => q.k).sort()).toEqual(['jump', 'left', 'right']);
  for (const id of ['xmas-1', 'xmas-14', 'xmas-25']) { await start(page, id); await page.waitForTimeout(400); expect(await pad(), id).toEqual(first); }
});

test('he runs as fast and jumps as high as in 1-1, and the picture stays as calm', async ({ page }) => {
  await open(page); const out: Record<string, { run: number; jump: number; turns: number }> = {};
  for (const [id, c, r] of [['1-1', 14, 12], ['xmas-1', 8, 12]] as const) {
    out[id] = await page.evaluate(([id, c, r]) => {
      const k = (window as unknown as Win).__k11, O = { left: false, right: false, jump: false }; k.playLevel(id); k.godMode(true); k.clearFoes(); k.storyStop(); k.place(c * 16 + 3, r * 16 - 16); k.step(20, O); const x0 = k.petWorld().P.x; k.step(40, { right: true }); const run = k.petWorld().P.x - x0;
      k.step(30, O); k.place(c * 16 + 3, r * 16 - 16); k.step(20, O); const y0 = k.petWorld().P.y; let top = y0; k.step(1, { jump: true, tapJump: true }); for (let i = 0; i < 40; i++) { k.step(1, { jump: true }); top = Math.min(top, k.petWorld().P.y); } k.step(30, O);
      let turns = 0, was = 0, cam = k.petWorld().camY; for (let j = 0; j < 6; j++) { k.step(1, { jump: true, tapJump: true }); for (let i = 0; i < 60; i++) { k.step(1, { ...O, jump: i < 18 }); const d = k.petWorld().camY - cam; cam += d; if (Math.abs(d) > 0.2 && Math.sign(d) !== was) { turns++; was = Math.sign(d); } } }
      return { run: Math.round(run), jump: Math.round(y0 - top), turns };
    }, [id, c, r] as const);
  }
  expect(out['1-1'].run).toBeGreaterThan(90); expect(out['1-1'].jump).toBeGreaterThan(60);
  expect(out['xmas-1'].run).toBe(out['1-1'].run); expect(out['xmas-1'].jump).toBe(out['1-1'].jump); expect(out['xmas-1'].turns, 'the picture up and down in six jumps on one spot').toBeLessThanOrEqual(1);
});

test('the toque: two easy jumps, and it comes down beside him', async ({ page }) => {
  await open(page); await start(page, 'xmas-1');
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, O = { left: false, right: false, jump: false }, W = k.petWorld(), L = W.L, up = (L.up || 0), g = Object.entries(L.gifts).find(([, v]) => v === 'toque')!, c = +g[0] % L.w, row = Math.floor(+g[0] / L.w) - up;
    let shelf = row + 1; while (k.tileAt(c, shelf) !== 7) shelf++; let floor = shelf + 1; while (!(k.tileAt(c, floor) >= 1 && k.tileAt(c, floor) <= 6)) floor++;
    k.place(c * 16 + 3, floor * 16 - 16); k.step(20, O); const jump = (hold: number) => { k.step(1, { jump: true, tapJump: true }); k.step(hold, { jump: true }); k.step(50, O); };
    jump(14); const on = Math.round(k.petWorld().P.y + 16) === shelf * 16; jump(14); const hit = k.tileAt(c, row) === 4; k.step(150, O); const P = k.petWorld().P; return { on, hit, near: k.prizes().filter((q) => Math.abs(q.x + 6 - P.x - 5) < 24 && Math.abs(q.y - P.y) < 12).length, rows: [floor - shelf, shelf - row] };
  });
  expect(r.on, 'one short jump up through the shelf').toBe(true); expect(r.hit, 'one jump under the box').toBe(true); expect(r.rows[0]).toBeLessThanOrEqual(3); expect(r.rows[1]).toBeLessThanOrEqual(4);
  expect(r.near, 'the toque lies right beside him: one step').toBe(1);
});

test('a jump a hair short steps up on the block, and a second JUMP beside a block never throws him back', async ({ page }) => {
  await open(page); await start(page, 'xmas-1');
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, O = { left: false, right: false, jump: false }, L = k.petWorld().L, solid = (c: number, r: number) => k.tileAt(c, r) >= 1 && k.tileAt(c, r) <= 6; let at: number[] | null = null;
    for (let c = 20; c < L.w - 20 && !at; c++) for (let q = 4; q < 11 && !at; q++) if (solid(c, q) && !solid(c, q - 1) && !solid(c, q - 2) && !solid(c, q - 3) && [1, 2, 3].every((d) => !solid(c - d, q) && !solid(c - d, q - 1) && !solid(c - d, q - 2)) && solid(c - 1, q + 2) && !solid(c - 1, q + 1)) at = [c, q];
    const [c, q] = at!; const y = q * 16 - 16 + 5;   /* his feet 5 px under the top of the block, beside it, falling slowly */
    k.place(c * 16 - 10, y); k.petWorld().P.vy = 0.5; k.petWorld().P.onGround = false; k.step(6, { right: true }); const up = Math.round(k.petWorld().P.y + 16) <= q * 16 && k.petWorld().P.x + 5 > c * 16 - 6;
    k.place(c * 16 - 12, (q + 2) * 16 - 16); k.step(10, O); k.step(1, { right: true, jump: true, tapJump: true }); let min = 9; for (let i = 0; i < 40; i++) { k.step(1, { right: true, jump: i < 4 || (i > 12 && i < 16), tapJump: i === 12 }); min = Math.min(min, k.petWorld().P.vx); }
    return { up, min };
  });
  expect(r.up, 'he stands on it').toBe(true); expect(r.min, 'never pushed to the left while he holds right').toBeGreaterThanOrEqual(-0.01);
});
