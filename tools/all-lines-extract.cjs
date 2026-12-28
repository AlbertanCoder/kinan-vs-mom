// Every spoken line in the game that has NO recording yet, keyed the way the game finds a recording by words:
// audio/talk/<hash>.mp3, hash = FNV-1a of SPEAKER + '|' + exact words (index.html talkHash / lineClip).
// Sources: the story tables (audio/lines/lines.js + audio/dad-lines.js + audio/story-fixes.js), every line table in
// index.html written as   id: ['SPEAKER', 'words', seconds, ...],   and the level files' talk bubbles.
// A line counts as recorded when it has its own clip (a path in its 4th place), a boss clip (audio/voice/<id>.mp3 for a
// boss line without `true`), or a talk clip already in audio/talk/clips.js.
// usage: node tools/all-lines-extract.cjs <repo> <out.json>      (2026-11-03 audit, Shad: "record them all")
const fs = require('fs'), path = require('path'), vm = require('vm');
const [root, out] = process.argv.slice(2);
const hash = (who, text) => { let h = 0x811c9dc5; const s = who + '|' + text; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ('0000000' + h.toString(16)).slice(-8); };
/* what the voice reads: no tags, stage directions or emoji. 2026-11-11 (Season 2): a word in CAPITALS is read as a word, never
   spelled out (GOZAIMASU, WHOLE), and the creature noises are written the way they sound */
const SOUNDS = [[/\bh+s{2,}\b/gi, 'hisss'], [/\bg+r{2,}\b/gi, 'grrrr'], [/\bhm\b/gi, 'hmm'], [/\bkiii\b/gi, 'kee'], [/\bcrude-ly\b/gi, 'crudely'], [/\bkakakak\b/gi, 'caw caw caw'], [/\bkak\b/gi, 'caw']];
const spokenOf = (t) => {
  let x = String(t).replace(/<[^>]+>/g, ' ').replace(/\([^)]*\)/g, ' ').replace(/[—–]/g, ', ').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu, ' ').replace(/\s+/g, ' ').trim();
  if (process.env.SPOKEN_KEEP_CAPS === '1') return x;   /* (the first recordings were made from the words as written) */
  for (const [re, to] of SOUNDS) x = x.replace(re, to);
  x = x.replace(/\b[A-Z][A-Z']+\b/g, (w) => w.toLowerCase());
  return x.replace(/(^|[.!?]\s+)([a-z])/g, (m, a, b) => a + b.toUpperCase());
};
const ctx = { self: {} }; vm.createContext(ctx);
for (const f of ['audio/talk/clips.js', 'audio/talk/clips-all.js', 'audio/lines/lines.js', 'audio/dad-lines.js', 'audio/story-fixes.js']) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx);
const talk = ctx.self.KINAN_TALK_CLIPS || {};
const lines = new Map(), recorded = { own: 0, boss: 0, talk: 0 };
const add = (who, text, where, own) => {
  if (typeof who !== 'string' || typeof text !== 'string' || !/^[A-Z]/.test(who)) return;
  const h = hash(who, text);
  if (own) { recorded.own++; return; }
  if (process.env.ALL_LINES !== "1" && talk[h]) { recorded.talk++; return; }
  const spoken = spokenOf(text).replace(/\b(t)oque(s?)\b/gi, (m, t, e) => t + 'uke' + e);   // said "tuke": the voices read "toque" as "toke"
  if (!/[A-Za-z0-9]/.test(spoken)) return;   // a stage direction only: nothing to say
  if (!lines.has(h)) lines.set(h, { hash: h, who, text, spoken, where });
};
/* 1. story lines */
const S = ctx.self.KINAN_STORY;
for (const id of Object.keys(S.lines)) { const d = S.lines[id]; add(d[0], d[1], 'story ' + id, typeof d[3] === 'string' && d[3]); }
/* 2. index.html line tables */
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const re = /^\s+([A-Za-z0-9_]+): (\[\s*(?:"[A-Z][^"]{0,40}"|'[A-Z][^']{0,40}')\s*,\s*(['"]).*?\3\s*,\s*[0-9.]+[^\]]*\]),?\s*(?:\/\*.*)?$/gm;   /* a speaker may have an apostrophe ("THE NEIGHBOUR'S WIFE") */
let m;
while ((m = re.exec(html))) {
  let d; try { d = vm.runInContext(m[2], vm.createContext({})); } catch (e) { continue; }
  if (!Array.isArray(d) || typeof d[1] !== 'string') continue;
  const id = m[1];
  const own = typeof d[3] === 'string' && d[3] ? true : (d.length >= 3 && d[3] === undefined && fs.existsSync(path.join(root, 'audio', 'voice', id + '.mp3')));
  add(d[0], d[1], 'index.html ' + id, own);
}
/* 3. level talk bubbles */
for (const w of fs.readdirSync(path.join(root, 'levels')).filter((x) => /^(w\d\d|xmas|nye)$/.test(x))) {
  for (const f of fs.readdirSync(path.join(root, 'levels', w)).filter((x) => x.endsWith('.js'))) {
    const defs = []; const c = { self: {}, window: {} };
    c.self.KinanLevels = c.window.KinanLevels = c.KinanLevels = { add: (d) => defs.push(d), register: (d) => defs.push(d) };
    vm.createContext(c);
    try { vm.runInContext(fs.readFileSync(path.join(root, 'levels', w, f), 'utf8'), c); } catch (e) { continue; }
    for (const d of defs) for (const a of (Array.isArray(d.areas) ? d.areas : [d])) for (const t of (a.talk || [])) add(t[1], t[2], 'level ' + d.id, false);
    for (const d of defs) for (const a of d.areas || []) for (const p of a.puzzles || []) for (const k of Object.keys(p.say || {})) add(p.say[k][0], p.say[k][1], 'puzzle ' + d.id + ' ' + k, false);   /* the puzzle rooms: said on the way in, as the hint, when it is solved */
  }
}
/* 4. Season 2 (Worlds 12-15): the lines said in the moment (index.html s2Say: they find a recording by speaker + words too) */
const lit = (name) => { const m = new RegExp('const ' + name + ' = (\\{[\\s\\S]*?\\n\\});').exec(html); return m ? vm.runInContext('(' + m[1] + ')', vm.createContext({})) : {}; };
const POP = lit('S2_POPPERS'), SUM = lit('S2_SUMMITS'), RISE = lit('S2_RISES');
{ const m = /Object\.assign\(S2_POPPERS, (\{[\s\S]*?\n\})\);/.exec(html), X = m ? vm.runInContext('(' + m[1] + ')', vm.createContext({})) : {};   /* the Christmas snowman: his helper is Shad */
  for (const k of Object.keys(X)) { const p = X[k]; for (const [who, text] of [[p.who, p.start], [p.helper, p.tip], [p.who, p.friend], [p.helper, p.sab], [p.helper, 'Jump ON his head! Land right on top of him!']]) add(who, text, 'xmas popper ' + k); } }
for (const k of Object.keys(POP)) { const p = POP[k]; add(p.who, p.start, 's2 popper ' + k); add('GLITCHY', p.tip, 's2 popper ' + k); add(p.who, p.friend, 's2 popper ' + k); add('SABUMNIM', p.sab, 's2 popper ' + k); }
for (const k of Object.keys(SUM)) { add(SUM[k].who, SUM[k].start, 's2 summit ' + k); add(SUM[k].who, SUM[k].friend, 's2 summit ' + k); }
for (const m of html.matchAll(/Object\.assign\(S2_SUMMITS, (\{[\s\S]*?\n\})\);/g)) { const X = vm.runInContext('(' + m[1] + ')', vm.createContext({}));   /* the tallest tree's squirrel */
  for (const k of Object.keys(X)) { add(X[k].who, X[k].start, 'xmas summit ' + k); add(X[k].who, X[k].friend, 'xmas summit ' + k); } }
{ const m = /Object\.assign\(S2_RISES, (\{[\s\S]*?\n\})\);/.exec(html); if (m) Object.assign(RISE, vm.runInContext('(' + m[1] + ')', vm.createContext({}))); }   /* the Christmas ones too */
for (const k of Object.keys(RISE)) add(RISE[k].say[0], RISE[k].say[1], 's2 rise ' + k);
/* World 11, the Last Stand: the family's tip after a lost try is put together from who says it and which move got him (index.html x11Tip): all of them, exactly as they are said */
{ const a = html.indexOf('const W11_TIPPERS = '), b = html.indexOf('\nfunction x11Tip(A) {', a), e = html.indexOf('\n}\n', b);
  if (a < 0 || b < 0 || e < 0) throw new Error('the Last Stand tips have moved: teach this tool where they are');
  const c = vm.createContext({ ARENA_LINES: {}, said: [], arenaSay() {}, arenaLog() {} }); vm.runInContext(html.slice(a, e + 3) + ';this.W = W11_TIPPERS; this.M = Object.keys(W11_TIPS); this.tip = x11Tip;', c);
  c.W.forEach((w, i) => { for (const mv of c.M) { const A = { x: { lastMove: mv }, tips: { length: i, push(t) { add(t.who, t.text, 'last stand tip ' + mv); } } }; c.tip(A); } }); }
{ const R = lit('ROOM_TALK'); for (const k of Object.keys(R)) for (const q of R[k]) add(q[1], q[2], "Kinan's room " + k); }
const cleanSaid = (t) => String(t).replace(/<[^>]+>/g, '').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu, '').replace(/\s*\+\d+\s*$/, '').replace(/\s+/g, ' ').trim();   /* = index.html s2CleanSaid */
const S2_SAID = [   /* said from the code: the tips, the chase's own lines, and the helpers' messages (toast) as they are said in a Season 2 level */
  ['GLITCHY', 'Jump ON his head, Kinan! Land on top of him!'], ['ANNIE', 'AVALANCHE! Run, Kinan, RUN! Do not look back!'], ['GLITCHY', 'Phew! We out-ran it!'],
  ['MOM', 'Care package! Eat this burger, sweetie 🍔'], ['MOM', 'Nobody messes with MY boy! 🍔'], ['MOM', 'Mom to the rescue! Hearts refilled! 🍔'],
  ['ROBIN', 'Back from camp, bud! A cheeseburger joke? Nah. Too cheesy 🍔'], ['ROBIN', 'Nobody beats up the birthday boy! Not on my grill-watch 🍔'],
  ['ROBIN', "Dad's home from the oilfield! Hearts refilled, and that's crude-ly honest 🍔"],
  ['MOM', 'A little something to keep you going! Bun appetit! 🍔 +1 ❤'], ['ROBIN', 'A little something to keep you going! Bun appetit! 🍔 +1 ❤'],
  ['ROBIN', 'DAD SPECIAL! Hydro vac! 💨 Stand back, bud, this really sucks!'],
  ['SHAD', 'CONSTRUCTION SLAM! 👊 Hard hat on, bud! ⛑️'], ['SHAD', 'Apprentice carpenter on site! 👊 Safety first, wear this! ⛑️'],
  ['SHAD', "Measure twice, slam once! 👊 Here's a hard hat! ⛑️"], ['SHAD', "Rebar day is DONE. 👊 Here's a hard hat! ⛑️"], ['GLITCHY', "Okay! You've got this. 💪"]
];
for (const [who, text] of S2_SAID) add(who, cleanSaid(text), 's2 said');
for (const m of html.matchAll(/s2Say\('([A-Z ]+)', ('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")/g)) add(m[1], cleanSaid(vm.runInNewContext(m[2])), 'said from the code');   /* every line written out in the code itself (2026-12-25: ten of New Year's Eve had no recording) */
for (const m of html.matchAll(/const X[A-Z]_TIP = '([^']*)'/g)) add('ANNIE', m[1], 'a big climb');   /* how to win at the top of the big Christmas climbs */
{ const m = /const S2_ROPE_TIP = '([^']*)'/.exec(html); if (m) add('GLITCHY', m[1], 's2 rope tip'); }   /* Glitchy's rope tip (2026-11-14) */
for (const w of fs.readdirSync(path.join(root, 'levels')).filter((x) => /^w1[2-9]$|^lab$|^(xmas|nye)$/.test(x))) {
  for (const f of fs.readdirSync(path.join(root, 'levels', w)).filter((x) => x.endsWith('.js'))) {
    const defs = []; const c = { self: {}, window: {}, URLSearchParams, location: { search: '' } };
    c.self.KinanLevels = c.window.KinanLevels = c.KinanLevels = { add: (d) => defs.push(d), register: (d) => defs.push(d) };
    vm.createContext(c);
    try { vm.runInContext(fs.readFileSync(path.join(root, 'levels', w, f), 'utf8'), c); } catch (e) { continue; }
    for (const d of defs) for (const a of (Array.isArray(d.areas) ? d.areas : [d])) {
      const b = a.s2boss; if (!b) continue;
      if (b.kind === 'climb') { add(b.say0[0], b.say0[1], 's2 climb ' + d.id); for (const t of b.say) add(t[1], t[2], 's2 climb ' + d.id); }
      else if (b.say) add(b.say[0], b.say[1], 's2 level ' + d.id); if (b.done) add(b.done[0], b.done[1], 's2 level ' + d.id);
      for (const t of b.after || []) add(t[0], t[1], 's2 level ' + d.id);
      for (const t of (b.tree && b.tree.say) || []) add(t[1], t[2], 's2 tree ' + d.id);
    }
  }
}
/* 5. the Christmas special: the cast's shouts, the present scenes */
{ const m = /const XCAST_SAYS = (\{[^\n]*\});/.exec(html), SAYS = m ? vm.runInContext('(' + m[1] + ')', vm.createContext({})) : {};
  Object.assign(SAYS, { tchenoa: 'TINY CHENOA', tannie: 'TINY ANNIE', tdad: 'TINY DAD', tshad: 'TINY SHAD', tmom: 'TINY MOM', tgrandma: 'TINY GRANDMA', laggy: 'LAGGY' });   /* the New Year's special */
  for (const f of ['xmas', 'nye'].flatMap((q) => (fs.existsSync(path.join(root, 'levels', q)) ? fs.readdirSync(path.join(root, 'levels', q)).filter((x) => x.endsWith('.js')).map((x) => q + '/' + x) : []))) { const defs = [], c = { self: {}, window: {} }; c.self.KinanLevels = c.window.KinanLevels = c.KinanLevels = { add: (d) => defs.push(d), register: (d) => defs.push(d) }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(root, 'levels', f), 'utf8'), c);
    for (const d of defs) for (const a of d.areas || [d]) for (const t of a.cast || []) if (t[3] && t[3].bark && SAYS[t[2]]) add(SAYS[t[2]], t[3].bark, 'shout ' + d.id); }
  for (const n of ['XPRESENT', 'XPRESENT2', 'XPRESENTF', 'XPRESENT3', 'XLAST']) { const q = new RegExp('const ' + n + ' = (\\[[\\s\\S]*?\\n\\]);').exec(html); for (const s of vm.runInContext(q[1], vm.createContext({}))) add(s.who, s.voice || (s.card ? 'Merry Christmas, bud! Love, your big bro.' : s.say), 'present ' + n); } }
/* 6. World 12: what the islanders and the family say from inside a level's toys (docs/BAHAMAS-KIT.md): K.say('WHO', 'words', ...), 'WHO', 'words' in a list,
   several lines to choose from (K.say('WHO', a ? 'one' : 'two', ...) or ['one', 'two'][n]), and lists, tables or single lines marked with WHO says in a comment. A line put together
   from pieces with + cannot have a voice: the tool names it, so that it can be written without */
{ const WHO = '(KINAN|MOM|DAD|ZOE|DR\\. NIA|DESMOND|MR\\. SAM|CAPTAIN RUTH|WARDEN GRACE|GLITCHY|ANNIE|SHAD|CHENOA)', LIT = /'((?:[^'\\]|\\.)*)'|"([^"\\]*)"/g, un = (m) => (m[1] !== undefined ? m[1].replace(/\\'/g, "'") : m[2]);
  /* the text from i up to the bracket or comma that ends it, strings skipped */
  const upTo = (s, i, stop) => { let d = 0, q = ''; for (let k = i; k < s.length; k++) { const c = s[k]; if (q) { if (c === '\\') k++; else if (c === q) q = ''; continue; } if (c === "'" || c === '"') { q = c; continue; } if (d === 0 && stop.includes(c)) return s.slice(i, k); if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) { d--; if (d < 0) return s.slice(i, k); } } return s.slice(i); };
  const dir = path.join(root, 'levels', 'w12'); for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).filter((x) => x.endsWith('.js')) : []) {
    const s = fs.readFileSync(path.join(dir, f), 'utf8'), at = 'sea ' + f;
    for (const m of s.matchAll(new RegExp("'" + WHO + "',\\s*", 'g'))) { const e = upTo(s, m.index + m[0].length, ','); if (/^\s*(['"\[]|[\w.]+[^,]*\?)/.test(e)) for (const q of e.matchAll(LIT)) { const t = un(q), left = e.slice(0, q.index).trim().slice(-1), right = e.slice(q.index + q[0].length).trim()[0]; if (!/[a-z]{2}/i.test(t) || /^\w+$/.test(t) && e.length > t.length + 2) continue; if (left === '+' || right === '+') { console.log('MADE OF PIECES, no voice:', at, m[1], e.slice(0, 120)); continue; } add(m[1], t, at, false); } }
    for (const m of s.matchAll(new RegExp('/\\* ' + WHO + ' says \\*/\\s*([\\[{\'"])', 'g'))) { const b = m.index + m[0].length, own = '[{'.includes(m[2]), e = own ? upTo(s, b, m[2] === '[' ? ']' : '}') : upTo(s, b - 1, ',]');
      for (const q of e.matchAll(LIT)) { if (!/ /.test(un(q))) continue; if (/\+\s*$/.test(e.slice(0, q.index)) || /^\s*\+/.test(e.slice(q.index + q[0].length))) console.log('MADE OF PIECES, no voice:', at, m[1], un(q)); else add(m[1], un(q), at, false); } }
  } }
const list = [...lines.values()];
fs.writeFileSync(out, JSON.stringify(list, null, 1));
const by = {}; for (const l of list) by[l.who] = (by[l.who] || 0) + 1;
console.log('lines with no recording:', list.length, '| already recorded:', JSON.stringify(recorded));
console.log(Object.entries(by).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(' | '));
