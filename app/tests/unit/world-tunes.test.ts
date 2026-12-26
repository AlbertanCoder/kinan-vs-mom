import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createContext, runInContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

/* THE TUNES OF THE WORLDS (index.html, "THE TUNES OF THE WORLDS"): the notes themselves, read by the game's own code.
   Nobody can listen in a test, so it holds the music to what can be counted: every bar is full, the melody stays where it can be
   sung, the strong beats agree with the chords, no two worlds have the same tune, and a phone never has too many sounds at once. */

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const SRC = readFileSync(join(ROOT, 'index.html'), 'utf8');
const cut = (a: string, b: string): string => {
  const i = SRC.indexOf(a), j = SRC.indexOf(b, i);
  if (i < 0 || j < 0) throw new Error('world tunes: "' + a + '" is not in index.html');
  return SRC.slice(i, j);
};

type Note = [number, number, number];
type Chord = { name: string; pcs: number[]; tones: number[] };
type Tune = { title: string; key: string; bpm: number; beat: number; bar: number; swing?: number; order: string; parts: Record<string, [string, string]>; bass: string; comp: string; drums: string[]; fill: string[]; lead: string; lead2?: string; harm?: string; arp: string; low: string; mix: number[]; vol: number; fort: Partial<Tune>; secret: Partial<Tune> };
type Song = { t: Tune; n: number; bar: number; spb: number; bars: string[]; ch: Chord[]; lead: (Note | 0)[]; harm: (Note | 0)[]; bad: string[]; old?: boolean };
type FakeNode = { kind: string; to: FakeNode[]; from?: number; till?: number; connect: (n: FakeNode) => void; [k: string]: unknown };
type Game = {
  Music: { name: string | null; out: { g: FakeNode; nodes: FakeNode[] } | null; tracks: Record<string, { bpm: number; lead: number[] | null }>; song: (n: string) => Song | null; of: (id: string) => string | null; title: (n: string) => string; open: (t: Song) => void; play: (n: string) => void; stop: () => void; update: () => void; step: number; tick: (t: Song, s: number, at: number) => void; tickOld: (t: Song, s: number, at: number) => void };
  progress: { vol: { music: number } };
  AudioSys: { on: boolean; ctx: unknown; music: FakeNode; init: () => void };
  WORLD_TUNES: Record<string, Tune>; TUNE_SOUNDS: Record<string, unknown>; DRUMS: Record<string, unknown>;
};

/* a sound card that only writes down what it was asked to play */
const made: FakeNode[] = [];
function fakeAudio() {
  const param = () => ({ value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {}, cancelScheduledValues() {} });
  const node = (kind: string): FakeNode => {
    const n: FakeNode = { kind, to: [], connect(q) { this.to.push(q); }, disconnect() {}, start(t: number) { this.from = t; }, stop(t: number) { this.till = t; }, setPeriodicWave() {},
      gain: param(), frequency: param(), detune: param(), delayTime: param(), threshold: param(), knee: param(), ratio: param() };
    made.push(n); return n;
  };
  return function Ctx() {
    return { currentTime: 0, sampleRate: 8000, state: 'running', destination: node('out'), createOscillator: () => node('osc'), createGain: () => node('gain'), createDelay: () => node('delay'), createBufferSource: () => node('noise'),
      createBiquadFilter: () => node('filter'), createDynamicsCompressor: () => node('comp'), createPeriodicWave: () => ({}), createBuffer: (_c: number, len: number) => ({ getChannelData: () => new Float32Array(len) }) };
  };
}
const box: Record<string, unknown> = { Math, setTimeout, Float32Array, AudioContext: fakeAudio(), navigator: {} };
box.window = box;
createContext(box);
const G = runInContext('const progress = { vol: { music: 100 } }, musicPref = () => progress.vol.music / 100;\n' + cut('const AudioSys = {', '/* per-channel volumes') + cut('const MIDI =', '\n') + '\n'
  + cut('const Music = {', '/* ============================================================\n   PIXEL ART') + ';({ Music, AudioSys, WORLD_TUNES, TUNE_SOUNDS, DRUMS, progress })', box) as Game;

const WORLDS = Array.from({ length: 15 }, (_, i) => 'w' + String(i + 1).padStart(2, '0')).filter((w) => w !== 'w12');   /* (World 12 was taken out on 2026-12-26) */
const ALL = WORLDS.flatMap((w) => [w, w + 'f', w + 's']);
const song = (n: string): Song => { const s = G.Music.song(n); if (!s) throw new Error('no tune ' + n); return s; };
const notes = (s: Song): { at: number; m: number; len: number }[] => s.lead.flatMap((l, at) => (l ? [{ at, m: l[0], len: l[1] }] : []));
/* the beats an ear leans on: 1 and 3 of four, both of six quick ones, the first of a waltz */
const strong = (s: Song, b: number): boolean => (s.bar === 6 ? (s.t.beat === 2 ? b === 0 : b % 3 === 0) : b % (s.bar / 2) === 0);

describe('the tunes of the worlds', () => {
  it('fourteen worlds, fourteen tunes: names, keys and speeds of their own', () => {
    expect(Object.keys(G.WORLD_TUNES).sort()).toEqual(WORLDS);
    const T = WORLDS.map((w) => G.WORLD_TUNES[w]!);
    expect(new Set(T.map((t) => t.title)).size).toBe(WORLDS.length);
    expect(new Set(T.map((t) => t.key)).size).toBe(WORLDS.length);
    expect(new Set(T.map((t) => [t.bpm, t.bar, t.swing || 0].join())).size).toBe(WORLDS.length);
    expect(new Set(T.map((t) => t.drums.join())).size).toBe(WORLDS.length);
    expect(new Set(T.map((t) => t.bass)).size).toBeGreaterThanOrEqual(12);
    for (const w of WORLDS) { const n = G.Music.title(w); expect(n).toMatch(/^[A-Z][A-Za-z' -]{4,30}$/); expect(G.Music.title(w + 'f')).toBe(n + ', the brave way'); expect(G.Music.title(w + 's')).toBe(n + ', very quiet'); }
  });

  it.each(ALL)('%s: every bar is full, every pattern fits, every instrument and drum exists', (n) => {
    const s = song(n), t = s.t;
    expect(s.bad).toEqual([]);
    expect([4, 6, 8, 12, 16]).toContain(t.bar);
    expect(s.bars.length % 8).toBe(0); expect(s.bars.length).toBeGreaterThanOrEqual(16);
    expect(s.n).toBe(s.bars.length * t.bar); expect(s.ch.length).toBe(s.n); expect(s.lead.length).toBe(s.n);
    expect(s.n * s.spb, 'the loop is long enough not to nag').toBeGreaterThan(n.length === 3 ? 45 : 28);
    for (const p of [t.bass, t.comp]) expect(p.trim().split(/\s+/).length % t.bar).toBe(0);
    for (const row of [...t.drums, ...t.fill]) { expect(row.length % t.bar).toBe(0); for (const l of row) expect(l === '.' || l in G.DRUMS, 'drum ' + l).toBe(true); }
    for (const i of [t.lead, t.lead2, t.harm, t.arp, t.low]) if (i) expect(i in G.TUNE_SOUNDS, i).toBe(true);
    expect(t.mix.length).toBe(5); expect(t.vol).toBeGreaterThan(0); expect(t.vol).toBeLessThan(1);
    for (const o of t.order.trim().split(/\s+/)) expect(o).toMatch(/^[a-e][-+=^_]*$/);
  });

  it.each(ALL)('%s: the melody can be sung: its range, its leaps, no note stuck', (n) => {
    const q = notes(song(n)).map((x) => x.m);
    expect(Math.min(...q)).toBeGreaterThanOrEqual(57); expect(Math.max(...q)).toBeLessThanOrEqual(88);
    let same = 1, most = 1;
    for (let i = 1; i < q.length; i++) { const d = Math.abs(q[i]! - q[i - 1]!); expect(d, 'leap at note ' + i).toBeLessThanOrEqual(15); same = d ? 1 : same + 1; most = Math.max(most, same); }
    expect(most).toBeLessThanOrEqual(4);
    expect(new Set(q).size, 'more than a handful of notes').toBeGreaterThanOrEqual(7);
  });

  it.each(ALL)('%s: the strong beats agree with the chords', (n) => {
    const s = song(n), q = notes(s); let on = 0, good = 0; const wrong: string[] = [];
    q.forEach((x, i) => {
      if (!strong(s, x.at % s.bar)) return;
      on++; const c = s.ch[x.at]!; if (c.pcs.includes(x.m % 12)) { good++; return; }
      /* a leaning note: it must step into a note of the chord, or be stepped through */
      const a = q[i - 1], b = q[i + 1], near = (y?: { m: number }) => !!y && Math.abs(y.m - x.m) > 0 && Math.abs(y.m - x.m) <= 2;
      if (!(near(b) && (s.ch[b!.at]!.pcs.includes(b!.m % 12) || near(a)))) wrong.push('bar ' + (Math.floor(x.at / s.bar) + 1) + ': ' + x.m + ' over ' + c.name);
    });
    expect(wrong).toEqual([]); expect(good / on).toBeGreaterThan(0.85);
    /* the second voice only ever sings notes of the chord on those beats */
    s.harm.forEach((h, at) => { if (h && strong(s, at % s.bar) && s.ch[at]!.pcs.includes((s.lead[at] as Note)[0] % 12)) expect(s.ch[at]!.pcs, 'second voice, step ' + at).toContain(h[0] % 12); });
  });

  it('no two worlds share a melody', () => {
    const run = (a: string[], b: string[]): number => { let best = 0, p = new Array(b.length + 1).fill(0) as number[]; for (const x of a) { const q = [0]; b.forEach((y, j) => { q[j + 1] = x === y ? p[j]! + 1 : 0; best = Math.max(best, q[j + 1]!); }); p = q; } return best; };
    /* the same rhythm and the same direction, note after note; and the same steps up and down in half tones */
    const shape = (n: string) => { const s = song(n), q = notes(s); return q.slice(1).map((x, i) => ((x.at - q[i]!.at) / s.t.beat).toFixed(2) + Math.sign(x.m - q[i]!.m)); };
    const steps = (n: string) => { const q = notes(song(n)); return q.slice(1).map((x, i) => String(x.m - q[i]!.m)); };
    for (let i = 0; i < WORLDS.length; i++) for (let j = i + 1; j < WORLDS.length; j++) {
      const a = WORLDS[i]!, b = WORLDS[j]!;
      expect(run(shape(a), shape(b)), a + ' and ' + b + ': shape').toBeLessThan(15); expect(run(steps(a), steps(b)), a + ' and ' + b + ': steps').toBeLessThan(10);
    }
  });

  it('which level plays which tune: its own world, a version of it in the fort and the secret level; Christmas and test levels none of these', () => {
    const ctx: Record<string, unknown> = { console: { error: () => undefined, log: () => undefined } }; ctx.self = ctx; createContext(ctx);
    const run = (f: string) => runInContext(readFileSync(join(ROOT, 'levels', f), 'utf8'), ctx, { filename: f });
    run('registry.js'); run('manifest.js'); for (const f of ctx.KINAN_LEVEL_FILES as string[]) run(f);
    const K = ctx.KinanLevels as { list: () => string[]; get: (id: string) => { id: string; world: number; song?: string } };
    let own = 0, xmas = 0;
    const w12 = 'w12' in G.Music.tracks;   /* the Bahamas: its tune is still to be written; as soon as it is there, its levels must play it */
    for (const id of K.list()) {
      const d = K.get(id);
      if (/^xmas-/.test(id)) { xmas++; expect(G.Music.of(id)).toBeNull(); expect(['jingle', 'deck', 'july'], id).toContain(d.song); continue; }
      if (d.world === 12) { expect(d.song, id).toBeUndefined(); if (!w12) { expect(G.Music.of(id)).toBeNull(); continue; } } else own++;
      expect(d.song, id + ' names no song of its own').toBeUndefined();
      expect(G.Music.of(id), id).toBe('w' + String(d.world).padStart(2, '0') + (/fort$/.test(id) ? 'f' : /secret$/.test(id) ? 's' : ''));
    }
    expect(own).toBe(154); expect(xmas).toBe(29);
    for (const id of ['lab-playground', 'mine', '16-1', '']) expect(G.Music.of(id)).toBeNull();
  });

  it("the old 'stage' tune is still there, note for note", () => {
    expect(G.Music.tracks.stage).toMatchObject({ bpm: 138, lead: [72, 0, 76, 0, 79, 0, 76, 79, 74, 0, 77, 0, 81, 0, 77, 0, 72, 0, 76, 0, 79, 0, 84, 79, 77, 0, 76, 0, 74, 0, 71, 0] });
    expect(song('stage')).toMatchObject({ old: true, n: 64 }); expect(G.Music.title('stage')).toBe('stage theme');
    expect(G.Music.song('no such tune')).toBeNull();
  });

  it.each(['stage', ...ALL])('%s: played through once: never too many sounds for a phone, and every one of them goes through the music volume', (n) => {
    G.AudioSys.ctx = null; G.AudioSys.init(); made.length = 0;
    const s = song(n); G.Music.out = null; G.Music.open(s);
    const O = G.Music.out as unknown as { g: FakeNode; nodes: FakeNode[] };
    for (let i = 0; i < s.n; i++) (s.old ? G.Music.tickOld : G.Music.tick).call(G.Music, s, i, i * s.spb);
    const osc = made.filter((x) => x.kind === 'osc'), sec = s.n * s.spb, src = made.filter((x) => x.kind === 'osc' || x.kind === 'noise');
    const alive = osc.reduce((a, x) => a + (x.till! - x.from!), 0) / sec;
    expect(alive, 'oscillators alive on average').toBeLessThan(6);
    const marks = osc.flatMap((x) => [[x.from!, 1], [x.till!, -1]] as [number, number][]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); let c = 0, most = 0; for (const m of marks) { c += m[1]; most = Math.max(most, c); }
    expect(most, 'at the busiest moment').toBeLessThanOrEqual(16);
    expect(src.every((x) => x.till! > x.from! && x.till! - x.from! < 8), 'every sound ends').toBe(true);
    /* follow every wire: a sound reaches the speakers only through AudioSys.music */
    const ends = new Set<FakeNode>(); const walk = (x: FakeNode, seen: Set<FakeNode>) => { if (seen.has(x)) return; seen.add(x); if (x === G.AudioSys.music) { ends.add(x); return; } if (!x.to.length) ends.add(x); for (const y of x.to) if (typeof y.kind === 'string') walk(y, seen); };
    for (const x of src.filter((y) => y.to.some((z) => typeof z.kind === 'string'))) walk(x, new Set());
    expect([...ends].filter((x) => x !== G.AudioSys.music && x.kind !== 'gain')).toEqual([]); expect(O.g.to).toEqual([G.AudioSys.music]);
  });

  it('the player: no gap and no hurry where the tune starts again; stop, sound off, music at 0 and back', () => {
    const { Music, AudioSys, progress } = G; AudioSys.ctx = null; AudioSys.init();
    const ctx = AudioSys.ctx as { currentTime: number }, said: [number, number][] = [], tick = Music.tick;
    Music.tick = (_t, s, at) => { said.push([s, ctx.currentTime + at]); };
    /* the page's own rhythm, with a stutter now and then */
    const run = (sec: number) => { const end = ctx.currentTime + sec; for (let n = 0; ctx.currentTime < end; n++) { ctx.currentTime += n % 50 === 49 ? 0.12 : 1 / 60; Music.update(); } };
    try {
      for (const n of ['w05', 'w10', 'w15']) {
        const s = song(n); said.length = 0; Music.play(n); expect(Music.step).toBe(0); run(s.n * s.spb * 1.2);
        expect(said.length).toBeGreaterThan(s.n * 1.15);
        said.forEach((x, i) => { expect(x[0]).toBe(i % s.n); if (i) expect(x[1] - said[i - 1]![1], n + ' step ' + i).toBeCloseTo(s.spb, 6); });
        const at = Music.step; Music.play(n); expect(Music.step, 'the same tune again: it plays on').toBe(at);
      }
      AudioSys.on = false; said.length = 0; run(1); expect(said).toEqual([]); expect(Music.out).toBeNull(); AudioSys.on = true; run(1); expect(said.length).toBeGreaterThan(3); expect(Music.name).toBe('w15');
      progress.vol.music = 0; said.length = 0; const at = Music.step; run(1); expect(said).toEqual([]); expect(Music.step).not.toBe(at); progress.vol.music = 100; run(1); expect(said.length).toBeGreaterThan(3);
      Music.stop(); said.length = 0; run(1); expect(said).toEqual([]); expect(Music.name).toBeNull(); expect(Music.out).toBeNull();
    } finally { Music.tick = tick; AudioSys.on = true; progress.vol.music = 100; Music.stop(); }
  });
});
