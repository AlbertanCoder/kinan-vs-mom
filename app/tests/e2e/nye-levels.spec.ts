import { expect, test, type Page } from '@playwright/test';

/* PAST MOM'S BEDTIME, the New Year's Eve special (index.html, levels/nye/, tools/season2/nye.py): its map and saves, the levels, the flags, the fights,
   the films and the fireworks. It has a save of its own (progress.nye) and never touches Christmas or the main story. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Toy = { k: string; x: number; y: number; w: number; st: string; i: number; c: number; total: number; done: boolean; tick: unknown; wish?: unknown };
type FW = { lv: number; peak: number; flashes: number[]; booms: { at: number; p: number }[]; cap: () => number; clock: number };
type Nye = { screen: (o: object) => void; film: (n: string) => Promise<void>; filmState: () => { i: number; n: number; log: string[]; err: string | null } | null; filmStep: (s: number) => void;
  set: (o: object) => void; save: () => Record<string, number>; tough: (t: string) => void; fw: () => FW; lines: () => Record<string, unknown>; clean: (o: unknown) => object };
type Game = { playLevel: (id: string) => void; storyStop: () => void; clearFoes: () => void; step: (n: number, h: object) => void; arenaBot: (n: number) => void; place: (x: number, y: number) => void; teleport: (x: number) => void; godMode: () => void;
  levelInfo: () => { id: string | null; goal: { tx: number } }; progress: () => { nye?: Record<string, number>; xmas: object; levelsBeaten: object; lite?: boolean };
  petWorld: () => { P: { x: number; y: number; w: number; h: number; hp: number; max: number; inv: number; dead: number; vx: number; onGround: boolean };
    L: { w: number; cleared?: boolean; tw: { t4: Toy[] }; arena?: { gateL: number; gateR: number; state: string; boss: { hp: number } }; s2: { cps: { x: number; y: number }[] } } } };
type Win = Window & { __k11: Game; __nye: Nye; KinanLevels: { ready: boolean; get: (id: string) => { secrets?: unknown[] } | null }; T4?: unknown };
const IDS = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `ny-${n}`);

test.setTimeout(150_000);
async function open(page: Page) {
  const errors: string[] = []; page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); }); page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).__nye && (window as unknown as Win).KinanLevels?.ready); return errors;
}

for (const id of IDS) test(`${id}: loads clean, and every flag is on real ground, a rest, and near the last one`, async ({ page }) => {
  const errors = await open(page);
  const r = await page.evaluate((lvl) => {
    const k = (window as unknown as Win).__k11, none = { left: false, right: false, jump: false }; k.playLevel(lvl); k.storyStop(); k.step(3, none);
    const G = () => k.petWorld(), n = G().L.s2.cps.length, bad: string[] = [];
    const saves = [0, ...G().L.s2.cps.map((c) => c.x / 16), G().L.arena ? G().L.arena!.gateL : G().L.w].sort((a, b) => a - b), longest = Math.max(...saves.slice(1).map((c, i) => c - saves[i]));
    for (let i = 0; i < n; i++) {
      const c = G().L.s2.cps[i]; if (G().L.arena && c.x / 16 > G().L.arena!.gateL) continue;
      G().P.hp = G().P.max; k.teleport(c.x + 3); G().P.x = c.x + 3; G().P.y = c.y - G().P.h; k.step(4, none); G().P.inv = 0; G().P.hp = 0; G().P.dead = 1; for (let f = 0; f < 400 && G().P.dead; f++) k.step(1, none);
      const at = G().P.x; k.step(240, none); if (Math.abs(at - c.x) > 4 || G().P.hp < G().P.max || G().P.y > c.y + 8 || G().P.dead) bad.push(`flag ${i} at column ${Math.round(c.x / 16)}: back ${Math.round(at - c.x)}, hearts ${G().P.hp}`);
    }
    return { bad, longest, toys: G().L.tw.t4.length };
  }, id);
  expect(r.bad).toEqual([]); expect(r.longest).toBeLessThan(125); expect(r.toys).toBeGreaterThanOrEqual(3); expect(errors).toEqual([]);
});

for (const tough of ['easy', 'medium', 'hard']) test(`every fight can be won on ${tough}, and the way opens`, async ({ page }) => {
  const errors = await open(page);
  for (const id of IDS.slice(0, 6)) {
    const r = await page.evaluate(([lvl, t]) => {
      const w = window as unknown as Win, k = w.__k11; w.__nye.tough(t); k.playLevel(lvl); k.storyStop(); k.step(5, {}); const G = () => k.petWorld(), A = G().L.arena!; k.teleport((A.gateL + 3) * 16); let f = 0;
      for (; f < 1400 && A.state !== 'open'; f++) { G().P.hp = G().P.max; k.arenaBot(10); }
      return { state: A.state, hp: A.boss.hp };
    }, [id, tough]);
    expect(r, `${id} on ${tough}`).toEqual({ state: 'open', hp: 0 });
  }
  expect(errors).toEqual([]);
});

test('the map: only Sydney is open at first, the bonus and the secret never block the way, and the save is its own', async ({ page }) => {
  const errors = await open(page), before = await page.evaluate(() => { const p = (window as unknown as Win).__k11.progress(); return JSON.stringify([p.xmas, p.levelsBeaten]); });
  await page.evaluate(() => { const n = (window as unknown as Win).__nye; n.set({ open: 1 }); n.screen({}); });
  await expect(page.locator('#owHost .km-canvas')).toBeVisible({ timeout: 60_000 });
  type S = { mounted: boolean; busy: boolean; walking: boolean; at: number }; const st = () => page.evaluate(() => (window as unknown as { KINAN?: { state: () => S } }).KINAN?.state() ?? null);
  await expect.poll(async () => { const s = await st(); return s && s.mounted && !s.busy && !s.walking ? s.at : -1; }, { timeout: 45_000 }).toBe(0);
  await page.locator('#owPlay').click(); await page.waitForFunction(() => (window as unknown as Win).__k11.levelInfo().id === 'ny-1');
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.godMode(); k.petWorld().L.arena!.state = 'open'; k.teleport((k.levelInfo().goal.tx - 2) * 16); }); await page.keyboard.down('ArrowRight');
  await expect(page.locator('#owHost .km-canvas')).toBeVisible({ timeout: 60_000 }); await page.keyboard.up('ArrowRight');
  const p = await page.evaluate(() => { const q = (window as unknown as Win).__k11.progress(); return { nye: q.nye, rest: JSON.stringify([q.xmas, q.levelsBeaten]) }; });
  expect(p.nye!['ny-1']).toBe(1); expect(p.rest).toBe(before);
  await page.reload(); await page.waitForFunction(() => !!(window as unknown as Win).__nye); expect((await page.evaluate(() => (window as unknown as Win).__nye.save()))['ny-1']).toBe(1); expect(errors).toEqual([]);
});

test('a save from before New Year\'s Eve loads, and a broken one never breaks it', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const c = (window as unknown as Win).__nye.clean; return [undefined, null, 5, 'x', [], { 'ny-1': true, 'ny-9': 1, at: 99, evil: 1 }, { 'ny-3': 1, at: 2, end: 1 }].map((q) => c(q)); });
  expect(r).toEqual([{}, {}, {}, {}, {}, { 'ny-1': 1 }, { 'ny-3': 1, at: 2, end: 1 }]);
});
