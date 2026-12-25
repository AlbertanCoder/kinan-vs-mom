/* THE PAPER TURN IN WORLDS 1 TO 15 (2026-12-25, Shad: "when he turns the other direction you don't see him spin as a flat paper like character, Kinan and all the
   characters are supposed to be like that"): in the new look Kinan, monsters, pets, family and bosses go round like a cut-out figure. The picture only: who
   moves where stays the same to the pixel, and in the original look nobody turns. */
import { test, expect, type Page } from '@playwright/test';

const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
test.describe.configure({ timeout: 120000 });
type K = Record<string, (...a: unknown[]) => unknown>;
type Thing = { x: number; w: number; h: number; vx: number; face: number; alive?: boolean; def?: { kind: string } };

async function start(page: Page, look: number) {
  await page.addInitScript(() => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, JSON.stringify({ unlocked: 60, beaten: [], levelsBeaten: { '1-1': 1 }, introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', bTour: 1, pets: { ids: ['cat1', 'dog1'] } })); });
  await page.goto(URL + '&look=' + look);
  await page.waitForFunction(() => { const w = window as unknown as { __k11?: unknown; KinanLevels?: { ready: boolean } }; return !!(w.__k11 && w.KinanLevels && w.KinanLevels.ready); }, null, { polling: 100 });
}
/* turns somebody round, frame by frame, and gives back how wide he was drawn on each frame (Kinan) or how his turn stands (the others) */
const strip = (page: Page, id: string, who: string, look: number) => page.evaluate(async ([id, who, look]) => {
  const w = window as unknown as { __k11: K; __k11Draw: { turn?: number } }, k = w.__k11, O = { left: false, right: false, jump: false };
  k.playLevel(id);
  for (let i = 0; look && i < 400 && !k.lookNow(); i++) await new Promise((r) => setTimeout(r, 50));
  if (look && !k.lookNow()) throw new Error('no new look in ' + id);
  k.storyStop(); k.godMode(true); k.freeze(true);
  const W = () => k.petWorld() as { P: Thing; L: { arena?: { boss: Thing } }; foes: Thing[]; pets: { cats: Thing[]; dogs: Thing[] }; draw: () => void };
  const get = () => (who === 'P' ? W().P : who === 'cat' ? W().pets.cats[0] : who === 'dog' ? W().pets.dogs[0] : who === 'boss' ? W().L.arena!.boss : W().foes.find((f) => f.alive && f.def!.kind === who))!;
  if (who === 'boss' || W().foes.includes(get())) { k.teleport(Math.max(20, get().x - 90)); if (who === 'boss') for (let i = 0; i < 20; i++) { k.step(10, O); k.storyStop(); } }
  k.storyStop(); const o = get(); if (!o) throw new Error('nobody: ' + who);
  const at = [o.x, o.w, o.h]; o.face = 1; k.step(1, O); o.face = 1; W().draw(); const out: number[] = [];
  for (let i = 0; i < 24; i++) {
    k.storyStop(); k.step(1, O); o.face = -1; w.__k11Draw = {}; W().draw();
    if (who === 'P') out.push(w.__k11Draw.turn ?? 1); else out.push((k.turnOf(o, o.x + (o.w || 12) / 2, -1, false) as { k: number }).k);
  }
  return { out, size: at[1] === o.w && at[2] === o.h };
}, [id, who, look] as [string, string, number]);

test('the new look: Kinan, pets, monsters and bosses go round like paper', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message)); await start(page, 1);
  for (const [id, who] of [['1-1', 'P'], ['1-1', 'cat'], ['1-1', 'dog'], ['6-1', 'raccoon'], ['12-1', 'macaque'], ['3-fort', 'boss'], ['11-2', 'boss'], ['14-1', 'P']]) {
    const r = await strip(page, id, who, 1), narrow = r.out.filter((q) => q < 0.3).length, during = r.out.filter((q) => q < 1).length;
    expect.soft(narrow, id + ' ' + who + ': to the edge of the paper ' + r.out.map((q) => q.toFixed(2)).join(' ')).toBeGreaterThan(0);
    expect.soft(during, id + ' ' + who + ': a short turn').toBeLessThan(20); expect.soft(r.out[23], id + ' ' + who + ': and wide again').toBe(1); expect.soft(r.size).toBe(true);
  }
  expect(errors).toEqual([]);
});

test('the original look: nobody turns, he is mirrored at once as always', async ({ page }) => {
  await start(page, 0); const r = await strip(page, '1-1', 'P', 0); expect(new Set(r.out)).toEqual(new Set([1]));
});

test('quick taps left and right never jump: turning back goes on from where he is', async ({ page }) => {
  await start(page, 1);
  const w = await page.evaluate(async () => {
    const k = (window as unknown as { __k11: K }).__k11; k.playLevel('1-1'); for (let i = 0; i < 400 && !k.lookNow(); i++) await new Promise((r) => setTimeout(r, 50)); k.storyStop(); k.freeze(true);
    const o = {}, out: number[] = [], O = { left: false, right: false, jump: false }; let f = 1; for (let i = 0; i < 4; i++) { k.step(1, O); k.turnOf(o, 100, 1, false); }
    for (let i = 0; i < 90; i++) { k.step(1, O); if ([5, 9, 12, 30, 33, 34, 35, 36, 60, 69].includes(i)) f = -f; const t = k.turnOf(o, 100, f, false) as { k: number; face: number }; out.push(t.k * t.face); } return out;
  });
  for (let i = 1; i < w.length; i++) expect(Math.abs(w[i] - w[i - 1]), 'frame ' + i + ': ' + w[i - 1].toFixed(2) + ' to ' + w[i].toFixed(2)).toBeLessThan(0.5);
  expect(Math.abs(w[89])).toBe(1);
});
