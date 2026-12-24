/* THE EIGHT FINDINGS OF THE WHOLE PLAY-THROUGH (2026-12-24): somebody played the special from the first level to the ending on easy, medium and hard */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, type Page } from '@playwright/test';

const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html?devtools=1&xmas=1`;
type Hold = { left: boolean; right: boolean; jump: boolean; fire: boolean; tapJump?: boolean };
type Hero = { x: number; y: number; w: number; h: number; vx: number; vy: number; hp: number; inv: number; dead: number; onGround: boolean };
type Arena = { state: string; gateL: number; gateR: number; floorY: number; shots: { roll?: boolean }[]; cap: { x: number; y: number } | null; capHeld: boolean; log: { ev: string; atk?: string }[]; boss: { state: string; cur: string; t: number; phase: number; hp: number; x: number; w: number };
  xf: { phase: number; rt: number; act: number; mid: number; want: number; early?: number; flew: number; ball: { st: string; x: number }; birds: { st: string }[] } };
type Top = { state: string; hits: number; summitY: number; x0: number; tree?: unknown; crab: { st: string } | null; C?: { top: number; f: { st: string } | null } };
type W = { __k11: { tough: (k: string) => void; playLevel: (id: string) => void; storyStop: () => void; teleport: (x: number) => void; step: (n: number, h?: Hold) => void; freeze: (on: boolean) => void; levelInfo: () => { id: string | null }; film: () => string | null; xmasOpenBox: (n: number) => void; audioInfo: () => { song: string | null };
  petWorld: () => { P: Hero; L: { arena: Arena; s2: { bosses: Top[] }; popups?: unknown } } }; KinanLevels: { ready: boolean }; OFF: Hold; enter: (id: string, t: string) => Promise<Arena>; walk: (x: number) => void };
const open = async (page: Page) => {
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as W).__k11 && (window as unknown as W).KinanLevels.ready);
  await page.evaluate(() => {
    const w = window as unknown as W; w.OFF = { left: false, right: false, jump: false, fire: false };
    w.enter = async (id, t) => {
      const k = w.__k11; k.tough(t); k.playLevel(id); await new Promise((s) => setTimeout(s, 300)); k.storyStop();
      const A = k.petWorld().L.arena; k.teleport((A.gateL - 2) * 16); for (let i = 0; i < 300 && A.state === 'wait'; i++) k.step(1, { ...w.OFF, right: true }); k.step(1, w.OFF); return A;
    };
    w.walk = (x) => { const P = () => w.__k11.petWorld().P; for (let i = 0; i < 600; i++) { P().hp = 3; const d = x - (P().x + 5); if (Math.abs(d) < 4) break; w.__k11.step(1, { ...w.OFF, left: d < 0, right: d > 0 }); } w.__k11.step(8, w.OFF); };
  });
};
test.setTimeout(150_000);

for (const t of ['medium', 'hard']) test(`1. the seesaw (${t}): a landing before they all sit scares them ONCE; the plank throws him off and he can wait`, async ({ page }) => {
  await open(page);
  const r = await page.evaluate(async (d) => {
    const w = window as unknown as W, k = w.__k11, A = await w.enter('xmas-2', d), X = A.xf, P = () => k.petWorld().P;
    w.walk(X.ball.x); w.walk(X.mid + X.want * 56); const plate = X.ball.st, high = X.mid - X.want * 56;
    k.step(22, w.OFF); P().x = high - 5; P().y -= 30; P().vy = 1; P().vx = 0;   /* he lands on the end while they are still coming, and touches nothing */
    k.step(40, w.OFF); const far = Math.abs(P().x + 5 - high), ground = P().onGround; k.step(60, w.OFF);
    return { plate, early: X.early || 0, far: far > 24, ground, sit: X.birds.filter((q) => q.st === 'sit').length, hp: P().hp };
  }, t);
  expect(r).toEqual({ plate: 'plate', early: 1, far: true, ground: true, sit: 4, hp: 3 });
});

test('2. the opening on slow internet: Skip is there at once and goes to the level; Escape too', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  let hold = true; await page.route(/film\/xmas-opening\.js|three\.module\.js/, async (r) => { while (hold) await new Promise((s) => setTimeout(s, 100)); await r.continue().catch(() => { /* the page is gone */ }); });
  await open(page); await page.locator('#owPlay').click();
  const skip = page.locator('.xfwait button'); await expect(skip).toBeVisible({ timeout: 1500 }); expect((await skip.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await expect(page.locator('.xfwait')).toContainText('about to start');
  await page.locator('.xfwait').click({ position: { x: 40, y: 200 } }); expect(await page.evaluate(() => (window as unknown as W).__k11.film())).toBe('opening');   /* a touch beside it starts nothing */
  await skip.click(); await page.waitForFunction(() => (window as unknown as W).__k11.levelInfo().id === 'xmas-1', undefined, { timeout: 5000 });
  await expect(page.locator('.xfwait')).toHaveCount(0); hold = false; await page.waitForTimeout(1500);   /* the file comes after all: nothing starts any more */
  expect(await page.evaluate(() => [document.querySelectorAll('.xo').length, (window as unknown as W).__k11.film()])).toEqual([0, null]);
  hold = true; await page.evaluate(() => (window as unknown as W).__k11.xmasOpenBox(3)); await expect(page.locator('.xfwait button')).toBeVisible();
  await page.keyboard.press('Escape'); await expect(page.locator('.xfwait')).toHaveCount(0); hold = false;
  expect(errors).toEqual([]);
});

test('2b. an opening that does not come at all: six seconds, then the level', async ({ page }) => {
  await page.route(/film\/xmas-opening\.js/, () => { /* never answered */ });
  await open(page); const t0 = Date.now(); await page.locator('#owPlay').click();
  await page.waitForFunction(() => (window as unknown as W).__k11.levelInfo().id === 'xmas-1', undefined, { timeout: 15_000 });
  expect(Date.now() - t0).toBeLessThan(10_000); await expect(page.locator('.xfwait')).toHaveCount(0);
});

const said = (page: Page, words: RegExp) => page.waitForFunction((s) => new RegExp(s).test(document.querySelector('#storyLine')?.textContent || ''), words.source, { timeout: 25_000 });
const gone = (page: Page) => page.evaluate(async () => { const t = document.querySelector<HTMLElement>('#storyLine')!; for (let i = 0; i < 100 && !t.hidden; i++) await new Promise((q) => setTimeout(q, 100)); t.textContent = ''; });
const die = (page: Page) => page.evaluate(() => { const P = (window as unknown as W).__k11.petWorld().P; P.hp = 0; P.inv = 0; P.y = 9000; });
test('3. the squirrel on top of the tree: "when he is DIZZY, jump on his head", and again after a lost try', async ({ page }) => {
  await open(page);
  await page.evaluate(() => { const k = (window as unknown as W).__k11; k.playLevel('xmas-25'); });
  await page.waitForFunction(() => (window as unknown as W).__k11.levelInfo().id === 'xmas-25');
  const up = () => page.evaluate(() => { const k = (window as unknown as W).__k11, { P, L } = k.petWorld(), B = L.s2.bosses.find((q) => q.summitY != null)!; if (B.state !== 'crab') { B.state = 'rise'; P.hp = 5; P.x = B.x0 + 30; P.y = B.summitY - P.h - 1; P.vy = 0; } return B.state; });
  await expect.poll(up).toBe('crab'); await said(page, /When he is DIZZY, detective, jump on his head/);
  await gone(page); await die(page); await said(page, /When he is DIZZY, detective, jump on his head/);
});

test('4. the night foreman: no pipe along the floor while he stands on Kinan', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(async () => {
    const w = window as unknown as W, k = w.__k11, out: [string, number, number][] = [];
    for (const d of ['medium', 'hard']) {
      const A = await w.enter('xmas-21', d), b = A.boss; let pipes = 0, near = 0, falls = 0; b.phase = 2; k.step(200, w.OFF);
      for (let i = 0; i < 2600; i++) {
        const P = k.petWorld().P, close = i < 1700, was = b.state; P.hp = 3; P.inv = 99; P.x = close ? b.x + b.w / 2 - 5 + 20 : A.gateL * 16 + 40; A.xf.rt = 999;
        k.step(1, w.OFF); if (was === 'windup' || b.state !== 'windup') continue;   /* (what he winds up for: a pipe thrown at somebody he stands on is gone the same moment, with a heart) */
        if (b.cur === 'roll') { if (close) near++; else pipes++; } else if (close) falls++;
      }
      out.push([d, near, pipes > 0 && falls > 1 ? 1 : 0]);
    }
    return out;
  });
  expect(r).toEqual([['medium', 0, 1], ['hard', 0, 1]]);   /* (from further away he still throws them) */
});

test('5. Santa Claws: the cap taken while he stands says to wait, while he sits to offer it', async ({ page }) => {
  await open(page);
  const take = (id: string, st: string) => page.evaluate(async ([i, s]) => {
    const w = window as unknown as W, k = w.__k11, A = await w.enter(i, 'medium'), P = k.petWorld().P, said: string[] = []; k.freeze(true);
    const f = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function (this: CanvasRenderingContext2D, t: string, ...a: [number, number]) { said.push(String(t)); return f.call(this, t, ...a); } as typeof f;
    A.boss.state = s; A.boss.t = 200; A.cap = { x: P.x + 5, y: P.y + 8, ...{ t: 0 } }; k.step(2, w.OFF); k.freeze(false); await new Promise((q) => setTimeout(q, 200)); CanvasRenderingContext2D.prototype.fillText = f; return said.find((q) => /^GOT IT/.test(q)) || '';
  }, [id, st]);
  expect(await take('xmas-3', 'pace')).toBe('GOT IT! WAIT TILL HE SITS DOWN'); expect(await take('xmas-3', 'tired')).toBe('GOT IT! OFFER IT TO THE KING');
});

test('6. the yak on the wheel: stand on the cracked ice, then JUMP AWAY, and again after a lost try', async ({ page }) => {
  await open(page);
  await page.evaluate(() => { const k = (window as unknown as W).__k11; k.playLevel('xmas-27'); });
  await page.waitForFunction(() => (window as unknown as W).__k11.levelInfo().id === 'xmas-27');
  await expect.poll(() => page.evaluate(() => { const { P, L } = (window as unknown as W).__k11.petWorld(), B = L.s2.bosses.find((q) => q.C)!; if (B.state !== 'fight') { P.hp = 5; P.x = B.x0 + 60; P.y = B.summitY - P.h - 1; P.vy = 0; } return B.state; }), { timeout: 20_000 }).toBe('fight');
  await said(page, /Stand on the CRACKED ice, then JUMP AWAY/); await gone(page);
  await die(page); await said(page, /Stand on the CRACKED ice, then JUMP AWAY/);
});

test('7. everything the two films say is on the offline list', () => {
  const root = join(process.cwd(), '..'), sw = readFileSync(join(root, 'sw.js'), 'utf8'), list = /FILM_VOICES = \[([^\]]*)\]/.exec(sw)![1];
  let n = 0; for (const f of ['xmas-opening', 'xmas-ending']) { const s = readFileSync(join(root, 'film', f + '.js'), 'utf8'), a = s.indexOf('const LINES'); for (const m of s.slice(a, s.indexOf('};', a)).matchAll(/'([0-9a-f]{8})'\]/g)) { n++; expect(list, f + ' ' + m[1]).toContain(m[1]); } }
  expect(n).toBe(24); expect(sw).toContain('.concat(FILM_VOICES)');
});

test('8. the ending again from the map: a touch or a key during it does not start the title tune', async ({ page }) => {
  await page.route(/film\/xmas-ending\.js/, (r) => r.fulfill({ contentType: 'text/javascript', body: 'window.XmasEnding={play(o){if(o.onStart)o.onStart();return {stop(){}};}};' }));
  await open(page); await page.evaluate(() => (window as unknown as W).__k11.xmasOpenBox(3)); await page.waitForFunction(() => !document.querySelector('.xfwait'));
  await page.keyboard.press('a'); await page.mouse.click(300, 200); await page.waitForTimeout(300);
  expect(await page.evaluate(() => (window as unknown as W).__k11.audioInfo().song)).toBeNull();
});
