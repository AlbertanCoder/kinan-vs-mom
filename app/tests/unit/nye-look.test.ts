import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createContext, runInContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

/* The painted places and rooms of the New Year's Eve special (nye/): eight levels with three places each. No browser: a stand-in canvas that takes every call. */
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
type Layer = { p: number; w: number; y?: number; h?: number; paint?: unknown; live?: unknown };
type Place = { ground?: string; foot?: string; sky?: unknown; layers: Layer[]; shafts?: unknown; air?: unknown };
type Built = { back: (up: number, climb: number) => void; air: (up: number) => void; warm: () => void; more: boolean; free: () => void };

const bad = (a: unknown[]): boolean => a.some((v) => typeof v === 'number' && !Number.isFinite(v));
function pen(): Record<string, unknown> {   /* a drawing context that accepts everything except numbers that are not numbers */
  const grad = { addColorStop: (at: number, c: string) => { if (!(at >= 0 && at <= 1) || typeof c !== 'string') throw new Error(`bad gradient stop ${at} ${c}`); } };
  const own: Record<string, unknown> = {
    canvas: { width: 300, height: 200 }, createLinearGradient: () => grad, createRadialGradient: () => grad, createPattern: () => ({}), measureText: () => ({ width: 10 }), getTransform: () => ({ a: 1, d: 1, e: 0, f: 0 }),
    getImageData: (_x: number, _y: number, w: number, h: number) => ({ width: w, height: h, data: new Uint8ClampedArray(Math.max(4, w * h * 4)).fill(90) }), createImageData: (w: number, h: number) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }),
    drawImage: (pic: unknown, ...a: unknown[]) => { if (!pic || bad(a)) throw new Error('bad drawImage'); },
    fillRect: (...a: unknown[]) => { if (bad(a)) throw new Error(`bad fillRect ${a.join()}`); },
  };
  return new Proxy(own, { get: (o, k) => (k in o ? o[k as string] : () => undefined), set: (o, k, v) => { if (k === 'fillStyle' && (v === undefined || /NaN|undefined/.test(String(v)))) throw new Error(`bad colour ${String(v)}`); o[k as string] = v; return true; } });
}
const canvasOf = () => { const c: Record<string, unknown> = { width: 1, height: 1 }, g = pen(); g.canvas = c; c.getContext = () => g; return c; };
const win: Record<string, unknown> = { Math, console, document: { createElement: canvasOf } }; win.window = win; createContext(win);
for (const f of ['looks/scenery.js', 'looks/kit.js', 'nye/paint.js', 'nye/rooms.js', ...Array.from({ length: 8 }, (_, i) => `nye/look${i + 1}.js`)]) runInContext(readFileSync(join(ROOT, f), 'utf8'), win, { filename: f });
const L = { w: 400, up: 0, levelId: 'ny-1' }, bridge = { solid: () => false, tileAt: () => 0, isSlope: () => false, reduced: false, L, ctx: pen(), camX: 0, W: 520, H: 240, VT: 0, frame: 10, lite: false, glowDisc: () => undefined };
const kit = (win.KV_LOOK as (b: unknown) => { K: unknown; place: (id: string, d: Place, l: unknown) => Built; brushOn: (c: unknown) => unknown })(bridge);
const seen: string[] = [];
const G = { P: { x: 500, y: 100 }, L, frame: 0, camX: 0, W: 520, fight: false, gate: 4000, from: 0, reduced: false, vader: () => { seen.push('vader'); }, clock: () => undefined, lights: () => undefined };
const N = win.KV_NYE as Record<string, (K: unknown, g: unknown) => Place[]>;

describe("the painted places of the New Year's Eve special (nye/)", () => {
  it('no other file lies there, and all of them are in the offline copy', () => {
    const list = /const NYE_FILES = \[([^\]]+)\]/.exec(readFileSync(join(ROOT, 'sw.js'), 'utf8')); expect(list).toBeTruthy();
    expect(readdirSync(join(ROOT, 'nye')).sort()).toEqual([...list![1].matchAll(/'([^']+)'/g)].map((m) => `${m[1]}.js`).sort());
  });
  for (let n = 1; n <= 8; n++) it(`level ${n}: three places, painted from the sky to the floor, standing still and in a fight`, () => {
    const places = N[`ny${n}`](kit.K, G); expect(places.length).toBe(3);
    places.forEach((d, z) => {
      expect(d.ground, `place ${z}`).toMatch(/^#/); const near = d.layers[d.layers.length - 1];
      for (const q of d.layers) { expect(q.w).toBeGreaterThan(300); expect(q.w * ((q.h ?? 192) + 0)).toBeLessThan(420000); }
      expect(d.layers.map((q) => q.p)).toEqual(d.layers.map((q) => q.p).sort((a, b) => a - b));
      expect((near.y ?? 0) + (near.h ?? 192 - (near.y ?? 0))).toBeGreaterThanOrEqual(192);
      const S = kit.place(`${n}-${z}`, d, L); let k = 0; while (S.more && k++ < 12) S.warm(); expect(S.more).toBe(false);
      for (const fight of [false, true]) for (const lite of [false, true]) for (const cam of [0, 700, 2300]) for (const t of [0, 77, 1333]) { G.fight = fight; G.camX = cam; G.frame = t; bridge.lite = lite; bridge.camX = cam; bridge.frame = t; S.back(0, 0); S.back(180, 60); S.air(0); }
      S.free();
    });
  });
  it('the giant sleeper is somewhere behind the cities', () => { expect(seen.length).toBeGreaterThan(6); });
  it('every room of the opening and the last scenes can be painted', () => {
    const R = (N.rooms as unknown as (K: unknown, b: unknown) => { pic: (n: string) => { width: number }; wall: (n: string, w: number) => { width: number } })(kit.K, kit.brushOn);
    for (const k of ['room0', 'room1', 'bed0', 'bed1', 'kitchen', 'city']) expect(R.pic(k).width).toBe(432);
    for (const k of ['bed', 'board']) expect(R.wall(k, 400).width).toBe(400);
  });
});

describe('the words on the signs', () => {
  it('uses only letters that the painted alphabet has (a missing one becomes a question mark)', () => {
    const src = readFileSync(join(ROOT, 'looks/kit.js'), 'utf8'), line = src.split('\n').filter((l) => /^ {2}(const )?FONT\b/.test(l)).join('\n');
    const box: Record<string, unknown> = {}; createContext(box); runInContext(`${line}\nthis.F = FONT;`, box);
    const have = new Set(Object.keys(box.F as object)), wrong: string[] = [];
    for (const f of [...Array.from({ length: 8 }, (_, i) => `nye/look${i + 1}.js`), 'nye/rooms.js', 'nye/paint.js'])
      for (const m of readFileSync(join(ROOT, f), 'utf8').matchAll(/(?:N\.board|N\.neon|\.text)\([^'"]*?(['"])(.+?)\1/g)) for (const ch of m[2].toUpperCase()) if (ch !== ' ' && !/^(#|rgba)/.test(m[2]) && !have.has(ch)) wrong.push(`${f}: "${m[2]}" has ${ch}`);
    expect(have.has('=')).toBe(true); expect(wrong).toEqual([]);
  });
});
