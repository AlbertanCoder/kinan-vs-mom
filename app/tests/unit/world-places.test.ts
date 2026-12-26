import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

/* 2026-12-25, a blind review of Worlds 12 to 15: "built from one kit". The same purple goo lay in India, Tokyo, Mexico and Paris, the same see-through box was every pool,
   and four dark places had one and the same flashlight. Now a level names what is in its holes, its pools and its dark, and index.html paints it. */
const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const game = readFileSync(ROOT + 'index.html', 'utf8');
type Area = { hazard?: string; hazards?: unknown[]; water?: unknown[]; pool?: string; light?: string; s2boss?: { summitRow?: number; own?: { k: string; k2?: string; back2?: string; mid?: number; flag?: [number, number, string[]]; tiers: number[][] } } };
type Level = { id: string; up?: number; areas: Area[] };
const levels: Level[] = [];
for (const w of [12, 13, 14, 15]) for (const f of readdirSync(`${ROOT}levels/w${w}`)) if (f.endsWith('.js')) new Function('KinanLevels', readFileSync(`${ROOT}levels/w${w}/${f}`, 'utf8'))({ register: (l: Level) => levels.push(l), rows: () => [], h: () => [] });
const table = (name: string): string[] => { const a = game.indexOf(`const ${name} = {`), b = game.indexOf('\n};', a); expect(a).toBeGreaterThan(0); return [...game.slice(a, b).matchAll(/^ {2}(\w+): \{/gm)].map((m) => m[1]); };
const uses = (key: 'hazard' | 'pool' | 'light', only: (a: Area) => boolean): Map<string, Set<string>> => { const m = new Map<string, Set<string>>(); for (const l of levels) for (const a of l.areas) if (a[key] && only(a)) m.set(a[key]!, (m.get(a[key]!) ?? new Set()).add(l.id)); return m; };

describe('Worlds 12 to 15: every place is a place of its own', () => {
  it('finds the levels', () => { expect(levels.length).toBeGreaterThan(36); });
  it('no two levels have the same thing in their holes (but the volcano and its castle: lava; the roofs of 15-1 and the fort on them: chimneys; the first level and the portal: the glitch)', () => {
    const m = uses('hazard', (a) => !!a.hazards?.length), known = table('S2_PITS').concat('glitch', 'lava', 'flood', 'tide', 'snow'); expect(m.size).toBeGreaterThan(30);
    for (const [look, ids] of m) { expect(known, look).toContain(look); expect([...ids].sort(), look).toHaveLength(['glitch', 'lava', 'soot'].includes(look) ? 2 : 1); }
    expect([...(m.get('glitch') ?? [])].sort()).toEqual(['12-1', '15-castle']); expect([...(m.get('lava') ?? [])].sort()).toEqual(['14-8', '14-castle']);
  });
  it('every pool has a shape of its own', () => {
    const m = uses('pool', (a) => !!a.water?.length), known = table('S2_POOLS'); expect(m.size).toBeGreaterThan(20);
    for (const [look, ids] of m) { expect(known, look).toContain(look); expect(ids.size, look).toBeLessThanOrEqual(look === 'cenote' ? 2 : 1); }
    for (const l of levels) for (const a of l.areas) if (a.water?.length) expect(a.pool, `${l.id}: a pool without a shape`).toBeTruthy();
  });
  it('the four dark places have four lights', () => { const m = uses('light', () => true), known = table('S2_LIGHTS'); expect([...m].map(([k, v]) => [k, ...v].join(' ')).sort()).toEqual(['candle 14-5', 'moon 15-3', 'oil 12-5', 'paper 13-5']); for (const k of m.keys()) expect(known).toContain(k); });
  it('the last climbs of 14-8 and 15-8 are twice as high, with a floor to rest on and a flag in the middle and a second way up; the castles keep theirs', () => {
    const own = (id: string) => { const l = levels.find((q) => q.id === id)!, b = l.areas.map((a) => a.s2boss).find((q) => q?.own)!; return { up: l.up!, top: b.summitRow!, ...b.own! }; };
    for (const [id, a, b] of [['14-8', 'geysers', 'stones'], ['15-8', 'lifts', 'winds']]) {
      const o = own(id); expect(o.top, id).toBe(-60); expect(o.up).toBeLessThanOrEqual(70); expect(o.up).toBeGreaterThanOrEqual(10 - o.top); expect([o.k, o.k2]).toEqual([a, b]); expect(o.mid).toBe(-24); expect(o.tiers.length).toBeGreaterThanOrEqual(5);
      const rest = o.tiers[o.flag![0]]; expect(rest.slice(0, 3), `${id}: the floor to rest on`).toEqual([-24, 0, 27]); expect(game).toContain(`OC_LOOKS.${b} = {`); expect(game).toContain(`    ${o.back2}(O, WW, HH) {`);
    }
    for (const id of ['12-8', '12-castle', '13-castle', '14-castle', '15-castle']) { const o = own(id); expect(o.top, id).toBe(-24); expect(o.k2).toBeUndefined(); }
  });
});
