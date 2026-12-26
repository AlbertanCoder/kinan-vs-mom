import { expect, test, type Page } from '@playwright/test';

/* The big editor, step 4 (2026-12-25): rules (WHEN, IF, DO), goals and the story before and after (builder/rules.js). */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
const KEY = 'kinan-remaster-v1';
const SAVE = { unlocked: 1, beaten: [], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, beltSeen: 0, bTour: 1, bPower: 1, bonus3dMoved: true, bah12: true, bLearn: { point: 1 } };
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
let errors: string[] = [];
test.setTimeout(150_000);
test.beforeEach(() => { errors = []; });
test.afterEach(() => { expect(errors).toEqual([]); });

const run = <R, A>(page: Page, f: (k: Any, a: A) => R, a?: A): Promise<R> => page.evaluate(([src, arg]) => new Function('k', 'a', `return (${src})(k, a)`)((window as Any).__k11, arg), [f.toString(), a] as [string, A]) as Promise<R>;
async function open(page: Page, all = true) {
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(([k, a]) => { if (!localStorage.getItem('seeded')) { localStorage.setItem('seeded', '1'); localStorage.setItem(k, a); localStorage.setItem(k + '-backup', a); } }, [KEY, JSON.stringify(SAVE)]);
  await page.goto(BASE); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready && !!w.KV_RULES && !!w.KV_BUILDER; });
  if (all) await page.evaluate(() => { (window as Any).KV_TRY = 1; });
}
const press = async (page: Page, q: string) => { await page.locator(q).first().waitFor({ state: 'attached' }); await page.evaluate((s) => (document.querySelector(s) as HTMLElement).click(), q); };
const saved = (page: Page): Promise<Any> => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).builds.slice(-1)[0], KEY);
async function drag(page: Page, x: number, y: number, x1: number, y1: number) {
  const at = (a: number, b: number) => run(page, (k, q: number[]) => { const s = k.builder.state(), r = document.querySelector('.stage canvas')!.getBoundingClientRect(); return [r.left + ((q[0] + 0.5) * 16 - s.cam) * s.zoom / 432 * r.width, r.top + ((q[1] + 0.5) * 16 - s.camY) * s.zoom / 432 * r.width]; }, [a, b]);
  const p = await at(x, y), e = await at(x1, y1); await page.mouse.move(p[0], p[1]); await page.mouse.down(); await page.mouse.move((p[0] + e[0]) / 2, (p[1] + e[1]) / 2, { steps: 4 }); await page.mouse.move(e[0], e[1], { steps: 4 }); await page.mouse.up();
}
/* a short level with this in it, played for some steps standing still; what the rules know then */
async function play(page: Page, o: Any, steps = 60) {
  await run(page, (k, q: Any) => { k.builder.make('short'); const b = k.builder.build(); Object.assign(b.x, q.x || {}); for (const n of ['foes', 'candles', 'start']) if (q[n]) b[n] = q[n]; if (q.wall) { const g = k.builder.makers(); void g; } }, o);
  await press(page, '#bPlay'); await page.waitForTimeout(120); await run(page, (k, n: number) => k.step(n, { left: false, right: false, jump: false }), steps);
  return run(page, (k) => k.builder.rules().peek());
}
const SPOT = (n: number, x: number, y: number, w: number, h: number) => ['spot', x, y, w, h, n];

test('a rule made with taps, spot and all: saved, read as a sentence, undone', async ({ page }) => {
  await open(page); await run(page, (k) => { k.builder.make('short'); k.builder.view(0, 0); }); await press(page, '#pwRules'); await press(page, '#rlNew');
  await press(page, '[data-chip="w:s"]'); await press(page, '[data-id="new"]'); await drag(page, 10, 7, 13, 10); await expect(page.locator('.rpart.rw')).toContainText('spot A');
  await press(page, '.rword.rnew'); await press(page, '[data-id="say"]'); await page.locator('.rtxt').fill('<b>Boo</b>!'); await page.locator('.rtxt').blur(); await press(page, '[data-chip="d0:p"]'); await press(page, '[data-id="MOM"]');
  let b = await saved(page); expect(b.x.t).toEqual([['spot', 10, 7, 4, 4, 0]]); expect(b.x.rules).toEqual([{ w: { k: 'spot', s: 0 }, i: { k: '' }, d: [{ k: 'say', p: 'MOM', t: 'bBoo/b!' }] }]);
  await press(page, '#rlBack'); await expect(page.locator('.rrow')).toHaveText('WHEN Kinan gets to spot A DO Mom says "bBoo/b!"'); await press(page, '#cdOk'); await press(page, '#bUndo'); b = await saved(page); expect(b.x.rules[0].d[0].p).toBe('KINAN');
});

test('from the first day: a starter set is open, the rest shows a lock and a hint', async ({ page }) => {
  await open(page, false); await run(page, (k) => k.builder.make('short')); await press(page, '#pwRules'); await press(page, '#rlNew'); await press(page, '.rword.rw');
  expect(await page.locator('[data-one]:not(.locked)').count()).toBe(5); await press(page, '[data-id="every"]'); await expect(page.locator('#xSay')).toContainText('🔒'); await press(page, '[data-id="hurt"]'); expect((await saved(page)).x.rules[0].w.k).toBe('hurt');
  await press(page, '#rlBack'); await press(page, '[data-rt=goal]'); await press(page, '[data-goal=alive]'); expect((await saved(page)).x.goal).toEqual({ k: 'alive', s: 60 });
});

test('every WHEN, every IF and every DO runs without an error', async ({ page }) => {
  await open(page); const Q = await run(page, (k) => { k.builder.make('short'); const r = k.builder.rules(), f = (a: Any[]) => a.map((z) => z[0]); return { w: f(r.WHEN), i: f(r.IF), d: f(r.DO).filter((z: string) => z !== 'win') }; });
  expect([Q.w.length, Q.i.length, Q.d.length]).toEqual([12, 9, 16]);
  const x = { t: [SPOT(0, 4, 4, 6, 7), SPOT(1, 16, 4, 4, 7)], nums: [{ id: 'n1', name: 'Keys' }], foes: [{ id: 'e1', name: 'Zed', look: 'f:sock' }] };
  for (let at = 0; at < Q.d.length; at += 4) { const rules = Q.d.slice(at, at + 4).flatMap((d: string, j: number) => [{ w: { k: 'start' }, d: [{ k: d, s: 1, f: 'e1', c: 'n1', m: 1 }] }, { w: { k: 'every', n: 3 }, i: { k: Q.i[(at + j) % 9], c: 'n1', n: 1 }, d: [{ k: d, s: j % 2, f: 'sock', g: j, v: j, y: 'rain' }] }]); const p = await play(page, { x: { ...x, rules }, foes: [[12, 10, 'sock', 'e1'], [20, 10, 'sock']] }, 700); expect(p.log).toBeGreaterThan(4); }
  const all = Q.w.map((w: string) => ({ w: { k: w, s: 0, f: '', c: 'n1', n: 1 }, d: [{ k: 'num', c: 'n1', m: 1 }] })); const p = await play(page, { x: { ...x, rules: all } }, 700); expect(p.nums.n1).toBeGreaterThan(3);
});

test('what they do: blocks go and come back, an enemy appears, counting, flying to a spot, lights, hearts, winning', async ({ page }) => {
  await open(page);
  const D = async (d: Any[], x: Any = {}, n = 60) => play(page, { x: { t: [SPOT(0, 14, 11, 3, 2), SPOT(1, 20, 6, 3, 5)], rules: [{ w: { k: 'start' }, d }], ...x } }, n);
  await D([{ k: 'open', s: 0 }]); expect(await run(page, (k) => { k.step(400, { right: true }); return k.where().x; })).toBeLessThan(320);   /* he falls into the hole: a new try from the start */
  expect((await D([{ k: 'foe', s: 1, f: 'sock' }, { k: 'foe', s: 1, f: 'snowman' }])).foes).toBe(2);
  expect((await D([{ k: 'num', c: 'n1', m: 1 }], { nums: [{ id: 'n1', name: 'Keys' }] })).nums).toEqual({ n1: 1 }); await expect(page.locator('#rlHud')).toContainText('Keys 1');
  await D([{ k: 'go', s: 1 }]); expect(await run(page, (k) => k.where().x)).toBeGreaterThan(300);
  expect((await D([{ k: 'light', o: 0 }])).dark).toBe(true); const h = await D([{ k: 'heart' }, { k: 'candles' }]); expect([h.hp, h.got]).toEqual([4, 5]);
  await D([{ k: 'win' }]); await expect(page.locator('#bAgain')).toBeVisible({ timeout: 10_000 });
});

test('slow enemies are slow, and quick again after five seconds', async ({ page }) => {
  await open(page); const far = async (d: Any[]) => { await play(page, { x: { rules: [{ w: { k: 'start' }, d }] }, foes: [[20, 10, 'sock']] }, 5); return run(page, (k) => { const x = () => k.builder.rules().peek().at[0], go = (n: number) => { let s = 0, was = x(); for (let i = 0; i < n; i++) { k.step(1, {}); s += Math.abs(x() - was); was = x(); } return s; }; const a = go(200); go(120); return [a, go(200)]; }); };
  const slow = await far([{ k: 'slow' }]), quick = await far([{ k: 'party' }]); expect(slow[0]).toBeLessThan(quick[0] * 0.6); expect(slow[1]).toBeGreaterThan(quick[1] * 0.8);
});

test('the goals: every candle, all the enemies, stay alive, beat the clock; the flag alone does not win then', async ({ page }) => {
  await open(page);
  await play(page, { x: { goal: { k: 'candles' } }, candles: [[33, 10], [36, 10]] }, 1); await expect(page.locator('#rlHud')).toContainText('2 to go'); await run(page, (k) => k.step(480, { right: true })); await expect(page.locator('#bAgain')).toBeVisible({ timeout: 10_000 });
  await play(page, { x: { goal: { k: 'foes' }, rules: [{ w: { k: 'time', n: 5 }, d: [{ k: 'clear' }] }] }, foes: [[14, 10, 'sock']] }, 330); await expect(page.locator('#bAgain')).toBeVisible({ timeout: 10_000 });
  await play(page, { x: { goal: { k: 'alive', s: 15 } } }, 100); await expect(page.locator('#bAgain')).toBeHidden(); await run(page, (k) => k.step(820, {})); await expect(page.locator('#bAgain')).toBeVisible({ timeout: 10_000 });
  await play(page, { x: { goal: { k: 'clock', s: 15 } } }, 880); await run(page, (k) => k.step(30, {})); await expect(page.locator('#toast')).toContainText('Time'); await page.waitForTimeout(1900); expect((await run(page, (k) => k.builder.rules().peek())).clock).toBeLessThan(400);
  await play(page, { x: { goal: { k: 'alive', s: 120 } }, start: [30, 10] }, 1); expect(await run(page, (k) => { k.step(700, { right: true }); return k.builder.rules().peek().over; })).toBe(false);
});

test('the story: before the level it waits for them, after the last flag they talk first; while building it is told once', async ({ page }) => {
  await open(page); await run(page, (k) => { k.builder.make('short'); const b = k.builder.build(); b.x.scene = { a: [{ p: 'MOM', t: 'Who ate <the> cake?' }], z: [{ p: 'DAD', t: 'Well done!' }] }; b.x.goal = { k: 'candles' }; b.candles = [[6, 10]]; });
  await press(page, '#bPlay'); await expect(page.locator('#dialog')).toBeVisible(); await expect(page.locator('#dtext')).toContainText('Who ate the cake?'); await expect(page.locator('#bBackBtn')).toBeHidden(); expect((await run(page, (k) => k.builder.rules().peek())).t).toBe(0);
  await press(page, '#dialog'); await page.waitForTimeout(60); if (await page.locator('#dialog').isVisible()) await press(page, '#dialog'); await expect(page.locator('#dialog')).toBeHidden(); await expect(page.locator('#bBackBtn')).toBeVisible();
  await run(page, (k) => k.step(120, { right: true })); await expect(page.locator('#dtext')).toContainText('Well done!', { timeout: 8000 }); await press(page, '#dialog'); await page.waitForTimeout(60); if (await page.locator('#dialog').isVisible()) await press(page, '#dialog'); await expect(page.locator('#bEdit')).toBeVisible();
  await press(page, '#bEdit'); await press(page, '#bPlay'); await page.waitForTimeout(300); await expect(page.locator('#dialog')).toBeHidden();
});

test('a broken save plays; rules that chase each other never stop the game; a plain level is as it was', async ({ page }) => {
  await open(page);
  await play(page, { x: { rules: [7, { w: 'x' }, { w: { k: 'spot', s: 99 }, d: 'no' }, { w: { k: 'start' }, d: [{ k: 'say', t: { a: 1 } }, { k: 'foe', f: 'nobody', s: 5 }, { k: 'num', c: 'zz' }] }], goal: { k: 'fly', s: -1 }, scene: { a: 'no', z: [4] }, nums: [{ id: 'n1' }, null] } }, 90);
  const p = await play(page, { x: { t: [SPOT(0, 3, 4, 8, 7), SPOT(1, 16, 4, 6, 7)], rules: [{ w: { k: 'spot', s: 0 }, d: [{ k: 'go', s: 1 }] }, { w: { k: 'spot', s: 1 }, d: [{ k: 'go', s: 0 }] }, { w: { k: 'foe', f: '' }, d: [{ k: 'foe', f: 'sock', s: 1 }, { k: 'foe', f: 'sock', s: 1 }, { k: 'clear' }] }, { w: { k: 'power' }, d: [{ k: 'power', u: 'toque' }] }, { w: { k: 'start' }, d: [{ k: 'power', u: 'toque' }, { k: 'clear' }] }] }, foes: [[20, 10, 'sock']] }, 600);
  expect(p.foes).toBeLessThanOrEqual(24); expect(p.over).toBe(false);
  expect((await play(page, {}, 30)).t).toBe(0); await expect(page.locator('#rlHud')).toBeHidden();
});

for (const id of ['rules', 'goal', 'story']) test(`the lesson "${id}" can be done from its first bubble to the end`, async ({ page }) => {
  await open(page); await run(page, (k, l: string) => k.builder.startLesson(l), id); await press(page, '#pwRules');
  if (id === 'rules') { await press(page, '#rlNew'); await press(page, '.rword.rw'); await press(page, '[data-id="foe"]'); await press(page, '.rword.rnew'); await press(page, '[data-id="open"]'); await expect(page.locator('.rpart.rd').first()).toContainText('spot A'); }
  if (id === 'goal') { await press(page, '[data-rt=goal]'); await press(page, '[data-goal=candles]'); }
  if (id === 'story') { await press(page, '[data-rt=story]'); await press(page, '[data-add=a]'); await page.locator('[data-line="a:0"]').fill('Clean your room!'); await page.locator('[data-line="a:0"]').blur(); }
  await expect(page.locator('#mkTour')).toContainText('Play'); await press(page, '#cdOk'); await press(page, '#bPlay'); await page.waitForTimeout(200);
  if (id === 'story') { await expect(page.locator('#dtext')).toContainText('Clean your room!', { timeout: 8000 }); for (let i = 0; i < 2 && await page.locator('#dialog').isVisible(); i++) { await press(page, '#dialog'); await page.waitForTimeout(60); } }
  /* he goes to the enemy, jumps on it, and then to the flag */
  await run(page, (k) => { for (let i = 0; i < 2400; i++) { const q = k.builder.makers().peek(), r = k.builder.rules().peek(); if (r.over || q.x > 560) return; const d = r.at.length ? r.at[0] - q.x : 999, right = d > 0, j = r.at.length > 0 && Math.abs(d) < 44; k.step(1, { right: right && (!q.air || d > 4), left: !right && (!q.air || d < -4), jump: j || q.air, tapJump: j && !q.air }); } });
  await expect(page.locator('#lsBack')).toBeVisible({ timeout: 15_000 });
});
