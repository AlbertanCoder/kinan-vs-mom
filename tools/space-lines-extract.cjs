// Every spoken line of Worlds 16 to 20 that has no recording yet, exactly as the talk box says it.
// WHERE A SPACE LEVEL'S WORDS COME FROM (checked 2026-12-29 against what the box really showed in all 64 levels and scenes):
//   1. the `talk` rows of its areas: ['column', 'WHO', 'words', seconds, 'now']. cue(k), soon(k), ncue, F.AT, the hints and the played scenes' tables (w20-hello's add(), F.cast rows)
//      only choose WHEN a row is said: they move the row to where Kinan stands. So the level files are run here, with the engine index.html gives them, and their rows are read;
//   2. index.html itself: SP_YELLOW (KINAN says the message he sends; the same words come back as KINAN'S VOICE in w20-hello.js) and the s2Say('WHO', 'words') of the space block.
// NOT spoken: say(x, y, 'BONK!'), pop(), text(): floating words, signs and drawings. The engines moon-a to moon-h carry each other's code, so many of those are never even shown.
// The game looks a recording up by the words as written, before anything is replaced: talkHash(WHO, words), FNV-1a of WHO + '|' + words (index.html lineClip).
// usage: node tools/space-lines-extract.cjs <repo> <out.json>      only the list, for tools/rec-all-lines.py
//        node tools/space-lines-extract.cjs <repo> <folder>        lines.json, one-line-per-speaker.json, lines.csv and README.md (all the game's lines without a recording: the older ones are added from all-lines-extract.cjs)
//        ALL_LINES=1: the lines that have a recording, too
const fs = require('fs'), path = require('path'), vm = require('vm'), os = require('os'), { execFileSync } = require('child_process');
const [root, out] = process.argv.slice(2), read = (f) => fs.readFileSync(path.join(root, f), 'utf8'), html = read('index.html'), warn = [];
const hash = (who, text) => { let h = 0x811c9dc5; const s = who + '|' + text; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ('0000000' + h.toString(16)).slice(-8); };

/* WHAT THE VOICE READS. A line whose written form is a noise or a piece of a word is written the way it should sound */
const SAY = {
  'SQUEAK|Squeak! Jump, then ▼!': 'Squeak! Jump, then down!', 'SQUEAK|Jump, then ▼! Right through it!': 'Jump, then down! Right through it!', 'SQUEAK|Get ON the block! Then ▼!': 'Get on the block! Then down!',
  'KINAN|(I KNOW what I said.)': 'I know what I said.', 'KINAN|Ha! I w...': 'Ha! I wuh...', 'KINAN|Shhh. Same. Don\'t s...': 'Shhh. Same. Don\'t say...', 'KINAN|Have you seen somebody small and PUR...': 'Have you seen somebody small and purr...',
  'WALTER\'S BELL|*Bong.*': 'Bong.', 'SAME|SAMESAMESAMESAME...': 'Same, same, same, same...', 'NIGHT BUS|...mm. Where to. ...zzz.': '...Mmm. Where to. ...Mmm.', 'DAD|That\'s the \'04 Dodge.': 'That\'s the oh-four Dodge.',
  'RINGERS|LIT-TLE ONE! LIT-TLE ONE!': 'Little one! Little one!', 'ALL THE RINGERS|ON THE BEAT! LIT! TLE! ONE!': 'On the beat! Lit! Tull! One!', 'DRAWER|Mmmf.': 'Mmmph.', 'OWL|Shhhhhhhh!': 'Shhh!', 'DRAWER|Ahhhhh.': 'Ahhh.', 'WALTER|AAAAH. A BIT TO THE LEFT.': 'Aaah. A bit to the left.'
};
const SOUNDS = [[/\bh+s{2,}\b/gi, 'hisss'], [/\bg+r{2,}\b/gi, 'grrrr'], [/\bhm\b/gi, 'hmm']], usedSay = new Set();
const spokenOf = (who, t) => {
  const k = who + '|' + t; if (SAY[k]) { usedSay.add(k); return SAY[k]; }
  let x = String(t).replace(/<[^>]+>/g, ' ').replace(/\([^)]*\)/g, ' ').replace(/[—–]/g, ', ').replace(/[*▲▼◀▶\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu, ' ').replace(/\s+/g, ' ').trim();
  for (const [re, to] of SOUNDS) x = x.replace(re, to);
  /* a word in CAPITALS is a word (never spelled out), but TV, DJ and OK are said letter by letter */
  x = x.replace(/\b[A-Z][A-Z']+\b/g, (w) => (/^(TV|DJ|OK)$/.test(w) ? w : w.toLowerCase())).replace(/(^|[.!?]\s+)([a-z])/g, (m, a, b) => a + b.toUpperCase());
  x = x.replace(/([a-z,'"] )A(?= [a-z])/g, '$1a');   // a lone A in a shouted line is the word, not the letter
  return x.replace(/\b(t)oque(s?)\b/gi, (m, a, e) => a + 'uke' + e);   // said "tuke": the voices read "toque" as "toke"
};

/* WRITTEN BUT NEVER SAID: rows of a talk table that no code calls (a floating word took their place, or the talk was cut). Found on 2026-12-29: the robots' runs never showed them, and
   nothing in the level or its engine names their number. When somebody uses one again, take it out here */
const NOT_SAID = ['17-5|ROVER 1|OH. A ROCK.', '18-1|A VOICE|It\'s OPEN. It\'s been open the whole TIME.', '18-3|CHENOA|They nod off again! Wake the FAR one first!', '18-castle|KINAN|Please!', '18-castle|COMET|Nobody ever has.',
  '18-castle|COMET|Yeah. Once. But nobody\'s ever going to DANCE to it.', '18-castle|COMET|You can\'t take one back.', '20-1|KINAN|WHOA.', '20-fort|SAME|SAME?!', '20-castle|NUMBER 12|Is it time?', '20-castle|KINAN|Not yet.', '20-road|KINAN|He\'s got it. He\'s RIGHT behind me!'], never = new Set();

/* THE LEVELS: index.html's own table says which there are, in what order, and with which engine */
const table = /const SPACE = (\[[\s\S]*?\n\]);/.exec(html); if (!table) { console.error('no SPACE table in index.html'); process.exit(1); }
const SPACE = vm.runInNewContext('(' + table[1] + ')');
function rowsOf(k, engine) {
  const defs = [], quiet = () => {}, c = { console, Math, setTimeout: quiet, clearTimeout: quiet, addEventListener: quiet, location: { search: '' }, URLSearchParams, performance: { now: () => 0 }, document: { addEventListener: quiet, createElement: () => ({ getContext: () => null, style: {} }), documentElement: { classList: { add: quiet, remove: quiet, contains: () => false } } } };
  c.window = c.self = c.globalThis = c; c.KinanLevels = { add: (d) => defs.push(d), register: (d) => defs.push(d), get: () => null }; vm.createContext(c);
  vm.runInContext(read('space/moon-' + engine + '.js'), c, { filename: 'moon-' + engine + '.js' }); vm.runInContext(read('levels/lab/w' + k + '.js'), c, { filename: 'w' + k + '.js' });
  if (!defs.length) throw new Error('levels/lab/w' + k + '.js added no level');
  for (const d of defs) for (const a of d.areas || [d]) for (const q of ['s2boss', 'puzzles', 'cast', 'arena']) if (a[q] && (!Array.isArray(a[q]) || a[q].length)) warn.push(k + ' has `' + q + '`: its words are not read here (see all-lines-extract.cjs)');
  return defs.flatMap((d) => (d.areas || [d]).flatMap((a) => a.talk || []));
}
const ctx = { self: {} }; vm.createContext(ctx); for (const f of ['audio/talk/clips.js', 'audio/talk/clips-all.js']) vm.runInContext(read(f), ctx);
const talk = ctx.self.KINAN_TALK_CLIPS || {}, lines = new Map(), silent = [], had = new Set(); let rows = 0, levels = 0;
function add(world, level, title, who, text) {
  if (NOT_SAID.includes(level + '|' + who + '|' + text)) { never.add(level + '|' + who + '|' + text); return; }
  rows++; const h = hash(who, text), l = lines.get(h); if (l) { if (!l.levels.includes(level)) l.levels.push(level); return; }
  if (talk[h] && process.env.ALL_LINES !== '1') { had.add(h); return; }
  const spoken = spokenOf(who, text); if (!/[A-Za-z0-9]/.test(spoken)) { if (!silent.some((q) => q[0] === h)) silent.push([h, who, text, level]); return; }   /* "...": nothing to say */
  lines.set(h, { hash: h, who, text, spoken, where: 'space ' + level, world, level, title, levels: [level] });
}
const yellow = /const SP_YELLOW = (\{[\s\S]*?\n\})/.exec(html), Y = yellow ? vm.runInNewContext('(' + yellow[1] + ')') : {}, sent = [], back = new Set(); if (!yellow) warn.push('no SP_YELLOW in index.html');
for (const w of SPACE) {
  const list = [...(w.start ? [[w.start, 'the film before the world']] : []), ...w.l, ...(w.turn || []).map((k) => [k, 'the story after the castle'])];
  for (const [k, title, engine] of list) {
    levels++; for (const t of rowsOf(k, engine || w.l[0][2])) { add(w.w, k, title, t[1], t[2]); if (t[1] === 'KINAN\'S VOICE') back.add(t[2]); }
    for (const t of (Y[k] || []).slice(2)) { add(w.w, k, title, 'KINAN', t); sent.push(t); }
  }
}
for (const t of sent) if (!back.has(t)) warn.push('a yellow message that does not come back in w20-hello.js with the same words: ' + t);
/* said from the space block of index.html itself (he ran past the message buttons) */
{ const a = html.indexOf('const SPACE = ['), b = html.indexOf('\nfunction spaceScreen(', a), block = html.slice(a, b < 0 ? a + 60000 : b), k = Object.keys(Y)[0] || '19-1';
  for (const m of block.matchAll(/s2Say\('([A-Z' .\\]+)', ('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")/g)) add(parseInt(k, 10), k, 'the message buttons', m[1], vm.runInNewContext(m[2])); }
for (const k of NOT_SAID) if (!never.has(k)) warn.push('NOT_SAID has a line that is not written any more: ' + k);
for (const k of Object.keys(SAY)) if (!usedSay.has(k) && !had.has(hash(...k.split(/\|(.*)/s).slice(0, 2)))) warn.push('SAY has a line that nobody says any more: ' + k);

const space = [...lines.values()], isFolder = !/\.json$/.test(out), count = (list, f) => { const o = {}; for (const l of list) o[f(l)] = (o[f(l)] || 0) + 1; return Object.entries(o).sort((a, b) => b[1] - a[1]); };
let list = space, older = [];
if (isFolder) {   /* the rest of the game: what all-lines-extract.cjs still finds, without the lines that are here already */
  const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'lines-')), 'older.json'); execFileSync('node', [path.join(__dirname, 'all-lines-extract.cjs'), root, tmp]);
  const all = JSON.parse(fs.readFileSync(tmp, 'utf8')); older = all; list = space.concat(all.filter((l) => !lines.has(l.hash)).map((l) => Object.assign(l, { world: 'older', level: l.where, title: '', levels: [l.where] })));
}
const chars = list.reduce((a, l) => a + l.spoken.length, 0);
console.log(levels + ' levels and scenes, ' + rows + ' spoken places: ' + list.length + ' lines without a recording (' + chars + ' characters), ' + had.size + ' with one, ' + silent.length + ' silent, ' + never.size + ' written but never said');
console.log(count(list, (l) => l.who).map((q) => q.join(' ')).join(', '));

/* who has a voice in tools/rec-all-lines.py */
const py = fs.readFileSync(path.join(__dirname, 'rec-all-lines.py'), 'utf8'), V = {}; for (const m of py.matchAll(/(?:'([^'\n]+)'|"([^"\n]+)"): \('([\w-]+)', '([^']+)', '([^']+)', (?:None|'(\w+)')\)/g)) V[m[1] || m[2]] = [m[3], m[4], m[5], m[6] || ''];
const mute = count(list.filter((l) => !V[l.who]), (l) => l.who); if (mute.length) warn.push('no voice in tools/rec-all-lines.py for: ' + mute.map((q) => q.join(' ')).join(', '));
for (const w of warn) console.log('LOOK: ' + w);

if (!isFolder) fs.writeFileSync(out, JSON.stringify(list, null, 1));
else {
  fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(path.join(out, 'lines.json'), JSON.stringify(list, null, 1));
  /* one line of every speaker, about 50 characters long: to listen to the voices before everything is recorded */
  const one = [...new Set(list.map((l) => l.who))].map((w) => list.filter((l) => l.who === w).sort((a, b) => Math.abs(a.spoken.length - 50) - Math.abs(b.spoken.length - 50))[0]); fs.writeFileSync(path.join(out, 'one-line-per-speaker.json'), JSON.stringify(one, null, 1));
  const q = (s) => (/[",\n]/.test(s) ? '"' + String(s).replace(/"/g, '""') + '"' : s);
  fs.writeFileSync(path.join(out, 'lines.csv'), '\ufeff' + [['world', 'level', 'who', 'exact words', 'spoken text', 'file name', 'characters']].concat(list.map((l) => [l.world, l.levels.join(' '), l.who, l.text, l.spoken, 'audio/talk/' + l.hash + '.mp3', l.spoken.length])).map((r) => r.map(q).join(',')).join('\r\n') + '\r\n');
  const per = (list, f, name) => { const o = new Map(); for (const l of list) { const k = f(l), v = o.get(k) || [0, 0]; v[0]++; v[1] += l.spoken.length; o.set(k, v); } return [...o].map(([k, v]) => '| ' + name(k) + ' | ' + v[0] + ' | ' + v[1] + ' |'); };
  const nameOf = (w) => { const s = SPACE.find((x) => x.w === w); return s ? 'World ' + w + ', ' + s.name.toLowerCase().replace(/^the |\b[a-z]/g, (x) => x[0].toUpperCase() + x.slice(1)).replace(/ And /, ' and ') : 'Older parts of the game'; };
  const who = count(list, (l) => l.who).map(([k, n]) => { const v = V[k]; return '| ' + k + ' | ' + n + ' | ' + list.filter((l) => l.who === k).reduce((a, l) => a + l.spoken.length, 0) + ' | ' + (v ? v[0] + ', ' + v[1] + ', ' + v[2] + (v[3] ? ', effect ' + v[3] : '') : '**none yet**') + ' |'; });
  const same = older.filter((l) => lines.has(l.hash)), rest = older.length - same.length; let commit = ''; try { commit = execFileSync('git', ['-C', root, 'log', '-1', '--format=%h, %ad', '--date=format:%Y-%m-%d %H:%M']).toString().trim(); } catch (e) { /* (not a git folder) */ }
  fs.writeFileSync(path.join(out, 'README.md'), `# The lines that still need a voice

**${list.length} lines, ${chars} characters** (counted as the voice reads them). Made from the game at ${commit || 'the version in the folder it was made from'}.

- \`lines.json\` is what the recording tool reads.
- \`one-line-per-speaker.json\` has ${one.length} of them, one for every speaker, to try the voices.
- \`lines.csv\` is the same list to look at: world, level, who, exact words, what the voice reads, file name, characters.

Every line is in the list once. When somebody says the same words in two places, it's one recording, and the level column names both.

## How many

| World | Lines | Characters |
|---|---|---|
${per(list, (l) => l.world, nameOf).join('\n')}

A line that comes back in a later world is counted where it's said first. Worlds 16 to 20 have ${levels} levels and scenes, with ${space.length} of these lines.

**Older parts of the game:** ${older.length ? older.length + (older.length === 1 ? ' line has' : ' lines have') + ' no recording: ' + older.map((l) => l.who + ', "' + l.text + '"').slice(0, 12).join('; ') + (older.length > 12 ? '; and more in lines.csv' : '') + '. ' + (rest ? rest + ' of them ' + (rest === 1 ? 'is' : 'are') + ' at the end of the list, the others belong to Worlds 16 to 20.' : 'That belongs to Worlds 16 to 20 and is counted there.') : 'none, every line has its recording.'}
${silent.length ? '\n**Silent on purpose:** ' + silent.map((s) => s[1] + ' in ' + s[3] + ', "' + s[2] + '"').join('; ') + '. There\'s nothing to say, so they aren\'t in the list.\n' : ''}${never.size ? '\n**Written in the level files, but never said,** so they aren\'t in the list either:\n' + [...never].map((k) => { const [l, w, t] = k.split('|'); return '- ' + l + ', ' + w + ': ' + t; }).join('\n') + '\n\nIf the game says one of them again some day, take it out of `NOT_SAID` in `tools/space-lines-extract.cjs`.\n' : ''}
## Who

| Speaker | Lines | Characters | Voice, speed, pitch |
|---|---|---|---|
${who.join('\n')}

The voices are in the table in \`tools/rec-all-lines.py\`. Nobody has listened to the new ones yet. Record \`one-line-per-speaker.json\` first and listen, before you record everything. A voice can be changed there; delete that speaker's mp3 files before you record them again.

KINAN'S VOICE and DAD'S VOICE are Kinan and Dad through a small speaker. RADIO, SOMEBODY'S MOM and MISS TALLY are one person, so they have one voice.

The full script says that Kinan's shout on Mars should be recorded by the real Kinan. In this list it has the game's Kinan voice, like everything else.

## How to record them

In the game's folder, on a computer with internet, \`edge-tts\` and \`ffmpeg\`:

\`\`\`
python tools/rec-all-lines.py ${path.join(path.resolve(out), 'lines.json')} .
\`\`\`

- For the first try, take \`one-line-per-speaker.json\` instead of \`lines.json\`. Or put \`--limit=20\` behind it for the first 20.
- It leaves out what's there already. If it stops, start it again.
- It writes one \`audio/talk/<hash>.mp3\` per line, and adds them to \`audio/talk/clips-all.js\`. The game finds a recording through that list, so put both in the same commit.
- The file name comes from the speaker and the exact words. If one letter of a line changes, it needs a new recording.
- **Format:** mp3, one channel, 24,000 samples a second. The tool writes 48 kbit/s, not 32 (its notes say 32, but the ones in the game are 48, too). The silence before and after the words is cut off, and 0.2 seconds are put back at the end.

## When words have changed

This makes all four files again. Run it in the game's folder:

\`\`\`
node tools/space-lines-extract.cjs . ${path.resolve(out)}
\`\`\`

Lines that have a recording by then drop out of the list. A line that begins with LOOK is something to check, for example a speaker without a voice.

The test \`app/tests/unit/space-voices.test.ts\` fails as long as a line of Worlds 16 to 20 has no recording.

## What a player hears and sees until then

- **Without a recording, every line is there as text.** The talk box is filled by \`Story.pump\`, \`Story.text\` and \`Story.render\` in \`index.html\`, and they don't ask for a recording. How long it stays depends on its written seconds (\`lineSecs\`). With a recording it stays at least as long as the recording, plus 0.4 seconds.
- The device's own voice reads it only if the player has switched that on in the settings (\`VO.sayText\`). It's off at first.
- **Offline:** the recordings aren't downloaded together with the game. When a level starts online, \`voWarmLevel\` fetches all the lines of that level, and \`sw.js\` keeps them, so they work offline from then on. A level that was never opened online has its text, but no voices. The three messages that Kinan sends at a flag, and "Hi. It's me.", are kept only after they've been played once.
`);
}
