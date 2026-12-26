import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createContext, runInContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

/* The new look of Worlds 1 to 15 (looks/, switched on in Settings) against the level files. It is paint only: every level has one, what is painted as
   one thing (dress) really is solid in the level, and every picture can be painted. No browser: a stand-in canvas that takes every call. */

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..'), T = 16, FLOOR = 192;
type Box = [number, number, number, number];
type Layer = { p: number; w: number; y?: number; h?: number; paint?: (P: unknown, w: number, h: number) => void; live?: (P: unknown, x: number, t: number, W: number, lite: boolean) => void; over?: string };
type Dress = { at: Box; m?: Box; paint: (P: unknown, w: number, h: number) => void; live?: unknown; deco?: boolean };
type Look = { ground?: string; top?: string; brick?: string; sky?: unknown; layers?: Layer[]; dress?: Dress[]; under?: { w: number; paint: unknown }; tile?: unknown; caps?: unknown; air?: unknown; shafts?: { p: number; w: number; list: unknown[][] }[] };
type Def = { id: string; world: number };
type Built = { tile: (t: number, tx: number, ty: number, x: number, y: number, bare: boolean) => boolean; back: (up: number, climb: number) => void; objects: () => void; air: (up: number) => void; under: (x: number, w: number, y: number, h: number) => boolean; spring: (tx: number, ty: number, x: number, y: number) => boolean; capsAt: (tx: number, ty: number) => unknown[] };

function pen(): Record<string, unknown> {   /* a drawing context that accepts everything */
  const grad = { addColorStop: (at: number, c: string) => { if (!(at >= 0 && at <= 1) || typeof c !== 'string') throw new Error(`bad gradient stop ${at} ${c}`); } };
  const own: Record<string, unknown> = {
    canvas: { width: 300, height: 200 }, createLinearGradient: () => grad, createRadialGradient: () => grad, createPattern: () => ({}), measureText: () => ({ width: 10 }), getTransform: () => ({ a: 1, d: 1, e: 0, f: 0 }),
    getImageData: (_x: number, _y: number, w: number, h: number) => ({ width: w, height: h, data: new Uint8ClampedArray(Math.max(4, w * h * 4)).fill(90) }), createImageData: (w: number, h: number) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }),
    drawImage: (pic: unknown) => { if (!pic) throw new Error('drawImage without a picture'); },
  };
  return new Proxy(own, { get: (o, k) => (k in o ? o[k as string] : () => undefined), set: (o, k, v) => { o[k as string] = v; return true; } });
}
const levelsCtx = ((): { list: Def[]; reg: { get: (id: string) => unknown } } => {
  const defs: Def[] = [], ctx: Record<string, unknown> = { KinanLevels: { register: (d: Def) => { defs.push(d); return true; } } }; ctx.self = ctx; createContext(ctx);
  runInContext(readFileSync(join(ROOT, 'levels', 'manifest.js'), 'utf8'), ctx);
  for (const f of ctx.KINAN_LEVEL_FILES as string[]) runInContext(readFileSync(join(ROOT, 'levels', f), 'utf8'), ctx, { filename: f });
  return { list: defs.filter((d) => /^\d+-/.test(d.id)), reg: { get: (id) => defs.find((d) => d.id === id) } };
})();
const NUMS = Array.from({ length: 15 }, (_, i) => i + 1);
/* World 12 (the Bahamas): one painting a file, joined by looks/w12.js; its scenes and its water are in sea/ */
const SEA_LOOKS = ['1', '2', '3', '4', 'fort', '5', '6', 'secret', '7', '8', 'castle'].map((k) => `w12/${k}`);
const FILES = ['scenery', 'kit', 'maps', ...NUMS.map((n) => `w${String(n).padStart(2, '0')}`)];
const src = (f: string): string => readFileSync(join(ROOT, 'looks', `${f}.js`), 'utf8');

/* the level the pictures are drawn into: ground from row 12, one shelf, one spring */
const cells = (x: number, y: number): number => (y >= 12 ? (x % 20 < 3 ? 0 : 1) : y === 9 && x % 11 < 4 ? 7 : y === 8 && x % 17 < 3 ? 2 : 0);
const L = { w: 400, up: 0, levelId: '' };
const bridge = { solid: (x: number, y: number) => cells(x, y) === 1 || cells(x, y) === 2, tileAt: cells, isSlope: (t: number) => t >= 10, reduced: false, L, ctx: pen(), camX: 0, W: 432, H: 240, VT: 0, frame: 10, lite: false, glowDisc: () => undefined };
const win: Record<string, unknown> = { Math, console, document: { createElement: () => { const c: Record<string, unknown> = { width: 1, height: 1 }, g = pen(); g.canvas = c; c.getContext = () => g; return c; } } };
win.window = win; createContext(win);
for (const f of ['core', 'scenes', 'folk']) runInContext(readFileSync(join(ROOT, 'sea', `${f}.js`), 'utf8'), win, { filename: `sea/${f}.js` });
for (const f of [...FILES, ...SEA_LOOKS]) if (existsSync(join(ROOT, 'looks', `${f}.js`))) runInContext(src(f), win, { filename: `${f}.js` });
const kit = (win.KV_LOOK as (b: unknown) => { K: unknown; of: (id: string, l: unknown) => (Built & { def: Look }) | null })(bridge);

describe('the new look of Worlds 1 to 15 (looks/)', () => {
  it('every level of the worlds has its own', () => {
    expect(levelsCtx.list.filter((d) => d.world !== 12).length).toBe(154);
    expect(levelsCtx.list.filter((d) => { L.levelId = d.id; return !kit.of(d.id, L); }).map((d) => d.id)).toEqual([]);
  });

  it('the files only paint: no storage, no network, no chance', () => {
    expect(readdirSync(join(ROOT, 'looks')).filter((f) => f.endsWith('.js')).sort()).toEqual(FILES.map((f) => `${f}.js`).sort());
    expect(readdirSync(join(ROOT, 'looks', 'w12')).sort()).toEqual(SEA_LOOKS.map((f) => `${f.slice(4)}.js`).sort());
    for (const f of [...FILES, ...SEA_LOOKS]) expect(src(f), f).not.toMatch(/localStorage|sessionStorage|indexedDB|fetch\(|XMLHttp|WebSocket|sendBeacon|https?:\/\/|eval\(|new Function|import\(|importScripts|Math\.random|innerHTML|KinanLevels/);
  });

  it('the offline copy keeps them all', () => {
    const list = /const LOOK_FILES = \[([^\]]+)\]/.exec(readFileSync(join(ROOT, 'sw.js'), 'utf8')); expect(list).toBeTruthy();
    expect((list as RegExpExecArray)[1].match(/[a-z]+\d*/g)).toEqual(FILES);
    const sw = readFileSync(join(ROOT, 'sw.js'), 'utf8'); for (const f of SEA_LOOKS) expect(sw.replace(/\s/g, '')).toContain(`'${f.slice(4)}'`);
    expect(sw).toContain("map((k) => 'w12/' + k)"); expect(sw).toContain("map((f) => './looks/' + f + '.js')"); for (const f of ['core', 'scenes', 'folk']) expect(sw).toContain(`'./sea/${f}.js'`);
  });

  it('every map of the new look (looks/maps/) is fetched by the game, kept offline, and only paints', () => {
    const files = readdirSync(join(ROOT, 'looks', 'maps')).map((f) => f.replace(/\.js$/, '')).sort(), names = (t: string | undefined) => (t ?? '').match(/[\dx][\d.]*/g)?.sort();
    expect(names(/const MAP_LOOKS = \[([^\]]+)\]/.exec(readFileSync(join(ROOT, 'index.html'), 'utf8'))?.[1])).toEqual(files);
    expect(names(/\[([^\]]+)\]\.map\(\(n\) => 'maps\/' \+ n\)/.exec(readFileSync(join(ROOT, 'sw.js'), 'utf8'))?.[1])).toEqual(files);
    for (const f of files) expect(readFileSync(join(ROOT, 'looks', 'maps', `${f}.js`), 'utf8'), f).not.toMatch(/localStorage|sessionStorage|indexedDB|fetch\(|XMLHttp|WebSocket|sendBeacon|https?:\/\/|eval\(|new Function|import\(|importScripts|Math\.random|innerHTML|KinanLevels/);
  });

  for (const w of NUMS) it(`World ${w}: the pictures fit and can be painted, also with LITE effects and on a tall phone`, () => {
    const bad: string[] = [];
    for (const d of levelsCtx.list.filter((q) => q.world === w)) {
      L.levelId = d.id; const S = kit.of(d.id, L); if (!S) { bad.push(`${d.id} has no look`); continue; } const def = S.def;
      if (!def.layers?.length) bad.push(`${d.id}: no layers`);
      for (const [n, q] of (def.layers ?? []).entries()) { if (!(q.w >= 100 && (q.w <= 2800 || !q.paint)) || !(q.p >= 0 && q.p <= 1)) bad.push(`${d.id} layer ${n}: w ${q.w} p ${q.p}`); if (!q.paint && !q.live) bad.push(`${d.id} layer ${n} is empty`); }
      const last = (def.layers ?? []).filter((q) => q.paint && (q as { foot?: boolean }).foot !== false).pop(); if (last && (last.y ?? 0) + (last.h ?? FLOOR - (last.y ?? 0)) < FLOOR) bad.push(`${d.id}: the nearest layer ends above the floor`);
      try {
        for (const lite of [false, true]) for (const up of [0, 440]) for (const cam of [0, 1777]) {
          bridge.lite = lite; bridge.camX = cam; bridge.frame += 77; S.back(up, up ? 40 : 0); S.air(up); S.objects(); S.under(0, 300, 240, 200);
          for (let y = -3; y < 15; y++) for (let x = 0; x < 30; x++) { const t = cells(x, y); if (t) S.tile(t, x, y, x * T, y * T, false); if (!Array.isArray(S.capsAt(x, y))) bad.push(`${d.id}: caps`); } S.spring(9, 11, 0, 0);
        }
      } catch (e) { bad.push(`${d.id}: ${(e as Error).message} ${String((e as Error).stack).split('\n').slice(3, 8).map((q) => q.trim()).join(' < ')}`); }
    }
    bridge.lite = false; expect(bad).toEqual([]);
  }, 120_000);
});
