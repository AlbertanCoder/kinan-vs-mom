import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/* THE 3D FILMS ON A SLOW PHONE (2026-12-25): they went over to the drawn scene in the middle of a sentence, a big jump in quality. Whether a film can be shown is
   decided behind the curtain or in its first second; after that it only gets less to draw, a step at a time (film/*.js, `pacer`, the same in each). */
const FILMS = ['opening', 'belt', 'ending'], src = (f: string): string => readFileSync(join(__dirname, '..', '..', '..', 'film', f + '.js'), 'utf8');
type Pacer = { tick: (dt: number) => boolean; low: boolean };
const pacerOf = (f: string): ((lighter: (end: number) => boolean, fail: (e: string) => void) => Pacer) => {
  const s = src(f), a = s.indexOf('const pacer = '), b = s.indexOf('/*pacer*/', a);
  expect(a, `${f}: pacer`).toBeGreaterThan(0); expect(b).toBeGreaterThan(a);
  return new Function(s.slice(a, b) + '\nreturn pacer;')();
};
/* a phone that draws `fps(t)` pictures a second, for `secs` seconds; seven steps down there are */
const run = (f: string, fps: (t: number) => number, secs: number): { failed: number | null; step: number; p: Pacer } => {
  let step = 0, t = 0, failed: number | null = null;
  const p = pacerOf(f)((end) => { if (step >= end) return false; step++; return true; }, () => { if (failed === null) failed = t; });
  while (t < secs && failed === null) { const dt = 1 / fps(t); t += dt; p.tick(dt); }
  return { failed, step, p };
};

describe('a 3D film never turns into the drawn scene in the middle', () => {
  for (const f of FILMS) {
    it(`${f}: a phone that gets slow later on keeps the film, with less and less to draw`, () => {
      for (const slow of [8, 5, 3, 1.5]) { const r = run(f, (t) => (t < 4 ? 50 : slow), 90); expect(r.failed, `${slow} a second`).toBeNull(); expect(r.step, `${slow} a second`).toBe(7); expect(r.p.low).toBe(slow < 6); }
    });
    it(`${f}: a phone that is hopeless from the start is known in the first second and a half`, () => {
      for (const slow of [5, 4, 3, 2, 1.2]) { const r = run(f, () => slow, 30); expect(r.failed, `${slow} a second`).not.toBeNull(); expect(r.failed!, `${slow} a second`).toBeLessThanOrEqual(1.7); }
    });
    it(`${f}: a quick phone keeps every bit of it, one that is a little slow loses a little`, () => {
      expect(run(f, () => 60, 60)).toMatchObject({ failed: null, step: 0 });
      const r = run(f, (t) => (t < 3 ? 40 : 20), 60); expect(r.failed).toBeNull(); expect(r.step).toBeLessThanOrEqual(5);
    });
    it(`${f}: nothing else in it gives up for being slow once it runs`, () => {
      const rest = src(f).replace(/const pacer = [\s\S]*?\/\*pacer\*\//, '').split('\n').filter((l) => /fail\('too slow'\)/.test(l));
      /* the ending has one more: between two of its parts, never inside one */
      expect(rest.length).toBe(f === 'ending' ? 1 : 0);
      if (rest.length) expect(rest[0]).toContain('S.bi !== i && S.bi >= 0 && pace.low');
    });
  }
});
