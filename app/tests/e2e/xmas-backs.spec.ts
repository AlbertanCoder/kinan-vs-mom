import { test, expect, type Page } from '@playwright/test';

/* 2026-12-23 (Shad: "when Mom turns around, it should be her back... the back of their head, their legs, their body"):
   in the Christmas levels whoever faces away from Kinan is seen from behind, and a turn is a real turn. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Boss = { x: number; w: number; face: number; dir: number; state: string };
type Win = { KinanLevels?: { ready?: boolean }; __k11: {
  playLevel: (id: string) => void; storyStop: () => void; godMode: (on: boolean) => void; teleport: (x: number) => void; freeze: (on: boolean) => void;
  step: (n: number, hold?: Record<string, boolean>) => unknown; backs: (c: HTMLCanvasElement, z: number) => [string, boolean, boolean][];
  turnOf: (o: object, x: number, face: number, show?: boolean) => { back: boolean; face: number; k: number };
  petWorld: () => { P: { x: number; w: number }; L: { arena: { gateL: number; state: string; boss: Boss } }; draw: () => void; setFrame: (n: number) => void; frame: number } } };
async function open(page: Page, id: string) {
  await page.goto(URL); await page.waitForFunction(() => { const w = window as unknown as Win; return !!(w.__k11 && w.KinanLevels && w.KinanLevels.ready); });
  await page.evaluate((l) => { const k = (window as unknown as Win).__k11; k.playLevel(l); k.storyStop(); k.step(3, {}); k.godMode(true); }, id);
}

test('everybody has a back of the same size as the front, and no face on it', async ({ page }) => {
  await open(page, 'xmas-6');
  const r = await page.evaluate(() => { const c = document.createElement('canvas'); c.width = 260; c.height = 70; return (window as unknown as Win).__k11.backs(c, 1); });
  expect(r.map((q) => q[0])).toEqual(['mom', 'dad', 'shad', 'annie', 'grandma', 'nana', 'grandpa', 'foreman', 'chenoa', 'elf', 'gingerbread', 'toysoldier', 'snowman']);
  for (const [who, back, same] of r) { expect(back, who + ' has a back').toBe(true); expect(same, who + ': as big as the front').toBe(true); }
});

test("Mom's patrol: walking away she shows her back, walking towards him her face, and she turns in between", async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await open(page, 'xmas-6');
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, w = k.petWorld; k.teleport((w().L.arena.gateL + 4) * 16); k.step(60, { right: false });
    const b = w().L.arena.boss, away: boolean[] = [], to: boolean[] = [], ks: number[] = [];
    for (let i = 0; i < 2600 && (away.length < 60 || to.length < 60); i++) {
      k.step(1, { left: false, right: false }); w().draw(); if (w().L.arena.state !== 'fight') continue; if (b.state !== 'pace') { if (b.state === 'turn') ks.push(k.turnOf(b, b.x + b.w / 2, b.face).k); continue; }
      const d = w().P.x + w().P.w / 2 - (b.x + b.w / 2), t = k.turnOf(b, b.x + b.w / 2, b.face); if (Math.abs(d) < 14) continue;
      if (t.k < 1) { ks.push(t.k); continue; } (d * b.face < 0 ? away : to).push(t.back);
    }
    return { away, to, narrow: ks.filter((q) => q < 0.9).length };
  });
  expect(r.away.length).toBeGreaterThan(30); expect(r.to.length).toBeGreaterThan(30);
  expect(r.away.every((q) => q)).toBe(true); expect(r.to.some((q) => q)).toBe(false); expect(r.narrow).toBeGreaterThan(2); expect(errors).toEqual([]);
});

test('right beside him nothing flickers, and who talks or winds up shows the face', async ({ page }) => {
  await open(page, 'xmas-1');
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, { P } = k.petWorld(), c = P.x + P.w / 2, o = {}, v = {}, seen: boolean[] = []; k.freeze(true);
    let f = k.petWorld().frame; const at = (q: object, x: number, face: number, show?: boolean) => { k.petWorld().setFrame(f += 20); k.turnOf(q, x, face, show); k.petWorld().setFrame(f += 20); return k.turnOf(q, x, face, show).back; };
    const far = [at(o, c + 80, 1), at(o, c + 80, -1), at(o, c - 80, 1), at(o, c - 80, -1), at(v, c + 80, 1, false)];
    at(o, c + 40, 1); for (const d of [8, 4, 0, -4, -8, -3, 6]) seen.push(at(o, c + d, 1));
    return { far, seen };
  });
  expect(r.far).toEqual([true, false, false, true, false]); expect(r.seen.every((q) => q === r.seen[0])).toBe(true);
});
