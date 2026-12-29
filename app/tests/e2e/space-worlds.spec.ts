import { test, expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/* WORLDS 16 TO 20 (16 to 18 since build 131): the way in opens with the castle of World 15 and not before, every level file loads with the engine
   piece it was built on, a win is kept in its own part of the save, and nothing else in the save changes. What isn't built yet stands in one list
   (SP_LATER in index.html), and only there. */
const ORIGIN = `http://127.0.0.1:${process.env.KVM_PORT || 4174}`, URL = `${ORIGIN}/index.html?devtools=1`, KEY = 'kinan-remaster-v1';
const file = (p: string) => readFileSync(fileURLToPath(new globalThis.URL('../../../' + p, import.meta.url)), 'utf8');
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
const STOPS = ['1', '2', '3', '4', 'fort', '5', '6', '7', 'secret', '8', 'castle'];
const beaten = (castle15: boolean) => { const o: Record<string, number> = {}; for (let w = 1; w <= 15; w++) for (const k of ['1', '2', '3', '4', '5', '6', '7', '8', 'fort', 'castle']) o[`${w}-${k}`] = 1; if (!castle15) delete o['15-castle']; return o; };
/* the trip done up to and with world `w` (and its scenes, unless one is left out) */
const trip = (w: number, without: string[] = [], more: object = {}) => { const o: Record<string, unknown> = { seen: 1 }; for (let v = 16; v <= w; v++) for (const k of STOPS) o[`${v}-${k}`] = 1; for (const k of ['17-turn', '18-turn', '19-start', '20-start', '20-hello', '20-wait', '20-road', '20-twenty', '20-turn']) if (parseInt(k, 10) <= w) o[k] = 1; for (const k of without) delete o[k]; return { ...o, ...more }; };
async function boot(page: Page, castle15: boolean, more: object = {}) {
  await page.addInitScript(([k, s]) => { if (!sessionStorage.getItem('sp')) { sessionStorage.setItem('sp', '1'); localStorage.setItem(k, s); } }, [KEY, JSON.stringify({ unlocked: 165, beaten: [1, 2], introSeen: true, portraitOk: true, tough: 'medium', wallet: 44, levelsBeaten: beaten(castle15), ...more })] as const);
  await page.goto(URL); await page.waitForFunction(() => (window as Any).__k11 && (window as Any).KinanLevels?.ready);
}
const map = async (page: Page, w: number) => { await page.waitForFunction((n) => { const v = (window as Any).__k11.space.view(); return (window as Any).__k11.space.on() && v && v.ready && v.n === n && !v.walking; }, w, { timeout: 30_000 }); };
const openMap = async (page: Page, w: number) => { await page.evaluate(() => (window as Any).__k11.space.screen()); await map(page, w); };
const inLevel = (page: Page, id: string) => page.waitForFunction((k) => (window as Any).__k11.levelInfo()?.id === 'lab-w' + k, id, { timeout: 30_000 });
const space = (page: Page) => page.evaluate(() => (window as Any).__k11.progress().space);
const at = (page: Page) => page.evaluate(() => (window as Any).__k11.space.view().at);

test('before the castle of World 15 is beaten there is no way in; after it there is', async ({ page }) => {   /* (as a player: with ?devtools=1 it is always open) */
  test.setTimeout(150_000);
  for (const won of [false, true]) {
    await page.goto(URL.split('?')[0]); await page.evaluate(([k, s]) => { localStorage.clear(); localStorage.setItem(k, s); }, [KEY, JSON.stringify({ unlocked: 165, beaten: [1, 2], introSeen: true, portraitOk: true, endingSeen: true, tough: 'medium', levelsBeaten: beaten(won) })] as const);
    await page.reload(); await page.locator('#menuBtn').click(); await page.locator('#partyBtn').click(); await expect(page.locator('#xmasMenuBtn')).toBeVisible();
    if (won) { await expect(page.locator('#spaceMenuBtn')).toBeVisible(); await expect(page.locator('#spaceMenuBtn')).toHaveText(/Worlds 16 to 20/); } else await expect(page.locator('#spaceMenuBtn')).toBeHidden();
  }
});
test('five worlds of eleven levels; what has a file is in the offline copy, and what has none is on the list of what comes later, both ways round', async ({ page }) => {
  await boot(page, true);
  const q = await page.evaluate(() => { const s = (window as Any).__k11.space; return { worlds: s.worlds(), list: s.list(), later: s.later(), count: s.count }; });
  expect(q.worlds.map((w: Any) => w.w)).toEqual([16, 17, 18, 19, 20]); expect(q.count).toBe(55);
  for (const w of q.worlds) expect(w.l).toEqual(STOPS.map((k) => `${w.w}-${k}`));
  expect(q.worlds.map((w: Any) => [w.start, w.turn])).toEqual([[null, []], [null, ['17-turn']], [null, ['18-turn']], ['19-start', []], ['20-start', ['20-hello', '20-wait', '20-road', '20-twenty', '20-turn']]]);
  const all: string[] = q.worlds.flatMap((w: Any) => [...(w.start ? [w.start] : []), ...w.l, ...w.turn]); expect(all.length).toBe(64); expect([...q.list, ...q.later].sort()).toEqual([...all].sort());
  const sw = file('sw.js'), src = sw.slice(sw.indexOf('const SPACE_FILES'), sw.indexOf('const ASSETS')), offline: string[] = new Function(src + ';return SPACE_FILES')();
  for (const k of all) { const there = (await page.request.get(`${ORIGIN}/levels/lab/w${k}.js`)).ok(); expect(`${k} ${there}`).toBe(`${k} ${!q.later.includes(k)}`); expect(`${k} ${offline.includes(`./levels/lab/w${k}.js`)}`).toBe(`${k} ${there}`); }
  for (const f of offline) expect((await page.request.get(`${ORIGIN}/${f.slice(2)}`)).ok()).toBe(true);
  expect(offline).toContain('./space/map.js'); expect(offline).toContain('./space/moon-n.js');
});
test('all the levels that are there load, each with its own engine piece, and step without an error', async ({ page }) => {
  test.setTimeout(420_000); const errors: string[] = []; page.on('pageerror', (e) => errors.push(String(e))); await boot(page, true);
  const [ids, later]: [string[], string[]] = await page.evaluate(() => [(window as Any).__k11.space.list(), (window as Any).__k11.space.later()] as Any); expect(ids.length + later.length).toBe(64); expect(ids.length).toBeGreaterThanOrEqual(37);
  for (const id of ids) {
    await page.evaluate((k) => (window as Any).__k11.space.play(k), id); await inLevel(page, id);
    expect(await page.evaluate(() => (window as Any).__k11.space.engine())).toBe(id === '16-1' ? 'g' : id === '16-6' ? 'b' : id === '16-7' ? 'c' : id === '16-secret' ? 'h' : id === '16-8' ? 'd' : id === '16-castle' ? 'f' : id < '17' ? 'a' : id < '19' ? 'z' : id < '20' ? 'n' : 'q');
    await page.evaluate(() => (window as Any).__k11.step(30, { right: true }));
  }
  expect(errors).toEqual([]);
});
test('a save with trip progress is read back whole, an old one and a new one', async ({ page }) => {
  await boot(page, true, { space: { '16-1': 1, 'g:16-1': 1, '18-turn': 1, '19-start': 1, 'g:20-fort': 1, '20-road': 1, '20-turn': 1, at: '16-2', seen: 1, junk: 'x', '21-1': 1, '20-9': 1 } });
  const p = await page.evaluate(() => (window as Any).__k11.progress()); expect(p.space).toEqual({ '16-1': 1, 'g:16-1': 1, '18-turn': 1, '19-start': 1, 'g:20-fort': 1, '20-road': 1, '20-turn': 1, at: '16-2', seen: 1 }); expect(p.wallet).toBe(44); expect(Object.keys(p.levelsBeaten).length).toBe(140);   /* (World 12 keeps its own ids) */
});
test('the scene after World 18 opens World 19; whoever stopped before it finds it behind PLAY on the castle', async ({ page }) => {
  test.setTimeout(150_000); await boot(page, true, { space: trip(18, ['18-turn'], { at: '18-castle' }) });
  await openMap(page, 18); expect(await at(page)).toBe(10); await expect(page.locator('#spCap')).toContainText('The story goes on here');
  await page.locator('#spNext').click(); await expect(page.locator('#spNote')).toHaveText('THE STORY GOES ON HERE: PRESS PLAY'); expect(await page.evaluate(() => (window as Any).__k11.space.state(19, 0))).toBe('locked');
  await page.locator('#spPlay').click(); await inLevel(page, '18-turn'); await page.evaluate(() => { (window as Any).__k11.winLevel(); });
  await map(page, 19); expect(await at(page)).toBe(0); await expect(page.locator('#spNote')).toHaveText('WORLD 19 IS OPEN: THE LOST AND FOUND!'); expect((await space(page))['18-turn']).toBe(1);
});
test('a save from before World 19 opens on the new world, with its film first: once, and with SKIP', async ({ page }) => {
  test.setTimeout(150_000); await boot(page, true, { space: trip(18, [], { at: '18-castle' }) });
  await openMap(page, 19); expect(await at(page)).toBe(0); await expect(page.locator('#spCap')).toContainText('19-1');
  await page.locator('#spPlay').click(); await inLevel(page, '19-start'); await expect(page.locator('#spSkip')).toBeVisible(); await expect(page.locator('header.hud')).toBeHidden(); expect((await space(page))['19-start']).toBeUndefined();
  await page.locator('#spSkip').click(); await inLevel(page, '19-1'); await expect(page.locator('#spSkip')).toHaveCount(0); await expect(page.locator('header.hud')).toBeVisible(); const s = await space(page); expect(s['19-start']).toBe(1); expect(s.at).toBe('19-1'); expect(s['19-1']).toBeUndefined();
  await openMap(page, 19); await page.locator('#spPlay').click(); await inLevel(page, '19-1');
});
test('the film before World 19 runs to its end by itself, whoever never touches anything', async ({ page }) => {
  test.setTimeout(240_000); const errors: string[] = []; page.on('pageerror', (e) => errors.push(String(e))); await boot(page, true, { space: trip(18, [], { at: '18-castle' }) });
  await page.evaluate(() => (window as Any).__k11.space.play('19-start')); await inLevel(page, '19-start'); let asked = false;
  for (let i = 0; i < 700; i++) {   /* (what is said takes its time in seconds, not in pictures) */
    const m = await page.evaluate(() => { const k = (window as Any).__k11; if (k.levelInfo()?.id !== 'lab-w19-start') return null; k.step(30, {}); return k.moon(); }); await page.waitForTimeout(60); if (!m || m.over) break; if (m.ask) asked = true; }
  await inLevel(page, '19-1'); expect(asked).toBe(true); expect((await space(page))['19-start']).toBe(1); expect(errors).toEqual([]);
});
test('the maps of all five worlds, one after the other, and the end of the road', async ({ page }) => {
  test.setTimeout(240_000); const errors: string[] = []; page.on('pageerror', (e) => errors.push(String(e))); await boot(page, true, { space: trip(20, [], { at: '16-castle' }) }); await openMap(page, 16);
  for (const w of [17, 18, 19, 20]) { await page.locator('#spNext').click(); await map(page, w); expect(await at(page)).toBe(0); await page.evaluate(() => (window as Any).__k11.space.view().go(1)); await map(page, w); expect(await at(page)).toBe(1); await page.evaluate(() => (window as Any).__k11.space.view().jump(10)); await expect(page.locator('#spCap')).toContainText(`WORLD ${w} CASTLE`); }
  await page.locator('#spNext').click(); await expect(page.locator('#spNote')).toHaveText('THIS IS AS FAR AS THE ROAD GOES'); expect(errors).toEqual([]);
});
test('after the castle of World 20 the road level and the last scene follow at once, and only then the map', async ({ page }) => {
  test.setTimeout(240_000); const errors: string[] = []; page.on('pageerror', (e) => errors.push(String(e)));   /* (stand-ins for files that may not be there yet: the first level of World 19 under their names) */
  const stand = file('levels/lab/w19-1.js'), kit = file('space/moon-n.js');
  await page.route(/levels\/lab\/w20-[a-z0-9]+\.js/, (r) => { const id = /w(20-[a-z0-9]+)\.js/.exec(r.request().url())![1]; return r.fulfill({ contentType: 'text/javascript', body: stand.replace("F.level('19-1'", `F.level('${id}'`).replace("id: 'lab-w19-1'", `id: 'lab-w${id}'`) }); });
  await page.route(/space\/moon-q\.js/, (r) => r.fulfill({ contentType: 'text/javascript', body: kit }));
  await boot(page, true, { space: trip(20, ['20-castle', '20-start', '20-hello', '20-wait', '20-road', '20-twenty', '20-turn'], { at: '20-castle' }) }); await page.evaluate(() => (window as Any).__k11.space.later([]));
  await openMap(page, 20); expect(await at(page)).toBe(10); await page.locator('#spPlay').click();
  for (const id of ['20-castle', '20-hello', '20-wait', '20-road', '20-twenty', '20-turn']) { await inLevel(page, id); await page.evaluate(() => { (window as Any).__k11.winLevel(); }); }
  await map(page, 20); await expect(page.locator('#spNote')).toHaveText('THE WHOLE TRIP IS DONE!'); const s = await space(page); for (const k of ['20-castle', '20-hello', '20-wait', '20-road', '20-twenty', '20-turn']) expect(s[k]).toBe(1); expect(s.at).toBe('20-castle');
  /* and the film before a world's first level, for World 20 too */
  await page.evaluate(() => (window as Any).__k11.space.view().jump(0)); await page.locator('#spPlay').click(); await inLevel(page, '20-start'); expect(errors).toEqual([]);
});
test('PLAY with the mouse, then the keys: SPACE is a jump and the arrows are his own, the map keeps out of it', async ({ page }) => {   /* (the map stayed awake under the level: SPACE was its PLAY and began the level again) */
  test.setTimeout(120_000); await boot(page, true, { space: { seen: 1, at: '16-1' } }); await page.evaluate(() => (window as Any).__k11.space.screen());
  await page.waitForFunction(() => (window as Any).__k11.space.view()?.ready); await expect(page.locator('#spPlay')).toBeEnabled(); await page.locator('#spPlay').click();
  await page.waitForFunction(() => (window as Any).__k11.levelInfo()?.id === 'lab-w16-1'); expect(await page.evaluate(() => (window as Any).__k11.space.on())).toBe(false);
  const x = () => page.evaluate(() => (window as Any).__k11.probe().x); const x0 = await x(); await page.keyboard.down('ArrowRight'); await page.waitForFunction((a) => (window as Any).__k11.probe().x > a + 40, x0);
  await page.keyboard.up('ArrowRight'); const x1 = await x(); await page.keyboard.press('Space'); await page.waitForTimeout(1200); expect(await x()).toBeGreaterThan(x1 - 4);
});
test('PLAY with the mouse, then the keys: SPACE is a jump and the arrows are his own, the map keeps out of it', async ({ page }) => {   /* (the map stayed awake under the level: SPACE was its PLAY and began the level again) */
  test.setTimeout(120_000); await boot(page, true, { space: { seen: 1, at: '16-1' } }); await page.evaluate(() => (window as Any).__k11.space.screen());
  await page.waitForFunction(() => (window as Any).__k11.space.view()?.ready); await expect(page.locator('#spPlay')).toBeEnabled(); await page.locator('#spPlay').click();
  await page.waitForFunction(() => (window as Any).__k11.levelInfo()?.id === 'lab-w16-1'); expect(await page.evaluate(() => (window as Any).__k11.space.on())).toBe(false);
  const x = () => page.evaluate(() => (window as Any).__k11.probe().x); const x0 = await x(); await page.keyboard.down('ArrowRight'); await page.waitForFunction((a) => (window as Any).__k11.probe().x > a + 40, x0);
  await page.keyboard.up('ArrowRight'); const x1 = await x(); await page.keyboard.press('Space'); await page.waitForTimeout(1200); expect(await x()).toBeGreaterThan(x1 - 4);
});
