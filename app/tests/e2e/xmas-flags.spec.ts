import { expect, test } from '@playwright/test';

/* The checkpoint flags of the Christmas special (2026-12-23): never more than about a hundred columns to walk again, always on real ground,
   and he is safe at a flag until he does something. */
type Flag = { x: number; y: number; hit: boolean };
type Game = {
  playLevel: (id: string) => void; storyStop: () => void; teleport: (x: number) => void; step: (n: number, h: object) => void;
  petWorld: () => { P: { x: number; y: number; h: number; hp: number; max: number; inv: number; dead: number }; L: { w: number; arena?: { gateL: number }; s2: { cps: Flag[]; pz?: { x0: number }[] } } };
};
type Win = Window & { __k11: Game; KinanLevels: { ready: boolean } };
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
test.setTimeout(150_000);

for (const id of ['xmas-1', 'xmas-8', 'xmas-12', 'xmas-17', 'xmas-23', 'xmas-29']) {
  test(`${id}: every flag is on real ground, he can rest there, and none is far from the last`, async ({ page }) => {
    const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
    const r = await page.evaluate((lvl) => {
      const k = (window as unknown as Win).__k11, none = { left: false, right: false, jump: false }; k.playLevel(lvl); k.storyStop(); k.step(3, none);
      const G = () => k.petWorld(), n = G().L.s2.cps.length, bad: string[] = [];
      const saves = [...G().L.s2.cps.map((c) => c.x / 16), ...(G().L.s2.pz || []).map((q) => q.x0 / 16 + 28), G().L.arena ? G().L.arena!.gateL : G().L.w].sort((a, b) => a - b);
      const longest = Math.max(...saves.slice(1).map((c, i) => c - saves[i]));
      for (let i = 0; i < n; i++) {
        const c = G().L.s2.cps[i]; if (G().L.arena && c.x / 16 > G().L.arena!.gateL) continue;   /* (behind the fight) */
        G().P.hp = G().P.max; k.teleport(c.x + 3); G().P.x = c.x + 3; G().P.y = c.y - G().P.h; k.step(4, none);
        G().P.inv = 0; G().P.hp = 0; G().P.dead = 1; for (let f = 0; f < 400 && G().P.dead; f++) k.step(1, none);
        const at = G().P.x; k.step(240, none);
        if (Math.abs(at - c.x) > 4 || G().P.hp < G().P.max || G().P.y > c.y + 8 || G().P.dead) bad.push(`flag ${i} at column ${Math.round(c.x / 16)}: back ${Math.round(at - c.x)}, hearts ${G().P.hp}`);
      }
      return { bad, longest };
    }, id);
    expect(r.bad).toEqual([]); expect(r.longest).toBeLessThan(125); expect(errors).toEqual([]);
  });
}
