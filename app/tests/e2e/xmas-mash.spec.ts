import { expect, test } from '@playwright/test';

/* THE TRICK WINS, NOT THE MASHING (2026-12-23): two inspectors saw random buttons win Christmas fights on every setting. Here somebody mashes
   (left, right, jump, kick, at the speed of real thumbs) and somebody else stands still, on MEDIUM and HARD. The robot who knows the trick wins. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Hold = { left: boolean; right: boolean; jump: boolean; fire?: boolean; tapJump?: boolean; tapFire?: boolean };
type Win = Window & { KinanLevels: { ready: boolean }; __k11: { foes: () => unknown[]; playLevel: (id: string) => void; storyStop: () => void; teleport: (x: number) => void; step: (n: number, h: Hold) => void; tough: (k: string) => void; arenaBot: (n: number) => void;
  petWorld: () => { P: { dead: number | boolean }; L: { arena: { state: string; gateL: number }; foes: unknown[] } } } };

for (const id of ['xmas-5', 'xmas-6', 'xmas-9', 'xmas-12', 'xmas-18', 'xmas-20'])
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
