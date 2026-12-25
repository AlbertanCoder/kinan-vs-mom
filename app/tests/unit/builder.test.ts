import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/* The editor lives in a file of its own (builder/builder.js) and gets everything from the game over one bridge (builderBridge in
   index.html). A name that is missing there is only noticed when somebody taps that very button, so it is checked here. */
const root = new URL('../../../', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
const editor = readFileSync(new URL('builder/builder.js', root), 'utf8');
const bosses = readFileSync(new URL('builder/boss.js', root), 'utf8');
const makers = readFileSync(new URL('builder/makers.js', root), 'utf8');
const rules = readFileSync(new URL('builder/rules.js', root), 'utf8');
const worlds = readFileSync(new URL('builder/worlds.js', root), 'utf8');
const party = readFileSync(new URL('builder/party.js', root), 'utf8');
const films = readFileSync(new URL('builder/films.js', root), 'utf8');
const keep = readFileSync(new URL('builder/keep.js', root), 'utf8');
const sw = readFileSync(new URL('sw.js', root), 'utf8');
const names = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, '').split(',').map((q) => q.trim().split(/[:\s(]/)[0]).filter(Boolean);
const start = html.indexOf('function builderBridge()');
const bridge = html.slice(start, html.indexOf('\n}\n', start));

describe('the Builder in a file of its own', () => {
  it.each([['the editor', editor], ['the boss maker', bosses], ['the Power view', makers], ['the rules', rules], ['the worlds', worlds], ['the stages and tracks', party], ['the films', films], ['keep my things', keep]])('every name %s takes is on the bridge', (_, src) => {
    const m = /const \{([\s\S]*?)\} = G;/.exec(src)!;
    expect(start).toBeGreaterThan(0);
    const missing = names(m[1]).filter((n) => !new RegExp(`\\b${n.replace('$', '\\$')}(?![\\w$])`).test(bridge) && !/^\$+$/.test(n));
    expect(missing).toEqual([]);
  });
  it('every live value (G.x) it reads has a getter, and every one it sets has a setter', () => {
    const code = (editor + bosses + makers + rules + worlds + party + films + keep).replace(/\/\*[\s\S]*?\*\//g, '');
    const read = new Set(Array.from(code.matchAll(/\bG\.([A-Za-z_]\w*)/g), (q) => q[1]));
    const set = new Set(Array.from(code.matchAll(/\bG\.([A-Za-z_]\w*) = /g), (q) => q[1]));
    expect(Array.from(read).filter((n) => !new RegExp(`get ${n}\\(\\)`).test(bridge))).toEqual([]);
    expect(Array.from(set).filter((n) => !new RegExp(`set ${n}\\(`).test(bridge))).toEqual([]);
  });
  it('is kept for playing with no internet', () => { expect(sw).toContain("'./builder/builder.js'"); expect(sw).toContain("'./builder/boss.js'"); expect(sw).toContain("'./builder/makers.js'"); expect(sw).toContain("'./builder/rules.js'"); expect(sw).toContain("'./builder/party.js'"); expect(sw).toContain("'./builder/worlds.js'"); expect(sw).toContain("'./builder/films.js'"); expect(sw).toContain("'./builder/keep.js'"); });
  /* the editor's rules stay on the page after he leaves it: a class the menus use too (.mitem, .mhead) once shrank his menu */
  it.each([['the editor', editor], ['the boss maker', bosses], ['the Power view', makers], ['the rules', rules], ['the worlds', worlds], ['the stages and tracks', party], ['the films', films], ['keep my things', keep]])('%s styles no class of the menus', (_, src) => {
    const css = Array.from(src.matchAll(/['`]([^'`\n]*\{[^'`\n]*:[^'`\n]*\}[^'`\n]*)['`]/g), (q) => q[1]).join(' ');
    const loose = Array.from(css.matchAll(/([^{}]+)\{/g), (q) => q[1]).flatMap((q) => q.split(',')).map((q) => q.trim()).filter((q) => /^\.[a-zA-Z]/.test(q)).map((q) => /^\.([\w-]+)/.exec(q)![1]);
    const page = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, ''), used = new Set(Array.from(page.matchAll(/class="([^"]+)"/g), (q) => q[1].split(/\s+/)).flat());
    expect(loose.length).toBeGreaterThan(3);
    expect(loose.filter((c) => used.has(c) && !['stage', 'screen'].includes(c) && !/^b(back|panel|tool)/.test(c))).toEqual([]);
  });
  it('High effects too', () => { expect(sw).toContain("'./fx/high.js'"); });
  it('is not inside index.html any more', () => { expect(html).not.toContain('function builderToolbar()'); });
});
