import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/* 2026-12-22 (Shad: "let it be 100% the voices work"): a line somebody rewords loses its recording (the clip is named after
   the words), and used to turn silent without a word. tools/all-lines-extract.cjs lists every line without one: none, please. */
const ROOT = join(process.cwd(), '..');
describe('voices', () => {
  it('every spoken line of the game, the Christmas levels, shouts and presents too, has a recording', () => {
    const out = join(mkdtempSync(join(tmpdir(), 'lines-')), 'lines.json');
    execFileSync('node', [join(ROOT, 'tools', 'all-lines-extract.cjs'), ROOT, out]);
    const left = JSON.parse(readFileSync(out, 'utf8')) as { who: string; text: string }[];
    expect(left.map((l) => `${l.who}: ${l.text}`)).toEqual([]);
  });
});
