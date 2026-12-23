import { expect, test, type Page } from '@playwright/test';

/* The toys of Christmas World 4 (index.html "TOYS OF CHRISTMAS WORLD 4"): one to a level, each worked here with a real key or a real thumb. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Pad = { x: number; y: number; w: number; off: boolean };
type Toy = { k: string; x: number; y: number; w: number; c: number; r: number; pads: Pad[]; knobs: { x: number; id: string | number; bump: number }[]; o: { w: number }; a: number; b: number; run: number; at: number; on: boolean; ph: string; h: number; v: number; q: string[];
  who: { x: number; w: number }[]; doors: { c: number; o: number; shut: boolean }[]; birds: { o: number; hours: number[] }[]; sets: { fuse: number; stars: { live: boolean }[] }[] };
type Kinan = { x: number; y: number; w: number; h: number; vx: number; vy: number; hp: number; inv: number; face: number; onGround: boolean; rideM: Pad | null };
type W = Window & { __k11: { playLevel: (id: string) => void; storyStop: () => void; tough: (t: string) => void; teleport: (x: number) => void; step: (n: number, h?: object) => void; petWorld: () => { P: Kinan; L: { tw: { t4: Toy[] }; w: number; grid: number[] } } }; KinanLevels: { ready: boolean } };
test.setTimeout(90_000);
function watch(page: Page) { const e: string[] = []; page.on('pageerror', (x) => e.push(x.message)); return e; }
/* into the level, and onto the near bank of its n-th toy, `dx` pixels from the toy's edge */
async function enter(page: Page, id: string, n: number, dx?: number) {
  await page.goto(URL);
  await page.waitForFunction(() => !!(window as unknown as W).__k11 && (window as unknown as W).KinanLevels?.ready);
  await page.evaluate(async ([id, n, dx]) => {
    const k = (window as unknown as W).__k11; k.tough('medium'); k.playLevel(id as string); await new Promise((s) => setTimeout(s, 200)); k.storyStop();
    const t = k.petWorld().L.tw.t4[n as number]; k.teleport(dx != null ? t.x + (dx as number) : t.knobs[0].x + 10); k.step(30, {}); k.storyStop();
  }, [id, n, dx] as (string | number | undefined)[]);
}
const isTouch = (name: string) => /touch|phone|mobile|tablet/.test(name);
/* one real press: the key, or a thumb that rests on the button for a moment (a plain tap is shorter than any thumb) */
async function hold(page: Page, touch: boolean, what: 'jump' | 'left' | 'right', ms: number) {
  if (!touch) { await page.keyboard.press({ jump: 'Space', left: 'ArrowLeft', right: 'ArrowRight' }[what], { delay: ms }); return; }
  const b = (await page.locator(what === 'jump' ? '#pad .win[data-k="jump"]' : '#pad .fzone').first().boundingBox())!, c = await page.context().newCDPSession(page), x = b.x + b.width / 2, y = b.y + b.height / 2;
  await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  if (what !== 'jump') await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + (what === 'left' ? -50 : 50), y }] });   /* (the walking thumb lands anywhere on the left and slides) */
  await page.waitForTimeout(ms);
  await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await c.detach();
}
const until = (page: Page, n: number, js: string) => page.waitForFunction(([n, js]) => new Function('t', 'return ' + js)((window as unknown as W).__k11.petWorld().L.tw.t4[n as number]), [n, js], { timeout: 25_000 });
/* stand right under the k-th block and bonk it with a real jump (once: the block hops when it is hit); then wait until the toy is where it should be */
async function bonk(page: Page, touch: boolean, n: number, k: number, done: string) {
  let hit = false;
  for (let i = 0; i < 5 && !hit; i++) {
    await page.evaluate(([n, k]) => { const { P, L } = (window as unknown as W).__k11.petWorld(), t = L.tw.t4[n], b = t.knobs[k]; P.x = b.x + 16 - P.w / 2; P.vx = 0; P.inv = 200; (window as unknown as W).__k11.storyStop(); }, [n, k]);
    await page.waitForFunction(() => (window as unknown as W).__k11.petWorld().P.onGround); const wait = page.waitForFunction(([n, k]) => (window as unknown as W).__k11.petWorld().L.tw.t4[n].knobs[k].bump > 0, [n, k], { timeout: 4000, polling: 15 }).then(() => true, () => false);
    await hold(page, touch, 'jump', 260); hit = await wait;
  }
  expect(hit, 'the block was bonked').toBe(true); await until(page, n, done);
}
const toy = <T>(page: Page, n: number, js: string) => page.evaluate(([n, js]) => new Function('t', 'P', 'k', 'return ' + js)((window as unknown as W).__k11.petWorld().L.tw.t4[n as number], (window as unknown as W).__k11.petWorld().P, (window as unknown as W).__k11), [n, js]) as Promise<T>;

test('11:59: nothing falls until he bonks the clock; then one second goes by, and it stands still again', async ({ page }, info) => {
  const errors = watch(page), touch = isTouch(info.project.name); await enter(page, 'xmas-19', 0);
  const y0 = await toy<number>(page, 0, 't.pads[0].y'); await page.waitForTimeout(400); expect(await toy<number>(page, 0, 't.pads[0].y')).toBe(y0);
  await bonk(page, touch, 0, 0, 't.b === 1 && t.a === 0'); await page.waitForTimeout(80);   /* (the last frame of the tick is still being drawn) */
  const y1 = await toy<number>(page, 0, 't.pads[0].y'); expect(y1).toBeGreaterThan(y0 + 20);
  await page.waitForTimeout(500); expect(await toy<number>(page, 0, 't.pads[0].y')).toBe(y1); expect(errors).toEqual([]);
});

test('the clock shop: at 3 the door opens, at 6 it shuts and the cuckoos come out', async ({ page }, info) => {
  const errors = watch(page), touch = isTouch(info.project.name); await enter(page, 'xmas-20', 0);
  expect(await toy<boolean>(page, 0, 't.doors[0].shut')).toBe(true);
  await bonk(page, touch, 0, 0, 't.h === 1 && !t.doors[0].shut'); expect(await toy<boolean>(page, 0, 't.pads.every((p) => p.off)')).toBe(true);
  await bonk(page, touch, 0, 0, 't.h === 2 && t.doors[0].shut && t.birds.every((b) => b.o === 1)'); expect(await toy<boolean>(page, 0, 't.pads.some((p) => p.off)')).toBe(false); expect(errors).toEqual([]);
});

test('the crane: two levers put the girder over the pit, and he walks across it', async ({ page }, info) => {
  const errors = watch(page), touch = isTouch(info.project.name); await enter(page, 'xmas-21', 0);
  await bonk(page, touch, 0, 0, 't.at === 1 && t.ph === "idle"'); await bonk(page, touch, 0, 1, '!t.on && t.pads[0].y === t.y');
  const r = await page.evaluate(() => { const k = (window as unknown as W).__k11, { P, L } = k.petWorld(), t = L.tw.t4[0], hp = P.hp; for (let i = 0; i < 400 && P.x < t.x + 23.5 * 16; i++) { P.inv = 0; k.step(1, { right: true }); } return { over: P.x >= t.x + 23.5 * 16, dry: P.hp === hp }; });
  expect(r).toEqual({ over: true, dry: true }); expect(errors).toEqual([]);
});

test('the museum: the skeleton comes while he looks away, and stops the moment he turns round', async ({ page }, info) => {
  const errors = watch(page), touch = isTouch(info.project.name); await enter(page, 'xmas-22', 0, 220);
  const turn = async (d: 'left' | 'right') => { await hold(page, touch, d, 70); await page.waitForFunction((f) => (window as unknown as W).__k11.petWorld().P.face === f, d === 'left' ? -1 : 1); };
  await turn('right'); const x0 = await toy<number>(page, 0, 't.who[0].x'); await page.waitForFunction((x) => (window as unknown as W).__k11.petWorld().L.tw.t4[0].who[0].x > x + 12, x0);
  await turn('left'); await page.waitForTimeout(120); const x1 = await toy<number>(page, 0, 't.who[0].x'); await page.waitForTimeout(500); expect(await toy<number>(page, 0, 't.who[0].x')).toBe(x1); expect(errors).toEqual([]);
});

test('the clock tower: the key runs the lift, and a second bonk stops it right there', async ({ page }, info) => {
  const errors = watch(page), touch = isTouch(info.project.name); await enter(page, 'xmas-23', 0);
  const y0 = await toy<number>(page, 0, 't.pads[0].y'); await bonk(page, touch, 0, 0, 't.run > 0'); await page.waitForFunction((y) => (window as unknown as W).__k11.petWorld().L.tw.t4[0].pads[0].y < y - 16, y0);
  await bonk(page, touch, 0, 0, 't.run === 0'); const y1 = await toy<number>(page, 0, 't.pads[0].y'); await page.waitForTimeout(500); expect(await toy<number>(page, 0, 't.pads[0].y')).toBe(y1); expect(errors).toEqual([]);
});

test('midnight: a lit battery leaves stars to stand on, and after a while they go out', async ({ page }, info) => {
  const errors = watch(page), touch = isTouch(info.project.name); await enter(page, 'xmas-24', 0);
  expect(await toy<boolean>(page, 0, 't.pads.every((p) => p.off)')).toBe(true); await bonk(page, touch, 0, 0, 't.sets[0].stars.every((s) => s.live)');
  const r = await page.evaluate(() => { const k = (window as unknown as W).__k11, { P, L } = k.petWorld(), t = L.tw.t4[0], m = t.pads[0]; P.x = m.x + m.w / 2 - P.w / 2; P.y = m.y - P.h - 12; P.vx = P.vy = 0; P.onGround = false; k.step(20, {}); const stood = P.rideM === m; k.step(700, {}); return { stood, dark: t.pads.every((p) => p.off) }; });
  expect(r).toEqual({ stood: true, dark: true }); expect(errors).toEqual([]);
});
