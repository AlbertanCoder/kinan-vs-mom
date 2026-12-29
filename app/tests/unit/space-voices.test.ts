import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/* The same promise as xmas-voices.test.ts, for Worlds 16 to 20: every line that the talk box says has a recording. tools/space-lines-extract.cjs reads the lines out of the
   levels themselves. It fails until they are recorded (2026-12-29: none is yet), and again whenever somebody rewords one. */
const ROOT = join(process.cwd(), '..');
describe('voices of Worlds 16 to 20', () => {
  it('every spoken line has a recording', () => {
    const out = join(mkdtempSync(join(tmpdir(), 'space-lines-')), 'lines.json');
    execFileSync('node', [join(ROOT, 'tools', 'space-lines-extract.cjs'), ROOT, out]);
    const left = JSON.parse(readFileSync(out, 'utf8')) as { who: string; text: string; level: string }[];
    expect(left.map((l) => `${l.level} ${l.who}: ${l.text}`)).toEqual([]);
  });
});
