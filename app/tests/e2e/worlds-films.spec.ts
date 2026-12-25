/* THE 3D FILMS OF WORLDS 1 TO 15 (2026-12-25, film/opening.js and film/belt.js, behind ?cuts=1 and the new look; off by default): Kinan's bedroom, and Sabumnim's
   belts. Whatever happens to them (watched, skipped with the button, a tap or a key, no file, broken off in the middle) the story goes on as with the drawn
   scenes: World 1, stop 1, once per save; the belt is given once, and the map's notice comes after it. */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, test, type Page } from '@playwright/test';

const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4174'}/index.html?devtools=1&cuts=1`, KEY = 'kinan-remaster-v1';
type Cut = { on: boolean; mode: string | null; phase: string | null; film: boolean; beat: string | null; lines: string[]; belt: { rank: number; from: number; catchup: boolean; lines: string[] } | null };
type MapState = { mounted: boolean; busy: boolean; world: number | null; at: number; walking: boolean; crossing: boolean; banner: string | null; notice: string | null };
type K11 = { cut: () => Cut; cutSpeed: (n: number) => void; mapState: () => MapState; progress: () => { introSeen: boolean; beltSeen: number }; playLevel: (id: string) => void; levelInfo: () => { id: string | null } };
type Win = { __k11: K11; KinanLevels?: { ready?: boolean } };
const STORY = (() => { const c: Record<string, unknown> = {}; c.self = c; new Function('self', readFileSync(fileURLToPath(new globalThis.URL('../../../audio/lines/lines.js', import.meta.url)), 'utf8'))(c); return c.KINAN_STORY as { lines: Record<string, [string, string]>; cutscene: string[] }; })();
const W1 = ['1-1', '1-2', '1-3', '1-4', '1-5', '1-fort', '1-6', '1-7', '1-8', '1-secret'];
const cut = (page: Page) => page.evaluate(() => (window as unknown as Win).__k11.cut()), prog = (page: Page) => page.evaluate(() => { const q = (window as unknown as Win).__k11.progress(); return { introSeen: q.introSeen, beltSeen: q.beltSeen }; });
const left = (page: Page) => page.evaluate(() => ({ boxes: document.querySelectorAll('.ko,.cutwait').length, note: localStorage.getItem('kv-film'), held: document.querySelector('#cut')!.classList.contains('film') })), NOTHING = { boxes: 0, note: null, held: false };
function watch(page: Page) { const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message)); return errors; }
async function open(page: Page, save: object | null) {
  await page.addInitScript(([k, d]) => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); if (d) localStorage.setItem(k as string, JSON.stringify(Object.assign({ unlocked: 1, beaten: [], tough: 'medium', toughSet: true }, d))); }, [KEY, save] as [string, object | null]);
  await again(page);
}
async function again(page: Page) { await page.goto(URL); await page.waitForFunction(() => { const w = window as unknown as Win; return !!(w.__k11 && w.KinanLevels?.ready); }); }
async function settle(page: Page) { await page.waitForFunction(() => { const k = (window as unknown as Win).__k11, s = k.mapState(); return s.mounted && !s.walking && !s.crossing && !s.busy && !s.banner && !k.cut().on; }, undefined, { timeout: 90_000 }); return page.evaluate(() => (window as unknown as Win).__k11.mapState()); }
const play = (page: Page) => page.locator('#startBtn').click({ force: true }), film = (page: Page) => page.locator('#cut .ko canvas').first();
test.beforeEach(async ({ page }) => { await page.setViewportSize({ width: 640, height: 360 }); });
test.setTimeout(240_000);

test('the bedroom film: watched to its end, every line of the scene is said once, then the flight over the map, World 1 stop 1, never again', async ({ page }) => {
  const errors = watch(page); await open(page, null); await play(page);
  await expect(film(page)).toBeVisible({ timeout: 60_000 }); expect(await cut(page)).toMatchObject({ on: true, phase: 'room', film: true });
  const b = (await film(page).boundingBox())!; expect(b.width).toBeCloseTo(640, 0); expect(b.height).toBeCloseTo(360, 0);
  await expect.poll(async () => (await cut(page)).phase, { timeout: 150_000, intervals: [300] }).not.toBe('room'); expect(await left(page)).toEqual(NOTHING);
  expect(await settle(page)).toMatchObject({ world: 1, at: 0 }); const said = (await cut(page)).lines; expect(said).toEqual(STORY.cutscene); expect((await prog(page)).introSeen).toBe(true);
  await again(page); await play(page); await settle(page); expect(await film(page).count()).toBe(0); expect(errors).toEqual([]);
});

test('the bedroom film: SKIP, a tap and a key each end it at once, on World 1 stop 1; no level starts', async ({ page }) => {
  const errors = watch(page); await open(page, null);
  for (const how of ['skip', 'tap', 'key']) {
    await page.evaluate((k) => { localStorage.removeItem(k); localStorage.removeItem(k + '-backup'); }, KEY); await again(page); await play(page); await expect(film(page)).toBeVisible({ timeout: 60_000 }); await page.waitForTimeout(700);
    if (how === 'skip') { expect((await page.locator('#cutSkip').boundingBox())!.height).toBeGreaterThanOrEqual(40); await page.locator('#cutSkip').click(); } else if (how === 'tap') await page.mouse.click(200, 200); else await page.keyboard.press('Enter');
    await expect(page.locator('#cut'), how).toBeHidden({ timeout: 5000 }); expect(await left(page), how).toEqual(NOTHING);
    expect(await settle(page), how).toMatchObject({ world: 1, at: 0 }); await page.waitForTimeout(500); expect(await page.evaluate(() => (window as unknown as Win).__k11.levelInfo().id), how).toBeNull(); expect((await prog(page)).introSeen, how).toBe(true);
  }
  expect(errors).toEqual([]);
});

test('no film file, and a film that breaks off in the middle: the drawn bedroom plays on, from the line it had got to', async ({ page }) => {
  const errors = watch(page); await page.route(/film\/opening\.js/, (r) => r.abort()); await open(page, null); await page.evaluate(() => (window as unknown as Win).__k11.cutSpeed(4)); await play(page);
  await expect(page.locator('#cutCv')).toBeVisible({ timeout: 20_000 }); expect(await left(page)).toEqual(NOTHING); expect(await settle(page)).toMatchObject({ world: 1, at: 0 }); expect((await cut(page)).lines).toEqual(STORY.cutscene);
  await page.unroute(/film\/opening\.js/); await page.evaluate((k) => { localStorage.removeItem(k); localStorage.removeItem(k + '-backup'); }, KEY); await again(page); await play(page); await expect(film(page)).toBeVisible({ timeout: 60_000 });
  await expect.poll(async () => (await cut(page)).lines.length, { timeout: 60_000 }).toBeGreaterThanOrEqual(2); await page.evaluate(() => (window as unknown as Win).__k11.cutSpeed(4));
  await page.evaluate(() => document.querySelector<HTMLCanvasElement>('#cut .ko canvas')!.dispatchEvent(new Event('webglcontextlost', { cancelable: true })));   /* a phone takes the 3D away */
  await expect(page.locator('#cutCv')).toBeVisible(); expect(await left(page)).toEqual(NOTHING); expect(await settle(page)).toMatchObject({ world: 1, at: 0 }); expect((await cut(page)).lines).toEqual(STORY.cutscene); expect(errors).toEqual([]);
});

const BEAT = `() => { const k = window.__k11; k.clearFoes(); const a0 = k.arenaInfo(); k.place(a0.cp.x - 6, a0.floorY - 18); k.step(20); let a = k.arenaInfo();
  for (let f = 0; f < 15000 && a.state !== 'open'; f++) a = k.arenaBot(1); for (let n = 0; n < 400 && !k.levelInfo().cleared; n++) k.arenaBot(1); for (let n = 0; n < 1500 && !k.levelInfo().returned; n++) k.step(1, { right: true }); return k.levelInfo(); }`;
test('the yellow belt film after the 1-castle: Glitchy escapes first, his line once, the notice after it, and never twice', async ({ page }) => {
  const errors = watch(page); await open(page, { introSeen: true, levelsBeaten: Object.fromEntries(W1.map((i) => [i, 1])), unlockedLevels: ['1-secret'], wmap: { w: 1, at: 10 } }); await play(page); await settle(page);
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.cutSpeed(3); k.playLevel('1-castle'); }); expect(await page.evaluate(`(${BEAT})()`)).toMatchObject({ cleared: true, returned: true });
  await expect.poll(async () => (await cut(page)).mode, { timeout: 90_000 }).toBe('belt'); await expect(film(page)).toBeVisible({ timeout: 60_000 }); expect((await prog(page)).beltSeen).toBe(1);   /* saved as it starts */
  const beats: string[] = []; for (let i = 0; i < 1500; i++) { const c = await cut(page); if (!c.on) break; if (c.film && c.beat && beats[beats.length - 1] !== c.beat) beats.push(c.beat); await page.waitForTimeout(60); }
  expect(beats.filter((b) => b !== 'out' && b !== 'in')   /* (in: over before we look, on a quick computer) */).toEqual(['bow', 'tie', 'line', 'bowback', 'banner']); expect((await cut(page)).belt).toMatchObject({ rank: 1, from: 0, catchup: false, lines: ['belt_w01'] }); expect(await left(page)).toEqual(NOTHING);
  expect((await settle(page)).notice).toBe('THE WAY ON TO THE NEXT WORLD IS OPEN!'); await again(page); await play(page); await settle(page); await page.waitForTimeout(500); expect((await cut(page)).on).toBe(false); expect(errors).toEqual([]);
});

test('six castles already beaten: one belt film to catch up, skipped with the button, once', async ({ page }) => {
  const errors = watch(page), six = [1, 2, 3, 4, 5, 6]; await open(page, { introSeen: true, levelsBeaten: Object.fromEntries(six.map((n) => [`${n}-castle`, 1])), escapes: Object.fromEntries(six.map((n) => [n, 1])), wmap: { w: 1, at: 0 } }); await play(page);
  await expect(film(page)).toBeVisible({ timeout: 60_000 }); expect(await cut(page)).toMatchObject({ mode: 'belt', belt: { rank: 6, from: 0, catchup: true } }); expect((await prog(page)).beltSeen).toBe(6);
  await page.locator('#cutSkip').click(); await expect(page.locator('#cut')).toBeHidden({ timeout: 5000 }); expect(await left(page)).toEqual(NOTHING); await settle(page);
  await again(page); await play(page); await settle(page); await page.waitForTimeout(500); expect((await cut(page)).on).toBe(false); expect(errors).toEqual([]);
});
