import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createContext, runInContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

/* M4b "levels as files" — the data gate for every level file (no browser).
   Loads levels/registry.js + levels/manifest.js + each level file in a Node vm
   sandbox, exactly as the page does, and holds every level to the contract
   (problems) and the design rules (lint). docs/LEVEL-AUTHORING.md §5-§6. */

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const LEVELS = join(ROOT, 'levels');

type Cell = [number, number, ...unknown[]];
type Area = { id?: string; name?: string; cols: number; heights: (number | null)[]; foes?: Cell[]; tiles?: Record<string, Cell[]>; candles?: Cell[];
  secrets?: { kind: string; col: number; row: number; prize: string }[]; goal?: { col: number; row: number }; [k: string]: unknown };
type Def = Area & { id: string; world: number; slot: number; name: string; areas?: Area[]; noSecrets?: string };
type Registry = {
  register(d: unknown): boolean; get(id: string): Def | null; list(): string[]; problems(): string[];
  validate(d: unknown): string[]; lint(d: unknown): string[]; fileFor(id: string): string | null; ready: boolean;
};

function sandbox() {
  const errors: string[] = [];
  const ctx: Record<string, unknown> = { console: { error: (m: string) => errors.push(m), log: () => undefined } };
  ctx.self = ctx;
  createContext(ctx);
  const run = (rel: string): void => { runInContext(readFileSync(join(LEVELS, rel), 'utf8'), ctx, { filename: rel }); };
  run('registry.js');
  return { ctx, errors, run, K: ctx.KinanLevels as Registry };
}

/* the same rule as tools/levels-manifest.mjs: every *.js in levels/wNN/ except _drafts */
function filesOnDisk(): string[] {
  return readdirSync(LEVELS, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^(w\d\d|xmas|nye)$/.test(d.name)).map((d) => d.name).sort()
    .flatMap((w) => readdirSync(join(LEVELS, w)).filter((f) => f.endsWith('.js') && !f.startsWith('_')).sort().map((f) => `${w}/${f}`));
}
function manifestFiles(): string[] {
  const ctx: Record<string, unknown> = {};
  ctx.self = ctx;
  createContext(ctx);
  runInContext(readFileSync(join(LEVELS, 'manifest.js'), 'utf8'), ctx);
  return [...(ctx.KINAN_LEVEL_FILES as string[])];
}
const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;

describe('level files (M4b)', () => {
  it('the manifest lists exactly the level files on disk (else run: node tools/levels-manifest.mjs)', () => {
    expect(manifestFiles()).toEqual(filesOnDisk());
    expect(filesOnDisk().length).toBeGreaterThan(0);
  });

  it('every level file registers exactly one level, in its own file, with no problems', () => {
    for (const file of manifestFiles()) {
      const s = sandbox();
      s.run(file);
      expect(s.errors, file).toEqual([]);
      expect(s.K.problems(), file).toEqual([]);
      expect(s.K.list(), file).toHaveLength(1);
      const id = s.K.list()[0];
      expect(s.K.fileFor(id), `${file} must hold level ${id}`).toBe(file);
    }
  });

  it('all levels load together: unique ids, unique map slots per world, the loader reports ready', () => {
    const s = sandbox();
    expect(s.K.ready).toBe(true);   /* no document in Node: the registry is ready at once */
    for (const file of manifestFiles()) s.run(file);
    expect(s.errors).toEqual([]);
    expect(s.K.problems()).toEqual([]);
    const ids = s.K.list();
    expect(new Set(ids).size).toBe(ids.length);
    const slots = ids.map((id) => `${s.K.get(id)!.world}:${s.K.get(id)!.slot}`);
    expect(new Set(slots).size, 'two levels claim the same stop on a world map').toBe(slots.length);
  });

  it('every level passes the design-rule lint (toys per screen, flats, gaps per act, secrets)', () => {
    const s = sandbox();
    for (const file of manifestFiles()) s.run(file);
    for (const id of s.K.list()) expect(s.K.lint(s.K.get(id)), id).toEqual([]);
  });

  it("the New Year's Eve levels: he starts standing on the ground, never inside it", () => {
    const s = sandbox();
    for (const file of manifestFiles()) s.run(file);
    type Lv = { spawn: { col: number; row: number }; areas: { heights: (number | null)[]; solid?: number[][] }[] };
    for (const id of s.K.list().filter((q) => /^ny-/.test(q))) {
      const d = s.K.get(id) as unknown as Lv, { col, row } = d.spawn, A = d.areas[0]!;
      for (const c of [col - 1, col, col + 1]) expect(A.heights[c], `${id} column ${c}`).toBe((row + 1) * 16);
      expect((A.solid ?? []).filter(([c0, r0, c1, r1]) => col >= c0! && col <= c1! && row >= r0! && row <= r1!), id).toEqual([]);
    }
  });

  it('the template stays a clean, copyable example (problem- and lint-free)', () => {
    const s = sandbox();
    s.run('_template.js');
    expect(s.errors).toEqual([]);
    expect(s.K.list()).toHaveLength(1);
    expect(s.K.lint(s.K.get(s.K.list()[0]))).toEqual([]);
    expect(manifestFiles()).not.toContain('_template.js');
  });

  it('1-5 THE FRONT YARD carries the Wild Yard design (WORLD1-LEVEL-DESIGN §2.4) with the picket arch as its goal', () => {
    const s = sandbox();
    s.run('w01/l05.js');
    const d = s.K.get('1-5')!;
    expect(d).toMatchObject({ world: 1, slot: 5, name: 'THE FRONT YARD', cols: 316, theme: 5 });
    expect(d.heights).toHaveLength(316);
    expect(d.secrets!.map((x) => x.kind)).toEqual(['visible', 'hidden', 'skill']);
    expect(d.goldenCandle).toEqual({ col: 38, row: 9 });
    expect(d.checkpoint).toEqual({ col: 96, row: 11 });
    expect(d.goal).toEqual({ col: 314, row: 11 });
    expect(d.foes).toHaveLength(19);
    expect(d.candles).toHaveLength(101);
  });
});

describe('the registry refuses what would break the engine (problems)', () => {
  const base = (): Def => {
    const s = sandbox();
    s.run('_template.js');
    return clone(s.K.get(s.K.list()[0])!);
  };
  const problems = (d: unknown): string[] => sandbox().K.validate(d);

  it('a clean level has no problems', () => { expect(problems(base())).toEqual([]); });
  it('ids follow the world-slot pattern and match the world', () => {
    expect(problems({ ...base(), id: '1-9' }).join()).toMatch(/id "1-9"/);
    expect(problems({ ...base(), id: '16-1', world: 16 }).join()).toMatch(/worlds 1-15/);   /* Season 2 adds worlds 12-15 */
    expect(problems({ ...base(), id: '2-3' }).join()).toMatch(/world must be 2/);
  });
  it('heights: only flat, 2:1 or 1:1 steps, on the tile grid, never a zigzag', () => {
    const cliff = base(); cliff.heights[10] = 144;
    expect(problems(cliff).join()).toMatch(/step of/);
    const odd = base(); odd.heights[0] = 188;
    expect(problems(odd).join()).toMatch(/multiple of 8/);
    const zig = base(); zig.heights.splice(0, 3, 192, 184, 192);
    expect(problems(zig).join()).toMatch(/zigzag/);
    const short = base(); short.heights.pop();
    expect(problems(short).join()).toMatch(/exactly cols/);
  });
  it('cells stay inside the area, one goal, known gift prizes', () => {
    const out = base(); out.candles = [[60, 3]];
    expect(problems(out).join()).toMatch(/outside the area/);
    const noGoal = base(); delete noGoal.goal;
    expect(problems(noGoal).join()).toMatch(/exactly one goal/);
    const gift = base(); gift.tiles = { gift: [[9, 8, 'pizza']] };
    expect(problems(gift).join()).toMatch(/gift prize "pizza"/);
  });
  it('registering the same id twice is refused (one file per level)', () => {
    const s = sandbox();
    expect(s.K.register(base())).toBe(true);
    expect(s.K.register(base())).toBe(false);
    expect(s.K.problems().join()).toMatch(/registered twice/);
    expect(s.errors.length).toBeGreaterThan(0);   /* loud on console.error -> the e2e gate fails too */
  });
});

describe('the lint holds the design rules (docs/LEVEL-AUTHORING.md §5)', () => {
  const base = (): Def => {
    const s = sandbox();
    s.run('_template.js');
    return clone(s.K.get(s.K.list()[0])!);
  };
  const lint = (d: unknown): string[] => sandbox().K.lint(d);

  it('no flat run over 8 tiles without a toy, foe, coin run or wall', () => {
    const d = base();
    d.heights = d.heights.map((h, c) => (c >= 27 && c <= 43 ? 192 : h));
    d.tiles = { gift: d.tiles!.gift!, spring: [] }; d.foes = [[5, 11, 'sock']]; d.candles = []; d.solid = [];   /* cols 20-43: one bare flat */
    d.secrets = [{ kind: 'visible', col: 50, row: 7, prize: 'heart' }, { kind: 'hidden', col: 51, row: 6, prize: 'GOLDEN CANDLE' }, { kind: 'skill', col: 52, row: 7, prize: 'hat' }];
    d.goldenCandle = { col: 51, row: 6 };
    expect(lint(d).join()).toMatch(/flat run at cols/);
  });
  it('gaps per act: 3 / 4 / 5 tiles', () => {
    const d = base(); d.heights.splice(14, 4, null, null, null, null);
    expect(lint(d).join()).toMatch(/act 1 allows 3/);
  });
  it('a level\'s one real test (2026-12-25): a wider pit is allowed inside `trial` only, only with something that carries him over, and only right behind a flag', () => {
    const wide = (more: object): Def => { const d = base(); for (let c = 14; c < 24; c++) d.heights[c] = null; return { ...d, ...more } as Def; };
    const ride = { rides: [['drift', 18, 12, 3, 3, 240, 0, 'wood']] }, trial = { from: 12, to: 25 }, flags = [[8, 11]];
    expect(lint(wide({})).join()).toMatch(/pit at cols 14-23 is 10 wide/);
    expect(lint(wide({ flags, trial })).join(), 'nothing carries him').toMatch(/pit at cols 14-23 is 10 wide/);
    expect(lint(wide({ flags, ...ride })).join(), 'a ride, but no test').toMatch(/pit at cols 14-23 is 10 wide/);
    expect(lint(wide({ flags, trial, ...ride })).join()).not.toMatch(/wide/);
    expect(sandbox().K.validate(wide({ trial, ...ride })).join()).toMatch(/needs a checkpoint flag/);
    expect(sandbox().K.validate(wide({ flags, trial: { from: 20, to: 12 }, ...ride })).join()).toMatch(/trial must be/);
  });
  it('the real tests of Worlds 8 to 11 (2026-12-25): every numbered level of 8 and 9 has one, and 10-5, 10-7, 11-4 and 11-7; each lies in the second half, 9 to 40 columns long', () => {
    const s = sandbox(), want = [8, 9].flatMap((w) => [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `${w}-${n}`)).concat(['10-5', '10-7', '11-4', '11-7']);
    for (const f of manifestFiles().filter((f) => /^w(08|09|10|11)\/l\d/.test(f))) s.run(f);
    for (const id of want) {
      const d = s.K.get(id) as (Def & { trial?: { from: number; to: number } }) | null, t = d && d.trial;
      expect(t, `${id} has a test`).toBeTruthy();
      expect(t!.from, `${id}: in its second half`).toBeGreaterThan(d!.heights.length / 2);
      expect(t!.to - t!.from, `${id}: long enough to be one`).toBeGreaterThanOrEqual(9);
      expect(t!.to - t!.from, `${id}: and short enough to try again`).toBeLessThanOrEqual(40);
    }
  });
  it('Japan begins gently (2026-12-26, it comes right after World 11): the first gaps of 13-1 and the first of 13-2 are soft (a miss costs no heart), the later ones are not', () => {
    const s = sandbox(); s.run('w13/l01.js'); s.run('w13/l02.js');
    const goo = (id: string) => (s.K.get(id) as unknown as { areas: { hazards: (number | string)[][] }[] }).areas.flatMap((a) => a.hazards.map((z) => z[4] === 'soft'));
    expect(goo('13-1').slice(0, 3)).toEqual([true, true, false]); expect(goo('13-1').slice(2)).not.toContain(true);
    expect(goo('13-2')[0]).toBe(true); expect(goo('13-2').slice(1)).not.toContain(true);
  });
  it('every screen has a toy', () => {
    const d = base();
    d.tiles = {}; d.pipes = []; d.foes = [[40, 11, 'sock']];
    d.secrets = [{ kind: 'visible', col: 45, row: 7, prize: 'heart' }, { kind: 'hidden', col: 34, row: 6, prize: 'GOLDEN CANDLE' }, { kind: 'skill', col: 49, row: 7, prize: 'hat' }];
    expect(lint(d).join()).toMatch(/screen 1 \(cols 0-26\) has no toy/);
  });
  it('a regular level hides 3 secrets + a golden candle (or says why not)', () => {
    const d = base(); d.secrets = d.secrets!.slice(0, 2);
    expect(lint(d).join()).toMatch(/exactly 3 secrets/);
    expect(lint({ ...d, noSecrets: 'a story corridor' })).toEqual([]);
  });
});

describe('wiring: the page and the service worker see every level', () => {
  const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
  const sw = readFileSync(join(ROOT, 'sw.js'), 'utf8');
  it('index.html loads the manifest, then the registry, before the game script', () => {
    const m = html.search(/<script src="levels\/manifest\.js\?v=\d+" onerror="kvAgain\(this\)"><\/script>/);
    const r = html.search(/<script src="levels\/registry\.js\?v=\d+" onerror="kvAgain\(this\)"><\/script>/);
    const game = html.indexOf("'use strict';");
    expect(m).toBeGreaterThan(0);
    expect(r).toBeGreaterThan(m);
    expect(game).toBeGreaterThan(r);
  });
  /* 2026-12-22: "none of the levels will load": a browser kept the OLD levels/manifest.js for ten minutes after an update.
     Every script the page asks for now carries the build number, so a new page can never get an old list */
  it('the build number is the same everywhere: the page, its script tags and the service worker', () => {
    const build = /KV_BUILD\s*=\s*'(\d+)'/.exec(html)![1];
    expect(sw).toContain(`kinan-vs-mom-v${build}'`);
    const tags = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
    expect(tags.length).toBeGreaterThan(3);
    for (const t of tags) expect(t).toMatch(new RegExp(`\\?v=${build}$`));
  });
  it('sw.js asks for its lists by the build number (an update within ten minutes must not keep the old lists offline)', () => {
    /* what the line really gives (until 2026-12-26 it gave "s-mom", the wrong piece of the cache's name, in every build) */
    const v = new Function(/const CACHE = '[^']+';/.exec(sw)![0] + /const V = [^\n]+;/.exec(sw)![0] + ' return V;')() as string;
    expect(v).toBe('?v=' + /KV_BUILD\s*=\s*'(\d+)'/.exec(html)![1]);
    const calls = sw.match(/^importScripts\(.*?\);/gm) || [];
    expect(calls.length).toBeGreaterThan(4);
    for (const c of calls) expect(c).toMatch(/^importScripts\('\.\/[\w/-]+\.js' \+ V\);$/);
  });
  it('sw.js precaches the registry, the manifest and every manifest file (cache version bumped)', () => {
    expect(sw).toContain("importScripts('./levels/manifest.js' + V)");
    expect(sw).toContain("'./levels/manifest.js'");
    expect(sw).toContain("'./levels/registry.js'");
    expect(sw).toContain("(self.KINAN_LEVEL_FILES || []).map((f) => './levels/' + f)");
    expect(sw).not.toMatch(/kinan-vs-mom-v(3[0-4]|[12]\d|\d)'/);   /* v35: engine pass A changed index.html and levels/w01/l04.js */
  });
});

describe('the Christmas levels (levels/xmas/)', () => {
  const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
  it('four worlds of six levels and the bonus climb, each on the Christmas screen by its own name, with foes, a treat and a song the game knows', () => {
    const s = sandbox();
    const files = manifestFiles().filter((f) => f.startsWith('xmas/'));
    expect(files).toEqual(Array.from({ length: 29 }, (_, k) => 'l' + String(k + 1).padStart(2, '0')).map((f) => `xmas/${f}.js`));
    for (const f of files) s.run(f);
    for (const id of s.K.list()) {
      const d = s.K.get(id)! as Def & { song: string; treat: string; theme: number };
      expect(html).toContain(`['${id}', `);
      expect(html).toContain(d.name.includes("'") ? `"${d.name}", ` : `'${d.name}', `);
      expect(html).toContain(`    ${d.song}: {\n      bpm:`);
      expect(html).toContain(`kind === '${d.treat}'`);
      expect(html).toContain(`    ${d.theme}: L(`);
      for (const a of d.areas!) for (const foe of a.foes || []) expect(html, `${id}: ${foe[2]}`).toMatch(new RegExp(`^  ${foe[2]}: ?\\{ ?beh:`, 'm'));
    }
  });
});

/* `play` (2026-12-25): things to touch in the longer levels of Worlds 2 and 3 */
describe('things to touch (play)', () => {
  const base = () => { const { ctx, K, run } = sandbox(); run('w02/l06.js'); void ctx; return { K, def: JSON.parse(JSON.stringify(K.get('2-6'))) as Def }; };
  it('a good list passes, a box outside the level, a wrong word for `how` or no sound is a problem', () => {
    const { K, def } = base(), at = [[60, 7, 61, 9]]; expect(K.validate({ ...def, play: [{ at, tone: 'ding', say: 'A' }] })).toEqual([]);
    for (const bad of [{ at }, { at: [], tone: 'ding' }, { at: [[60, 7, 61]], tone: 'ding' }, { at: [[61, 7, 60, 9]], tone: 'ding' }, { at: [[60, 7, 9999, 9]], tone: 'ding' }, { at, tone: 'ding', how: 'fly' }]) expect(K.validate({ ...def, play: [bad] }).join(' '), JSON.stringify(bad)).toContain('play');
    expect(K.validate({ ...def, play: 'ding' }).join(' ')).toContain('play');
  });
  it('a toy, [kind, col, row], stands beside the boxes; outside the level it is a problem', () => {
    const { K, def } = base(); expect(K.validate({ ...def, play: [['hopscotch', 60, 11]] })).toEqual([]);
    for (const bad of [['hopscotch', 9999, 11], [60, 11, 11], ['hopscotch', 60, 11, 3]]) expect(K.validate({ ...def, play: [bad] }).join(' '), JSON.stringify(bad)).toContain('play');
  });
  it('every sound a level asks for is one the game has (or notes), and there is a word for each box', () => {
    const { K, run } = sandbox(), html = readFileSync(join(ROOT, 'index.html'), 'utf8'), names = [...html.slice(html.indexOf('const PLAY_SOUND = {'), html.indexOf('function playSet(')).matchAll(/^ {2}(\w+): \(\) =>/gm)].map((m) => m[1]); expect(names.length).toBeGreaterThan(10);
    let n = 0; for (const f of filesOnDisk().filter((q) => /^w0[23]/.test(q))) run(f);
    for (const id of K.list()) for (const q of ((K.get(id) as Def).play || []) as { at: Cell[]; tone: string; say?: string | string[] }[]) { if (Array.isArray(q)) continue; /* a toy: ['kind', col, row], checked above */ n++; expect(names.includes(q.tone) || /^[a-gA-G]+$/.test(q.tone), `${id}: ${q.tone}`).toBe(true); if (Array.isArray(q.say)) expect(q.say.length, id).toBe(q.at.length); }
    expect(n).toBeGreaterThan(10);
  });
});

/* 2026-12-26: 2-1's bus on a hook and 8-2's harbour crane were both called 'crane': the first one's picture was drawn for the second, and 8-2 stopped with an error */
it('a moving thing with a picture of its own (RIDE_OWN) never has the name of one that everybody may use (RIDE_LOOK)', () => {
  const html = readFileSync(join(ROOT, 'index.html'), 'utf8'), own = [...html.matchAll(/^RIDE_OWN\.(\w+) = /gm)].map((m) => m[1]), i = html.indexOf('const RIDE_LOOK = {'), all = [...html.slice(i, html.indexOf('};', i)).matchAll(/(\w+): \[/g)].map((m) => m[1]);
  expect(own.length).toBeGreaterThan(6); expect(all).toContain('crane'); expect(own.filter((n) => all.includes(n))).toEqual([]); expect(new Set(own).size).toBe(own.length);
});
