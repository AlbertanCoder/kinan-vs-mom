import { expect, test, type Page } from '@playwright/test';

/* The style of his own levels (2026-12-25): the new look of the story (looks/) or the original, chosen in 🎨 Look; and the picture list of places. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
const SAVE = { unlocked: 60, beaten: [], introSeen: true, portraitOk: true, tough: 'medium', xmasOpen: true, bLearn: { tour: 1 } };
type B = { menu: () => void; make: (s: string) => number; edit: (k: number) => void; play: (k: number, o?: object) => void; build: () => { g: string; look: Record<string, unknown>; x: { look: Record<string, unknown> } } | null };
type K11 = { lookNow: () => string | null; builder: B; step: (n: number, i?: object) => void; petWorld: () => { P: { x: number; y: number; hp: number } }; godMode: (on: boolean) => void };
type Win = Window & { __k11: K11; KV_BUILDER?: unknown; KinanLevels?: { ready: boolean } };
test.setTimeout(150_000);
async function open(page: Page): Promise<string[]> {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript((s) => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) if (!localStorage.getItem(k)) localStorage.setItem(k, s); }, JSON.stringify(SAVE));
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready);
  await page.evaluate(() => (window as unknown as Win).__k11.builder.menu()); await page.waitForFunction(() => !!(window as unknown as Win).KV_BUILDER); await page.waitForTimeout(300);
  return errors;
}
const now = (page: Page) => page.evaluate(() => (window as unknown as Win).__k11.lookNow());
const build = (page: Page) => page.evaluate(() => { const b = (window as unknown as Win).__k11.builder.build()!; return { look: b.look, x: b.x.look }; });
const make = (page: Page) => page.evaluate(() => (window as unknown as Win).__k11.builder.make('short'));
const panel = (page: Page) => page.evaluate(() => { const b = [...document.querySelectorAll<HTMLElement>('#btools button')].find((q) => /🎨/.test(q.textContent || '')); b!.click(); });

test('a new level starts in the new look; one tap makes it the original, undo brings it back, and it is kept', async ({ page }) => {
  const errors = await open(page), i = await make(page); await expect.poll(() => now(page)).toBe('mine 1-1+1-1');
  await panel(page); await expect(page.locator('[data-style="new"]')).toHaveAttribute('aria-checked', 'true');
  await page.evaluate(() => document.querySelector<HTMLElement>('[data-style="old"]')!.click()); expect(await now(page)).toBeNull(); expect((await build(page)).look.style).toBeUndefined();
  await page.evaluate(() => document.querySelector<HTMLElement>('[data-style="new"]')!.click()); expect(await now(page)).toBe('mine 1-1+1-1');
  await page.evaluate((k) => { const b = (window as unknown as Win).__k11.builder; b.play(k); }, i); await expect.poll(() => now(page)).toBe('mine 1-1+1-1'); expect(errors).toEqual([]);
});

test('places are chosen from pictures: the ground goes along until he picks another, a story level with its own painting falls back in the original style', async ({ page }) => {
  const errors = await open(page); await make(page); await expect.poll(() => now(page)).toBe('mine 1-1+1-1');
  const pick = async (k: string, v: string) => { await panel(page); await page.evaluate((q) => document.querySelector<HTMLElement>(q)!.click(), '#' + k); await page.evaluate((q) => document.querySelector<HTMLElement>(`[data-place="${q}"]`)!.click(), v); };
  await pick('blBg', '5'); await expect.poll(() => now(page)).toBe('mine 1-5+1-5');
  await pick('blGround', '2'); await expect.poll(() => now(page)).toBe('mine 1-5+1-3');
  await pick('blBg', 'p2-4'); await expect.poll(() => now(page)).toBe('mine 2-4+1-3'); expect((await build(page)).x.bg).toBe('p2-4');
  await page.evaluate(() => document.querySelector<HTMLElement>('[data-style="old"]')!.click()); expect(await now(page)).toBeNull();
  await page.evaluate(() => document.querySelector<HTMLElement>('#blBg')!.click()); expect(await page.locator('[data-place^="p"]').count()).toBe(0); expect(await page.locator('[data-place]').count()).toBeGreaterThan(9);
  expect(errors).toEqual([]);
});

test('it is only paint: the same steps in his level lead to the same place in both styles; an old saved level stays as it was', async ({ page }) => {
  const errors = await open(page), i = await make(page);
  const run = (style: string | null) => page.evaluate(([k, s]) => {
    const K = (window as unknown as Win).__k11; K.builder.edit(k as number); const b = K.builder.build()!; if (s) b.look.style = s; else delete b.look.style; K.builder.play(k as number, {}); K.godMode(true); const out: string[] = [];
    for (let n = 0; n < 400; n++) { K.step(1, { right: true, jump: n % 50 < 22, tapJump: n % 50 === 0 }); if (n % 40 === 0) { const P = K.petWorld().P; out.push(P.x.toFixed(2) + ',' + P.y.toFixed(2)); } } return out;
  }, [i, style] as [number, string | null]);
  expect(await run('new')).toEqual(await run(null)); await run('nonsense'); expect(await now(page)).toBeNull(); expect(errors).toEqual([]);
});

test('a painting that does not arrive, or breaks: the level is there in the original look', async ({ page }) => {
  await page.route(/looks\/w01\.js/, (r) => r.abort()); const errors = await open(page), i = await make(page); await page.waitForTimeout(900); expect(await now(page)).toBeNull();
  await page.evaluate((k) => (window as unknown as Win).__k11.builder.play(k), i); await page.waitForTimeout(400); expect(await now(page)).toBeNull(); await expect(page.locator('#stage')).toBeVisible(); expect(errors).toEqual([]);
});

test('every place in the picture list has a painting', async ({ page }) => {
  await open(page); const src = await page.evaluate(async () => [await (await fetch('index.html')).text(), await (await fetch('builder/builder.js')).text()]);
  const mine = /const MINE_LOOKS = \{(.*?)\};/.exec(src[0])![1], more = /const MORE_PLACES = \{(.*?)\};/.exec(src[0])![1], pics = /const PLACE_PICS = '([^']+)'/.exec(src[1])![1].split(' ');
  const ids = [...mine.matchAll(/'([^']+)'/g)].map((m) => m[1]).concat([...more.matchAll(/'p([^']+)':/g)].map((m) => m[1])); expect(ids.length).toBeGreaterThan(180); expect(new Set(pics).size).toBe(pics.length);
  const bad = await page.evaluate(async (list) => {
    const add = (f: string) => new Promise<void>((ok, no) => { const s = document.createElement('script'); s.src = f; s.onload = () => ok(); s.onerror = no; document.head.appendChild(s); });
    const out: string[] = []; await add('looks/scenery.js'); await add('looks/kit.js'); for (let w = 1; w <= 15; w++) await add('looks/w' + String(w).padStart(2, '0') + '.js').catch(() => out.push(w + '-'));
    const W = window as unknown as { KV_LOOK: (b: object) => { K: object }; KV_LOOKS: Record<string, (k: object) => Record<string, unknown>> }, K = W.KV_LOOK({ solid: () => false, tileAt: () => 0, isSlope: () => false }).K, all: Record<string, unknown> = {}; for (const w in W.KV_LOOKS) Object.assign(all, W.KV_LOOKS[w](K)); return { out, bad: list.filter((q) => !all[q] && !out.some((w) => q.startsWith(w))) };
  }, ids); expect(bad.bad).toEqual([]);
  /* World 12 is not in the game for now: none of its places is offered (300 to 310 have no level theme). Every other world is here */
  expect(bad.out.filter((w) => w !== '12-')).toEqual([]); if (bad.out.length) { await open(page); expect(await page.evaluate(() => { const k = (window as unknown as { __k11: { builder: { make: (s: string) => void } } }).__k11; k.builder.make('short'); (document.querySelector('#bLook') as HTMLElement).click(); [...document.querySelectorAll<HTMLElement>('button')].find((b) => /Place/.test(b.textContent || '') && b.offsetParent)!.click(); const h = [...document.querySelectorAll('h4')].map((q) => q.textContent); return [h.includes('World 1'), h.includes('World 12')]; })).toEqual([true, false]); }
  for (const m of mine.matchAll(/(\d+):/g)) expect(pics).toContain(m[1]);
});

test('building in the new look is quick and never shows an old block: the kept pieces of ground equal freshly painted ones after many taps', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('kinan-fx', 'low')); const errors = await open(page); await make(page); await expect.poll(() => now(page)).toBe('mine 1-1+1-1');
  const box = (await page.locator('#stage canvas').first().boundingBox())!; let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, tools = ['ground', 'brick', 'plat', 'erase', 'ice', 'hill'];
  for (let k = 0; k < 24; k++) {
    await page.evaluate((t) => (window as unknown as { __k11: { builder: { tool: (q: string) => void } } }).__k11.builder.tool(t), tools[k % 6]);
    await page.mouse.click(box.x + box.width * (0.2 + rnd() * 0.4), box.y + box.height * (0.4 + rnd() * 0.3));
  }
  const bad = await page.evaluate(() => {
    const K = (window as unknown as { __k11: { drawOnce: () => void; chunksClear: () => void } }).__k11, c = document.querySelector<HTMLCanvasElement>('#stage canvas')!, x = c.getContext('2d')!;
    const pic = () => { K.drawOnce(); return x.getImageData(0, 0, c.width, c.height).data; }, a = pic(); K.chunksClear(); const b = pic(); let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 24) n++; return n;
  });
  expect(bad).toBeLessThan(60); expect(errors).toEqual([]);   /* one stale block would be 256 */
});
