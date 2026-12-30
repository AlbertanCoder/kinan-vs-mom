import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createContext, runInContext } from 'node:vm';

/* EVERY LINE IS HEARD (2026-12-28, Shad: "making sure all the voices and voiceovers work"): 140 lines written after the last
   recording round had none, and nothing said so. tools/all-lines-extract.cjs finds every spoken line of the story, the fights and
   the levels; a new line without a recording fails here, with its words. */
const ROOT = join(__dirname, '..', '..', '..');

describe('every spoken line has a recording', () => {
  it('no line of the story, the fights or the levels is without one', () => {
    const dir = mkdtempSync(join(tmpdir(), 'lines-')), out = join(dir, 'lines.json');
    try {
      const say = execFileSync('node', [join(ROOT, 'tools', 'all-lines-extract.cjs'), ROOT, out], { encoding: 'utf8' });
      const missing = JSON.parse(readFileSync(out, 'utf8')) as { who?: string; text?: string }[];
      expect(missing.map((l) => `${l.who}: ${l.text}`), 'record them: python3 tools/rec-all-lines.py').toEqual([]);
      expect(Number(/"talk":(\d+)/.exec(say)?.[1]), 'the tool still finds the lines').toBeGreaterThan(2500);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });

  it('every recording in the lists is there, and none is an empty file', () => {
    const ctx = createContext({ self: {} as Record<string, unknown> });
    for (const f of ['clips.js', 'clips-all.js']) runInContext(readFileSync(join(ROOT, 'audio', 'talk', f), 'utf8'), ctx);
    const ids = Object.keys((ctx.self as { KINAN_TALK_CLIPS: Record<string, unknown> }).KINAN_TALK_CLIPS);
    expect(ids.length).toBeGreaterThan(2000);
    expect(ids.filter((h) => { const p = join(ROOT, 'audio', 'talk', h + '.mp3'); return !existsSync(p) || statSync(p).size < 2000; })).toEqual([]);
  });
});
