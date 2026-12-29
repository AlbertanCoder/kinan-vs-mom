/* ============================================================
   KINAN VS MOM: KEEP MY THINGS (2026-12-25; docs/BUILDER.md)
   Everything he made in the Builder in one file (or one code): levels, worlds, stages and tracks. On any device the file ADDS what is
   not there yet; it never replaces or deletes a thing. (Menu, Settings, Move my save is the other one: a whole save instead of a save.)
   'KA1.<data>.<check>' (KA0: not zipped), the packing of worlds.js. Nothing goes to any server.
   ============================================================ */
'use strict';
window.KV_KEEP = function (G, X) {
const { $, escAttr, mineSig, moveCheck, partySig, buildId, save, scrHead, SFX, showScreen, toast, uiImg } = G;
const levels = () => G.progress.builds || (G.progress.builds = []), WD = X.worlds, PT = X.party, KEY = { a: 'myArenas', t: 'myTracks' };
const mine = () => levels().filter((b) => !b.practice), party = (k) => PT.list(k);
const nodes = (w) => w.lv.concat(w.castle || [], w.secret || []);
/* one short word for each thing the way it is now: what is in the file, and what is new since the last one */
const sigL = (b) => 'l' + mineSig(b), sigP = (o) => o.id[0] + partySig(o);
function sigW(w, of) { const n = nodes(w); return 'w' + moveCheck(JSON.stringify([w.name, w.look, w.lv.length, !!w.castle, w.secret ? w.secret.on && n.map((q) => q.b).indexOf(w.secret.on) : -1, n.map((q) => [q.at, of(q.b)])])); }
const levelSig = (id) => { const b = levels().filter((q) => q.id === id)[0]; return b ? sigL(b) : ''; };
/* (for "not in a file yet" a new name or colour counts too) */
const whole = (o) => moveCheck(JSON.stringify(o, (k, v) => (k === 'ok' || k === 'won' || k === 'mail' || k === 'at' ? undefined : v))), sigs = () => mine().map((b) => whole(WD.pack(b))).concat(WD.worlds().map((w) => whole([w.name, w.look, sigW(w, levelSig)])), party('a').map(whole), party('t').map(whole));
function fresh() { const k = G.progress.bKeep, had = k && Array.isArray(k.s) ? k.s : []; return sigs().filter((s) => had.indexOf(s) < 0).length; }
const total = () => mine().length + WD.worlds().length + party('a').length + party('t').length;

/* ============================================================ THE FILE */
function bundle() {
  const L = mine(); L.forEach((b) => { if (!b.id) buildId(b); });
  return { v: 1, lv: L.map((b) => Object.assign(WD.pack(b), { id: b.id, folder: b.folder === 'done' ? 'done' : 'work', won: b.won || '', mail: b.mail ? 1 : 0 })), w: WD.worlds(), a: party('a'), t: party('t') };
}
const code = () => WD.code('A', bundle());
const day = () => { const d = new Date(), p = (n) => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); };
const text = (c) => 'KINAN VS MOM: my things from the Builder (' + day() + ')\nOpen the game, More games, Builder, Keep my things, Bring them back. Choose this file, or paste all of it.\n\n' + c + '\n';
function kept() { G.progress.bKeep = { at: Date.now(), s: sigs() }; save(); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); }
/* ============================================================ BACK OUT OF THE FILE: what is new, what he has already, what has no room */
const word = (v) => (typeof v === 'string' && /^[a-z0-9]{1,30}$/i.test(v) ? v : '');
function plan(raw) {
  const arr = (v, n) => (Array.isArray(v) ? v.slice(0, n) : []), P = { add: [], addW: [], addP: [], had: 0, bad: 0, room: 0, map: {} }, have = {}; mine().forEach((b) => { have[sigL(b)] = b; });
  let room = X.max - levels().length;
  for (const s of arr(raw.lv, 60)) {
    let b = null; try { b = WD.fromPack(s); } catch (e) { b = null; } if (!b) { P.bad++; continue; } delete b.mail; if (s.mail) b.mail = 1; b.folder = s.folder === 'done' ? 'done' : 'work'; const id = word(s.id), g = sigL(b), o = have[g];
    if (s.won && s.won === mineSig(b)) b.won = s.won; if (o) { if (id) P.map[id] = o; P.had++; continue; } if (room < 1) { P.room++; continue; } room--; if (id) P.map[id] = b; P.add.push(b);
  }
  const ofW = (id) => (P.map[id] ? sigL(P.map[id]) : ''), hadW = WD.worlds().map((w) => sigW(w, levelSig)); let roomW = 10 - hadW.length;
  for (const s of arr(raw.w, 12)) {
    const w = WD.scrub(s, 0), ok = (n) => n && typeof n === 'object' && P.map[n.b]; if (!w || typeof w !== 'object' || !arr(w.lv, 10).some(ok)) { P.bad++; continue; } w.lv = arr(w.lv, 10).filter(ok); w.castle = ok(w.castle) ? w.castle : null; w.secret = ok(w.secret) ? w.secret : null;
    if (hadW.indexOf(sigW(w, ofW)) >= 0) { P.had++; continue; } if (roomW < 1) { P.room++; continue; } roomW--; P.addW.push(w);
  }
  for (const k of ['a', 't']) { const hadP = party(k).map(sigP); let n = 12 - hadP.length; for (const s of arr(raw[k], 14)) { const o = PT.unpack(k === 'a' ? 'B' : 'T', WD.scrub(s, 0)); if (!o) { P.bad++; continue; } delete o.mail; if (s.ok && s.ok === partySig(o)) o.ok = s.ok; if (hadP.indexOf(sigP(o)) >= 0) { P.had++; continue; } if (n < 1) { P.room++; continue; } n--; P.addP.push(o); } }
  return P;
}
function bring(P) {
  for (const b of P.add) { delete b.id; b.name = X.freeName(b.name); buildId(b); levels().push(b); }
  const id = (q) => (P.map[q] ? P.map[q].id : ''), node = (n) => (n ? Object.assign({}, n, { b: id(n.b) }, n.on ? { on: id(n.on) } : {}) : null), list = WD.worlds();
  for (const w of P.addW) { const done = {}; for (const k in w.done || {}) if (id(k)) done[id(k)] = 1; const q = WD.norm(Object.assign({}, w, { id: '', lv: w.lv.map(node), castle: node(w.castle), secret: node(w.secret), done: done, pos: id(w.pos) })); if (q) list.push(q); }
  G.progress.myWorlds = list; for (const o of P.addP) PT.keep(o); save();
}

/* ============================================================ THE SCREEN */
const n2 = (n, one, many) => n + ' ' + (n === 1 ? one : many);
function count(a, w, s, t) { return [a && n2(a, 'level', 'levels'), w && n2(w, 'world', 'worlds'), s && n2(s, 'stage', 'stages'), t && n2(t, 'track', 'tracks')].filter(Boolean).join(', ') || 'nothing yet'; }
function open(say) {
  const n = total(), f = fresh(), at = G.progress.bKeep && G.progress.bKeep.at;
  showScreen(scrHead('kkBack', 'Keep my things') + '<div class="kkgrid"><section class="kkbox"><h3>Keep them safe</h3><p>You made <b>' + count(mine().length, WD.worlds().length, party('a').length, party('t').length) + '</b>. ' + (!n ? 'Make something first!' : f ? '<b class="kknew">' + f + ' not in a file yet.</b>' : 'All safe since ' + new Date(at).toLocaleDateString() + '. ✅') + '</p><p class="tiny">They live on this device. A file keeps them even if the device breaks, and takes them to another one.</p><div class="btnrow"><button type="button" class="btn go" id="kkFile"' + (n ? '' : ' disabled') + '>Save a file</button><button type="button" class="btn" id="kkCopy"' + (n ? '' : ' disabled') + '>Copy as a code</button></div></section>' +
    '<section class="kkbox"><h3>Bring them back</h3><p>On this device or a new one. It only <b>adds</b> what is not there yet. Nothing of yours goes away.</p><div class="btnrow"><button type="button" class="btn go" id="kkPick">Choose the file</button><button type="button" class="btn" id="kkPaste">Paste a code</button></div><input type="file" id="kkIn" accept=".txt,text/plain" hidden></section></div><p class="wrapnote" id="kkSay" role="status">' + (say || '') + '</p>');
  const tell = (h) => { const q = $('#kkSay'); if (q) q.innerHTML = h; }; $('#kkBack').addEventListener('click', () => { SFX.click(); X.menu(); });
  let made = null; if (n) code().then((c) => { made = c; }).catch(() => { made = ''; });   /* made before he taps: a phone opens its share sheet only straight from a tap */
  const got = (fn) => () => { SFX.click(); if (made === null) { tell('Packing… tap again in a moment.'); return; } if (!made) { tell('This browser could not pack them.'); return; } fn(made); }, safe = (h) => { kept(); open(h); };
  $('#kkFile').addEventListener('click', got((c) => {
    let inside = true; try { inside = window.top !== window; } catch (e) { /* inside another page */ } if (inside) { tell('A file can\'t be saved from inside another page. Use Copy as a code.'); return; }
    const name = 'kinan-builder-' + day() + '.txt', blob = new Blob([text(c)], { type: 'text/plain' }), touch = matchMedia('(pointer: coarse)').matches; let F = null; try { F = new File([blob], name, { type: 'text/plain' }); } catch (e) { F = null; }
    if (touch && F && navigator.canShare && navigator.canShare({ files: [F] })) { navigator.share({ files: [F] }).then(() => safe('✅ Done! Remember where you put it.'), (e) => { if (e && e.name === 'AbortError') tell('Not saved yet.'); else down(); }); return; }
    down(); function down() { const a = document.createElement('a'), u = URL.createObjectURL(blob); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 20000); safe('✅ Saved as <b>' + name + '</b>. Look in your downloads.'); }
  }));
  $('#kkCopy').addEventListener('click', got((c) => { const no = () => { tell('This browser does not allow copying. Use Save a file.'); }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(c).then(() => safe('📋 Copied! Paste it in a message to yourself, or a note.'), no); else no(); }));
  $('#kkPaste').addEventListener('click', () => { SFX.click(); WD.enter('', '', () => open()); });
  const inp = $('#kkIn'); $('#kkPick').addEventListener('click', () => { SFX.click(); inp.value = ''; inp.click(); }); inp.addEventListener('change', async () => { const f1 = inp.files && inp.files[0]; if (!f1) return; if (f1.size > 6e6) { tell('That file is not from the Builder.'); return; } let r; try { r = await WD.read(await f1.text()); } catch (e) { r = { bad: 'That file could not be read.' }; } if (!$('#kkIn')) return; if (r.bad) { SFX.pop(); tell(r.bad); return; } WD.mail(r); });
}
/* a file with everything in it has been opened: what is in there, and one button */
function show(raw) {
  const P = plan(raw), n = P.add.length + P.addW.length + P.addP.length, A = P.addP.filter((o) => o.id[0] === 'a').length, names = P.addW.concat(P.add, P.addP).slice(0, 6).map((o) => escAttr(String(o.name || '')));
  showScreen(scrHead('kkBack', '📂 Your things') + '<div class="kkbox kkone"><h2>' + (n ? 'New here: ' + count(P.add.length, P.addW.length, A, P.addP.length - A) : 'You have all of it already!') + '</h2>' + (names.length ? '<p>' + names.join(' · ') + (n > names.length ? ' …' : '') + '</p>' : '') + (P.had ? '<p class="tiny">' + n2(P.had, 'thing is', 'things are') + ' here already and will not come twice.</p>' : '') + (P.room ? '<p class="wrapnote">No room for ' + P.room + '. Delete something old, then open the file again.</p>' : '') + (P.bad ? '<p class="wrapnote">' + n2(P.bad, 'thing was', 'things were') + ' broken and left out.</p>' : '') + '<div class="btnrow">' + (n ? '<button type="button" class="btn go" id="kkAdd">📂 Add them</button>' : '') + '<button type="button" class="btn ghost" id="kkNo">' + (n ? 'No, thanks' : 'Back') + '</button></div></div>');
  for (const q of ['#kkBack', '#kkNo']) $(q).addEventListener('click', () => { SFX.click(); open(); }); const a = $('#kkAdd'); if (a) a.addEventListener('click', () => { a.disabled = true; bring(P); SFX.gift(); toast(n2(n, 'thing is', 'things are') + ' here now!', 1800); X.menu(P.add.length ? P.add[0].folder : P.addW.length ? 'worlds' : 'party'); });
}
/* the button in the Builder's menu; it says so when there is something new that is in no file yet */
function button() { const f = total() ? fresh() : 0; return '<button class="btn kkbtn" type="button" id="kkGo" aria-label="Keep my things safe">' + uiImg('disk') + ' <span>Keep my things</span>' + (f ? ' <b class="kkdot">' + f + '</b>' : '') + '</button>'; }
(function css() {
  const s = document.createElement('style');
  s.textContent = '.kkgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:12px;margin-top:8px}.kkbox{background:var(--panel);border:2px solid var(--panel2);border-radius:14px;padding:12px 14px;text-align:center}.kkbox h3,.kkbox h2{margin:0 0 6px;color:var(--gold)}.kkbox p{margin:0 0 8px;line-height:1.35}.kkbox .btnrow{justify-content:center}.kkone{max-width:560px;margin:12px auto}.kknew{color:#ffb3a0}.kkdot{display:inline-block;min-width:20px;padding:1px 5px;box-sizing:border-box;border-radius:10px;background:#e8364b;color:#fff;font:700 13px/18px sans-serif}@media (max-width:720px){.kkbtn span{display:none}}@media (min-width:560px) and (max-width:720px){.scrhead .kkbtn span{display:inline;font-size:0}.scrhead .kkbtn span::after{content:"Keep";font-size:15px}}@media (max-width:559px){.scrhead .btn.kkbtn{position:relative;display:grid;justify-items:center;gap:1px;padding:3px 12px 6px}.scrhead .kkbtn span{display:block;font-size:0;line-height:0}.scrhead .kkbtn span::after{content:"Keep";font-size:13px;line-height:1}.scrhead .kkbtn .kkdot{position:absolute;right:-4px;top:-6px}}@media (max-height:500px){.kkgrid{gap:8px;margin-top:0}.kkbox{padding:6px 10px 8px}.kkbox h3{font-size:16px;margin-bottom:3px}.kkbox p{margin-bottom:4px;font-size:14px;line-height:1.2}.kkbox p.tiny{font-size:12.5px}.kkbox .btnrow{gap:6px;margin:0}.kkbox .btn{margin:0;min-height:44px;padding:3px 9px 6px;font-size:14px}}';
  document.head.appendChild(s);
})();
return { open, show, button, code, plan, bring, fresh, total, text };
};
