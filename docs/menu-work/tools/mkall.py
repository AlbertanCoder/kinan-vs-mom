# every.cjs + the pages that were never on its list + a rule for nearly bare sheets -> everyall.cjs
import re
D='/tmp/claude-0/s/510948832596/scratchpad/ui1/'
s=open(D+'every.cjs',encoding='utf8').read()
s=s.replace("#setHowBtn [data-how=games]","#setHowBtn !KW.q(\"[data-how=games]\")")
new=r'''
kart-cup #titleKart #kRace |Rules !KW.q("[data-kmode=cup]")
kart-cuptracks #titleKart #kRace |Rules !KW.q("[data-kmode=cup]") |Track
kart-alone #titleKart #kRace |Rules !KW.q("[data-kmode=alone]")
kart-end !KW.end("kart",{track:0})
kart-endmade !KW.end("kart",{track:"tmine"})
kart-cupend #titleKart #kRace |Rules !KW.q("[data-kmode=cup]") #kGo !KW.on()
brawl-end !KW.end("smash",{arena:0})
brawl-endmade !KW.end("smash",{arena:"amine"})
track-new !KW.own("t")
track-look !KW.own("t") #kpLook
track-more !KW.own("t") #kpMenu
track-full !KW.ed("tmine")
track-full-look !KW.ed("tmine") #kpLook
track-full-place !KW.ed("tmine") #kpLook !KW.q("[data-page=place]")
track-full-time !KW.ed("tmine") #kpLook !KW.q("[data-page=time]")
track-full-things !KW.ed("tmine") !KW.q("[data-tool=thing]")
track-full-more !KW.ed("tmine") #kpMenu
track-share !KW.ed("tmine") #kpMenu #kpShare
stage-new !KW.own("a")
stage-look !KW.own("a") #kpLook
stage-more !KW.own("a") #kpMenu
stage-full !KW.ed("amine")
stage-full-more !KW.ed("amine") #kpMenu
stage-share !KW.ed("amine") #kpMenu #kpShare
build-levels !KW.mk(4)
build-party-full !KW.mk(4) !KW.q("[data-folder=party]")
world-code !KW.mk(0) !KW.q("[data-folder=worlds]") #kwCode
world-code-bad !KW.mk(0) !KW.q("[data-folder=worlds]") #kwCode #kwOpen
world-new !KW.mk(0) !KW.q("[data-folder=worlds]") #kwNew
world-pick !KW.mk(4) !KW.q("[data-folder=worlds]") #kwNew #kwAdd
world-none !KW.mk(0) !KW.q("[data-folder=worlds]") #kwNew #kwAdd
world-castle !KW.world() #kwCastle
world-made !KW.world()
world-made-place !KW.world() !KW.q(".kwnode")
world-made-look !KW.world() #kwLook
world-made-list !KW.world() #kwBack
world-share !KW.world() #kwShare
world-play !KW.world() #kwPlay
world-mail !KW.world() !KW.mail()
level-share !KW.mk(4) !KW.q("[data-share]")
backup-full !KW.world() !__k11.builder.menu() #kkGo
xmas-map #xmasBtn .hplay
xmas-mapmenu #xmasBtn .hplay #menuBtn
xmas-maplevels #xmasBtn .hplay #menuBtn #jumpBtnP
map-worlds ${M} #menuBtn #jumpBtnP
map-world15 ${M} #menuBtn #jumpBtnP !KW.q(".jworld:last-child")
xmas-world1 #xmasBtn .hplay #menuBtn #jumpBtnP !KW.q(".jworld")
xmas-pause !__k11.playLevel("xmas-1") #menuBtn
xmas-pause-how !__k11.playLevel("xmas-1") #menuBtn #howBtn
old-map #cardOld .hplay
old-mapmenu #cardOld .hplay #menuBtn
old-stage #cardOld .hplay #wmPlay
old-pause #cardOld .hplay #wmPlay #menuBtn
fight-moves !__k11.smash.start({arena:0,players:[{who:"kinan"},{who:"mom",cpu:1}]}) #menuBtn #howBtn
race-how !__k11.kart.start({track:0,players:[{who:"kinan"}]}) #menuBtn #howBtn
bedtime-no #cardOld'''
a="\npractice #titleBrawl ${A} #smPrac`;"; assert s.count(a)==1; s=s.replace(a,a[:-2]+new+"`;")
s=s.replace("split(/ (?=[#!|])/)","split(/ (?=[#!|.])/)")
s=s.replace("k[0] === '#' ? e.matches(k)","/[#.]/.test(k[0]) ? e.matches(k)")
a="window.KW = {"; assert s.count(a)==1
H=r'''window.KW = { zzz: (n) => new Promise((r) => setTimeout(r, n)),
 q: async (k) => { for (let i = 0; i < 30; i++) { const e = [...document.querySelectorAll(k)].find((x) => !x.disabled); if (e) { e.click(); return; } await KW.zzz(100); } throw new Error('no ' + k); },
 end: async (g, o) => { const k = __k11; k[g].start(Object.assign({ players: ['kinan', 'mom', 'dad', 'shad', 'chenoa'].map((who, i) => ({ who, cpu: i > 0 })) }, o)); await KW.on(g); },
 on: async (g) => { const k = __k11; g = g || 'kart'; for (let i = 0; i < 80 && !k[g].state(); i++) await KW.zzz(100); if (g === 'kart') k.kart.autopilot(true); for (let i = 0; i < 60000 && k[g].state(); i++) { if (g === 'smash') { const s = k.smash.state(); if (i > 60) s.fighters.forEach((f, n) => { if (n && !f.out && f.stocks > 1) k.smash.tweak(n, { stocks: 1 }); }); if (i % 200 === 199) { const n = s.fighters.findIndex((f, q) => q && !f.out); if (n > 0) k.smash.tweak(n, { y: 2000 }); } } k.step(1, {}); if (i % 400 === 0) await KW.zzz(0); } if (g === 'kart') k.kart.autopilot(false); },
 list: async () => { __k11.builder.menu(); for (let i = 0; i < 50 && !window.KV_WORLDS; i++) await KW.zzz(100); await KW.zzz(300); },
 own: async (t) => { await KW.list(); __k11.builder.party().make(t); }, ed: async (id) => { await KW.list(); await KW.q('[data-folder=party]'); await KW.zzz(300); await KW.q('[data-pedit=' + id + ']'); },
 mk: async (n) => { await KW.list(); for (let i = 0; i < n; i++) { __k11.builder.make('short'); const b = __k11.builder.build(); b.name = 'Lev ' + (i + 1); b.candles = [[5, 10]]; b.goal = [12, 10]; b.id = 'bx' + i; } await KW.list(); },
 world: async () => { await KW.mk(4); await KW.q('[data-folder=worlds]'); await KW.q('#kwNew'); for (let i = 0; i < 3; i++) { await KW.q(i < 2 ? '#kwAdd' : '#kwSecret'); await KW.zzz(200); const c = [...document.querySelectorAll('.bcard')].find((x) => x.textContent.includes('Lev ' + (i + 1))); c.querySelector('[data-use]').click(); await KW.zzz(300); } },
 mail: async () => { const w = __k11.builder.worlds(), c = await w.worldCode(w.worlds()[0]); void w.enter(c); },'''
s=s.replace(a,H.replace('\\','\\\\'))
a="if (!inside.length && !v.querySelector('canvas')) o.push('EMPTY sheet'); }"; assert s.count(a)==1
s=s.replace(a,a[:-2]+r''' const J = [...v.querySelectorAll('canvas,img,svg,button,input,.ep')].filter(KW.vis).map(box).concat(T.filter((t) => v.contains(t.e)).map((t) => t.b)).filter((r) => r.top < end - 4 && r.bottom > q.top + 4); if (J.length) { const h = (Math.max(...J.map((r) => Math.min(r.bottom, end))) - Math.min(...J.map((r) => Math.max(r.top, q.top)))) / (end - q.top); if (h < .4) o.push('BARE ' + Math.round(h * 100) + '% of the sheet'); } }''')
s=s.replace("levelsBeaten: { '1-1': 1, '1-2': 1, '1-3': 1 } })","levelsBeaten: { '1-1': 1, '1-2': 1, '1-3': 1 }, xmas: { 'xmas-1': 1, 'xmas-2': 1 }, xmap: { w: 1, at: 1 }, ...require('./made.json') })")
s=s.replace("await p.evaluate(s.slice(1)); await p.waitForTimeout(1600)","await p.evaluate(s.slice(1).startsWith('KW') ? s.slice(1) : '(' + s.slice(1) + ',0)'); await p.waitForTimeout(s.startsWith('!KW.q') ? 450 : 1600)")
s=s.replace("if (!await p.evaluate((k) => KW.press(k), s))","if (s[0] === '.' || (s === '#menuBtn' && /xmas|old/.test(q.n))) await p.waitForTimeout(1200); if (!await p.evaluate((k) => KW.press(k), s))").replace("await p.waitForTimeout(420); } }\n","await p.waitForTimeout(s[0] === '.' ? 4500 : 420); } }\n")
a = "await c.addInitScript((s) => { localStorage.clear(); localStorage.setItem('kinan-remaster-v1', s); }, SAVE);"
assert s.count(a) == 1
s = s.replace(a, "await c.addInitScript((s) => { localStorage.clear(); if (window.name === 'all') { const q = JSON.parse(s), lb = {}; for (let w = 1; w <= 15; w++) for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 'fort', 'secret', 'castle']) lb[w + '-' + n] = 1; q.levelsBeaten = lb; q.beltSeen = 12; q.endingSeen = true; q.s2FinalSeen = true; q.bah12 = true; q.beaten = Array.from({ length: 165 }, (_, i) => i); s = JSON.stringify(q); } localStorage.setItem('kinan-remaster-v1', s); }, SAVE);")
a = "try { await p.goto("
assert s.count(a) == 1
s = s.replace(a, "try { await p.evaluate((n) => { window.name = n; }, /^map-w/.test(q.n) ? 'all' : ''); await p.goto(")
a = "await p.waitForTimeout(s.startsWith('!KW.q') ? 450 : 1600)"
assert s.count(a) == 1
s = s.replace(a, "await p.waitForTimeout(s.startsWith('!KW.q') ? 450 : /worldMap/.test(s) ? 3500 : 1600)")
open(D+'everyall.cjs','w',encoding='utf8').write(s)
