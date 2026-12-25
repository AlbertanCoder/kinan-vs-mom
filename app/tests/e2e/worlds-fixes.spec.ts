import { expect, test, type Page } from '@playwright/test';

/* 2026-12-26, the old bugs of Worlds 1 to 15 that the Christmas bug hunt turned up: monsters stood still for good after the dog's bark and after
   Dad's hose, Glitchy promised a safe path in Worlds 12 to 15 and made none, and seven levels showed a present past the finish. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
type Win = Window & { __k11?: unknown; KinanLevels?: { ready: boolean } };
test.setTimeout(180_000);
/* `code` runs in the page with: go(id) a level, W() the world, st(keys) one frame, wait(n) */
async function run<R>(page: Page, code: string): Promise<R> {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, JSON.stringify({ unlocked: 60, beaten: [], introSeen: true, portraitOk: true, tough: 'medium', toughSet: true })); });
  await page.goto(URL); await page.waitForFunction(() => !!(window as Win).__k11 && !!(window as Win).KinanLevels?.ready);
  const out = await page.evaluate((src) => (0, eval)(src) as unknown, `(() => { const k = window.__k11, W = () => k.petWorld(), O = { left: false, right: false, jump: false, down: false, up: false, fire: false, tapJump: false, tapFire: false };
    const st = (i) => { k.storyStop(); k.step(1, { ...O, ...i }); }, wait = (n) => { for (let i = 0; i < n; i++) st(); }, go = (id) => { k.playLevel(id); k.storyStop(); k.godMode(true); wait(3); };
    const walks = (f) => f.alive && !f.arena && !f.hidden && !f.flee && ['walker', 'hopper', 'flyer'].includes(f.def.beh) && Math.abs(f.vx) > 0.01, near = (d) => W().foes.filter((f) => walks(f) && Math.abs(f.x - W().P.x) < d);
    /* who of them has not moved n frames later */
    const still = (list, n) => { const at = list.map((f) => f.x), moved = list.map(() => false); for (let i = 0; i < n; i++) { st(); list.forEach((f, j) => { if (Math.abs(f.x - at[j]) > 3) moved[j] = true; }); } return list.filter((f, j) => f.alive && !moved[j]).map((f) => f.def.kind); };
    ${code} })()`);
  expect(errors).toEqual([]); return out as R;
}

test('after the dog\'s bark everybody walks, hops and flies on, in every world', async ({ page }) => {
  const r = await run<{ n: number; stuck: string[] }>(page, `let n = 0; const stuck = [];
    for (const id of ['1-1', '2-2', '3-4', '4-2', '5-3', '6-5', '7-2', '8-3', '9-2', '10-3', '11-2', '12-2', '13-1', '14-3', '15-2']) { go(id);
      for (const x of [300, 1100, 1900]) { W().P.x = x; wait(20); const list = near(420); for (const f of list) { f.goVx = f.vx; f.stun = 90; f.vx = 0; } n += list.length; wait(95); if (Math.abs(W().P.x - x) > 200) continue; for (const q of still(list, 120)) stuck.push(id + ' ' + q); } }
    return { n, stuck };`);
  expect(r.n, 'monsters that were barked at').toBeGreaterThan(40); expect(r.stuck).toEqual([]);
});

test('Dad\'s hose lets go: whoever got away goes on walking or flying', async ({ page }) => {
  const r = await run<{ n: number; stuck: string[] }>(page, `let n = 0; const stuck = [], R = Math.random, seen = () => W().foes.filter((f) => f.alive && f.x > W().camX - 10 && f.x < W().camX + 442);
    for (const id of ['1-2', '3-1', '5-1', '7-1', '9-1', '11-1', '12-1', '13-2', '14-1', '15-1']) for (const x of [420, 1000, 1700, 2300]) {
      go(id); W().P.x = x; wait(20); Math.random = () => 0.1; k.famCall('dad'); let held = new Set(), was = false;
      for (let i = 0; i < 500; i++) { st(); const f = seen(), h = f.filter((q) => q.vx === 0 && q.vacKeep !== 0 && q.def.beh !== 'thrower'); if (f.length && h.length >= f.length * 0.6) { was = true; held = new Set(h); } else if (was) break; }
      Math.random = R; const list = [...held].filter((f) => f.alive); if (!was || !list.length) continue; n += list.length; for (const q of still(list, 260)) stuck.push(id + ' x' + x + ' ' + q); }
    return { n, stuck };`);
  expect(r.n, 'monsters that got away from the hose').toBeGreaterThan(5); expect(r.stuck).toEqual([]);
});

test('Worlds 12 to 15: Glitchy\'s safe path is really there, and it carries him over', async ({ page }) => {
  const r = await run<{ n: number; bad: string[] }>(page, `let n = 0; const bad = [], ask = document.querySelector('#glitchyAsk');
    for (const id of ['12-1', '12-castle', '13-2', '13-7', '14-1', '14-4', '15-1', '15-castle']) { go(id); const pits = W().L.s2.hazards.length;
      for (let j = 0; j < pits; j += 2) { go(id); k.godMode(false); k.clearFoes(); const Z = W().L.s2.hazards[j]; if (Z.soft) continue; const c0 = Math.round(Z.x0 / 16), c1 = Math.round(Z.x1 / 16), P = () => W().P; n++;
        for (let t = 0; t < 9 && ask.hidden; t++) { k.place((c0 + c1) / 2 * 16 - 5, 13 * 16 - 4); P().hp = 1; P().inv = 0; P().onGround = false; for (let i = 0; i < 260 && !P().dead; i++) st(); for (let i = 0; i < 400 && P().dead && ask.hidden; i++) st(); }
        if (ask.hidden) { bad.push(id + ' c' + c0 + ' never asked'); continue; } document.querySelector('#glitchyYes').click(); wait(3);
        let row = 13; while (row > -12 && W().solid(c0 - 1, row - 1)) row--;   /* (World 15: the top of the tower he glides from) */
        k.place((c0 - 1) * 16 + 3, row * 16 - 16); P().inv = 0; wait(3); for (let i = 0; i < 700 && P().x + 5 < (c1 + 0.6) * 16 && P().y < 13 * 16 && !P().dead; i++) st({ right: true });
        if (P().x + 5 < (c1 + 0.5) * 16 || P().y >= 13 * 16) bad.push(id + ' c' + c0 + ' stopped at c' + Math.round(P().x / 16) + ' r' + Math.round(P().y / 16) + (P().dead ? ' lost' : '')); } }
    return { n, bad };`);
  expect(r.n).toBeGreaterThan(12); expect(r.bad).toEqual([]);
});

test('Worlds 1 to 15: no present he can see and never open, because it is past the finish', async ({ page }) => {
  const past = await run<string[]>(page, `const out = []; for (const q of KinanLevels.list()) { const id = typeof q === 'string' ? q : q.id; if (/^xmas/.test(id)) continue; k.playLevel(id); k.storyStop(); const L = W().L; if (!L || !L.goal) continue;
      for (const g in L.gifts) if (g % L.w > Math.floor(L.goal.x / 16)) out.push(id + ' c' + g % L.w); } return out;`);
  expect(past).toEqual([]);
});
