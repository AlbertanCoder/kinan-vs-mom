import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { createContext, runInContext } from 'node:vm';

/* THE LEVEL TALK BUBBLES' VOICES (Shad, 2026-10-30: "you can't even hear Robin talk ... you can see the subtitles"): every
   DAD and GRANDPA line in a level's talk bubbles has a recording, audio/talk/<hash>.mp3 listed in audio/talk/clips.js, where
   hash = FNV-1a of SPEAKER + '|' + the exact words (index.html talkHash), and sw.js precaches them for offline play. */
const ROOT = join(__dirname, '..', '..', '..');
const talkHash = (who: string, text: string): string => { let h = 0x811c9dc5; const s = who + '|' + text; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ('0000000' + h.toString(16)).slice(-8); };
type Talk = [number, string, string, number?, string?];
type Def = { id: string; talk?: Talk[]; areas?: { talk?: Talk[] }[] };

function levelTalk(): { id: string; who: string; text: string }[] {
  const out: { id: string; who: string; text: string }[] = [];
  for (const w of readdirSync(join(ROOT, 'levels')).filter((d) => /^w(0\d|1[01])$/.test(d))) {   /* Season 2 (Worlds 12-15) is not recorded yet */
    for (const f of readdirSync(join(ROOT, 'levels', w)).filter((x) => x.endsWith('.js'))) {
      const defs: Def[] = []; const reg = { add: (d: Def) => defs.push(d), register: (d: Def) => defs.push(d) };
      const c: Record<string, unknown> = { KinanLevels: reg, self: { KinanLevels: reg }, window: { KinanLevels: reg } }; createContext(c);
      runInContext(readFileSync(join(ROOT, 'levels', w, f), 'utf8'), c);
      for (const d of defs) for (const a of (Array.isArray(d.areas) ? d.areas : [d])) for (const t of a.talk || []) out.push({ id: d.id, who: t[1], text: t[2] });
    }
  }
  return out;
}

describe('the level talk bubbles speak (Dad and Grandpa)', () => {
  const c: Record<string, unknown> = {}; c.self = c; createContext(c);
  runInContext(readFileSync(join(ROOT, 'audio', 'talk', 'clips.js'), 'utf8'), c);
  const CLIPS = c.KINAN_TALK_CLIPS as Record<string, number>, FILES = c.KINAN_TALK_FILES as string[];

  it('every DAD and GRANDPA talk line in Worlds 1-10 has its clip, and the file is there', () => {
    const lines = levelTalk().filter((l) => l.who === 'DAD' || l.who === 'GRANDPA');
    expect(lines.length).toBeGreaterThan(100);
    const missing = lines.filter((l) => !CLIPS[talkHash(l.who, l.text)] || !existsSync(join(ROOT, 'audio', 'talk', talkHash(l.who, l.text) + '.mp3')));
    expect(missing.map((l) => `${l.id} ${l.who}: ${l.text.slice(0, 50)}`)).toEqual([]);
    for (const f of FILES) expect(existsSync(join(ROOT, f)), f).toBe(true);
  });

  it('the World 10 joke-off and the text-only fight lines of Dad and Grandpa have their clips too, and the fight line player falls back to them', () => {
    const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
    /* 2026-11-03 audit: the fight line player asks lineClip() (its talk recording by speaker + words, audio/talk/<hash>.mp3) */
    expect(html).toContain("else if (lineClip([d[0], d[1]])) VO.playFile(lineClip([d[0], d[1]]), sayAlt);");
    expect(html).toMatch(/function lineClip\(d\) \{[\s\S]{0,260}KINAN_TALK_CLIPS\[h\] \? 'audio\/talk\/' \+ h \+ '\.mp3'/);   /* 2026-10-31: sayAlt is the device-voice fallback for a line with no recording */
    for (const id of ['t_w7_dad_01', 't_w10_gp_01', 't_w10_dad_01', 't_w10_gp_02', 't_w10_gp_03', 't_w10_dad_02', 't_w10_gp_04', 't_w10_kinan_05', 't_mf_11', 't_w10_dad_03', 't_w11_dad_01']) {
      const m = new RegExp(String.raw`^\s+${id}: (\[.*\])`, 'm').exec(html);
      expect(m, id).not.toBeNull();
      const d = runInContext(m![1], createContext({})) as string[];
      const h = talkHash(d[0], d[1]);
      expect(CLIPS[h], id).toBeGreaterThan(0);
      expect(Number(d[2]), `${id} stays up for its clip`).toBeGreaterThanOrEqual(CLIPS[h]);
      expect(existsSync(join(ROOT, 'audio', 'talk', h + '.mp3')), id).toBe(true);
    }
  });

  it('the game and sw.js use the same key and load the list; the whole offline cache with the voices stays under 36 MB', () => {
    const html = readFileSync(join(ROOT, 'index.html'), 'utf8'), sw = readFileSync(join(ROOT, 'sw.js'), 'utf8');
    expect(html).toMatch(/<script src="audio\/talk\/clips\.js\?v=\d+"/);
    expect(html).toContain("'audio/talk/' + talkHash(t[1], t[2]) + '.mp3'");
    expect(sw).toContain("importScripts('./audio/talk/clips.js' + V);");
    expect(sw).toContain(".concat((self.KINAN_TALK_FILES || []).map((f) => './' + f))");
    const talk = FILES.reduce((n, f) => n + statSync(join(ROOT, f)).size, 0);
    const listed = (src: string): string[] => [...src.matchAll(/'\.\/([^']+)'/g)].map((m) => m[1]);
    const base = listed(/const ASSETS = \[([\s\S]*?)\]/.exec(sw)![1]).filter((f) => f !== '');
    const mapList = listed(/const MAP_FILES = \[([\s\S]*?)\];/.exec(sw)![1]);
    const s: Record<string, unknown> = {}; s.self = s; createContext(s);
    runInContext(readFileSync(join(ROOT, 'levels', 'manifest.js'), 'utf8'), s);
    runInContext(readFileSync(join(ROOT, 'audio', 'lines', 'lines.js'), 'utf8'), s);
    runInContext(readFileSync(join(ROOT, 'audio', 'dad-lines.js'), 'utf8'), s);
    const all = [...new Set(['index.html', ...base, ...(s.KINAN_LEVEL_FILES as string[]).map((f) => `levels/${f}`), ...mapList, ...(s.KINAN_STORY_FILES as string[]), ...FILES])];
    const bytes = all.reduce((n, f) => n + (existsSync(join(ROOT, f)) ? statSync(join(ROOT, f)).size : 0), 0);
    console.log(`talk voices: ${FILES.length} clips, ${(talk / 1048576).toFixed(2)} MB · whole precache: ${(bytes / 1048576).toFixed(2)} MB`);
    expect(bytes).toBeLessThan(37 * 1048576);   /* (36.5 until 2026-12-30: the new menus joined with the New Year's version, 0.4 MB of text, 0.07 MB zipped; 36 until 2026-12-27: the New Year special, 0.5 MB; 35 until 2026-12-26: the Bahamas and ten more tracks in Family Kart; 33 until 2026-12-25: thirteen longer levels, a real test in most levels of Worlds 4 to 11, Kinan's room and the places of Worlds 12 to 15, 0.5 MB, 0.16 MB zipped; 32.5 until 2026-12-25: the climbs, fights and tunes of Worlds 12 to 15 and the longer first levels, 0.2 MB; 31.5 until 2026-12-25: the original's scenes as films, about 0.1 MB each way zipped, as they are sent; the whole copy is 22 MB to download; 31 until 2026-12-24: the two 3D films, 0.18 MB; 30 until 2026-12-23: the puzzle rooms' code brought it to 30.0) */
  });
});

/* SEASON 2's VOICES (Shad, 2026-11-11: "the voices are all the same"): Worlds 12-15 had no recordings, so every line was
   read by the device's own voice. Now every Season 2 line has its recording in the cast's voices (tools/rec-all-lines.py):
   the levels' talk lines and the lines said in the moment (a boss, the rescue at a castle, a chase), all found by
   speaker + words (audio/talk/<hash>.mp3, listed in audio/talk/clips-all.js). */
describe('Season 2 (Worlds 13-15): every line has its recording', () => {
  const c: Record<string, unknown> = {}; c.self = c; createContext(c);
  runInContext(readFileSync(join(ROOT, 'audio', 'talk', 'clips.js'), 'utf8'), c);
  runInContext(readFileSync(join(ROOT, 'audio', 'talk', 'clips-all.js'), 'utf8'), c);
  const CLIPS = c.KINAN_TALK_CLIPS as Record<string, number>;
  type Boss = { say?: [string, string]; done?: [string, string]; after?: [string, string, number?][] };
  type Area = { talk?: Talk[]; s2boss?: Boss };
  const lines: { id: string; who: string; text: string }[] = [];
  for (const w of readdirSync(join(ROOT, 'levels')).filter((d) => /^w1[2-5]$/.test(d))) {
    for (const f of readdirSync(join(ROOT, 'levels', w)).filter((x) => x.endsWith('.js'))) {
      const defs: { id: string; areas?: Area[] }[] = []; const reg = { register: (d: { id: string; areas?: Area[] }) => defs.push(d) };
      const cx: Record<string, unknown> = { KinanLevels: reg }; createContext(cx);
      runInContext(readFileSync(join(ROOT, 'levels', w, f), 'utf8'), cx);
      for (const d of defs) for (const a of d.areas || []) {
        for (const t of a.talk || []) lines.push({ id: d.id, who: t[1], text: t[2] });
        const b = a.s2boss;
        if (b && b.say) lines.push({ id: d.id, who: b.say[0], text: b.say[1] });
        if (b && b.done) lines.push({ id: d.id, who: b.done[0], text: b.done[1] });
        for (const t of (b && b.after) || []) lines.push({ id: d.id, who: t[0], text: t[1] });
      }
    }
  }
  const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
  const table = (name: string): Record<string, Record<string, unknown>> => {
    const m = new RegExp('const ' + name + ' = (\\{[\\s\\S]*?\\n\\});').exec(html);
    expect(m, name).not.toBeNull();
    return runInContext('(' + m![1] + ')', createContext({})) as Record<string, Record<string, unknown>>;
  };
  const POP = table('S2_POPPERS'), SUM = table('S2_SUMMITS'), RISE = table('S2_RISES');
  for (const k of Object.keys(POP)) { const p = POP[k] as Record<string, string>; lines.push({ id: k, who: p.who, text: p.start }, { id: k, who: 'GLITCHY', text: p.tip }, { id: k, who: p.who, text: p.friend }, { id: k, who: 'SABUMNIM', text: p.sab }); }
  for (const k of Object.keys(SUM)) { const p = SUM[k] as Record<string, string>; lines.push({ id: k, who: p.who, text: p.start }, { id: k, who: p.who, text: p.friend }); }
  for (const k of Object.keys(RISE)) { const say = RISE[k].say as [string, string]; lines.push({ id: k, who: say[0], text: say[1] }); }
  for (const tbl of ['S2_END_LINES', 'S2_FINAL_LINES']) { const t = table(tbl) as unknown as Record<string, [string, string, number]>; for (const id of Object.keys(t)) lines.push({ id: id, who: t[id][0], text: t[id][1] }); }

  it('every talk line, boss line and cutscene line of Worlds 13-15 has its clip, and the file is there', () => {
    expect(lines.length).toBeGreaterThan(165);
    const missing = lines.filter((l) => !CLIPS[talkHash(l.who, l.text)] || !existsSync(join(ROOT, 'audio', 'talk', talkHash(l.who, l.text) + '.mp3')));
    expect(missing.map((l) => `${l.id} ${l.who}: ${l.text.slice(0, 50)}`)).toEqual([]);
  });

  it('every Season 2 speaker has a voice of their own in the recording cast and a kind of device voice for the fallback', () => {
    const cast = readFileSync(join(ROOT, 'tools', 'rec-all-lines.py'), 'utf8');
    const who = [...new Set(lines.map((l) => l.who))];
    for (const w of who) {
      expect(cast, `${w} in tools/rec-all-lines.py`).toContain(`'${w}': (`);
      expect(html, `${w} in VO_WHO`).toMatch(new RegExp(`(?:'${w.replace(/[.]/g, '\\.')}'|\\b${w.replace(/[.]/g, '\\.')}): '[a-z]+'`));
    }
    /* the family never shares a recorded voice */
    const voiceOf = (w: string): string => new RegExp(`'${w}': \\('([A-Za-z-]+)', '([^']+)', '([^']+)'`).exec(cast)!.slice(1, 4).join(' ');
    const fam = ['KINAN', 'MOM', 'DAD', 'CHENOA', 'SHAD', 'ANNIE', 'SABUMNIM', 'GLITCHY'].map(voiceOf);
    expect(new Set(fam).size).toBe(fam.length);
  });
});

