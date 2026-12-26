import { expect, test, type Page } from '@playwright/test';

/* Family Kart and Family Brawl as a paper world (2026-12-25; fx/paper*.js). It is off under a test browser unless a test asks for it. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
const KEY = 'kinan-remaster-v1', WHO = ['kinan', 'mom', 'dad', 'shad', 'chenoa'];
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
let errors: string[] = [];
test.setTimeout(240_000);
test.beforeEach(() => { errors = []; });
test.afterEach(() => { expect(errors).toEqual([]); });

const run = <R, A>(page: Page, f: (k: Any, a: A) => R | Promise<R>, a?: A): Promise<R> => page.evaluate(([src, arg]) => new Function('k', 'a', `return (${src})(k, a)`)((window as Any).__k11, arg), [f.toString(), a] as [string, A]) as Promise<R>;
const look = (page: Page): Promise<Any> => run(page, (k) => k.kart.paper());
const seen = (page: Page) => page.evaluate(() => { const c = document.querySelector('.papercv') as HTMLElement | null; return !!c && c.style.display !== 'none'; });
async function open(page: Page, pick: string, more: Any = {}, on = true) {
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(([k, a, p, o]) => { if (localStorage.getItem('seeded')) return; localStorage.setItem('seeded', '1'); localStorage.setItem(k, a); localStorage.setItem('kinan-fx', JSON.stringify({ pick: p })); if (o) localStorage.setItem('kinan-paper-test', '1'); },
    [KEY, JSON.stringify({ unlocked: 12, beaten: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, bTour: 1, ...more }), pick, on ? '1' : ''] as string[]);
  await page.goto(BASE); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; });
}
/* the files are here (false: this browser can't draw in 3D, and the old look is right) */
async function files(page: Page, menu: 'kart' | 'smash') {
  await run(page, (k, m: string) => { k[m].menu(); }, menu);
  if (!(await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2')))) return false;
  await page.waitForFunction(() => !!(window as Any).__k11.kart.paper(), undefined, { timeout: 60_000 }); return true;
}
const race = (page: Page, track: number | string) => run(page, (k, a: Any) => { k.kart.start({ track: a.track, players: a.who.map((who: string, i: number) => ({ who, cpu: i > 0 })) }); k.kart.autopilot(true); k.step(300, {}); }, { track, who: WHO });
const fight = (page: Page, arena: number | string) => run(page, (k, a: Any) => { k.smash.start({ players: a.who.map((who: string, i: number) => ({ who, cpu: i > 0 })), arena: a.arena, level: 'normal' }); k.step(200, {}); }, { arena, who: WHO });

test('every track and every stage can be drawn in paper, and the paper goes away with the game', async ({ page }) => {
  await open(page, 'medium'); test.skip(!(await files(page, 'kart')), 'no 3D in this browser');
  for (let i = 0; i < 6; i++) { await race(page, i); await page.waitForTimeout(150); const p = await look(page); expect([i, p.on, p.why, p.tris > 20000]).toEqual([i, true, '', true]); expect(await seen(page)).toBe(true); }
  await run(page, (k) => { k.smash.menu(); }); expect(await seen(page), 'the menu').toBe(false);
  for (let i = 0; i < 15; i++) { await fight(page, i); await page.waitForTimeout(100); const p = await look(page); expect([i, p.on, p.why, p.tris > 4000]).toEqual([i, true, '', true]); }
  expect(await seen(page)).toBe(true); await run(page, (k) => { k.kart.menu(); }); expect(await seen(page)).toBe(false);
});

test('Low has the look of before; picking Low in the middle of a race goes on in the old look', async ({ page }) => {
  await open(page, 'low'); await run(page, (k) => { k.kart.menu(); }); await race(page, 0); await page.waitForTimeout(1200); expect(await look(page)).toBeNull(); expect(await seen(page)).toBe(false);
  expect(await page.evaluate(() => !!(window as Any).KV_PAPER), 'nothing of it is even loaded').toBe(false);
  await run(page, (k) => k.fx.set('medium')); if (!(await files(page, 'kart'))) return; await race(page, 0); await page.waitForTimeout(200); expect(await seen(page)).toBe(true); await run(page, (k) => k.fx.set('low'));
  await expect.poll(() => seen(page), { timeout: 8000 }).toBe(false); expect(await page.evaluate(() => (document.querySelector('.paperhud') as HTMLElement).style.display)).toBe('none'); expect(await run(page, (k) => k.kart.state().state)).toBe('race');
});

test('a lost 3D picture (the phone took it away): the race goes on in the old look', async ({ page }) => {
  await open(page, 'medium'); test.skip(!(await files(page, 'kart')), 'no 3D in this browser'); await race(page, 3); await page.waitForTimeout(200); expect(await seen(page)).toBe(true);
  await page.evaluate(() => { const c = document.querySelector('.papercv') as HTMLCanvasElement; c.getContext('webgl2')!.getExtension('WEBGL_lose_context')!.loseContext(); }); await page.waitForTimeout(400);
  expect(await seen(page)).toBe(false); expect((await look(page)).on).toBe(false); const t = await run(page, (k) => { k.step(60, {}); return k.kart.state().state; }); expect(t).toBe('race');
  /* the game's own picture is painted again, not left empty */
  expect(await page.evaluate(() => { const c = document.querySelector('#cv') as HTMLCanvasElement, d = c.getContext('2d')!.getImageData(c.width >> 1, c.height >> 1, 8, 8).data; return d[3]; })).toBe(255);
});

test('the picture goes closer on a rising stage and on a tall screen; the camera of the rules (it says where the bottom is) does not', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await open(page, 'medium'); test.skip(!(await files(page, 'kart')), 'no 3D in this browser');
  const see = () => run(page, (k) => { const s = k.smash.state(), f = s.fighters[0]; return { eye: k.smash.eye(), z: s.cam.z, gone: f.ko > 0 || f.out }; });
  for (const a of [11, 13]) { await fight(page, a); await run(page, (k) => { k.smash.tweak(0, { inv: 9999 }); }); await page.waitForTimeout(500); const s = await see(); expect(s.gone).toBe(false); expect([a, s.eye.z > 1.3]).toEqual([a, true]); expect(s.z, 'the rules: never closer than 1 here (a heavy hit punches it in by 0.05 for a moment)').toBeLessThan(1.1); }
  await fight(page, 0); await page.waitForTimeout(400); expect((await see()).eye.z).toBeGreaterThan(1.3);
  await run(page, (k) => k.fx.set('low')); await page.waitForTimeout(300); expect((await see()).eye.z, 'the simple look comes just as close').toBeGreaterThan(1.3);
});

test('his own stage and his own track, with everything chosen, are the same in both looks', async ({ page }) => {
  const pts = Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 6.283; return [Math.round(768 + Math.cos(a) * 560), Math.round(768 + Math.sin(a) * 470)]; });
  const myTracks = [{ id: 'tone', name: 'Dino Beach', theme: 'playground', w: 1, size: 1536, pts, ramp: [0.3], boost: [0.6], ice: [[0.45, 0.05]], mov: ['ball', 2], sky: 4, air: 'rain', wl: 'cake', rc: 7, laps: 1, own: 1, d: Array.from({ length: 22 }, (_, i) => [i, 96 + Math.round(Math.cos(i / 22 * 6.283) * 82), 96 + Math.round(Math.sin(i / 22 * 6.283) * 70), i % 3]) }];
  const myArenas = [{ id: 'aone', name: 'Moon', theme: 0, f: [2, 24], t: [[6, 3, 7], [7, 3, 7]], sky: 3, air: 'bubble', tl: 4, moon: 1, d: Array.from({ length: 16 }, (_, i) => [i + 6, 3 + i, 3, i % 3]) }];
  await open(page, 'high', { myTracks, myArenas }); const has = await files(page, 'kart');
  await race(page, 'tone'); await page.waitForTimeout(300); const s = await run(page, (k) => ({ laps: k.kart.state().laps, state: k.kart.state().state })); expect(s.laps).toBe(1); if (has) expect(await look(page)).toMatchObject({ on: true, why: '' });
  await run(page, (k) => { for (let i = 0; i < 200 && k.kart.state() && !k.kart.state().karts[0].done; i++) k.step(60, {}); }); expect(await run(page, (k) => !k.kart.state() || k.kart.state().karts[0].done), 'one lap, and it is over').toBe(true);
  await run(page, (k) => { k.kart.autopilot(false); k.smash.menu(); }); await fight(page, 'aone'); await page.waitForTimeout(300); if (has) expect(await look(page)).toMatchObject({ on: true, why: '' }); expect((await run(page, (k) => k.smash.state().arena))).toBe('aone');
});

test('a device that is too slow: fewer pixels, then plainer light, then the look of before, only in these two games; remembered', async ({ page }) => {
  await open(page, 'auto'); test.skip(!(await files(page, 'kart')), 'no 3D in this browser'); await race(page, 0); await page.waitForTimeout(200);
  const lv = await run(page, (k) => k.fx.state().lv); test.skip(lv === 'low', 'Auto chose Low here'); expect((await look(page)).res).toBe(1);
  expect(await run(page, (k) => k.kart.paperPace(16.7, 2000)), 'a good one: nothing happens').toBe(2); expect((await look(page)).res).toBe(1);
  await run(page, (k) => k.kart.paperPace(30, 120)); expect((await look(page)).res).toBeLessThan(1); expect((await look(page)).on).toBe(true);
  expect(await run(page, (k) => k.kart.paperPace(30, 3000))).toBe(0); await page.waitForTimeout(200); expect(await seen(page)).toBe(false); expect(await run(page, (k) => k.kart.state().state)).not.toBe('done'); expect(await run(page, (k) => k.fx.state().lv), 'the rest of the game keeps its effects').toBe(lv);
  await page.reload(); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; }); await run(page, (k) => { k.kart.menu(); }); await page.waitForTimeout(600); expect(await look(page)).toBeNull();
});
