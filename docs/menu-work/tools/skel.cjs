/* every menu page on every size, looked at by rule: node every.cjs <port> <sizes> <outdir> [page regex]
   EMPTY a sheet with nothing on it, CUT words that do not fit, RUN words into words, UNDER words under something, HALF a button cut by the page's edge, LOW under 40 px, SIZE not one of the three */
const { chromium } = require('playwright'), fs = require('fs'); const [port, zs, out, only] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const Z = { P: [844, 390], p: [667, 375], U: [390, 844], u: [360, 640], T: [1180, 820], t: [820, 1180], L: [1366, 768], H: [1920, 1080], S: [568, 320], s: [320, 568] };
const SAVE = JSON.stringify({ unlocked: 165, beaten: [0, 1, 2], stars: {}, introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', wallet: 482, muted: true, bonus3dMoved: true, bTour: 1, levelsBeaten: { '1-1': 1, '1-2': 1, '1-3': 1 }, xmas: { 'xmas-1': 1, 'xmas-2': 1 }, xmap: { w: 1, at: 1 }, ...require('./made.json') });
const K = '!__k11.kart.start({track:0,players:[{who:"kinan"}]})', S = '!__k11.smash.start({arena:0,players:[{who:"kinan"},{who:"mom",cpu:1}]})', L = '!__k11.playLevel("1-1")', B = '!__k11.builder.make("short")', M = '!__k11.worldMap()', A = '#homeMore', RAW = `front
front-more ${A}
start-over ${A} #newBtn
levels ${A} #homeLevels
tough ${A} #homeTough
shop #navShop
shop-hats #navShop |Hats
shop-prizes #navShop |Prizes
shop-sparkles #navShop |Sparkles
shop-brawl #navShop |Brawl
shop-pick #navShop |Blue
room #navRoom
pets #navPets
set-game #navSet
set-sound #navSet |Sound
set-screen #navSet |Screen
set-save #navSet |Save
set-move #navSet |Save #moveSaveBtn
set-enter #navSet |Save #moveSaveBtn #moveEnter
how-moves #navSet #setHowBtn
how-treasure #navSet #setHowBtn |Treasure
how-family #navSet #setHowBtn |Family
how-games #navSet #setHowBtn !KW.q("[data-how=games]")
how-story #navSet #setHowBtn |Story
xmas #xmasBtn
xmas-more #xmasBtn ${A}
xmas-book #xmasBtn ${A} #homeBook
xmas-book2 #xmasBtn ${A} #homeBook |Puzzle
xmas-how #xmasBtn ${A} #xmHow
kart #titleKart
kart-more #titleKart ${A}
kart-how #titleKart ${A} #kHow
kart-online #titleKart ${A} #kOnline
kart-room #titleKart ${A} #kOnline #kMake
kart-room2 #titleKart ${A} #kOnline #kMake |Ride
kart-room3 #titleKart ${A} #kOnline #kMake |Track
kart-ride #titleKart #kRace
kart-rules #titleKart #kRace |Rules
kart-track #titleKart #kRace |Track
kart-locked #titleKart #kRace |Track #partyShut
kart-make #titleKart #kRace |Track #partyMake
brawl #titleBrawl
brawl-more #titleBrawl ${A}
brawl-how #titleBrawl ${A} #smHow
brawl-online #titleBrawl ${A} #smOnline
brawl-room #titleBrawl ${A} #smOnline #smMake
brawl-room2 #titleBrawl ${A} #smOnline #smMake |Fighter
brawl-room3 #titleBrawl ${A} #smOnline #smMake |Rules
brawl-room4 #titleBrawl ${A} #smOnline #smMake |Stage
brawl-fighter #titleBrawl #smCpu
brawl-moves #titleBrawl #smCpu #smMoves
brawl-attacks #titleBrawl #smCpu #smMoves |Attacks
brawl-rules #titleBrawl #smCpu |Rules
brawl-stage #titleBrawl #smCpu |Stage
brawl-locked #titleBrawl #smCpu |Stage #partyShut
builder #titleBuild
build-list #titleBuild #buildGo
build-done #titleBuild #buildGo |Finished
build-worlds #titleBuild #buildGo |My_worlds
build-party #titleBuild #buildGo |Brawl_+
build-films #titleBuild #buildGo |How-to
build-backup #titleBuild #buildGo #kkGo
build-paste #titleBuild #buildGo #kkGo #kkPaste
world-map ${M}
map-menu ${M} #menuBtn
map-jump ${M} #menuBtn #jumpBtnP
pause ${L} #menuBtn
pause-set ${L} #menuBtn #settingsBtn
pause-how ${L} #menuBtn #howBtn
pause-shop ${L} #menuBtn #shopBtn
race-menu ${K} #menuBtn
fight-menu ${S} #menuBtn
making ${B}
making-menu ${B} #bBarMenu
making-more ${B} #bMore
making-foes ${B} #bMore |Enemy_maker
making-look ${B} #bLevelGo #bLook
making-level ${B} #bLevelGo
practice #titleBrawl ${A} #smPrac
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
bedtime-no #cardOld`;
const PAGES = RAW.split('\n').map((l) => { const [n, ...p] = l.split(/ (?=[#!|.])/); return { n, p: p.map((q) => q[0] === '|' ? q.replace(/_/g, ' ') : q) }; }).filter((q) => !only || new RegExp(only).test(q.n));
const LIB = `window.KW = { zzz: (n) => new Promise((r) => setTimeout(r, n)),
 q: async (k) => { for (let i = 0; i < 30; i++) { const e = [...document.querySelectorAll(k)].find((x) => !x.disabled); if (e) { e.click(); return; } await KW.zzz(100); } throw new Error('no ' + k); },
 end: async (g, o) => { const k = __k11; k[g].start(Object.assign({ players: ['kinan', 'mom', 'dad', 'shad', 'chenoa'].map((who, i) => ({ who, cpu: i > 0 })) }, o)); await KW.on(g); },
 on: async (g) => { const k = __k11; g = g || 'kart'; for (let i = 0; i < 80 && !k[g].state(); i++) await KW.zzz(100); if (g === 'kart') k.kart.autopilot(true); for (let i = 0; i < 60000 && k[g].state(); i++) { if (g === 'smash') { const s = k.smash.state(); if (i > 60) s.fighters.forEach((f, n) => { if (n && !f.out && f.stocks > 1) k.smash.tweak(n, { stocks: 1 }); }); if (i % 200 === 199) { const n = s.fighters.findIndex((f, q) => q && !f.out); if (n > 0) k.smash.tweak(n, { y: 2000 }); } } k.step(1, {}); if (i % 400 === 0) await KW.zzz(0); } if (g === 'kart') k.kart.autopilot(false); },
 list: async () => { __k11.builder.menu(); for (let i = 0; i < 50 && !window.KV_WORLDS; i++) await KW.zzz(100); await KW.zzz(300); },
 own: async (t) => { await KW.list(); __k11.builder.party().make(t); }, ed: async (id) => { await KW.list(); await KW.q('[data-folder=party]'); await KW.zzz(300); await KW.q('[data-pedit=' + id + ']'); },
 mk: async (n) => { await KW.list(); for (let i = 0; i < n; i++) { __k11.builder.make('short'); const b = __k11.builder.build(); b.name = 'Lev ' + (i + 1); b.candles = [[5, 10]]; b.goal = [12, 10]; b.id = 'bx' + i; } await KW.list(); },
 world: async () => { await KW.mk(4); await KW.q('[data-folder=worlds]'); await KW.q('#kwNew'); for (let i = 0; i < 3; i++) { await KW.q(i < 2 ? '#kwAdd' : '#kwSecret'); await KW.zzz(200); const c = [...document.querySelectorAll('.bcard')].find((x) => x.textContent.includes('Lev ' + (i + 1))); c.querySelector('[data-use]').click(); await KW.zzz(300); } },
 mail: async () => { const w = __k11.builder.worlds(), c = await w.worldCode(w.worlds()[0]); void w.enter(c); }, vis: (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 3 && r.height > 3 && s.visibility !== 'hidden' && +s.opacity > .05; }, press: (k) => { const E = [...document.querySelectorAll('button,a.btn,[role=button]')].filter((e) => !e.disabled && (/[#.]/.test(k[0]) ? e.matches(k) : KW.vis(e) && e.textContent.trim().replace(/\\s+/g, ' ').replace(/^[^A-Za-z]+/, '').startsWith(k.slice(1)))); const e = E.find(KW.vis) || E[0]; if (!e) return false; e.click(); return true; },
 look: (sizes) => { const o = [], W = innerWidth, H = innerHeight, box = (e) => e.getBoundingClientRect(), T = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), hit = (x, y) => document.elementFromPoint(Math.max(1, Math.min(W - 2, x)), Math.max(1, Math.min(H - 2, y)));
  while (w.nextNode()) { const t = w.currentNode, s = t.textContent.trim(), e = t.parentElement; if (!s || !/[A-Za-z0-9]/.test(s) || !e || /^(SCRIPT|STYLE|OPTION|NOSCRIPT)$/.test(e.tagName) || e.closest('.vs,#owPlay,.sr,[aria-hidden=true]') || !KW.vis(e)) continue; const R = document.createRange(); R.selectNodeContents(t); const rs = [...R.getClientRects()].filter((r) => r.width > 1); if (!rs.length) continue; const b = R.getBoundingClientRect(); if (b.bottom < 2 || b.top > H - 2 || b.right < 2 || b.left > W - 2) continue;
   const mid = rs[0], m = hit(mid.left + mid.width / 2, mid.top + mid.height / 2); if (!m || !(e.contains(m) || m.contains(e))) { const c = m && m.closest('button,.scrcurtain,.scrfoot,.scrhead'); if (!m || !m.closest('.scrcurtain,.scrhead,.navbar,.hpop,.menu,.menubox,.bpanel,.dialog,.toast')) { const near = e.closest('.screen,.menubox,.bpanel,.hpop'); if (near && m && near.contains(m) && KW.vis(e)) o.push('UNDER ' + s.slice(0, 26) + ' < ' + (m.id || m.className || m.tagName).toString().slice(0, 20)); } continue; }
   T.push({ s, e, rs, b }); const f = Math.round(parseFloat(getComputedStyle(e).fontSize) * 10) / 10; if (!sizes.includes(f)) o.push('SIZE ' + f + ' ' + s.slice(0, 22));
   for (let p = e; p && p !== document.body; p = p.parentElement) { const st = getComputedStyle(p); if (st.overflowX === 'visible' && st.overflowY === 'visible') continue; const q = box(p); if (p.closest('.scrv') && !p.closest('.scrv').contains(p.parentElement)) break; if (/auto|scroll/.test(st.overflowX + st.overflowY)) break; if (b.right > q.right + 1.5 || b.left < q.left - 1.5) { o.push('CUT ' + s.slice(0, 26)); break; } if (st.textOverflow === 'ellipsis' && p.scrollWidth > p.clientWidth + 1) { o.push('CUT ' + s.slice(0, 26)); break; } }
   if (b.right > W + 1 || b.left < -1) o.push('CUT screen ' + s.slice(0, 26)); const last = rs[rs.length - 1], h = hit(last.right - 3, last.top + last.height / 2); if (h && !(e.contains(h) || h.contains(e)) && !h.closest('.scrcurtain')) o.push('UNDER end of ' + s.slice(-22) + ' < ' + (h.id || h.className || h.tagName).toString().slice(0, 20)); }
  for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { if (T[i].e === T[j].e) continue; for (const a of T[i].rs) for (const b of T[j].rs) { const x = Math.min(a.right, b.right) - Math.max(a.left, b.left), y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (x > 1.5 && y > Math.min(a.height, b.height) * .45) o.push('RUN ' + T[i].s.slice(0, 18) + ' + ' + T[j].s.slice(0, 18)); } }
  const v = [...document.querySelectorAll('.scrv')].find(KW.vis), cur = v && v.parentElement.querySelector('.scrcurtain'); if (v) { const q = box(v), end = cur && cur.offsetHeight > 0 ? box(cur).top : q.bottom, inside = T.filter((t) => v.contains(t.e) && t.b.top < end - 4 && t.b.bottom > q.top + 4); if (!inside.length && !v.querySelector('canvas')) o.push('EMPTY sheet'); const J = [...v.querySelectorAll('canvas,img,svg,button,input,.ep')].filter(KW.vis).map(box).concat(T.filter((t) => v.contains(t.e)).map((t) => t.b)).filter((r) => r.top < end - 4 && r.bottom > q.top + 4); if (J.length) { const h = (Math.max(...J.map((r) => Math.min(r.bottom, end))) - Math.min(...J.map((r) => Math.max(r.top, q.top)))) / (end - q.top); if (h < .4) o.push('BARE ' + Math.round(h * 100) + '% of the sheet'); } }
  const ctl = [...document.querySelectorAll('button,input:not([type=file]),select,textarea')].filter((e) => KW.vis(e) && !e.closest('.sr')).map((e) => { const l = e.tagName === 'INPUT' ? e.closest('label') : null; return { e, r: box(l || e) }; }).filter(({ e, r }) => { const m = hit(r.left + r.width / 2, r.top + r.height / 2); return r.bottom > 1 && r.top < H - 1 && m && (e.contains(m) || m.contains(e)); });
  for (const { e, r } of ctl) { const n = (e.id || '') + ' ' + e.textContent.trim().slice(0, 18); if (r.height < 39.5 && !e.closest('.rspot,.roomspots')) o.push('LOW ' + Math.round(r.height) + ' ' + n); if (v && v.contains(e)) { const q = box(v), end = Math.min(q.bottom, cur && cur.offsetHeight > 0 ? box(cur).top : q.bottom); if (r.top < q.top - 2 || (r.bottom > end + 3 && r.top < end - 3)) o.push('HALF ' + n); } if (r.right > W + 1 || r.left < -1 || r.bottom > H + 1) o.push('HALF screen ' + n); }
  for (let i = 0; i < ctl.length; i++) for (let j = i + 1; j < ctl.length; j++) { const a = ctl[i], b = ctl[j]; if (a.e.contains(b.e) || b.e.contains(a.e)) continue; if (Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left) > 3 && Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top) > 3) o.push('RUN button ' + (a.e.id || a.e.textContent.trim().slice(0, 14)) + ' + ' + (b.e.id || b.e.textContent.trim().slice(0, 14))); }
  { const w2 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w2.nextNode()) { const e = w2.currentNode.parentElement; if (!e || e.closest('.ep,.sr,.vs,script,style,option,noscript') || !KW.vis(e)) continue; for (const c of w2.currentNode.textContent) { const n = c.codePointAt(0); if (n >= 0x1F000 && n <= 0x1FAFF || n >= 0x2600 && n <= 0x27BF && !'★☆✓✕✔✖♥✦✧'.includes(c) || n >= 0x23E9 && n <= 0x23FA || c === '⭐') o.push('EMOJI ' + c + ' ' + (e.closest('button') || e).textContent.trim().slice(0, 24)); } } }
  return [...new Set(o)]; } };`;
(async () => { const b = await chromium.launch(), jobs = []; for (const z of zs.split('')) for (const q of PAGES) jobs.push([z, q]); const res = {};
  const work = async () => { let c = null, p = null, cz = ''; for (let j; (j = jobs.shift());) { const [z, q] = j, [w, h] = Z[z]; if (z !== cz) { if (c) await c.close(); const m = w < 1300; c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: m, isMobile: m, serviceWorkers: 'block' }); await c.addInitScript((s) => { localStorage.clear(); if (window.name === 'all') { const q = JSON.parse(s), lb = {}; for (let w = 1; w <= 15; w++) for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 'fort', 'secret', 'castle']) lb[w + '-' + n] = 1; q.levelsBeaten = lb; q.beltSeen = 12; q.endingSeen = true; q.s2FinalSeen = true; q.bah12 = true; q.beaten = Array.from({ length: 165 }, (_, i) => i); s = JSON.stringify(q); } localStorage.setItem('kinan-remaster-v1', s); }, SAVE); p = await c.newPage(); cz = z; }
      const big = Math.min(w, h) >= 500, sizes = w >= 1600 ? [21, 27, 42] : big ? [17, 21, 34] : [14, 16, h > 700 ? 24 : 20], id = z + ' ' + q.n; res[id] = [];
      try { await p.evaluate((n) => { window.name = n; }, /^map-w/.test(q.n) ? 'all' : ''); await p.goto(`http://127.0.0.1:${port}/index.html?devtools=1`); await p.waitForFunction(() => window.KinanLevels && KinanLevels.ready && window.__k11 && window.KV_BUILDER && document.querySelector('.hcard')); await p.evaluate(LIB); await p.waitForTimeout(200); let ok = true;
        for (const s of q.p) { if (s[0] === '!') { await p.evaluate(s.slice(1).startsWith('KW') ? s.slice(1) : '(' + s.slice(1) + ',0)'); await p.waitForTimeout(s.startsWith('!KW.q') ? 450 : /worldMap/.test(s) ? 3500 : 1600); } else { if (s[0] === '.' || (s === '#menuBtn' && /xmas|old/.test(q.n))) await p.waitForTimeout(1200); if (!await p.evaluate((k) => KW.press(k), s)) { ok = false; res[id].push('NOT REACHED ' + s); break; } await p.waitForTimeout(s[0] === '.' ? 4500 : 420); } }
        if (ok) console.log('== ' + id + '\n' + await p.evaluate((D) => { const o = []; const go = (e, d) => { if (d > D || !e.getBoundingClientRect) return; const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return; o.push(' '.repeat(d) + e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : '') + ' ' + [r.left, r.top, r.right, r.bottom].map(Math.round).join(',') + (e.children.length ? '' : ' "' + e.textContent.trim().slice(0, 20) + '"')); let n = 0; for (const c of e.children) if (n++ < 4 || d < 3) go(c, d + 1); }; const s = document.querySelector('.menu:not([hidden]) .mpage:not([hidden])') || document.querySelector('.screen'); go(s, 0); return o.join('\n'); }, +(process.env.D || 5))); if (0) for (let n = 1; n < 9; n++) { for (const f of await p.evaluate((s) => KW.look(s), sizes)) res[id].push((n > 1 ? 'p' + n + ' ' : '') + f); await p.screenshot({ path: `${out}/${z}-${q.n}${n > 1 ? '-p' + n : ''}.jpg`, type: 'jpeg', quality: 80 }); const more = await p.evaluate(() => { const e = [...document.querySelectorAll('.pgstep button,.pgn,button')].find((x) => /^\s*▶\s*$/.test(x.textContent) && KW.vis(x) && !x.disabled && x.closest('.screen,.menubox') && document.querySelector('.scrv') && !x.closest('.hgo,.wherebox,.where')); if (!e || !/Page/.test(document.body.innerText)) return false; e.click(); return true; }); if (!more) break; await p.waitForTimeout(420); } } catch (e) { res[id].push('ERR ' + e.message.split('\n')[0].slice(0, 100)); } } if (c) await c.close(); };
  await Promise.all([work(), work(), work()]); fs.writeFileSync(out + '/result.json', JSON.stringify(res, null, 1)); const cnt = {}; for (const id in res) for (const f of res[id]) { const k = id[0] + ' ' + f.replace(/^p\d /, '').split(' ')[0]; cnt[k] = (cnt[k] || 0) + 1; } console.log(Object.keys(res).length, 'page looks', JSON.stringify(cnt)); await b.close(); })();
