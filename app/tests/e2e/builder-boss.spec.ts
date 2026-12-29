import { expect, test, type Page } from '@playwright/test';

/* The big editor, step 2 (2026-12-24): his own bosses (builder/boss.js), the robot that tries them, the weight meter, both lessons. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
const KEY = 'kinan-remaster-v1';
const SAVE = { unlocked: 1, beaten: [], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, beltSeen: 0, bTour: 1, bonus3dMoved: true, bah12: true };
type Boss = { name: string; look: string; size: number; atk: string[]; item: string; hearts: number; rest: number; beat: string; say: string[]; bot: { w: number; s: string } | null };
type Phase = { windup: number; rest: number; tired: number; speed: number; n: number; throwN: number; pattern: string[] };
type Build = { name: string; w: number; h: number; g: string; goal: number[]; foes: unknown[][]; won?: string; x: { t: (string | number)[][]; boss?: Boss; [k: string]: unknown } };
type Lab = { norm: (d: object) => Boss; tune: (d: Boss) => Phase[]; place: (t: { tx: number; ty: number }) => void; maker: (tab?: string) => void; robot: () => void; weigh: (b: Build) => { lv: number }; warnings: (b: Build) => string[]; ATK: string[][]; LOOKS: string[]; bossSize: (d: Boss) => { w: number; h: number }; lookErr: () => unknown; };
type Win = Window & { KV_TRY?: number; KV_BUILDER?: unknown; hacked?: number; KinanLevels: { ready: boolean }; __k11: {
  builder: { lab: () => Lab; build: () => Build; make: (s: string) => number; edit: (k: number) => void; play: (k: number, o?: object) => void; tool: (t: string) => void; view: (x: number, y: number) => void; state: () => { cam: number; camY: number; zoom: number; undo: number }; startLesson: (id: string) => void };
  arenaBot: (n: number) => unknown; arenaInfo: () => { state: string; boss: { hp: number } }; step: (n: number, h: object) => void; freeze: (on: boolean) => void } };
let errors: string[] = [];
test.setTimeout(150_000);
test.beforeEach(() => { errors = []; });
test.afterEach(() => { expect(errors).toEqual([]); });

const ready = (page: Page) => page.waitForFunction(() => { const w = window as unknown as Win; return !!w.__k11 && w.KinanLevels?.ready && !!w.KV_BUILDER; });
async function open(page: Page, all = true) {
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(([k, a]) => { if (!localStorage.getItem('seeded')) { localStorage.setItem('seeded', '1'); localStorage.setItem(k, a); localStorage.setItem(k + '-backup', a); } }, [KEY, JSON.stringify(SAVE)]);
  await page.goto(BASE); await ready(page); if (all) await page.evaluate(() => { (window as unknown as Win).KV_TRY = 1; });
}
const press = async (page: Page, q: string) => { await page.locator(q).first().waitFor({ state: 'attached' }); await page.evaluate((s) => (document.querySelector(s) as HTMLElement).click(), q); };
const builds = (page: Page): Promise<Build[]> => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).builds, KEY);
const boss = (page: Page) => page.evaluate(() => (window as unknown as Win).__k11.builder.build().x.boss!);
async function tap(page: Page, x: number, y: number) {
  const p = await page.evaluate(([tx, ty]) => { const s = (window as unknown as Win).__k11.builder.state(), r = document.querySelector('.stage canvas')!.getBoundingClientRect(); return [r.left + ((tx + 0.5) * 16 - s.cam) * s.zoom / 432 * r.width, r.top + ((ty + 0.5) * 16 - s.camY) * s.zoom / 432 * r.width]; }, [x, y]);
  await page.mouse.click(p[0], p[1]);
}
/* a level with a room for a boss, the maker open */
async function room(page: Page, size = 'short') {
  await page.evaluate((s) => { const q = (window as unknown as Win).__k11.builder; q.make(s); q.tool('boss'); q.view(256, 0); }, size);
  await tap(page, 28, 9); await expect(page.locator('#mkBody')).toBeVisible();
}
const setBoss = (page: Page, d: object) => page.evaluate((o) => { const q = (window as unknown as Win).__k11.builder; q.build().x.boss = q.lab().norm(o); }, d);
/* the robot's five tries -> how many it won */
/* from the start of the open level through the whole fight: walk in, fight, and in again after a lost try */
const beat = (page: Page) => page.evaluate(() => { const q = (window as unknown as Win).__k11, seen: string[] = []; for (let i = 0; i < 200; i++) { const st = q.arenaInfo().state; if (seen.indexOf(st) < 0) seen.push(st); if (st === 'fight') q.arenaBot(200); else if (st === 'wait') q.step(10, { right: true }); else break; } return seen; });
async function robot(page: Page, d?: object) {
  if (d) await setBoss(page, d);
  await page.evaluate(() => (window as unknown as Win).__k11.builder.lab().robot()); await expect(page.locator('.vd:not([hidden])')).toBeVisible({ timeout: 90_000 });
  return (await boss(page)).bot!.w;
}

test('it opens with the third castle or Christmas case: before that a lock and a hint', async ({ page }) => {
  await open(page, false); await page.evaluate(() => (window as unknown as Win).__k11.builder.make('short'));
  await press(page, '#bMore'); await expect(page.locator('[data-piece=boss].locked')).toHaveCount(1);
  await press(page, '[data-piece=boss]'); await expect(page.locator('#xSay')).toContainText('🔒'); await expect(page.locator('#xSay')).toContainText('Beat 3 castles');
  expect((await page.evaluate(() => (window as unknown as Win).__k11.builder.build().x.t)).length).toBe(0);
});

test('the makers open one after the other: the enemy maker at once, then one for every castle or Christmas case', async ({ page }) => {
  await open(page, false);
  const shut = (o: { c: object; x: object }) => page.evaluate((q) => (window as unknown as { __k11: { builder: { makersShut: (p: object) => string[] } } }).__k11.builder.makersShut({ levelsBeaten: q.c, xmas: q.x }), o);   /* the locked makers of a save with these castles and cases */
  expect(await shut({ c: { '1-1': 1 }, x: {} })).toEqual(['powmaker', 'paint', 'boss', 'allrules']);
  expect(await shut({ c: { '1-castle': 1 }, x: {} })).toEqual(['paint', 'boss', 'allrules']);
  expect(await shut({ c: { '1-castle': 1 }, x: { 'xmas-6': 1 } })).toEqual(['boss', 'allrules']);
  expect(await shut({ c: { '1-castle': 1, '2-castle': 1 }, x: { 'xmas-6': 1 } })).toEqual(['allrules']);
  expect(await shut({ c: {}, x: { 'xmas-6': 1, 'xmas-12': 1, 'xmas-18': 1, 'xmas-24': 1 } })).toEqual([]);
});

test('a boss made with taps: saved, still there after closing the game, fought and beaten; then the level counts as beaten until it changes', async ({ page }) => {
  await open(page); await room(page);
  await page.locator('#mkName').fill('<b>Zog</b>'); await page.locator('#mkName').blur();
  await press(page, '[data-set="size:1"]'); await press(page, '[data-col="#2e8dff"]'); await press(page, '[data-hat=crown]'); await press(page, '[data-look="f:sock"]');
  await press(page, '[data-mt=atk]'); await press(page, '[data-atk=slam]'); await press(page, '[data-atk=rain]'); await press(page, '[data-item=cake]');
  for (const k of ['roll', 'wave', 'blow']) await press(page, `[data-atk=${k}]`);   /* the fifth one is refused */
  await expect(page.locator('#mkSay')).toContainText('Four is the most');
  await press(page, '[data-atk=roll]'); await press(page, '[data-atk=wave]');
  await press(page, '[data-mt=fight]'); await press(page, '[data-set="hearts:1"]'); await press(page, '[data-set="room:0"]'); await press(page, '[data-beat=stomp]');
  await press(page, '[data-mt=say]'); await page.locator('[data-say="0"]').fill('I eat socks!'); await page.locator('[data-say="0"]').blur();
  await press(page, '#mkOk'); await press(page, '#bDone');
  await page.reload(); await ready(page); await page.evaluate(() => { (window as unknown as Win).KV_TRY = 1; });
  let b = (await builds(page))[0]; expect(b.x.boss).toMatchObject({ name: 'bZog/b', look: 'f:sock', size: 1, color: '#2e8dff', hat: 'crown', atk: ['toss', 'rain'], item: 'cake', hearts: 2, beat: 'stomp' }); expect(b.x.boss!.say[0]).toBe('I eat socks!');
  expect(b.x.t.filter((t) => t[0] === 'boss')).toHaveLength(1); expect(b.x.t[0][3]).toBe(20); expect(b.won).toBeUndefined();
  /* the whole level, from its start to its flag */
  await page.evaluate(() => (window as unknown as Win).__k11.builder.play(0)); const seen = await beat(page); expect(seen).toContain('fight'); expect(seen.some((q) => q !== 'fight' && q !== 'wait')).toBe(true);
  await page.keyboard.down('ArrowRight'); await expect(page.getByText('You beat it!')).toBeVisible({ timeout: 30_000 }); await page.keyboard.up('ArrowRight');
  b = (await builds(page))[0]; expect(b.won).toBeTruthy();
  await page.evaluate(() => (window as unknown as Win).__k11.builder.edit(0)); await press(page, '#bDone'); await expect(page.locator('.bwon')).toHaveCount(1);
  await page.evaluate(() => { const q = (window as unknown as Win).__k11.builder; q.edit(0); q.lab().maker('fight'); }); await press(page, '[data-set="hearts:2"]'); await press(page, '#mkOk'); await press(page, '#bDone'); await expect(page.locator('.bwon')).toHaveCount(0);
});

test('nothing he picks goes past the limits, and a broken save turns into a boss that works', async ({ page }) => {
  await open(page); await room(page);
  const bad = await page.evaluate(() => {
    const L = (window as unknown as Win).__k11.builder.lab(), out: string[] = [], all = L.ATK.map((q) => q[0]);
    for (let smart = 0; smart < 3; smart++) for (let hearts = 1; hearts < 6; hearts++) for (let pace = 0; pace < 3; pace++) for (let many = 0; many < 3; many++) for (let rest = 0; rest < 3; rest++) for (const angry of ['same', 'fast', 'more', 'both']) for (const atk of [all, [all[2], 'charge', all[4]], ['charge']])
      for (const p of L.tune(L.norm({ smart, hearts, pace, many, rest, angry, atk }))) { const k = p.pattern.indexOf('charge'); if (p.windup < 36 || p.tired < 90 || p.rest < 26 || p.n > 4 || p.throwN > 3 || p.speed > 1.6 || !p.pattern.length || k >= 0 && k !== p.pattern.length - 1) out.push(JSON.stringify(p)); }
    return out.slice(0, 5);
  });
  expect(bad).toEqual([]);
  await setBoss(page, { name: '<img src=x onerror="hacked=1">', look: 'b:nobody', size: 99, atk: ['laser', 7, 'toss', 'toss'], item: {}, hearts: -4, beat: null, say: [5, '<script>'], help: 'sock"><i' });
  expect(await boss(page)).toMatchObject({ look: 'b:mom', size: 3, atk: ['toss'], item: 'snow', hearts: 1, beat: 'stomp', help: '' });
  await page.evaluate(() => (window as unknown as Win).__k11.builder.lab().maker('look')); await page.waitForTimeout(300); expect(await page.evaluate(() => (window as unknown as Win).hacked)).toBeUndefined();
});

test('every look is painted, at a size Kinan can jump on', async ({ page }) => {
  await open(page); await room(page);
  const r = await page.evaluate(() => { const L = (window as unknown as Win).__k11.builder.lab(), looks = Array.from(document.querySelectorAll<HTMLElement>('[data-look]:not([role=radio])')).map((q) => q.dataset.look!), bad: string[] = [];
    for (const look of looks) for (const size of [0, 1, 2, 3]) { const d = L.norm({ look, size }), z = L.bossSize(d); if (d.look !== look || z.w < 10 || z.w > 60 || z.h < 10 || z.h > 56) bad.push(look + size); } return { n: looks.length, bad, err: String(L.lookErr()) }; });
  expect(r.n).toBeGreaterThan(90); expect(r.bad).toEqual([]); expect(r.err).toBe('undefined');
});

test('the robot can beat an easy boss with any attack, and each of the four ways to win works', async ({ page }) => {
  test.setTimeout(400_000); await open(page); await room(page); const won: Record<string, number> = {};
  const kinds = await page.evaluate(() => (window as unknown as Win).__k11.builder.lab().ATK.map((q) => q[0])), beat = ['stomp', 'lamps', 'music', 'treasure'];
  for (let k = 0; k < kinds.length; k++) won[kinds[k] + ' ' + beat[k % 4]] = await robot(page, { atk: [kinds[k]], beat: beat[k % 4], hearts: 2, smart: 0, size: 1 });
  expect(Object.entries(won).filter((q) => q[1] < 2)).toEqual([]);
});

test('🤖 a boss that is too hard: it says why, its button helps, and he can keep it as super hard', async ({ page }) => {
  test.setTimeout(300_000); await open(page); await room(page);
  const w = await robot(page, { look: 'b:robo-rex', size: 3, atk: ['rain', 'toss', 'roll', 'wave'], item: 'fire', smart: 2, hearts: 5, pace: 2, many: 2, rest: 0 });
  expect(w).toBeLessThan(3); await expect(page.locator('#vFix')).toHaveText('Give it a longer rest'); await press(page, '#vFix'); await expect(page.locator('.vd:not([hidden])')).toHaveCount(0); await expect(page.locator('.vd:not([hidden])')).toBeVisible({ timeout: 90_000 }); expect((await boss(page)).rest).toBe(1);
  /* a wall nobody gets past: it can't win, and the card says so */
  await press(page, '#vBack'); await press(page, '#mkOk');
  await page.evaluate(() => (window as unknown as Win).__k11.builder.tool('brick'));
  for (let y = 10; y > 2; y--) await tap(page, 26, y);
  expect(await robot(page)).toBe(0); await expect(page.locator('.vd:not([hidden])')).toContainText('wall'); await expect(page.locator('.vd:not([hidden])')).toContainText('super hard');
  await press(page, '#vBack'); await press(page, '#mkOk'); await press(page, '#bDone'); await expect(page.locator('.bhard')).toHaveCount(1);
});

test('the room: undo, the eraser, a shorter level, one in a level, Stop brings him back', async ({ page }) => {
  await open(page); await room(page); await press(page, '#mkOk');
  const rooms = () => page.evaluate(() => (window as unknown as Win).__k11.builder.build().x.t.filter((t) => t[0] === 'boss').map((t) => t[1])), first = await rooms();
  await press(page, '#bUndo'); expect(await rooms()).toEqual([]); await press(page, '#bRedo'); expect(await rooms()).toEqual(first);
  await page.evaluate(() => (window as unknown as Win).__k11.builder.view(0, 0)); await tap(page, 6, 9); expect(await rooms()).toHaveLength(1);   /* a tap somewhere else: it moves there */
  await page.evaluate(() => (window as unknown as Win).__k11.builder.lab().robot()); await expect(page.locator('#botBar')).toBeVisible(); await press(page, '#botStop'); await expect(page.locator('#mkBody')).toBeVisible(); await expect(page.locator('#botBar')).toBeHidden(); await press(page, '#mkOk');
  const [c] = await rooms() as number[]; await page.evaluate((x) => { const q = (window as unknown as Win).__k11.builder; q.tool('erase'); q.view((x - 4) * 16, 0); }, c);
  await tap(page, c + 9, 6); expect(await rooms()).toHaveLength(1);   /* rubbing in the middle leaves it alone */
  await tap(page, c, 6); expect(await rooms()).toEqual([]);
  await page.evaluate(() => { const q = (window as unknown as Win).__k11.builder; q.tool('boss'); q.view(400, 0); }); await tap(page, 40, 9); await press(page, '#mkOk'); await press(page, '#bOpts'); await press(page, '#bSize'); await press(page, '#bzLong'); await press(page, '#bzOk'); expect(await rooms()).toHaveLength(1);
});

test('⚖ the weight meter: light, heavy, and a phone that is not so strong is asked first', async ({ page }) => {
  await open(page); await page.evaluate(() => (window as unknown as Win).__k11.builder.make('long')); await expect(page.locator('#btools .bweigh')).toHaveCount(0); await press(page, '#bOpts'); await expect(page.locator('.bweigh')).toContainText(/Light/); await press(page, '#boOk');
  await page.evaluate(() => { const b = (window as unknown as Win).__k11.builder.build(); for (let k = 0; k < 40; k++) b.foes.push([10 + k, 10, 'sock']); (window as unknown as Win).__k11.builder.tool('foe'); });
  await expect(page.locator('#btools .bweigh')).toHaveText(/Heavy/);
  await page.evaluate(() => Object.defineProperty(navigator, 'hardwareConcurrency', { value: 2, configurable: true }));
  await press(page, '#bPlay'); await expect(page.locator('#hvLow')).toBeVisible(); await press(page, '#hvLow'); await expect(page.locator('#bBackBtn')).toBeVisible();
});

test('both lessons, start to end', async ({ page }) => {
  test.setTimeout(240_000); await open(page); await page.evaluate(() => { const q = (window as unknown as Win).__k11.builder; q.make('short'); q.startLesson('boss'); });
  await tap(page, 28, 7); await expect(page.locator('#mkTour')).toContainText('Tiny'); await press(page, '[data-set="size:0"]'); await expect(page.locator('#mkTour')).toContainText('Cake');
  await press(page, '[data-mt=atk]'); await press(page, '[data-item=cake]'); await expect(page.locator('#mkTour')).toContainText('Fight'); await press(page, '#mkTry');
  await beat(page);
  await page.keyboard.down('ArrowRight'); await expect(page.locator('#lsNext')).toBeVisible({ timeout: 30_000 }); await page.keyboard.up('ArrowRight'); await press(page, '#lsNext');
  await expect(page.locator('#bTourMsg')).toContainText('too hard'); await tap(page, 30, 7); await expect(page.locator('#mkTour')).toContainText('robot'); await press(page, '#mkBot');
  for (let k = 0; k < 10; k++) { await expect(page.locator('.vd:not([hidden])')).toBeVisible({ timeout: 90_000 }); if ((await boss(page)).bot!.w > 2) break; await press(page, '#vFix'); await expect(page.locator('.vd:not([hidden])')).toHaveCount(0); }
  await press(page, '#vBack'); await expect(page.locator('#mkTour')).toContainText('your turn');
  expect((await builds(page)).length).toBe(1);   /* the lessons leave nothing behind */
});

test('in the new look a boss of his own goes round like paper too, in the original look it is mirrored at once', async ({ page }) => {
  await open(page); await room(page); await setBoss(page, { name: 'Zog', look: 'f:sock', atk: ['toss'] }); await press(page, '#mkOk'); await press(page, '#bDone');
  const turn = (style: string) => page.evaluate(async (st) => {
    const k = (window as unknown as { __k11: Record<string, (...a: unknown[]) => unknown> & Win['__k11'] }).__k11, b = JSON.parse(localStorage.getItem('kinan-remaster-v1')!).builds.length - 1;
    k.builder.edit(b); (k.builder.build() as unknown as { look: { style?: string } }).look.style = st === 'new' ? 'new' : undefined; k.builder.play(b);
    for (let i = 0; st === 'new' && i < 400 && !k.lookNow(); i++) await new Promise((r) => setTimeout(r, 50));
    k.freeze(true); for (let i = 0; i < 200 && k.arenaInfo().state === 'wait'; i++) k.step(10, { right: true });
    const w = k.petWorld() as { L: { arena: { boss: { face: number } } }; draw: () => void }, o = w.L.arena.boss, C = CanvasRenderingContext2D.prototype, keep = C.scale, out: number[] = [];
    o.face = 1; w.draw();
    for (let i = 0; i < 24; i++) { k.step(1, {}); o.face = -1; let thin = 1; C.scale = function (x: number, y: number) { if (y === 1 && x > 0 && x < thin) thin = x; keep.call(this, x, y); }; w.draw(); C.scale = keep; out.push(thin); }
    k.freeze(false); return { look: !!k.lookNow(), least: Math.min(...out) };
  }, style);
  expect(await turn('new')).toEqual({ look: true, least: expect.closeTo(0.12, 1) }); expect(await turn('old')).toEqual({ look: false, least: 1 });
});
