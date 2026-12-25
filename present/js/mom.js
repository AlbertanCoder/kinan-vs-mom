
/* which layer he had got to, so a page that closes by accident does not cost him the whole present. Kept on this device only, for half a day */
const KEPT = {
  key: 'kinan-present-layer',
  layer() { try { const v = JSON.parse(localStorage.getItem(this.key)); return v && Date.now() - v.t < 432e5 ? v.li | 0 : 0; } catch (e) { return 0; } },
  put(li) { try { localStorage.setItem(this.key, JSON.stringify({ li, t: Date.now() })); } catch (e) { /* this browser keeps nothing */ } },
  clear() { try { localStorage.removeItem(this.key); } catch (e) { /* nothing to clear */ } },
  /* he has unwrapped all of it once: from then on the ticket is his on this device, whatever happens to the page */
  mine: 0,
  won() { this.mine = 1; try { localStorage.setItem(this.key + '-opened', '1'); } catch (e) { /* then only until the page closes */ } },
  opened() { try { return !!this.mine || localStorage.getItem(this.key + '-opened') === '1'; } catch (e) { return !!this.mine; } },
  keepCard(src) { this.pic = src; try { localStorage.setItem(this.key + '-card', src); } catch (e) { /* no room: the ticket is shown instead */ } },
  card() { try { return this.pic || localStorage.getItem(this.key + '-card'); } catch (e) { return this.pic || null; } }
};
const MOMMY = {
  quiet: true, yaw: 0.42, span: [3.3, 3.7],
  size: [2.2, 1.7, 2], list: ['mom', 'robin', 'shad', 'annie', 'chenoa'], moves: ['runIn', 'sneak', 'rewrap', 'tug', 'storm'], at: [0.66, 0.62, 0.6, 0.6, 0.55],
  /* her hands: tape stretched between them, a roll of paper, or the camera */
  makeMom(S, x = -7, z = -0.4) {
    const m = S.mom = puppet(S, 'mom', x, z, 0.09); m.visible = false; S.blob(m, 0.75, 0.55); const arms = new T.Group(); for (const s of [-1, 1]) { const a = box(2, 2, 6, '#5b46a8'), h = box(1.8, 1.8, 1.8, '#c98d63'); a.position.set(s * 5.4, 8.4, 3.2); h.position.set(s * 5.4, 8.4, 7); arms.add(a, h); }
    const band = box(9, 2.6, 0.25, std({ color: '#bcc2ca', roughness: 0.3, metalness: 0.4 })); band.position.set(0, 8.4, 7.4); const roll = new T.Group(); roll.add(cyl(2.2, 2.2, 2.7, std({ color: '#aab0ba', metalness: 0.4, roughness: 0.35 })), cyl(1.2, 1.2, 2.8, '#8a6034')); roll.position.set(5.4, 8.4, 8.2); const prol = cyl(1.3, 1.3, 15, std({ map: S.papers[0].map2, roughness: 0.4 })); prol.rotation.z = PI / 2; prol.position.set(0, 8.4, 8);
    const cam = new T.Group(); for (const [w, h, d, a, b, c, k] of [[7.4, 5, 2.6, 0, 0, 0, '#23262e'], [7.5, 1.2, 2.7, 0, 1.1, 0, '#c9ced6'], [2.4, 1.4, 1.6, 0, 3, 0, '#c9ced6'], [1.6, 1, 0.4, -2.6, 1.9, 1.5, '#fff7cf']]) { const b2 = box(w, h, d, k); b2.position.set(a, b, c); cam.add(b2); } const ln = cyl(1.7, 1.9, 2.2, '#111318'), gl = cyl(1.2, 1.2, 2.3, std({ color: '#4a78c8', roughness: 0.05, metalness: 0.5 })); for (const q of [ln, gl]) { q.rotation.x = PI / 2; q.position.set(0, -0.4, 1.9); cam.add(q); } cam.position.set(0, 9.6, 8.6);
    arms.add(band, roll, prol, cam); m.userData.body.add(arms); S.prol = prol; S.carry = (k) => { arms.visible = !!k; band.visible = roll.visible = k === 'tape'; prol.visible = k === 'paper'; cam.visible = k === 'cam'; }; S.carry('tape'); return m;
  },
  /* ----- the layers: each one is a whole present in its own paper, on the same box. What shows through a rip is the next one ----- */
  start(S) { this.keepUp(S); ENDING.nerves(S, () => S.li === this.list.length - 1); S.li = this.id === 'one' ? Math.min(KEPT.layer(), this.list.length - 1) : 0; S.hits = 0; { const me = CONCEPTS.includes(this) ? this : Object.getPrototypeOf(this); S.papers = me.kept || (me.kept = this.list.map((id) => LAYERS[id].paper())); } /* drawn once, even if he starts over */ for (const p of S.papers) for (const t of [p.map, p.foil, p.map2]) if (t) S.r.initTexture(t); this.layer(S); },
  layer(S) {
    if (S.spare) S.lampOff(S.spare);
    const id = this.list[S.li], L = LAYERS[id], nx = S.papers[S.li + 1], P = S.present({ size: this.size, y: this.lift0 || 0, paper: S.papers[S.li], under: nx ? () => new T.MeshBasicMaterial() : (S.bare = S.bare || cardboard('#e0a82e', question)), tapes: L.tapes || [], stripW: 0.45, snapAt: 0.68, crumb: 0.06 });
    if (nx) dress(P, nx); if (L.tag) { const g = tag(P, L.tag, '#fff6dd', L.ink); if (L.tagAt) g.position.set(L.tagAt[0] * P.W, L.tagAt[1] * P.H, g.position.z); } SND.big = L.sound || 1; SND.lv = S.li; if (this.id === 'one') KEPT.put(S.li); S.ui.layer = 'Layer ' + (S.li + 1) + ' of ' + this.list.length + ': '; this.tapeHint = L.tapeHint; this.ripHint = L.rip || 'The tape is off! Now RIP it, before Mom sees!'; S.layT = S.t; S.wave = this.moves[S.li]; S.waveAt = this.at[S.li]; S.wave2 = (this.moves2 || [])[S.li]; S.wave2At = (this.at2 || [])[S.li]; if (L.gate) S.gate(L.gate(S, P)); return P;
  },
  /* to: which layer comes next. Forward one when he has earned it, back one when Mom has */
  /* one layer is off: whoever wrapped the next one owns up, the present jumps, spins, and lands in its new paper */
  next(S, to = S.li + 1) {
    if (S.g && S.g.drop) S.g.drop(); const old = S.P, L = LAYERS[this.list[to]], back = to <= S.li, y0 = this.lift0 ? this.lift0 + this.size[1] / 2 : this.size[1] / 2; if (!back) { this.unchase(S); this.feel(S, S.t - (S.layT || 0) < 24 ? 0.25 : S.t - (S.layT || 0) > 50 ? -0.2 : 0.05); } else S.attacked = S.sour = 0; S.gates.length = 0; S.wave = null; S.phase = 'wait'; S.hint(''); S.ui.meter(null); S.yawTo = null; S.yawV = 0; S.ptr = null; S.pitchTo = 0.25; for (const t of old.tapes.slice()) old.tapeOff(t); SND.boing(); SND.sparkle(); const who = S.folk[L.who]; hop(S, who, 0.6, 0.45); const a = S.yaw, b = S.near(0.38) + TAU; let done = 0;
    S.after(0.25, () => { if (L.line && !back) S.say(L.who, ...[L.line[0], L.line[1], L.line[2]]); }); S.bits(V3(0, 1.4, 0), old.paper.bits, 34, 2);
    S.anim(0.95, (k) => { S.yaw = lerp(a, b, smooth(k)); if (k > 0.42 && !done) { done = 1; S.li = to; this.layer(S); old.dispose(); old.faces.forEach((f) => { f.mask.dispose(); f.mesh.material.dispose(); f.edge.material.dispose(); }); S.g = null; S.phase = 'wait'; S.P.box.visible = true; } S.P.root.position.y = y0 + Math.sin(k * PI) * 0.85; S.P.root.rotation.y = S.yaw; }, () => { S.P.root.position.y = y0; S.P.bump(2.6); SND.thud(1.2); S.kick(0, 0, 2.2); if (!calm) S.shake = Math.max(S.shake, 0.1); S.calmT = S.t + 0.6; S.after(0.2, () => { S.nextGate(); if (back && this.wrapped) this.wrapped(S); }); });
  },
  onRip(S, f, st) {
    if (S.cat && S.t > (S.catT || 0) && Math.random() < 0.3) { S.catT = S.t + 4; hop(S, S.cat, 0.8, 0.5); S.cat.rotation.y = rnd(-0.4, 1.2); } const a = S.P.area(); if (S.busy || S.chasing || S.t < (S.calmT || 0)) return;
    if (S.wave && a < S.waveAt && a > 0.02) { const w = S.wave; S.wave = null; this[w](S); return; }
    if (S.wave2 && S.t > [60, 130, 200, 260][S.li]) S.wave2 = null; /* he is taking his time: one surprise is enough on this one */
    if (!S.wave && S.wave2 && a < S.wave2At && a > 0.1) { const w = S.wave2; S.wave2 = null; this[w](S); return; }
    if (!S.wave && a < 0.085 && a > 0) { S.after(0.05, () => { if (S.phase === 'rip' && !S.busy && S.P.faces.some((q) => !q.done)) S.P.shed(); }); return; }
    if (!S.wave && a < 0.4) this.joke(S);
  },
  jokes: { 0: [['DAD', 'What do you call an elf who sings, bud? A WRAPPER!', 'dad_wrapper', 4.4], ['MOM', "Ha! ...Don't tell him I laughed.", 'mom_nottell', 3]], 2: [['MOM', 'Sweetie, who left ALL this wrapping paper on the floor? ...Honey?', 'mom_floor', 4.6], ['DAD', 'It was already a wrap when I got here.', 'dad_wrap', 3]], 3: [['CHENOA', "TEAM KINAN! Let's get her!", 'c_team', 3]] },
  joke(S) { const j = this.jokes[S.li]; if (!j || (S.told = S.told || {})[S.li]) return; S.told[S.li] = 1; let t = 0; j.forEach((l, i) => { S.after(t, () => { if (S.phase === 'rip' && !S.busy) S.say(...l); }); t += l[3] + 0.2; }); },
  /* attack: the name of one more surprise from Mom, between the second-last layer and the last. It starts with the last layer's paper showing on the box, and ends by calling this.next(S) */
  /* the last piece of a layer is off */
  onUnwrapped(S) {
    if (S.phase !== 'rip') return true; if (S.busy) { S.after(0.3, () => this.again(S)); return true; } if (S.wave) { this.unchase(S, true); const w = S.wave; S.wave = null; this[w === 'storm' ? 'storm' : 'rewrap'](S); return true; } if (S.wave2) { this.unchase(S, true); const w = S.wave2; S.wave2 = null; this.recover(S, () => this[w](S)); return true; } if (this.attack && S.li === this.list.length - 2 && !S.attacked) { S.attacked = 1; this.unchase(S, true); this[this.attack](S); return true; } if (S.li < this.list.length - 1) { this.next(S); return true; }
  },
  again(S) { if (S.dead || S.phase !== 'rip') return; if (S.P.faces.every((f) => f.done)) { if (S.busy) S.after(0.3, () => this.again(S)); else S.onUnwrapped(); } },
  /* ----- she never quite gives up. When he slows down or stops, she comes back and wraps it all up again, slowly enough to see and to stop.
     slow: ripping less than this much of the paper a second counts as slowing down, on each layer.
     wait: seconds of slacking before she comes, on each layer. rate: how much of the paper she puts back a second when she starts (it grows while he does nothing).
     again: how far it can go if he stays stopped: 'all' is the whole present back to the first layer, 'one' is one layer back, 'layer' is only the one he is on ----- */
  chaseLines: [["You stopped! Perfect. Let me wrap it back up, I still need my picture!", 'm_perfect', 3.8], ['Just a little more paper, sweetie, and THEN the picture.', 'm_littlemore', 3.4], ['Now take your time out there, okay? No rush. NO rush.', 'm_rush', 5.2], ['One nice picture of you WITH the present. That is all I want!', 'm_onenice', 3.6]],
  slack: { slow: [0.016, 0.019, 0.022, 0.025, 0.029], wait: [4.2, 3.9, 3.6, 3.3, 2.9], rate: [0.026, 0.03, 0.035, 0.041, 0.05], hands: 9, again: 'all' },
  /* how he is doing, from -1 (having a hard time) to 1 (flying). She reads it all the time: quicker and bolder when he is flying, slower and later when he is not */
  feel(S, d) { S.mood = clamp((S.mood || 0) + d, -1, 1); },
  whose: ["MOM's", "DAD's", "SHAD's", "ANNIE's", "CHENOA's"],
  
  rest() { return false; },
  keepUp(S) {
    const K = this.slack, me = this; let was = 1, wt = 0, wl = -1; S.quiet = 0; S.pace = 0; S.rate = 0.06; document.addEventListener('visibilitychange', () => { S.quiet = 0; });
    S.tick((dt, t) => {
      const P = S.P; if (!P) return; if (S.opening || S.phase === 'reveal' || S.phase === 'done') { if (S.chasing) me.unchase(S, true); return; } const ar = P.area(), nt = P.tapes.length, p = S.ptr, li = S.li;
      if (wl !== P) { wl = P; was = ar; wt = nt; S.rate = 0.07; } const on = S.phase === 'rip' ? ar < was - 0.0015 || nt < wt || (p && p.mode === 'rip' && p.st && p.st.on) || (p && p.mode === 'tape' && p.tape.peel > 0.12) : !!(p && S.idle < 0.35); const lost = Math.max(0, was - ar); was = ar; wt = nt;
      if (S.phase === 'wait') return; if (!S.chasing && (S.busy || S.lock || me.rest(S) || S.t < (S.breakT || 0))) { S.quiet = 0; S.rate = Math.max(S.rate, 0.05); return; } if (S.phase === 'rip' && !P.tapes.length) S.rate += (lost / dt - S.rate) * dt / 6; if (on) { S.quiet = 0; S.pace += dt; } else { S.quiet += dt * (p && S.idle < 0.35 ? 0.45 : 1); if (S.quiet > 0.7) S.pace = Math.max(0, S.pace - dt * 0.3); }
      if (!S.chasing) { const tired = (S.came && S.came[li]) || 0, w = S.phase === 'rip' ? K.wait[li] * (1 + 0.45 * tired) * (1 - 0.2 * (S.mood || 0)) : li ? K.hands : 1e9; if ((S.quiet > w && (S.phase !== 'rip' || ar < 0.985 || S.quiet > w * 2.5)) || (S.phase === 'rip' && S.rate < K.slow[li] * (1 + 0.2 * (S.mood || 0)) && tired < 2 && ar < 0.95 && ar > 0.1)) me.chase(S); } else S.chasing(dt, on);
    });
  },
  chase(S) {
    const me = this, K = this.slack, m = S.mom, nar = S.w < S.h, li = Math.min(S.li, 4); let f = null, a = 0, s = 1, roll = null, st = 'come', hold = 0, sp = 0, n = 0; S.pace = 0; (S.came = S.came || {})[li] = (S.came[li] || 0) + 1; const spot = () => [s * (nar ? 1.3 : 1.9), 1.35];
    const drop = () => { if (roll) { roll.removeFromParent(); roll = null; } }, near = () => { const y = ((Math.round(S.yaw / (PI / 2)) % 4) + 4) % 4; return ['front', 'left', 'back', 'right'][y]; };
    /* the side he is looking at first, then the barest */
    const pickFace = () => { const want = near(), fs = S.P.faces.filter((q) => q.area < 0.93).sort((x, y) => (y.name === want) - (x.name === want) || (x.name === 'top') - (y.name === 'top') || x.area - y.area); return fs[0] || null; };
    const from = m.visible && Math.abs(m.position.x) < 3.4 ? (m.position.x < 0 ? -1 : 1) : (S.side = -(S.side || -1)); s = from; if (!m.visible || Math.abs(m.position.x) > 3.4) { m.visible = true; m.position.set(s * (nar ? 3.4 : 6), 0, 1.35); m.rotation.set(0, 0, 0); } S.carry('paper'); m.userData.y = 0; let there = 0;
    const words = this.chaseLines[(S.chases || 0) % this.chaseLines.length]; S.chases = (S.chases || 0) + 1; S.after(clamp((S.hushT || 0) - S.t, 0.2, 5), () => { if (S.chasing) S.say('MOM', ...words); }); SND.boing(); S.hint('You slowed down! Mom wants it wrapped for her picture!');
    this.walk(S, ...spot(), 3.1, () => { there = 1; }); S.catchMe = () => { S.hint(S.phase === 'rip' ? 'Got her! Now KEEP RIPPING!' : 'Got her! Keep going!'); me.unchase(S); };
    S.unroll = drop;
    /* the whole layer is back on and he is still not doing anything: she picks up the roll from the layer before, holds it up and counts. One touch and it is over */
    let cnt = 0, full = 0, said = -1, late = false, wait = 0; const saved = (to) => { S.hint(to >= 0 ? 'JUST in time! ' + me.whose[to] + ' layer stays OFF!' : 'JUST in time! Keep ripping!'); me.unchase(S); };
    const back = (dt) => {
      const to = S.li - 1; if (to < 0) return S.phase === 'rip' ? me.bowOn(S) : me.unchase(S); if (S.ptr || late) return saved(to);
      if (st !== 'warn') { if (st === 'put' && (wait -= dt) > 0) return; st = 'warn'; drop(); full = cnt = clamp(4.6 - 1.1 * (S.mood || 0) + 1.2 * Math.min(2, S.took || 0), st === 'put' ? 3.6 : 5, 7); said = -1; const pp = S.papers[to]; S.prol && (S.prol.material.map = pp.map); S.carry('paper'); m.userData.walk = 0; if (!S.ptr) S.yawTo = S.near(0.38); if (Math.abs(m.position.x - spot()[0]) > 0.3) me.walk(S, ...spot(), 3.1); if (!S.warned) { S.warned = 1; S.after(clamp((S.hushT || 0) - S.t, 0.1, 3), () => { if (S.chasing) S.say('MOM', ...me.chaseLines[1]); }); } }
      cnt -= dt; const c = Math.ceil(cnt); if (c !== said && c > 0) { said = c; S.hint(me.whose[to] + ' paper goes back on in ' + c + '! Touch the present to stop her!'); hop(S, m, 0.3 + 0.12 * (full - c), 0.32); SND.tone(520 - c * 40 + 260, 0.12, 0.16, 'square'); SND.buzz(12); S.P.bump(0.5); if (c <= 2) [...S.crew].forEach((q, i) => S.after(i * 0.06, () => hop(S, q, 0.2, 0.28))); }
      if (cnt > 0) return; S.took = (S.took || 0) + 1; me.feel(S, -0.3); st = 'put'; wait = 1.5; hop(S, m, 0.6, 0.4); me.next(S, to); S.after(1.3, () => { if (S.chasing && S.li === to && to) S.hint(me.whose[to] + ' layer is back ON! Touch it, quick!'); });
    };
    S.chasing = (dt, on) => {
      const P = S.P; if (S.phase === 'wait') { if (S.ptr) late = true; return drop(); } if (st === 'warn' || st === 'put') return back(dt); if (on) { hold = 0.35; if (S.pace > (S.phase === 'rip' ? 0.9 : 0.5)) { S.hint(['Mom gave up! Keep going!', 'You chased her off! Do not stop now!'][n++ % 2]); return me.unchase(S); } } hold -= dt; if (!there) return; m.userData.walk = 0;
      if (hold > 0) return; if (m.visible && m.userData.trip) { m.userData.walk = 0.45; m.userData.gait = 14; }
      if (S.phase !== 'rip') { /* tape, ties, a lock: nothing to cover, so the whole layer goes back on */ if (K.again === 'start') { if (S.quiet > 1) back(dt); return; } if (S.quiet > (st === 'back' ? 1.7 : K.hands + 1.5)) { st = 'back'; me.rewind(S); } return; }
      if (!f) { drop(); f = pickFace(); if (!f) { if (K.again === 'start') { if (S.quiet > 10) back(dt); return; } if (S.quiet > 7) { st = 'back'; me.rewind(S); } return; } for (const q of P.strips.slice()) if (q.f === f) q.off(); a = s * f.w * 0.52; if (!S.ptr && f.name !== 'top') S.showFace(f, s * 0.12); roll = cyl(0.13, 0.13, f.h + 0.12, std({ map: P.paper.map2 || P.paper.map, roughness: 0.4 })); roll.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(f.u, f.v, f.n)); P.box.add(roll); S.hint(S.chases > 1 ? 'She is wrapping it back up! Tap her, then RIP!' : 'She is wrapping it back up! Rip faster than she wraps!'); }
      const A = P.faces.reduce((q, g) => q + g.w * g.h, 0), v = K.rate[li] * (1 + 0.25 * (S.mood || 0)) * (1 + clamp((S.quiet - 3) / 4.5, 0, K.hurry ?? 2.6)) * A / f.h, o = a; a -= s * v * dt; f.cover(s > 0 ? a : o - 0.2, s > 0 ? o + 0.2 : a); roll.position.copy(f.local(a, 0, 0.12)); roll.rotateY(-s * dt * 5); SND.tape(0.02); S.ui.meter('paper', 1 - P.area(), 1); const [x] = spot(); m.position.x = lerp(m.position.x, x - s * (0.5 - s * a / f.w / 1.04) * 0.5, 0.1);
      if (s * a < -f.w * 0.52) { if (f.name !== 'top' && !P.tapes.some((t) => t.f === f) && (S.mood || 0) > -0.5 && (K.again === 'start' ? P.tapes.length < 2 : K.again !== 'bow' || P.tapes.length < 2)) this.stick(S, f, 0.25 * s, [0, 0]); f = null; }
    };
  },
  /* the layer is as good as new, and he is STILL not doing anything */
  rewind(S) { S.unroll && S.unroll(); const K = this.slack; if (K.again === 'bow') return S.phase === 'rip' ? this.bowOn(S) : this.bored(S); if (K.again === 'layer' || (K.again === 'one' && S.rew)) { S.quiet = 0; return this.unchase(S); } S.rew = 1; const to = Math.max(0, S.li - 1), who = { 1: "Dad's", 2: "Shad's", 3: "Annie's", 0: 'the FIRST' }[to]; hop(S, S.mom, 0.6, 0.4); this.next(S, to); S.after(0.5, () => S.hint(to ? 'She put ' + who + ' layer back ON! Touch the present, quick!' : 'She wrapped the WHOLE THING again!')); },
  /* he stopped for good. She never takes back a layer he has finished: the one he is on gets her bow on top, all wrapped up again, and one pull on the bow puts him right back at it.
     Where there is no paper to put back (ties, tape, a lock) she only adds a piece of tape or takes one more bad picture */
  bowOn(S) { const P = S.P; S.phase = 'gate'; S.ptr = null; S.yawTo = null; S.g = ribbon(S, P); P.total = P.tapes.length; S.ui.meter(null); SND.tape(0.6); this.wrapped(S); },
  bored(S) {
    const P = S.P; this.unchase(S, true); S.breakT = S.t + 16; if (S.phase === 'tape' && P.tapes.length < 4) { const f = this.left(S).find((q) => !P.tapes.some((t) => t.f === q)); if (f) { this.stick(S, f, 0.3); P.total = Math.max(P.total, P.tapes.length); S.showFace(f, 0.25); S.hint('She added one more piece! Pull it off.', 1); } } else S.hint('Mom is getting her picture! Quick, keep going!');
    S.after(0.7, () => this.gag(S, (c) => ENDING.blurry(c, 0.12), 'my own feet', ['MOM', "It's blurry. We have to do it AGAIN!", 'm_blurry', 3]));
  },
  /* after a layer has gone back on: all the way to the first one means a bow on top */
  wrapped(S) {
    if (!S.chasing) return; const m = S.mom, b = S.g && S.g.bow, li0 = S.li; if (!b) return; S.chasing = () => { }; S.catchMe = null; S.carry(null); m.userData.walk = 0; if (b) { const y = b.position.y; b.position.y = y + 2.6; S.anim(0.55, (k) => { b.position.y = y + 2.6 * (1 - k * k); }, () => { b.position.y = y; S.P.bump(2.4); SND.thud(0.9); SND.pop(); SND.sparkle(); S.bits(V3(0, S.P.root.position.y + S.P.H / 2 + 0.2, 0), ['#f6c445', '#fff', '#fff2ae'], 16, 1.3); hop(S, m, 0.5, 0.35); }); }
    S.after(0.7, () => S.say('MOM', 'There. Good as new! Now hold still, I need my picture.', 'm_goodasnew', 4)); S.after(2, () => { if (m.visible) { S.carry('cam'); hop(S, m, 0.3, 0.3); } }); S.after(0.9, () => { [...S.crew].forEach((c, i) => S.after(i * 0.08, () => hop(S, c, 0.2, 0.3))); }); S.hint('Quick, pull the bow before she gets her picture!');
    /* she lines it up, and lines it up... and never gets it: he pulls the bow, or the shutter goes on its own and it is a picture of the floor */
    let el = 0; const tk = S.tick((dt) => { el += dt; const go = S.li !== li0 || S.phase !== 'gate' || (S.ptr && el > 2.2); if (!go && el < 7) return; S.untick(tk); const early = go; S.quiet = 0; if (early) { this.unchase(S); S.say('MOM', 'Wait, wait! I was not ready!', 'm_notready', 2.2); } else { S.chasing = null; S.quiet = S.pace = S.rew = 0; this.gag(S, (c) => ENDING.blurry(c, 0.12), 'my own feet', ['MOM', "It's blurry. We have to do it AGAIN!", 'm_blurry', 3]); } S.breakT = S.t + 10; });
  },
  unchase(S, still) { if (!S.chasing) return; S.chasing = null; S.catchMe = null; S.unroll && S.unroll(); S.unroll = null; if (!still) this.feel(S, 0.12); S.quiet = S.pace = S.rew = S.warned = 0; S.rate = 0.08; S.calmT = Math.max(S.calmT || 0, S.t + 2.2); S.breakT = S.t + 8; if (!still) { S.carry(null); this.leave(S); } },
  /* ----- one more picture that did not work: flash, a print drops in, Mom looks at it ----- */
  gag(S, make, words, line) {
    if (S.gagT > S.t) return; S.gagT = S.t + 2.4;
    const m = S.mom; this.stop(S); S.catchMe = null; S.carry('cam'); m.visible = true; m.rotation.y = lerp(m.rotation.y, 0, 1); hop(S, m, 0.25, 0.25); S.after(0.45, () => { if (S.dead) return; S.grab = (el) => { const c = canvas(456, 430, (g, w, h) => { const s = Math.max(w / el.width, h / el.height), W = el.width * s, H = el.height * s; g.drawImage(el, (w - W) / 2, (h - H) / 2, W, H); }); ENDING.flash(S); ENDING.polaroid(S, S.lastGag = make.call(this, c), words, 2.7); }; S.after(1, () => S.say(...line)); S.after(1.9, () => this.leave(S)); });
  },
  faceShot(c, who) { const f = face2d(who), rows = who === 'mom' ? 10 : 7; return canvas(c.width, c.height, (g, w, h) => { g.drawImage(ENDING.soft(c, 10), 0, 0); g.imageSmoothingEnabled = false; const s = w * 1.12 / f.width; g.save(); g.translate(w / 2, h * (HATS[who] ? 0.7 : 0.56)); g.rotate(-0.09); g.drawImage(f, 0, 0, f.width, rows, -f.width * s / 2, -rows * s / 2, f.width * s, rows * s); if (HATS[who]) for (const [x0, x1, y0, y1, , c] of hatBlocks(who)) { g.fillStyle = c; g.fillRect((x0 - f.width / 2) * s, (HATS[who][2] - y1 - rows / 2) * s, (x1 - x0) * s + 0.5, (y1 - y0) * s + 0.5); } g.restore(); }); },
  /* ----- Mom ----- */
  /* which way she faces when she goes (dx, dz): sideways is a three-quarter view so her face still shows, and away from us is her back */
  heading(dx, dz, away) { const a = Math.atan2(dx, dz), m = Math.abs(a), s = a < 0 ? -1 : 1; return s * (away ? Math.max(m, PI / 2) + 0.62 * (1 - Math.min(1, Math.abs(m - PI / 2) / (PI / 2))) : m <= PI / 2 ? m * 0.66 : lerp(0.66 * PI / 2, PI, Math.min(1, (m - PI / 2) / 0.9))); },
  /* turn there the short way round, at the speed a person turns */
  face(m, to, dt, w = 9) { let d = (to - m.rotation.y) % TAU; if (d > PI) d -= TAU; if (d < -PI) d += TAU; const s = d * (1 - Math.exp(-w * dt)), top = 7.5 * dt; m.rotation.y += clamp(s, -top, top); return Math.abs(d); },
  walk(S, x, z, speed, done, gait = 16, away = false) { const m = S.mom, u = m.userData, id = u.trip = (u.trip || 0) + 1; u.walk = 1; u.gait = gait; const f = S.tick((dt) => { if (u.trip !== id) return S.untick(f); const dx = x - m.position.x, dz = z - m.position.z, d = Math.hypot(dx, dz), s = Math.min(d, speed * dt); if (d > 0.001) { m.position.x += dx / d * s; m.position.z += dz / d * s; this.face(m, this.heading(dx, dz, away), dt); } if (d <= speed * dt + 0.001) { S.untick(f); u.walk = 0; if (!away) { const id2 = u.trip, tn = S.tick((q) => { if (u.trip !== id2 || this.face(m, 0, q, 11) < 0.03) S.untick(tn); }); } done && done(); } }); },
  stop(S) { const u = S.mom.userData; u.trip = (u.trip || 0) + 1; u.walk = 0; },
  enter(S, side, z, kind) { const m = S.mom; S.busy = true; m.visible = true; m.position.set(side * (S.w < S.h ? 3.4 : 6), 0, z); m.rotation.set(0, 0, 0); S.carry(kind); S.side = side; },
  leave(S, line) { const m = S.mom, s = m.position.x < 0 ? -1 : 1; S.catchMe = null; if (line) S.say('MOM', line[0], line[1], line[2] || 3); if (m.position.z < -0.8) m.position.z = -1.55; this.walk(S, s * (S.w < S.h ? 3.6 : 7), m.position.z, 4.4, () => { m.visible = false; S.busy = false; S.calmT = S.t + 1.2; }, 20, true); },
  /* touch her in time and she drops everything */
  grab(S, ray, p) {
    const m = S.mom; if (!S.catchMe || !m.visible) return false; if (ray.distanceToPoint(m.position.clone().setY(S.grabY || 1)) > (S.grabY ? 0.9 : 0.95)) return false;
    const f = S.catchMe; SND.pop(); SND.boing(); SND.buzz(35); S.hits++; S.bits(m.position.clone().setY(1.5), ['#cfd3da', '#fff', '#ffd95a'], 14, 1.4); const r = m.rotation.y; S.anim(0.4, (k) => { m.rotation.y = r + k * TAU; }); hop(S, m, 0.45, 0.4); p.mode = 'done'; f(); return true;
  },
  /* where a new piece of tape hurts most: the middle of the most paper */
  spot(f) { let best = [0, 0], bs = -1; for (let k = 0; k < 40; k++) { const a = rnd(-0.34, 0.34) * f.w, b = rnd(-0.32, 0.32) * f.h; let n = 0; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if (f.at(a + i * 0.14, b + j * 0.12)) n++; if (n > bs) { bs = n; best = [a, b]; } } return best; },
  stick(S, f, ang, at) { const [a, b] = at || this.spot(f), P = S.P; P.addTape(f.name, a, b, ang, 1.05, 'duct'); P.bump(2.4); SND.thud(1.2); SND.tape(0.6); SND.buzz(20); S.shake = Math.max(S.shake, 0.12); S.bits(P.world(f.local(a, b, 0.1)), ['#cfd3da', '#fff'], 8); },
  left(S, not) { return S.P.faces.filter((f) => !f.done && f !== not && f.name !== 'top' && f.area > 0.12).sort((a, b) => b.area - a.area); },
  /* 1: she just runs in */
  runIn(S) {
    this.enter(S, S.yaw > 0 ? 1 : -1, 1.25, 'tape'); S.say('MOM', 'Hey, hey, WAIT! I did not get my picture!', 'm_wait', 2.8); SND.boing(); S.hint('Here comes Mom! Tap her before she gets there!'); const m = S.mom, nar = S.w < S.h;
    const click = () => this.gag(S, (c) => ENDING.blurry(c, 0.09), 'blurry!', ['MOM', "It's blurry. We have to do it AGAIN!", 'm_blurry', 3]);
    S.catchMe = () => { S.catchMe = null; this.stop(S); S.hint('Got her! But she still wants her picture...'); S.after(0.5, click); };
    this.walk(S, S.side * (nar ? 1.4 : 2), 1.25, 2.3, () => { S.catchMe = null; const f = this.left(S)[0] || S.P.faces.find((q) => !q.done); if (!f) return this.leave(S); S.aim = f; S.showFace(f, 0.25); S.after(0.55, () => { if (S.phase !== 'rip') return this.leave(S); hop(S, m, 0.6, 0.35); this.stick(S, f, 0.5 * S.side); S.hint('She taped it! Pull the new tape off.', 1); S.after(0.8, click); }); });
  },
  /* 2: while he rips this side, she tapes the other one */
  sneak(S) {
    this.enter(S, S.side ? -S.side : 1, -1.55, 'tape'); const m = S.mom, nar = S.w < S.h; S.hint('Where is Mom going?!'); S.after(0.8, () => S.say('CHENOA', "She's BEHIND the present, little bro!", 'c_behind2', 3)); let n = 0, out = false; const click = () => { if (S.mom.position.z < -0.8) { hop(S, S.cat, 1.2, 0.6); } this.gag(S, (c) => this.faceShot(c, 'vader'), 'NOT the present', ['MOM', 'That is just the cat. Everybody, back to your spots!', 'm_cat', 3.6]); };
    S.catchMe = () => { S.catchMe = null; out = true; this.stop(S); S.hint(n ? 'Got her! But check the other sides...' : 'Got her, sneaky Mom! Keep ripping!'); S.say('CHENOA', 'Okay, you got fast.', 'c_fast', 2.2); S.after(1.5, click); };
    const put = (name) => { if (out || S.phase !== 'rip') return; const f = S.P.face(name); if (f && !f.done && f.area > 0.1) { this.stick(S, f, n ? -0.4 : 0.35); n++; } };
    const back = () => { const y = ((Math.round(S.yaw / (PI / 2)) % 4) + 4) % 4; return ['back', 'right', 'front', 'left'][y] || 'back'; };
    this.walk(S, S.side * 0.85, -1.55, 1.7, () => { if (out) return; S.say('MOM', 'Here is the left one! And HERE is the right one!', 'm_sides', 3.6); hop(S, m, 0.5, 0.3); S.after(0.5, () => put(back())); S.after(1.6, () => { if (!out) this.walk(S, -S.side * 0.85, -1.55, 1.9, () => { hop(S, m, 0.5, 0.3); const o = this.left(S, S.aim).find((f) => !S.P.tapes.some((t) => t.f === f)); if (o) put(o.name); S.after(0.5, () => { if (!out) { S.hint(n ? 'She taped the OTHER side! Spin it and look.' : 'She ran out of time! Keep ripping!'); S.catchMe = null; out = true; S.after(0.5, click); } }); }, 11); }); }, 9);
  },
  /* 3: a whole new roll of paper */
  rewrap(S) {
    const f = S.P.faces.filter((q) => q.name !== 'top').sort((a, b) => a.area - b.area)[0], m = S.mom, P = S.P, nar = S.w < S.h; this.enter(S, S.side ? -S.side : -1, 1.35, 'paper'); S.say('MOM', 'Look what I found! A whole NEW roll of paper!', 'm_newroll', 3.2); S.hint('She has NEW paper?! Tap her TWO times!'); for (const s of P.strips.slice()) s.off(); S.ptr = null; S.showFace(f, S.side * 0.12); S.lock = true;
    let hp = 2, out = false; const click = () => { S.catchMe = null; this.gag(S, (c) => this.faceShot(c, 'mom'), 'who is THAT?', ['MOM', 'That is just MY face. Which side is the front?!', 'm_selfie', 3.4]); }; const s = S.side; S.catchMe = () => { hp--; if (hp > 0) { S.hint('One more time!'); return; } out = true; S.catchMe = null; S.lock = false; if (r) { P.box.remove(r); } this.stop(S); S.carry(null); S.hint('She dropped it! Rip it all off again!'); S.say('SHAD', 'CONSTRUCTION SLAM!', 'shad_slam', 2.4); hop(S, S.crew[1], 0.7); S.after(1, click); };
    let r = null; this.walk(S, s * (nar ? 1.25 : 1.85), 1.35, 2.5, () => {
      if (out) return; S.carry(null); r = cyl(0.13, 0.13, f.h + 0.12, std({ map: P.paper.map2, roughness: 0.4 })); r.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(f.u, f.v, f.n)); P.box.add(r); let a = s * f.w * 0.52; const to = -a, v = 0.62;
      const tk = S.tick((dt) => { if (out) return S.untick(tk); const o = a; a -= s * v * dt; f.cover(s > 0 ? a : o - 0.2, s > 0 ? o + 0.2 : a); r.position.copy(f.local(a, 0, 0.12)); r.rotateY(-s * dt * 5); SND.tape(0.03); m.position.x = lerp(m.position.x, S.side * (nar ? 1.25 : 1.85) - s * (s * f.w * 0.52 - a) * 0.35 * s, 0.1); m.userData.walk = 0.5; if (Math.abs(a - to) < 0.02 || (s > 0 ? a < to : a > to)) { S.untick(tk); P.box.remove(r); out = true; S.lock = false; m.userData.walk = 0; this.stick(S, f, 0.2, [0, 0]); S.hint('She wrapped it AGAIN! Rip that off too.'); S.aim = f; S.after(0.7, click); } });
    });
  },
  /* he was too quick for her: there is new paper on two of the sides before he can blink */
  recover(S, next) { const P = S.P, fs = P.faces.filter((f) => f.name !== 'top').sort((a, b) => (b.name === 'front') - (a.name === 'front')).slice(0, 2); S.busy = true; fs.forEach((f, i) => S.after(0.15 + i * 0.3, () => { f.cover(-9, 9); f.mesh.visible = f.edge.visible = true; SND.tape(0.7); SND.thud(0.8); P.bump(2.2); S.bits(P.world(f.local(0, 0, 0.1)), P.paper.bits, 12, 1.2); })); S.hint('WHAT? There is NEW paper on it!'); S.after(0.95, () => { S.ui.meter('paper', 1 - P.area(), 1); S.busy = false; next(); }); },
  /* whack-a-Mom: she pops up behind the present with her camera, somewhere else every time. Too slow, and she leaves a piece of tape behind */
  peek(S, dark) {
    const m = S.mom, P = S.P, nar = S.w < S.h, me = this, xs = dark ? nar ? [0.62, -0.62, 0.62, 0, -0.62, 0.62, -0.3] : [0.85, -0.85, 0.85, 0, -0.85, 0.6, -0.4] : nar ? [-0.62, 0.62, 0, -0.62, 0.3, 0.62, -0.3, 0] : [-0.85, 0.85, 0, -0.5, 0.85, -0.85, 0.4, 0]; for (const s of P.strips.slice()) s.off(); S.ptr = null; S.busy = S.lock = true; this.stop(S); S.carry('cam'); m.visible = false; S.yawTo = S.near(0.1); S.yawV = 0; S.pitchTo = 0.2; S.hint(dark ? 'Who turned the LIGHTS off?!' : 'Where did Mom go?'); if (!dark) S.after(0.35, () => S.say('SHAD', 'Round one! Fight!', 's_round', 1.8));
    let n = 0, hits = 0, y = -1.3, to = -1.3, st = 'gap', w = 1.5, taped = 0, over = false; const need = dark ? 3 : 4, eyes = dark ? [-0.17, 0.17].map((x) => S.glow('#fff3b0', 0.34, x, 0, 0, 0)) : [], lit = dark ? me.lights(S, 0.1) : null; m.rotation.set(0, 0, 0);
    const down = () => { S.catchMe = null; to = -1.4; st = 'gap'; w = 0.55; if (hits >= need || n >= xs.length) end(); };
    const end = () => { over = true; st = 'end'; S.grabY = 0; if (lit) lit(); eyes.forEach((e) => S.scene.remove(e)); S.hint(hits >= need ? (dark ? 'Lights ON! Now RIP it!' : 'K.O.! Now RIP it!') : 'She got her tape on! Pull it off!'); if (hits >= need) { if (dark) S.say('CHENOA', 'Okay, you got fast.', 'c_fast', 2.2); else S.say('SHAD', 'K.O.! Kinan wins!', 's_ko', 2.2); SND.fanfare(); S.crew.forEach((c, i) => S.after(i * 0.07, () => hop(S, c, 0.45, 0.36))); } S.after(0.6, () => { S.untick(tk); m.visible = false; S.carry(null); S.lock = S.busy = false; S.calmT = S.t + 1.6; S.breakT = S.t + 6; if (S.phase === 'rip') S.faceBest(0.3); }); };
    const tk = S.tick((dt, t) => {
      if (S.P !== P || S.dead) { S.untick(tk); S.grabY = 0; S.catchMe = null; S.lock = false; return; } y += (to - y) * (1 - Math.exp(-(to > y ? 17 : 22) * dt)); m.position.y = y; m.userData.walk = 0; w -= dt; if (over) return; eyes.forEach((e, i) => { e.position.set(m.position.x + (i ? 0.17 : -0.17), y + 1.27, m.position.z + 0.52); e.material.opacity = clamp((y + 0.9) / 0.9, 0, 1) * (Math.sin(t * 2.3) > 0.985 ? 0 : 0.95); });
      if (st === 'gap' && w < 0) { const x = xs[n++]; st = 'up'; w = Math.max(1.05, 1.75 - 0.09 * n - 0.2 * Math.max(0, S.mood || 0)); m.visible = true; m.position.set(x, y = -1.3, -1.42); m.rotation.set(0, 0, x > 0 ? -0.1 : x < 0 ? 0.1 : 0); to = 1.08; S.grabY = 2.35; SND.boing(); SND.tone(500 + n * 60, 0.1, 0.14, 'square', 0, 900 + n * 60); if (n === 1) S.hint(dark ? 'EYES in the dark! TAP them!' : 'There she is! TAP her!'); if (n === 2 && dark) S.say('MOM', 'One more. Nobody move!', 'm_onemore', 2.4); if (n === 3 && !dark) S.say('MOM', 'Say cheese!', 'm_cheese', 1.6); S.catchMe = () => { hits++; S.hint(['BONK!', 'Bonk! ONE more!', 'Bonk! Two more!', 'Bonk! Three more!'][need - hits] || 'BONK!'); P.bump(1.4); if (!calm) S.shake = Math.max(S.shake, 0.08); down(); }; }
      else if (st === 'up' && w < 0) { ENDING.flash(S); if (taped < 2) { const f = me.left(S).find((q) => !P.tapes.some((x) => x.f === q)); if (f) { taped++; me.stick(S, f, taped > 1 ? -0.4 : 0.35); } } S.hint('Too slow! She left a piece of TAPE!'); down(); }
    });
  },
  /* the big lights go down and come back. The fire and the tree stay on */
  lights(S, to) { const L = []; S.scene.traverse((o) => { if (o.isDirectionalLight || o.isHemisphereLight) L.push([o, o.intensity]); }); SND.tone(1200, 0.03, 0.4, 'square'); SND.burst(0.03, 3000, 0.5); S.anim(0.35, (k) => L.forEach(([o, i]) => { o.intensity = lerp(i, i * to, k); })); let back = 0; return () => { if (back++) return; SND.tone(1500, 0.03, 0.4, 'square'); S.anim(0.3, (k) => L.forEach(([o, i]) => { o.intensity = lerp(i * to, i, k); }), () => L.forEach(([o, i]) => { o.intensity = i; })); }; },
  dark(S) { this.peek(S, 1); },
  /* Robin wants a go. He has a whole roll of tape, and a joke that goes with it */
  dadtape(S) {
    const P = S.P, d = S.folk.DAD, me = this; for (const s of P.strips.slice()) s.off(); S.ptr = null; S.busy = S.lock = true; S.hint('Robin, NO! Not you too!'); hop(S, d, 0.9, 0.5); SND.boing(); S.say('DAD', "Relax, bud. It's just... in suspense.", 'd_susp', 3.6); let n = 0; const side = () => { const open = P.faces.filter((f) => f.name !== 'top' && !P.tapes.some((t) => t.f === f)), f = open.sort((a, b) => b.area - a.area)[0]; if (!f) return; if (f.area < 0.3) { f.cover(-9, 9); f.mesh.visible = f.edge.visible = true; } hop(S, d, 0.6, 0.35); me.stick(S, f, [0.35, -0.45, 0.2][n], [0, 0]); n++; S.yaw += 0.35; };
    for (let i = 0; i < 3; i++) S.after(0.55 + i * 0.5, side); S.after(2.3, () => { S.lock = S.busy = false; S.calmT = S.t + 1.4; S.breakT = S.t + 9; if (S.phase === 'rip') { S.ui.meter('paper', 1 - P.area(), 1); S.hint('He taped THREE sides! Spin it and pull them off!'); } });
  },
  /* the cat gets the box. Vader sits down on top of the present and will not move, until he spins it hard enough */
  catnap(S) {
    const P = S.P, c = S.cat, nar = S.w < S.h, me = this, home = c.position.clone(), r0 = c.rotation.y; if (!c || !c.visible) return; for (const s of P.strips.slice()) s.off(); S.ptr = null; S.busy = true; S.phase = 'gate'; S.yawV = 0; S.pitchTo = 0.26; S.ui.meter('pull', 0, 1); S.hint('Uh oh. Vader wants the BOX.'); SND.meow(); S.catT = S.t + 60;
    const top = () => P.root.position.y + P.H / 2 + 0.02; let e = 0, won = false, on = 0, lean = 0, idle = 0, told = 0, mw = 2;
    S.anim(0.75, (k) => { c.position.lerpVectors(home, V3(0, top(), 0), smooth(k)); c.position.y = lerp(home.y, top(), k) + Math.sin(k * PI) * 1.3; c.rotation.y = lerp(r0, 0.35, k); }, () => { on = 1; P.bump(2.4); SND.thud(0.9); SND.buzz(25); for (let i = 0; i < 3; i++) S.after(0.15 + i * 0.12, () => P.bump(0.5)); S.after(0.3, () => S.say('CHENOA', 'Every single year. The cat gets the box.', 'c_catbox', 3.4)); S.after(1, () => { if (!won) S.hint('SPIN the present to shake him off! Swipe, swipe!'); }); });
    const tk = S.tick((dt, t) => {
      if (won) return S.untick(tk); if (S.P !== P) { S.untick(tk); c.position.copy(home); c.rotation.set(0, r0, 0); return; } if (!on) return; idle += dt; mw -= dt * (0.3 + e * 2); lean += (S.yawV - lean) * Math.min(1, dt * 7); c.position.set(-clamp(lean * 0.05, -0.55, 0.55), top() + 0.02 * e * Math.abs(Math.sin(t * 24)), 0.05); c.rotation.y = 0.35 + S.yaw - yaw0; c.rotation.z = clamp(lean * 0.09, -0.8, 0.8); if (mw < 0) { mw = rnd(1.2, 2); SND.meow(); }
    });
    const yaw0 = S.yaw, win = () => { won = true; S.g = null; const s = lean < 0 ? 1 : -1, p = c.position.clone(); SND.meow(); SND.whistle(true); SND.buzz(60); S.hint('Bye, Vader! Now RIP it!'); S.bits(p, ['#2a2433', '#55506a', '#fff'], 12, 1.4); P.bump(2); S.anim(0.85, (k) => { c.position.set(lerp(p.x, home.x, k), lerp(p.y, home.y, k) + Math.sin(k * PI) * 1.5, lerp(p.z, home.z, k)); c.rotation.set(0, r0, -s * k * TAU); }, () => { c.position.copy(home); c.rotation.set(0, r0, 0); SND.thud(0.5); S.kick(home.x, home.z, 1); hop(S, c, 0.2, 0.25); }); S.phase = 'rip'; S.busy = false; S.calmT = S.t + 1.4; S.breakT = S.t + 6; S.catT = S.t + 6; S.ui.meter('paper', 1 - P.area(), 1); S.crew.forEach((q, i) => S.after(0.3 + i * 0.07, () => hop(S, q, 0.35, 0.33))); };
    S.g = {
      hint: '', down() { idle = 0; return true; }, up() { },
      move(ray, dx, dy) { if (!on || won) return; const d = dx / Math.min(S.w, S.h); if (Math.abs(d) > 1) return; idle = 0; S.yawV = clamp(S.yawV + d * 16, -13, 13); S.yaw += d * 2.4; e = Math.min(1, e + Math.abs(d) * 0.115); SND.buzz(6, 0.08); if (e > 0.45 && !told) { told = 1; S.hint('He is slipping! FASTER!'); } if (Math.random() < 0.12) SND.tape(0.2); },
      update(dt) { if (won) return; if (idle > 0.5) e = Math.max(0, e - dt * 0.05); S.ui.meter('pull', e, 1); if (idle > 9) { idle = 0; e = 1; } if (e >= 1 && on) win(); },
      auto() { if (!on) return null; const [x, y] = S.screen(V3(0, 1.1, 1)), q = Math.min(S.w, S.h) * 0.36; return { pts: [[x - q, y], [x + q, y]], t: 0.28, wait: 0.12 }; }
    };
  },
  /* 4: tug of war with the paper itself */
  tug(S) {
    const P = S.P, m = S.mom, nar = S.w < S.h, me = this; this.enter(S, 1, 1.5, null); for (const s of P.strips.slice()) s.off(); S.ptr = null; S.lock = true; S.showFace(P.face('front'), 0.1); S.say('MOM', "Oh no you don't! That is MY paper!", 'm_mypaper', 2.8); S.hint('Mom grabbed the paper!');
    const nx = 26, ny = 5, g = new T.PlaneGeometry(1, 1, nx, ny), uv = g.attributes.uv, muv = [], ed = []; for (let i = 0; i < uv.count; i++) { const u = uv.getX(i), v = uv.getY(i); muv.push(u, v); ed.push(v === 0 || v === 1 ? 0.12 : 1); uv.setXY(i, u * 2.1, v * 0.42); } g.setAttribute('muv', new T.Float32BufferAttribute(muv, 2)); g.setAttribute('edge', new T.Float32BufferAttribute(ed, 1)); const sh = new T.Mesh(g, P.stripMat()); sh.castShadow = true; sh.frustumCulled = false; sh.visible = false;
    const X0 = nar ? 1.15 : 1.75; let k = 0, top = 0, t0 = 0, pull = 0, tg = V3(-1.2, 1.1, 1.75), hand = tg.clone(), on = false, won = false, big = 0, still = 0;
    this.walk(S, X0, 1.5, 3, () => {
      this.stop(S); m.rotation.y = -0.7; S.scene.add(sh); sh.visible = true; on = true; S.phase = 'gate'; S.ui.meter('pull', 0.1, 1); S.hint('PULL! Drag away from Mom, again and again!'); S.say('DAD', "I've hung onto a hydro vac hose for fifteen years. Where's MY buckle?", 'd_buckle', 5);
      /* he let go for good: the paper is hers, and it goes right back on */
      const lose = () => { won = true; S.g = null; S.phase = 'rip'; S.lock = false; S.busy = false; sh.removeFromParent(); g.dispose(); m.rotation.z = 0; m.userData.walk = 0; P.face('front').cover(-9, 9); S.ui.meter('paper', 1 - P.area(), 1); SND.tape(0.6); P.bump(2); S.quiet = 5; me.feel(S, -0.1); me.chase(S); };
      S.g = {
        hint: '', down: (ray) => { const q = ray.intersectPlane(new T.Plane(V3(0, 0, 1), -1.75), V3(0, 0, 0)); if (q) tg.set(clamp(q.x, -2.2, m.position.x - 0.6), clamp(q.y, 0.5, 2), 1.75); return true; }, up() { },
        move: (ray, dx, dy) => { const q = ray.intersectPlane(new T.Plane(V3(0, 0, 1), -1.75), V3(0, 0, 0)); if (q) tg.set(clamp(q.x, -2.4, m.position.x - 0.6), clamp(q.y, 0.4, 2.1), 1.75); const d = Math.max(0, -dx) / Math.min(S.w, S.h); if (d > 0) { still = 0; k += d * 0.3 * (1 + Math.min(1.2, t0 / 22)); top = Math.max(top, k); big = 1; SND.rip(d * 60); SND.buzz(8, 0.08); P.box.position.x = rnd(-0.01, 0.01); } },
        update: (dt) => {
          if (won) return; t0 += dt; const was = still; still += dt; if (me.slack.again === 'start') { if (was < 5 && still >= 5) { S.hint('She is WINNING! Pull it out of her hands!'); hop(S, m, 0.3, 0.3); } if (still > 9.5) return lose(); } k = Math.max(0, top - 0.22, k - dt * (0.055 + 0.05 * Math.sin(S.t * 3))); big = Math.max(0, big - dt * 3); if (k >= 1) return S.g.win(); S.ui.meter('pull', k, 1); },
        win() {
          won = true; S.g = null; S.phase = 'rip'; S.lock = false; S.ui.meter('paper', 1 - P.area(), 1); SND.ripEnd(); SND.rip(9); SND.boom(); SND.buzz(120); if (!calm) S.shake = 0.25; S.bits(V3(0.4, 1.2, 1.7), P.paper.bits, 40, 2); S.fly(sh, V3(-1.5, 3.4, 1.4)); S.crew.forEach((c, i) => S.after(i * 0.09, () => hop(S, c, 0.6, 0.4)));
          const x = m.position.x, z = m.position.z; m.userData.walk = 0; S.hint('You WON! Mom flew into the paper!'); S.anim(0.75, (q) => { m.position.set(x + q * (nar ? 0.45 : 1.1), Math.sin(q * PI) * 1.1, z - q * 0.3); m.rotation.z = -q * TAU; }, () => { m.rotation.z = 0; m.position.y = 0; SND.thud(1.4); S.kick(m.position.x, m.position.z, 1.4); S.bits(m.position.clone().setY(0.5), P.paper.bits, 20, 1.6); S.say('MOM', 'Okay, okay!', 'm_okok', 2.4); S.after(1.1, () => me.leave(S)); });
        },
        auto: () => { const [x, y] = S.screen(V3(0.3, 1.1, 1.75)); const w = Math.min(S.w, S.h) * 0.5; return { pts: [[x, y], [x - w, y + 10]], t: 0.42, wait: 0.1 }; }
      };
      const tk = S.tick((dt, t) => { if (won) return S.untick(tk); if (!S.ptr) tg.lerp(V3(-0.9, 0.95, 1.6), 0.08); hand.lerp(tg, 0.35); m.position.x = lerp(m.position.x, X0 - k * (nar ? 1 : 1.5) + (big ? 0 : Math.sin(t * 5) * 0.03), 0.2); m.rotation.z = 0.16 + (1 - big) * 0.12 - k * 0.1; m.userData.walk = 0.6; m.userData.gait = 20; const A = hand, B = V3(m.position.x - 0.35, 0.86, 1.95), p = g.attributes.position; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, v = j / ny, sag = Math.sin(u * PI) * (0.1 + 0.22 * (1 - big)), h = (0.32 + 0.5 * Math.pow(Math.abs(u - 0.5) * 2, 0.7) * 0.4 + 0.12) * (u < 0.05 || u > 0.95 ? 0.7 : 1); p.setXYZ(j * (nx + 1) + i, lerp(A.x, B.x, u), lerp(A.y, B.y, u) - sag + (0.5 - v) * h, lerp(A.z, B.z, u) + Math.sin(u * 13 + t * 21 + v * 2) * 0.05 * (0.4 + big) + Math.sin(u * 5 + v * 4) * 0.05); } p.needsUpdate = true; g.computeVertexNormals(); });
    });
  },
  /* 5: the last roll. Round and round */
  storm(S) {
    this.enter(S, 1, 1.9, 'tape'); const m = S.mom, P = S.P, nar = S.w < S.h; for (const s of P.strips.slice()) s.off(); S.ptr = null; S.lock = true; S.say('MOM', 'Last roll! And I am using ALL of it!', 'm_lastroll', 3.2); S.hint('She is wrapping it AGAIN! Tap her THREE times!'); S.after(2.7, () => S.attacked ? S.say('CHENOA', 'Here she comes again!', 'c_again', 2) : S.say('DAD', 'Everybody stay calm!', 'd_calm', 2.4)); let pa = null, pf = null; const wrapTo = () => { const v = m.position.clone().setY(0).applyAxisAngle(V3(0, 1, 0), -S.yaw), f = Math.abs(v.x) / P.W > Math.abs(v.z) / P.D ? P.face(v.x > 0 ? 'right' : 'left') : P.face(v.z > 0 ? 'front' : 'back'), q = v.multiplyScalar(f.off / Math.max(0.01, v.dot(f.n))).dot(f.u); if (f !== pf) { if (pf) pf.cover(-pf.w, pa + 0.05, -0.44, 0.4); pa = f.w / 2 + 0.1; pf = f; } if (q < pa) { f.cover(q, pa + 0.05, -0.44, 0.4); pa = q; } }; let hp = 3, a = 0.55, n = 0, out = false, sp = nar ? 1.9 : 2.15, wound = 0; const RX = nar ? 1.45 : 2.15, RZ = 1.75;
    S.catchMe = () => { hp--; sp *= 0.86; if (hp > 0) { S.hint(hp + (hp === 1 ? ' more time!' : ' more times!')); return; } out = true; end(); };
    const end = () => { S.catchMe = null; S.lock = false; m.userData.walk = 0; S.carry(null); const x = m.position.x < 0 ? -1 : 1; S.busy = false; S.calmT = S.li === this.list.length - 1 ? 1e9 : S.t + 1.2; if (m.position.z < 0) { m.position.z = -1.5; } S.hint(n ? 'She is OUT of tape! Pull it all off and finish it!' : 'You stopped her! Finish it!'); this.walk(S, x * (nar ? 1.4 : 2.45), nar ? -0.95 : 0.1, 2.6, () => { m.rotation.y = -x * 0.3; move(S, S.cat, -x * (nar ? 1.3 : 1.95), S.cat.position.z, 0.8); if (S.dog && S.dog.visible && Math.abs(S.dog.position.x + x * (nar ? 1.3 : 1.95)) < 0.9) { S.dog.rotation.y = x < 0 ? 0 : PI; move(S, S.dog, x * (nar ? 1.28 : 2.05), S.dog.position.z, 0.7); } S.after(0.2, () => { S.say('MOM', 'I am out of tape. How am I out of TAPE?', 'm_notape', 3.4); S.anim(0.4, (k) => { m.scale.y = 0.09 * (1 - 0.18 * Math.sin(k * PI)); }); }); S.after(4.2, () => { if (S.phase === 'rip') S.say('MOM', 'Now take your time out there, okay? No rush. NO rush.', 'm_rush', 5.6); }); }); if (S.phase === 'rip') S.faceBest(0.5); };
    this.walk(S, RX * Math.cos(a), RZ * Math.sin(a) + 0.1, 3.4, () => { if (out) return; m.userData.walk = 1; m.userData.gait = 26; const tk = S.tick((dt) => { if (out) return S.untick(tk); a += sp * dt; wound += sp * dt; m.position.set(RX * Math.cos(a), 0, RZ * Math.sin(a)); m.rotation.y = -a * 1 + 0; S.yaw -= sp * dt * 0.42; S.yawTo = null; SND.tape(0.12); S.kick(m.position.x, m.position.z, 0.6); wrapTo(); if (wound > 2.4 * (n + 1) && n < 4) { const fs = this.left(S), f = fs.find((q) => !P.tapes.some((t) => t.f === q)) || fs[n % Math.max(1, fs.length)] || P.faces.find((q) => !q.done); if (f) this.stick(S, f, [0.1, -0.5, 0.45, -0.1][n]); n++; if (n >= 4) { out = true; end(); } } }); });
  },
  onTape(S, t) { if (S.phase === 'rip') { S.hint(S.P.tapes.length ? S.P.tapes.length + ' more on there. Keep going!' : 'Got it! Keep ripping!'); return true; } },
  /* the robot hand can catch her too */
  bot(S) { const m = S.mom; if (!S.catchMe || (S.li === 1 && !S.grabY) || Math.abs(m.position.x) > (S.w < S.h ? 1.5 : 2.6) || S.t < (S.botT || 0)) return null; S.botT = S.t + 1.1; const [x, y] = S.screen(m.position.clone().setY(S.grabY || 1)); return { pts: [[x, y], [x + 1, y]], t: 0.06, wait: 0.5 }; },
  finale(S) {
    const nar = S.w < S.h, m = S.mom; S.catchMe = null; S.lock = false; S.busy = true; SND.big = 1; S.ui.layer = ''; for (const t of S.P.tapes.slice()) S.P.tapeOff(t); this.stop(S); KEPT.clear(); if (this.id === 'one') KEPT.won(); m.visible = true; S.carry(null); if (Math.abs(m.position.x) > 3.3) m.position.set(-3.2, 0, 0); m.userData.y = 0; this.walk(S, (m.position.x < 0 ? -1 : 1) * (nar ? 1.4 : 2.5), nar ? -0.95 : 0.1, 3);
    this.onFrozen = () => { S.after(0.4, () => S.say('CHENOA', 'Um... guys?', 'c_um', 2)); };
    ENDING.burst(S, { under: S.bare, edge: '#c08426', crew: [...S.crew, S.cat], second: () => { S.say('DAD', "It's safe, bud. It just... moves a bit.", 'd_moves', 3.6); hop(S, S.cat, 1.3, 0.6); }, third: () => S.say('SHAD', 'Ha ha! Weird!', 's_weird', 2) }, (C) => { this.party(S); ENDING.photos(S); });
  },
  party(S) { for (let i = 0; i < 5; i++) S.after(i * 0.4, () => [...S.crew, S.mom, S.cat].forEach((c, j) => S.after(j * 0.05, () => hop(S, c, 0.35, 0.33)))); }
};
/* the bare box under one paper wears the next paper, in exactly the same place */
function dress(P, paper) {
  const g = P.core.geometry, uv = g.attributes.uv, n = uv.count, muv = new T.Float32BufferAttribute(uv.array.slice(), 2); ['right', 'left', 'top', 'bottom', 'front', 'back'].forEach((f, i) => { const [ku, kv, ou, ov] = uvOf(paper, f), w = f === 'right' || f === 'left' ? P.D : P.W, h = f === 'top' || f === 'bottom' ? P.D : P.H; for (let j = i * 4; j < i * 4 + 4; j++) uv.setXY(j, (uv.getX(j) - 0.5) * w / ku + ou, (uv.getY(j) - 0.5) * h / kv + ov); }); g.setAttribute('muv', muv); g.setAttribute('edge', new T.Float32BufferAttribute(new Float32Array(n).fill(1), 1)); g.clearGroups(); P.core.material = paperMat(Object.assign({}, paper, { map2: null }), { box: true });
}
