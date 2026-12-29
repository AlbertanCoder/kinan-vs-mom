import { expect, test, type Page } from '@playwright/test';

/* The crash hunt (2026-12-23): rude hands, two tabs, damaged saves, a page closed at the wrong moment. One test for every bug it found. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
type Hold = { left?: boolean; right?: boolean; jump?: boolean; tapJump?: boolean };
type World = { P: { x: number; y: number; h: number; hp: number; inv: number; dead: number }; L: { goal: { x: number }; cleared?: boolean; returned?: boolean; arena?: { state: string } } };
type Save = { levelsBeaten: Record<string, number>; xmas: Record<string, number>; wallet: number; pets: { ids: string[] } };
type Dev = { teleport: (x: number) => void; playLevel: (id: string) => void; storyStop: () => void; step: (n: number, h: Hold) => void; petWorld: () => World; progress: () => Save; beatLevel: (id: string) => void; worldMap: () => void; state: () => { paused: boolean; running: boolean } };
type Win = Window & { __k11: Dev; KinanLevels: { ready: boolean } };
const KEY = 'kinan-remaster-v1';
const SAVE = { unlocked: 1, beaten: [], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, pets: { ids: ['cat1'] }, xmas: { 'xmas-1': 1 }, beltSeen: 0, bonus3dMoved: true, bah12: true, wmap: { w: 1, at: 1 } };

test.setTimeout(150_000);
let errors: string[] = [];
const ready = (page: Page) => page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
async function open(page: Page, save: unknown = SAVE, backup: unknown = save) {
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(([k, a, b]) => { if (!localStorage.getItem('seeded')) { localStorage.setItem('seeded', '1'); localStorage.setItem(k, a); localStorage.setItem(k + '-backup', b); } }, [KEY, JSON.stringify(save), JSON.stringify(backup)]);
  await page.goto(BASE); await ready(page);
}
const press = (page: Page, q: string) => page.evaluate((s) => (document.querySelector(s) as HTMLElement).click(), q);
const saved = (page: Page): Promise<Save> => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), KEY);
test.beforeEach(() => { errors = []; });
test.afterEach(() => { expect(errors).toEqual([]); });

/* walk to the goal: the LEVEL CLEAR banner is up, the victory lap has only begun */
const clear = (page: Page, id: string) => page.evaluate((lv) => {
  const k = (window as unknown as Win).__k11; k.playLevel(lv); k.storyStop();
  const L = k.petWorld().L; if (L.arena) L.arena.state = 'open'; k.teleport(L.goal.x - 6);
  for (let i = 0; i < 100 && !k.petWorld().L.cleared; i++) { k.petWorld().P.x = Math.max(k.petWorld().P.x, L.goal.x - 6); k.step(1, { right: true }); }
  return [!!k.petWorld().L.cleared, !!k.petWorld().L.returned];
}, id);

test('LEVEL CLEAR is kept: the page closed, or the menu used, before the victory lap is over', async ({ page }) => {
  await open(page);
  for (const id of ['1-2', 'xmas-2']) for (const how of ['reload', '#mapBtnP', '#titleBtnP', '#restartBtn']) {
    await page.evaluate(([k, s]) => { localStorage.setItem(k, s); localStorage.setItem(k + '-backup', s); }, [KEY, JSON.stringify(SAVE)]); await page.reload(); await ready(page);
    expect(await clear(page, id)).toEqual([true, false]);
    if (how === 'reload') { await page.reload(); await ready(page); } else { await press(page, '#menuBtn'); await press(page, how); }
    if (how === '#restartBtn') { await press(page, '#menuBtn'); await press(page, '#mapBtnP'); await page.waitForTimeout(400); await press(page, '#mapBtnP'); }
    else if (how !== '#mapBtnP') await page.evaluate((x) => { const k = (window as unknown as Win).__k11; if (!x) { k.worldMap(); return; } (document.querySelector('#menuBtn') as HTMLElement).click(); (document.querySelector('#xmasMenuBtn') as HTMLElement).click(); }, id[0] === 'x');
    const s = await saved(page); expect([id, how, id[0] === 'x' ? s.xmas[id] : s.levelsBeaten[id]]).toEqual([id, how, 1]);
    expect(s.wallet).toBeGreaterThanOrEqual(20);
  }
  /* one of the game and one of the special can both be waiting; each is counted on its own map */
  await clear(page, '1-3'); await press(page, '#menuBtn'); await press(page, '#titleBtnP'); await clear(page, 'xmas-3'); await page.reload(); await ready(page);
  await page.evaluate(() => (window as unknown as Win).__k11.worldMap()); expect((await saved(page)).levelsBeaten['1-3']).toBe(1);
  await press(page, '#menuBtn'); await press(page, '#xmasMenuBtn'); expect((await saved(page)).xmas['xmas-3']).toBe(1);
});

test('two tabs at once: the levels finished in one are never lost by a save in the other', async ({ page, context }) => {
  await open(page); const two = await context.newPage(); await two.goto(BASE); await ready(two);
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.beatLevel('1-2'); k.beatLevel('1-3'); });
  await two.evaluate(() => (window as unknown as Win).__k11.beatLevel('1-4')); await press(page, '#snd');
  /* (a browser tells one tab about the other's save a moment later: a tab whose level was written over in that moment puts it back) */
  await expect.poll(async () => Object.keys((await saved(page)).levelsBeaten).sort(), { timeout: 4000 }).toEqual(['1-1', '1-2', '1-3', '1-4']);
  await page.waitForTimeout(500); expect(Object.keys((await saved(two)).levelsBeaten).sort(), 'and it stays so in both').toEqual(['1-1', '1-2', '1-3', '1-4']);
  /* a home-made level in each tab: both are called My level 1, and both are kept */
  for (const q of [page, two]) await q.evaluate(() => (window as unknown as { __k11: { builder: { make: (s: string) => number } } }).__k11.builder.make('short'));
  const names = async () => ((await saved(page)) as unknown as { builds: { name: string }[] }).builds.map((b) => b.name);
  await expect.poll(names, { timeout: 4000 }).toEqual(['My level 1', 'My level 1']);
  /* the same moment, made certain: the other tab writes a save that never saw this tab's newest level */
  await two.evaluate((k) => { (window as unknown as { __old: string }).__old = localStorage.getItem(k)!; }, KEY);
  await page.evaluate(() => (window as unknown as { __k11: { builder: { make: (s: string) => number } } }).__k11.builder.make('short'));
  expect((await names()).length).toBe(3);
  await two.evaluate((k) => localStorage.setItem(k, (window as unknown as { __old: string }).__old), KEY);
  await expect.poll(async () => (await names()).length, { timeout: 4000 }).toBe(3);
  /* a full list in each, all different: the tabs do not go on answering each other (each tab opens with a list of its own: progress() only hands out a copy) */
  type Made = { id?: string; name: string }; const now = (await saved(page)) as unknown as { builds: Made[] }, mine = (q: Page) => q.evaluate(() => ((window as unknown as Win).__k11.progress() as unknown as { builds: Made[] }).builds.map((b) => b.id));
  for (const q of [page, two]) {
    const list = JSON.stringify({ ...now, builds: Array.from({ length: 50 }, (_, i) => ({ ...now.builds[0], id: (q === page ? 'a' : 'b') + i, name: (q === page ? 'a' : 'b') + i })) });
    await q.goto(BASE.replace(/index\.html.*/, 'robots.txt')); await q.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, list]); await q.goto(BASE); await ready(q);
    await q.evaluate(() => { const w = window as unknown as { __n: number }; w.__n = 0; window.addEventListener('storage', () => { w.__n++; }); });
  }
  const [a, b] = [await mine(page), await mine(two)]; expect([a.length, b.length, a.filter((id) => b.includes(id)).length], 'two full lists, nothing the same').toEqual([50, 50, 0]);
  await Promise.all([page, two].map((q) => q.evaluate(() => (window as unknown as Win).__k11.beatLevel('1-5')))); await page.waitForTimeout(1500);
  for (const q of [page, two]) expect(await q.evaluate(() => (window as unknown as { __n: number }).__n)).toBeLessThan(12);
  /* and a new game on purpose is still a new game */
  await two.evaluate(() => (document.querySelector('#menuBtn') as HTMLElement).click()); await press(two, '#titleBtnP'); if (await two.locator('#cardMom:not(.on)').count()) await press(two, '#cardMom'); await press(two, '#homeMore'); await two.waitForTimeout(60); await press(two, '#newBtn'); await press(two, '#startOverYes');
  expect((await saved(two)).levelsBeaten).toEqual({}); await page.waitForTimeout(500); expect((await saved(two)).levelsBeaten, 'the other tab does not bring the old game back').toEqual({});
});

test('a save with one broken field and no good backup: the finished levels are still there', async ({ page }) => {
  for (const [k, v] of [['pets', null], ['pets', 'x'], ['beaten', null], ['unlocked', 'x']] as [string, unknown][]) {
    const s = JSON.stringify({ ...SAVE, [k]: v }); if (page.url() === 'about:blank') await open(page);
    await page.evaluate(([key, a]) => { localStorage.setItem(key, a); localStorage.setItem(key + '-backup', '{"unlocked":1,"bea'); }, [KEY, s]); await page.reload(); await ready(page);
    const p = await page.evaluate(() => (window as unknown as Win).__k11.progress()); expect([k, p.levelsBeaten, p.xmas]).toEqual([k, { '1-1': 1 }, { 'xmas-1': 1 }]);
  }
});

test('the level list, or one level file, that does not arrive: a Try again button and a PLAY that works, never COMING SOON', async ({ page }) => {
  await open(page); const dead = new Set<string>();
  await page.route(/\/levels\/(manifest|registry|w01\/l02)\.js/, (r) => ([...dead].some((d) => r.request().url().includes(d)) ? r.abort() : r.continue()));
  const map = () => page.evaluate(() => (window as unknown as Win).__k11.worldMap());
  for (const file of ['manifest.js', 'registry.js']) {
    dead.add(file); await page.goto(BASE); await page.waitForFunction(() => !!(window as unknown as Win).__k11); await map();
    await expect(page.locator('#owRetry'), file).toBeVisible({ timeout: 40_000 }); dead.clear(); await press(page, '#owRetry');
    if (file === 'registry.js') { await page.waitForURL(/fresh=/); await page.goto(BASE); await ready(page); await map(); }
    await expect(page.locator('.km-play, .km-btn', { hasText: 'Play' }).first(), file).toBeVisible({ timeout: 20_000 }); await expect(page.locator('#owHost'), file).not.toContainText('coming soon');
  }
  dead.add('w01/l02.js'); await page.goto(BASE); await ready(page); await map();
  await expect(page.locator('#owHost')).toContainText('Play', { timeout: 20_000 }); await page.waitForTimeout(600); dead.clear();
  await page.locator('.km-btn', { hasText: 'Play' }).first().click();
  await page.waitForFunction(() => (window as unknown as Win).__k11.state().running, null, { timeout: 30_000 });
  expect(await page.evaluate(() => ((window as unknown as Win).__k11.petWorld().L as unknown as { levelId: string }).levelId)).toBe('1-2');
});

test('a 3D level finished while the save is damaged: it is added to the backup, not to an empty game', async ({ page }) => {
  await open(page); await page.goto(BASE.replace(/index\.html.*/, '3d/level-12-1.html?level=12-4&id=12-4')); await page.waitForLoadState('load');
  await page.evaluate((k) => localStorage.setItem(k, '{"unlocked":3,"bea'), KEY);
  expect(await page.evaluate(async () => { const m = await import(new URL('js/main.js', location.href).href); return m.saveCleared('12-4', 7); })).toBe(true);
  await page.goto(BASE); await ready(page); const p = await page.evaluate(() => (window as unknown as Win).__k11.progress());
  expect([p.levelsBeaten, p.xmas, (p as unknown as { bonus3d: { beaten: unknown } }).bonus3d.beaten]).toEqual([{ '1-1': 1 }, { 'xmas-1': 1 }, { '12-4': 1 }]);
});
