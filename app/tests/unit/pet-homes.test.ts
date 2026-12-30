import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
/* the Pets page says which world each pet hides in (PET_HOME): it must be the level whose file really has that pet (2026-12-28) */
const ROOT = resolve(__dirname, '../../..'), html = readFileSync(join(ROOT, 'index.html'), 'utf8');
describe('where the pets hide', () => {
  it('is what the level files say', () => {
    const says = Object.fromEntries([...html.match(/const PET_HOME = \{([^}]+)\}/)![1].matchAll(/(\w+): '([^']+)'/g)].map((m) => [m[1], m[2]])), real: Record<string, string> = {};
    for (const w of readdirSync(join(ROOT, 'levels')).filter((d) => /^w\d\d$/.test(d))) for (const f of readdirSync(join(ROOT, 'levels', w))) { const m = readFileSync(join(ROOT, 'levels', w, f), 'utf8').match(/\bpet: \{[^}]*?id: '(\w+)'/); if (m) real[m[1]] = Number(w.slice(1)) + '-' + f.replace(/\.js$/, '').replace(/^l0?(\d+)$/, '$1'); }
    expect(says).toEqual(real);
  });
});
