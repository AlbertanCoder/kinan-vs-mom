import { expect, test } from '@playwright/test';

/* THE TRICK WINS, NOT THE MASHING (2026-12-23): two inspectors saw random buttons win Christmas fights on every setting. Here somebody mashes
   (left, right, jump, kick, at the speed of real thumbs) and somebody else stands still, on MEDIUM and HARD. The robot who knows the trick wins. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Hold = { left: boolean; right: boolean; jump: boolean; fire?: boolean; tapJump?: boolean; tapFire?: boolean };
type Win = Window & { KinanLevels: { ready: boolean }; __k11: { foes: () => unknown[]; playLevel: (id: string) => void; storyStop: () => void; teleport: (x: number) => void; step: (n: number, h: Hold) => void; tough: (k: string) => void; arenaBot: (n: number) => void;
  petWorld: () => { P: { dead: number | boolean }; L: { arena: { state: string; gateL: number }; foes: unknown[] } } } };

for (const id of ['xmas-5', 'xmas-6', 'xmas-9', 'xmas-12', 'xmas-18', 'xmas-20', 'xmas-22'])
  test(`${id}: mashing on HARD wins at most one time in four, standing still never, the trick always`, async ({ page }) => {
    test.setTimeout(120_000);
    const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
    const r = await page.evaluate(async (id) => {
      const k = (window as unknown as Win).__k11, OFF: Hold = { left: false, right: false, jump: false, fire: false };
      const luck = (n: number) => { let a = n >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let q = a; q = Math.imul(q ^ (q >>> 15), q | 1); q ^= q + Math.imul(q ^ (q >>> 7), q | 61); return ((q ^ (q >>> 14)) >>> 0) / 4294967296; }; };
      const play = async (t: string, how: string, seed: number, secs: number) => {
        const rnd = luck(seed * 7919 + 13); Math.random = luck(seed * 104729 + 7); k.tough(t); k.playLevel(id); await new Promise((s) => setTimeout(s, 250)); k.storyStop();
        const A = k.petWorld().L.arena; k.teleport((A.gateL - 2) * 16); let dir = 0, dT = 0, jT = 10, jh = 0, fT = 14;
        for (let f = 0; f < secs * 60 && A.state !== 'friend' && A.state !== 'open'; f++) {
          if (A.state === 'wait') { k.step(1, { ...OFF, right: !k.petWorld().P.dead }); continue; }
          if (how === 'trick') { k.arenaBot(1); continue; }
          const h = { ...OFF }; if (how === 'mash') {
            if (--dT <= 0) { const q = rnd(); dir = q < 0.42 ? 1 : q < 0.84 ? -1 : 0; dT = 10 + Math.floor(rnd() * 45); } h.left = dir < 0; h.right = dir > 0;
            if (--jT <= 0) { h.tapJump = true; jh = 4 + Math.floor(rnd() * 18); jT = 16 + Math.floor(rnd() * 34); } if (jh > 0) { jh--; h.jump = true; }
            if (--fT <= 0) { h.tapFire = true; fT = 14 + Math.floor(rnd() * 30); }
          }
          k.step(1, h);
        }
        return A.state === 'friend' || A.state === 'open';
      };
      let mash = 0; for (let s = 1; s <= 4; s++) if (await play('hard', 'mash', s, 75)) mash++;
      return { mash, still: await play('medium', 'still', 1, 75), trick: [await play('medium', 'trick', 3, 100), await play('hard', 'trick', 4, 100)] };
    }, id);
    expect(r.mash).toBeLessThanOrEqual(1); expect(r.still).toBe(false); expect(r.trick).toEqual([true, true]); expect(errors).toEqual([]);
  });

test('HARD: levels 13 to 22 have a few more monsters, MEDIUM and the original game have not, EASY has fewer', async ({ page }) => {
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
  const more = (t: string, id: string) => page.evaluate(async ([t, id]) => { const k = (window as unknown as Win).__k11; k.tough(t); k.playLevel(id); await new Promise((s) => setTimeout(s, 200)); return k.foes().length - k.petWorld().L.foes.length; }, [t, id]);
  for (const id of ['xmas-15', 'xmas-17', 'xmas-19', 'xmas-21']) { expect(await more('hard', id), id).toBeGreaterThan(2); expect(await more('medium', id), id).toBe(0); expect(await more('easy', id), id).toBeLessThan(0); }
  for (const id of ['xmas-7', 'xmas-12', '12-2', '6-3']) expect(await more('hard', id), id).toBe(0);
});

/* ROBO-REX IS OVERTIRED (xmas-22): he runs at the light in his eyes; only the pillows in between put him to bed */
type Rex = { state: string; tries: number; built: number[][] | null; floorY: number; gateL: number; log: { ev: string; heap?: string }[]; boss: { x: number; w: number; hp: number; phase: number; state: string; t: number }; xf: { heaps: { x: number; tx: number; fake: boolean; k: number }[] } };
type RexWin = Window & { rex: (t: string) => Promise<Rex>; put: (x: number, face: number) => void; until: (ev: string, n: number) => boolean };
const rexPage = async (page: import('@playwright/test').Page) => {
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
  await page.evaluate(() => {
    const w = window as unknown as RexWin, k = (window as unknown as Win).__k11, OFF: Hold = { left: false, right: false, jump: false }, A = () => k.petWorld().L.arena as unknown as Rex, P = () => k.petWorld().P as unknown as { x: number; y: number; vx: number; face: number; hp: number; inv: number };
    w.rex = async (t) => { k.tough(t); k.playLevel('xmas-22'); await new Promise((s) => setTimeout(s, 250)); k.storyStop(); k.teleport((A().gateL - 2) * 16); for (let i = 0; i < 400 && A().boss.state !== 'pace'; i++) k.step(1, { ...OFF, right: A().state === 'wait' }); return A(); };
    w.put = (x, face) => { const p = P(); p.x = x - 5; p.vx = 0; p.face = face; };
    w.until = (ev, n) => { const seen = () => A().log.filter((e) => e.ev === ev).length, n0 = seen(); for (let i = 0; i < n; i++) { k.step(1, OFF); if (seen() > n0) return true; } return false; };
  });
};
for (const mode of ['easy', 'medium', 'hard']) test(`xmas-22 on ${mode}: no pillows in between, nothing gained; pillows in between, FLUMP, and the pillows move over`, async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message)); await rexPage(page);
  const r = await page.evaluate(async (mode) => {
    const w = window as unknown as RexWin, P = () => (window as unknown as Win).__k11.petWorld().P as unknown as { hp: number };
    let A = await w.rex(mode); const mid = A.boss.x + A.boss.w / 2, x0 = A.xf.heaps[0].x; w.put(mid - 110, 1); const miss = w.until('miss', 400), none = { hp: A.boss.hp, heap: A.log.filter((e) => e.ev === 'charge').map((e) => e.heap) };
    A = await w.rex(mode); const h = A.xf.heaps[0].x, hp = P().hp; w.put(h + 50, -1); const flump = w.until('flump', 400), one = { hp: A.boss.hp, phase: A.boss.phase, lost: hp - P().hp }; for (let i = 0; i < 6 && A.xf.heaps[0].tx === h; i++) w.until('heaps', 60);
    return { right: x0 > mid, miss, none, flump, one, moved: A.xf.heaps[0].tx < mid };
  }, mode);
  expect(r).toEqual({ right: true, miss: true, none: { hp: 3, heap: ['none'] }, flump: true, one: { hp: 2, phase: 2, lost: 0 }, moved: true }); expect(errors).toEqual([]);
});
test('xmas-22: a light that swings away loses him; the skeleton is no bed; the last pillows are', async ({ page }) => {
  await rexPage(page);
  const r = await page.evaluate(async () => {
    const w = window as unknown as RexWin, k = (window as unknown as Win).__k11; const A = await w.rex('medium'), h = A.xf.heaps[0].x; w.put(h + 50, -1); const bright = w.until('bright', 200); w.put(h + 50, 1); const lost = w.until('lost', 90), hp1 = A.boss.hp;
    for (let i = 0; i < 9000 && !(A.boss.phase === 3 && A.boss.state === 'pace' && A.xf.heaps.length === 2 && A.xf.heaps[1].k >= 1); i++) k.arenaBot(1);
    const F = A.xf.heaps.find((q) => q.fake)!, H = A.xf.heaps.find((q) => !q.fake)!, s = Math.sign(F.x - H.x); w.put(F.x + s * 54, -s); const bones = w.until('bones', 500), hp3 = A.boss.hp;
    for (let i = 0; i < 6000 && A.state === 'fight'; i++) k.arenaBot(1);
    return { bright, lost, hp1, bones, hp3, end: A.state };
  });
  expect(r).toEqual({ bright: true, lost: true, hp1: 3, bones: true, hp3: 1, end: 'friend' });
});
test('a lost try on MEDIUM goes on in its round: Shad\'s platforms stand again (18), and the advice is that round\'s (24)', async ({ page }) => {
  test.setTimeout(90_000); await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
  const lose = (id: string) => page.evaluate(async (id) => {
    const k = (window as unknown as Win).__k11, OFF: Hold = { left: false, right: false, jump: false }, A = () => k.petWorld().L.arena as unknown as Rex & { calm: number }, P = () => k.petWorld().P as unknown as { x: number; hp: number; inv: number; dead: boolean };
    k.tough('medium'); k.playLevel(id); await new Promise((s) => setTimeout(s, 250)); k.storyStop(); k.teleport((A().gateL - 2) * 16);
    for (let f = 0; f < 9000 && !(A().boss.phase === 3 && A().boss.state === 'pace'); f++) k.arenaBot(1);
    for (let i = 0; i < 5000 && A().state === 'fight'; i++) { const p = P(); p.hp = 1; p.inv = 0; A().calm = 0; k.step(1, { ...OFF, right: p.x < A().boss.x, left: p.x > A().boss.x }); }
    for (let i = 0; i < 900 && A().state !== 'fight'; i++) k.step(1, { ...OFF, right: !P().dead });
    return { phase: A().boss.phase, tries: A().tries, built: (A().built || []).length, says: document.getElementById('toast')!.textContent || '' };
  }, id);
  expect(await lose('xmas-18')).toMatchObject({ phase: 3, tries: 2, built: 6 });
  const w = await lose('xmas-24'); expect(w).toMatchObject({ phase: 3, tries: 2 }); expect(w.says).toContain('FRYING PAN'); expect(w.says).not.toContain('SOURDOUGH');
});
