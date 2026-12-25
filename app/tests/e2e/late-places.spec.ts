import { expect, test, type Page } from '@playwright/test';

/* 2026-12-25, a blind review of Worlds 12 to 15: "built from one kit": the same purple goo in every hole, the same see-through box as every pool, one flashlight for four
   dark places. Now every place has its own (index.html, "THE PLACES OF WORLDS 12 TO 15"). app/tests/unit/world-places.test.ts looks at the names; here they are looked at. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&cuts=0`;
type Zone = { x0: number; x1: number; y0: number; y1: number; look?: string };
type Lamp = { x: number; y: number; go?: boolean };
type World = { P: { x: number; y: number; w: number; h: number; hp: number; s2trench?: unknown }; L: { up: number; w: number; s2: { hazards: Zone[]; water: Zone[]; dark: [number, number][]; light?: string; lamps?: Lamp[] } }; camX: number; camY: number };
type K11 = { playLevel(id: string): unknown; freeze(on: boolean): void; step(n: number, h?: object): void; drawOnce(): void; teleport(x: number): void; place(x: number, y: number): void; clearFoes(): void; godMode(on?: boolean): void; storyStop(): void; petWorld(): World; padView(): { cam: number; y: number } };
type Win = Window & { __k11: K11; KinanLevels?: { ready: boolean } };
test.setTimeout(240_000);

async function open(page: Page, look: number): Promise<string[]> {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${BASE}&look=${look}`); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready); return errors;
}
/* the mean colour of a place in the level, a piece of 32 x 12 around (x, y), over some moments (things move in there) */
const COLOUR = `(id, kind, n) => { const k = window.__k11; k.playLevel(id); k.storyStop(); k.freeze(false); k.clearFoes(); k.godMode(true); const W = k.petWorld(), z = W.L.s2[kind][n || 0], x = Math.min((z.x0 + z.x1) / 2, z.x0 + 44), y = kind === 'water' ? z.y1 - 22 : z.y0 + 12;
  k.place(z.x0 - 30, 192 - W.P.h); k.step(40, {}); const c = document.querySelector('#cv'), g = c.getContext('2d'), sum = [0, 0, 0]; let all = 0;
  for (let t = 0; t < 4; t++) { k.step(9, {}); k.freeze(true); k.drawOnce(); const w = k.petWorld(), v = k.padView(), cam = v.cam == null ? w.camX : v.cam, X = Math.round(x - cam) - 16, Y = Math.round(y - (w.L.up ? w.camY : 0)) + Math.round(w.L.up ? 0 : v.y); if (X >= 0 && X + 32 <= c.width && Y >= 0 && Y + 12 <= c.height) { const d = g.getImageData(X, Y, 32, 12).data; for (let i = 0; i < d.length; i += 4) { sum[0] += d[i]; sum[1] += d[i + 1]; sum[2] += d[i + 2]; all++; } } k.freeze(false); }
  k.freeze(true); return { look: z.look || '', c: all ? sum.map((v) => Math.round(v / all)) : null }; }`;
const far = (a: number[], b: number[]): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

for (const look of [1, 0]) test(`the holes of India, Tokyo, Mexico, Paris, the palace and the Alps are not one and the same goo (look ${look})`, async ({ page }) => {
  const errors = await open(page, look), got: { id: string; look: string; c: number[] | null }[] = [];
  for (const id of ['12-3', '13-1', '14-1', '15-1', '15-5', '15-7']) got.push({ id, ...(await page.evaluate(`(${COLOUR})('${id}', 'hazards')`) as { look: string; c: number[] | null }) });
  expect(new Set(got.map((g) => g.look)).size).toBe(6);
  for (const g of got) { expect(g.c, `${g.id}: seen`).not.toBeNull(); const [r, gr, b] = g.c!; expect(gr < r * 0.62 && gr < b * 0.62 && r > 90, `${g.id} (${g.look}) is purple goo: ${g.c}`).toBe(false); }
  for (let i = 0; i < got.length; i++) for (let j = 0; j < i; j++) expect(far(got[i].c!, got[j].c!), `${got[i].id} ${got[i].c} and ${got[j].id} ${got[j].c}`).toBeGreaterThan(18);
  expect(errors).toEqual([]);
});

test('he falls in: every place has its own small word, he comes out again, and it costs one heart like always', async ({ page }) => {
  const errors = await open(page, 0);
  for (const [id, word] of [['12-3', 'ACHOO!'], ['13-7', 'TOO HOT!'], ['14-7', 'OUCH!'], ['15-3', 'BOO!']]) {
    const r = await page.evaluate(([lv]) => {
      const k = (window as unknown as Win).__k11; k.playLevel(lv); k.storyStop(); k.freeze(false); k.clearFoes(); const { P, L } = k.petWorld(), z = L.s2.hazards[0], c = CanvasRenderingContext2D.prototype, ft = c.fillText, said = new Set<string>(); c.fillText = function (s: string, ...a: [number, number]) { said.add(String(s)); ft.call(this, s, ...a); };
      k.teleport(z.x0 - 50); k.step(20, {}); const hp = P.hp; k.place((z.x0 + z.x1) / 2, 100); let n = 0; while (P.hp === hp && n++ < 200) k.step(1, {}); for (let i = 0; i < 6; i++) { k.step(4, {}); k.drawOnce(); } const lost = hp - P.hp; k.step(200, {}); c.fillText = ft; k.freeze(true);
      return { said: [...said], lost, out: P.y + P.h <= z.y0 + 1 };
    }, [id]);
    expect(r.said.join(' | '), id).toContain(word); expect(r.lost, id).toBe(1); expect(r.out, `${id}: he is out again`).toBe(true);
  }
  expect(errors).toEqual([]);
});

test('four dark places, four lights: the lamps of 12-5, 13-5, 14-5 and 15-3 light up as he passes', async ({ page }) => {
  const errors = await open(page, 0), seen: string[] = [];
  for (const id of ['12-5', '13-5', '14-5', '15-3']) {
    const r = await page.evaluate((lv) => {
      const k = (window as unknown as Win).__k11; k.playLevel(lv); k.storyStop(); k.freeze(false); k.clearFoes(); k.godMode(true); const { P, L } = k.petWorld(), D = L.s2.dark[0]; k.teleport(D[0] + 24); k.step(10, {}); k.drawOnce(); const l = L.s2.lamps || [], first = l.filter((q) => q.go).length;
      for (const q of l) { k.place(q.x - 20, q.y - P.h); k.step(14, { right: true }); } k.step(1, { right: false }); k.freeze(true); return { light: L.s2.light, n: l.length, first, lit: l.filter((q) => q.go).length };
    }, id);
    seen.push(r.light!); expect(r.n, `${id}: lamps`).toBeGreaterThan(5); if (r.light === 'moon') expect(r.first, 'the moon shines from the start').toBe(r.n); else expect(r.first, `${id}: dark at first`).toBeLessThan(4); expect(r.lit, `${id}: lit when he has passed them all`).toBeGreaterThan(r.n * 0.8);
  }
  expect(new Set(seen).size).toBe(4); expect(errors).toEqual([]);
});

test('the pools: ten levels, ten pictures; what he does in them stays (he swims)', async ({ page }) => {
  const errors = await open(page, 0), got: { id: string; c: number[] | null }[] = [];
  for (const id of ['12-2', '12-6', '12-7', '13-1', '13-6', '14-2', '14-3', '15-4', '15-6', '15-7']) got.push({ id, ...(await page.evaluate(`(${COLOUR})('${id}', 'water')`) as { c: number[] | null }) });
  for (const g of got) expect(g.c, `${g.id}: seen`).not.toBeNull();
  let same = 0; for (let i = 0; i < got.length; i++) for (let j = 0; j < i; j++) if (far(got[i].c!, got[j].c!) < 6) same++; expect(same, JSON.stringify(got)).toBeLessThan(5);
  const swims = await page.evaluate(() => { const k = (window as unknown as Win).__k11, { P, L } = k.petWorld(), z = L.s2.water[0]; k.freeze(false); k.place((z.x0 + z.x1) / 2, z.y0 + 20); k.step(30, {}); const y = P.y; k.step(1, { jump: true, tapJump: true }); k.step(8, { jump: false }); return P.y < y; });
  expect(swims).toBe(true); expect(errors).toEqual([]);
});
