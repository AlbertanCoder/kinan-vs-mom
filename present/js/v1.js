
const FAMILY = (Object.assign(Object.create(MOMMY), {
  id: 'base',
  moves: ['runIn', 'sneak', 'rewrap', 'storm', 'tug'], at: [0.66, 0.62, 0.6, 0.58, 0.6], attack: 'nuts',
  /* stop for long enough and she wraps it all the way back to the start: this layer first, then one layer at a time, counting down out loud before each one. Any touch stops her, and he keeps what he still has */
  chaseLines: [0, 1, 3].map((i) => MOMMY.chaseLines[i]),
  slack: { slow: [0.012, 0.014, 0.016, 0.018, 0.02], wait: [4.2, 3.9, 3.6, 3.4, 3.2], rate: [0.024, 0.027, 0.03, 0.034, 0.038], hurry: 1.6, hands: 11, again: 'start' },
  build(S) {
    ROOM.build(S); const nar = S.w < S.h; this.start(S); S.blob({ position: V3(0, 0, 0), userData: { flat: 1.9 }, visible: true }, 1.75, 0.75);
    S.cat = stand(S, 'vader', nar ? -1.3 : -1.95, nar ? 1.45 : 1, 0.068, false); S.cat.rotation.y = 0.7; S.blob(S.cat, 0.5, 0.5); S.dog = stand(S, 'dog', nar ? 1.28 : 2.05, nar ? 1.5 : 1.05, 0.062, false); S.dog.rotation.y = PI; S.blob(S.dog, 0.5, 0.5); const m = this.makeMom(S);
    S.tick((dt, t) => { S.cat.scale.y = S.cat.userData.px * (1 + Math.sin(t * 2.4) * 0.03); S.dog.scale.y = S.dog.userData.px * (1 + Math.sin(t * 6) * 0.025); if (m.visible && m.userData.walk && Math.random() < 0.5) S.kick(m.position.x, m.position.z, 0.55); });
    this.lively(S);
    /* the lights come up */
    { const v = new T.Mesh(new T.PlaneGeometry(40, 40), new T.MeshBasicMaterial({ color: '#0b0610', transparent: true, opacity: 1, depthTest: false, toneMapped: false, fog: false })); v.renderOrder = 980; v.position.z = -1; if (!S.cam.parent) S.scene.add(S.cam); S.cam.add(v); S.anim(0.8, (k) => { v.material.opacity = 1 - smooth(k); }, () => { S.cam.remove(v); v.material.dispose(); }); }
    SND.music('deck', 104, 'bell'); if (!S.li) S.after(0.6, () => S.say('MOM', 'Go on. ONE present. It is under the tree. It has been making noises all night.', 'm_go', 7));
  },

  /* the family is watching: heads follow Mom about, everybody jumps when she turns up, and once the dog makes off with a piece of paper */
  lively(S) {
    const nar = S.w < S.h, m = S.mom, base = S.crew.map((c) => c.rotation.y), mark = tex(64, 96, (g) => { g.fillStyle = '#1b1220'; g.fillRect(12, 0, 40, 66); g.fillRect(12, 70, 40, 26); g.fillStyle = '#ffd04a'; g.fillRect(20, 8, 24, 50); g.fillRect(20, 78, 24, 12); }); mark.magFilter = T.NearestFilter;
    const bang = (c) => { const s = new T.Sprite(new T.SpriteMaterial({ map: mark, transparent: true, depthTest: false })), y = c.position.y + (c.userData.name === 'chenoa' ? 2.75 : 2.35); s.renderOrder = 40; s.scale.set(0.01, 0.01, 1); s.position.set(c.position.x, y, c.position.z + 0.3); S.scene.add(s); S.anim(1.15, (k) => { const e = k < 0.15 ? 1.35 * k / 0.15 : k < 0.25 ? 1.35 - 3.5 * (k - 0.15) : k > 0.85 ? (1 - k) / 0.15 : 1; s.scale.set(0.3 * e, 0.45 * e, 1); }, () => { S.scene.remove(s); s.material.dispose(); }); };
    let was = false, dog = 0; S.tick((dt, t) => {
      const on = m.visible && !S.opening, out = Math.abs(m.position.x) > (nar ? 2.6 : 4.6); if (on && !was) { S.crew.forEach((c, i) => S.after(i * 0.09, () => { hop(S, c, 0.18, 0.26); bang(c); })); SND.tone(880, 0.12, 0.1, 'square'); SND.tone(1320, 0.16, 0.1, 'square', 0.1); } was = on;
      S.crew.forEach((c, i) => { const to = base[i] + (on && !out ? clamp(Math.atan2(m.position.x - c.position.x, 2.2 + m.position.z - c.position.z), -0.6, 0.6) : 0); c.rotation.y = lerp(c.rotation.y, to, 1 - Math.exp(-5 * dt)); });
      if (!dog && S.li === 1 && S.phase === 'rip' && !S.busy && !S.chasing && !S.opening && S.P.area() < 0.86) { const s = S.scraps.filter((q) => q.rest >= 1 && q.m.geometry.boundingSphere && q.m.geometry.boundingSphere.radius < 0.75).sort((a, b) => a.m.position.distanceTo(S.dog.position) - b.m.position.distanceTo(S.dog.position))[0]; if (s) { dog = 1; steal(s); } }
    });
    const steal = (s) => {
      const d = S.dog, home = d.position.clone(), r0 = d.rotation.y, far = nar ? 3.4 : 6; let k = 0, st = 0, a = d.position.clone(), b = s.m.position.clone().setY(0); S.scraps.splice(S.scraps.indexOf(s), 1); b.x = Math.min(b.x + 0.35, home.x + 0.3); b.z = Math.max(b.z, 1.2);
      const turn = (x) => { d.rotation.y = x > 0 ? 0 : PI; }; turn(b.x - a.x); const tk = S.tick((dt, t) => {
        const L = Math.max(0.2, a.distanceTo(b)); k = Math.min(1, k + dt * (st === 1 ? 3.4 : 2.6) / L); d.position.lerpVectors(a, b, k); d.position.y = Math.abs(Math.sin(t * 15)) * 0.13; if (st === 1) { s.m.position.set(d.position.x + 0.42, d.position.y + 0.5, d.position.z + 0.06); s.m.rotation.z = Math.sin(t * 22) * 0.35; if (Math.random() < 0.3) S.kick(d.position.x, d.position.z, 0.4); }
        if (k < 1) return; k = 0; a = b.clone(); if (st === 0) { st = 1; SND.pop(); s.m.scale.setScalar(0.62); b = V3(far, 0, 1.3); turn(1); S.say('SHAD', 'Hey! The dog stole the paper!', 's_dogpaper', 2); SND.tone(620, 0.09, 0.2, 'square', 0, 380); SND.tone(700, 0.09, 0.2, 'square', 0.16, 400); }
        else if (st === 1) { st = 2; S.scene.remove(s.m); s.m.geometry.dispose(); d.visible = false; k = -2.2; b = home.clone(); a = V3(far, 0, home.z); turn(-1); S.after(1.6, () => { d.visible = true; }); }
        else { S.untick(tk); d.position.copy(home); d.rotation.y = r0; hop(S, d, 0.3, 0.3); }
      });
    };
  },

  /* ----- completely nuts: round and round with every roll in the house, until the present is a mummy and so is she. Then he grabs the loose end and PULLS ----- */
  nuts(S) {
    const P = S.P, { W, H, D } = P, m = S.mom, nar = S.w < S.h, me = this, body = m.userData.body, RX = nar ? 1.5 : 2.2, RZ = 1.8, y0 = P.root.position.y; S.busy = true; S.phase = 'wait'; S.hint(''); S.ui.meter(null); S.catchMe = null; S.yawTo = null; S.yawV = 0; S.ptr = null; S.pitchTo = 0.24; this.stop(S); if (!m.visible || Math.abs(m.position.x) > 3.3) { m.visible = true; m.position.set(nar ? 3 : 5, 0, 0.6); }
    /* everything she can find: her striped paper, duct tape, clear tape, caution tape, the sparkly one */
    const kinds = {}, look = (k) => kinds[k] || (kinds[k] = k === 'paper' ? std({ map: S.papers[0].map2, roughness: 0.38, side: T.DoubleSide }) : std({ map: tex(256, 64, TAPES[k].draw), roughness: 0.46, metalness: 0, color: k === 'duct' ? '#e4e9f2' : '#ffffff', transparent: k === 'clear', side: T.DoubleSide }));
    /* one loop round the box. ax: the way round it goes, c: where it sits, s1 and s2: how crooked, w: how wide. The strip hugs the sides and turns at the corners */
    const loop = (kind, ax, c, s1, s2, w, off) => {
      const [A, B, cap] = ax === 'y' ? [W / 2, D / 2, H / 2] : ax === 'x' ? [H / 2, D / 2, W / 2] : [W / 2, H / 2, D / 2], a = A + off, b = B + off, pts = [], per = 2 * (a + b) * 2; for (const [x0, z0, x1, z1] of [[a, b, -a, b], [-a, b, -a, -b], [-a, -b, a, -b], [a, -b, a, b]]) for (let i = 0; i < 9; i++) { const k = i / 9; pts.push([lerp(x0, x1, k), lerp(z0, z1, k)]); } pts.push(pts[0].slice());
      const n = pts.length, pos = [], uv = [], idx = []; let l = 0; pts.forEach(([u, v], i) => { if (i) l += Math.hypot(u - pts[i - 1][0], v - pts[i - 1][1]); const y = clamp(c + s1 * u + s2 * v, -cap - off + w / 2, cap + off - w / 2); for (const e of [-1, 1]) { const q = y + e * w / 2; pos.push(...(ax === 'y' ? [u, q, v] : ax === 'x' ? [q, u, v] : [u, v, q])); uv.push((ax === 'y' ? -l : l) / (kind === 'paper' ? 1.5 : 1.45), kind === 'paper' ? (e + 1) * w / 3 : (e + 1) / 2); } if (i) { const j = i * 2; idx.push(j - 2, j - 1, j, j, j - 1, j + 1); } });
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); g.setDrawRange(0, 0); const o = new T.Mesh(g, look(kind)); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; o.userData = { n: idx.length, len: per / 2, w, kind }; P.box.add(o); return o;
    };
    const plan = [['paper', 'y', -0.32, 0, 0.02, 1.02], ['paper', 'y', 0.4, 0.05, 0, 0.98], ['paper', 'x', 0, 0.03, 0, 1.3], ['duct', 'y', 0, 0.32, 0.1, 0.34], ['danger', 'z', 0.1, 0.18, 0, 0.36], ['duct', 'x', -0.35, 0.25, 0.1, 0.34], ['candy', 'y', -0.3, -0.2, 0.2, 0.3], ['duct', 'y', 0.34, -0.3, 0, 0.36], ['clear', 'x', 0.3, -0.35, 0.2, 0.3], ['danger', 'y', -0.05, 0.12, -0.3, 0.36], ['duct', 'z', -0.3, -0.3, 0.1, 0.36], ['candy', 'x', 0.05, 0.4, 0, 0.3], ['duct', 'y', 0.06, -0.12, 0.26, 0.4], ['duct', 'x', 0.12, -0.12, -0.2, 0.36]];
    const bands = plan.map((p, i) => loop(p[0], p[1], p[2], p[3], p[4], p[5], 0.028 + i * 0.007)), rings = [];
    /* the ones she gets round herself */
    for (const [y, h, k, r] of [[4.6, 1.9, 'duct', 0.05], [7.1, 1.7, 'danger', -0.08], [9.2, 1.8, 'duct', 0.1]]) { const b = box(17.4, h, 5.4, look(k)); b.position.set(0, y, 0); b.rotation.z = r; b.visible = false; body.add(b); rings.push(b); }
    /* ----- 1. she has an idea. It is not a good idea ----- */
    const face = (to) => { const f = S.tick((dt) => { if (me.face(m, to, dt, 12) < 0.05) S.untick(f); }); };
    this.walk(S, (m.position.x < 0 ? -1 : 1) * (nar ? 1.4 : 2.2), 1.1, 3.4, () => { face(0); S.carry('tape'); hop(S, m, 0.7, 0.4); SND.boing(); });
    S.after(0.5, () => { S.say('MOM', 'WAIT! I found MORE TAPE! I found ALL the tape!', 'm_moretape', 3); S.hint('Uh oh. She found MORE TAPE.'); }); S.after(1.4, () => S.crew.forEach((c, i) => S.after(i * 0.07, () => hop(S, c, 0.25, 0.3))));
    S.after(2.6, () => go());
    /* ----- 2. the tornado ----- */
    const go = () => {
      S.hint('She is going NUTS!'); SND.hush(true); let a = Math.atan2(m.position.z / RZ, m.position.x / RX), t = 0, on = 0, wd = 0; const LEN = 4.3; for (const s of [0, 0.35, 0.7]) SND.tone(500 + s * 900, 0.4, 0.12, 'square', s, 900 + s * 900); S.after(1.5, () => S.say('DAD', 'Everybody stay calm!', 'd_calm', 1.8));
      const tk = S.tick((dt) => {
        t += dt; const k = Math.min(1, t / LEN), sp = 3 + 9 * Math.sin(Math.min(1, k * 1.25) * PI * 0.5) * (k > 0.88 ? 0.5 : 1); a += sp * dt; S.yaw -= sp * dt * 0.7; S.yawTo = null; m.position.set(RX * Math.cos(a), 0.12 + 0.12 * Math.abs(Math.sin(t * 21)), RZ * Math.sin(a)); m.rotation.y = PI / 2 - Math.atan2(RZ * Math.cos(a), -RX * Math.sin(a)); m.rotation.z = -0.16; m.userData.walk = 1; m.userData.gait = 44; S.kick(m.position.x, m.position.z, 0.9); SND.tape(0.35 + 0.4 * Math.random()); if (Math.random() < 0.5) S.bits(m.position.clone().setY(rnd(0.5, 1.6)), ['#cfd3da', '#fff', '#ffd21e', '#1d7a4a', '#ff5f8f'], 2, 1.5); if (!calm) S.shake = Math.max(S.shake, 0.05);
        const q = k * (bands.length + 0.2); bands.forEach((b, i) => { b.geometry.setDrawRange(0, Math.floor(clamp((q - i) * 1.1, 0, 1) * b.userData.n / 6) * 6); }); if (Math.floor(q) > on) { on = Math.floor(q); P.bump(2); SND.thud(0.8); SND.buzz(20); }
        if (k > 0.72 && wd < 1) { wd = 1; rings[0].visible = true; } if (k > 0.82 && wd < 2) { wd = 2; rings[1].visible = true; } if (k >= 1) { S.untick(tk); bands.forEach((b) => b.geometry.setDrawRange(0, b.userData.n)); stuck(); }
      });
    };
    /* ----- 3. she stops, and she is in it too ----- */
    const stuck = () => {
      rings.forEach((r) => { r.visible = true; }); S.carry(null); m.userData.walk = 0; m.rotation.z = 0; const x = nar ? 1.12 : 2.15, z = nar ? 1.3 : 0.7, p0 = m.position.clone(), yaw0 = S.yaw, to = S.near(0.36); SND.hush(false); SND.boing(); S.anim(0.5, (k) => { m.position.lerpVectors(p0, V3(x, 0, z), smooth(k)); m.position.y = Math.sin(k * PI) * 0.5; me.face(m, -0.35, 0.05, 14); S.yaw = lerp(yaw0, to, smooth(k)); }, () => { m.position.y = 0; m.rotation.y = -0.35; SND.thud(1.3); S.kick(x, z, 1.3); });
      S.after(0.55, () => S.say('MOM', 'THERE! Now nobody opens it until I get my... Why can I not move my arms?', 'm_arms', 4.6)); S.after(3, () => { for (let i = 0; i < 3; i++) S.after(i * 0.28, () => { hop(S, m, 0.14, 0.22); SND.tape(0.2); }); }); S.after(0.8, unwind);
    };
    /* ----- 4. one loose end, and everything on the other end of it ----- */
    const unwind = () => {
      const N = bands.length, nx = 22, g = new T.PlaneGeometry(1, 1, nx, 1), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * 1.6); const end = new T.Mesh(g, look('duct')); end.castShadow = true; end.frustumCulled = false; S.scene.add(end); const roll = new T.Group(); roll.add(cyl(0.2, 0.2, 0.3, std({ color: '#aab0ba', metalness: 0.4, roughness: 0.35 })), cyl(0.11, 0.11, 0.31, '#8a6034')); roll.children.forEach((c) => { c.rotation.x = PI / 2; }); S.scene.add(roll);
      const rest = V3(nar ? -0.95 : -1.75, 0.42, nar ? 1.75 : 1.9), tg = rest.clone(), hand = rest.clone(), pl = new T.Plane(V3(0, 0, 1), -1.7); let k = 0, w = 0, off = 0, idle = 0, held = false, over = false, last = null, told = 0;
      /* a loop lets go: it straightens into a long curl and flies */
      const pop = (o) => { const L = Math.min(3, o.userData.len * 0.42), W2 = o.userData.w * (o.userData.kind === 'paper' ? 0.8 : 1), c = new T.PlaneGeometry(W2, L, 1, 26), q = c.attributes.position, k1 = rnd(3, 7), k3 = rnd(9); let yy = -L * 0.35, zz = 0; for (let i = 0; i <= 26; i++) { const b = Math.sin(i / 26 * k1 + k3) * 1.15; if (i) { yy += Math.cos(b) * L / 26; zz += Math.sin(b) * L / 26; } for (const j of [0, 1]) q.setXYZ((26 - i) * 2 + j, (j - 0.5) * W2, yy, zz); } c.computeVertexNormals(); const f = new T.Mesh(c, o.material); f.castShadow = true; const s = rnd() < 0.5 ? -1 : 1; f.position.set(s * W * 0.5, y0 + rnd(-0.3, 0.5), rnd(0.2, 1)); f.rotation.set(rnd(3), rnd(3), rnd(3)); S.scene.add(f); S.fly(f, V3(s * rnd(2.2, 4.4), rnd(2.4, 4.6), rnd(-0.6, 2.4))); P.box.remove(o); o.geometry.dispose(); S.bits(f.position, o.userData.kind === 'paper' ? S.papers[0].bits : ['#cfd3da', '#fff', '#ffd21e'], 7, 1.6); SND.tapeOff(); if (o.userData.kind === 'paper') { SND.rip(9); SND.ripEnd(); } P.bump(1.6); SND.buzz(22); S.kick(0, 0, 1.6); };
      S.phase = 'gate'; S.ui.meter('pull', 0, 1); S.after(1.4, () => { if (!over && !told) S.hint('There is a loose end! GRAB it and PULL!'); });
      S.g = {
        hint: '', down(ray) { const q = ray.intersectPlane(pl, V3(0, 0, 0)); held = true; last = q && [q.x, q.y]; idle = 0; if (q) tg.set(clamp(q.x, -3, 3), clamp(q.y, 0.25, 3), 1.9); SND.tape(0.2); return true; }, up() { held = false; last = null; },
        move(ray, dx, dy) { const q = ray.intersectPlane(pl, V3(0, 0, 0)), d = Math.hypot(dx, dy) / Math.min(S.w, S.h); if (q) tg.set(clamp(q.x, -3, 3), clamp(q.y, 0.25, 3), 1.9); if (d > 1.5) return; w = Math.min(13, w + d * 8.5); idle = 0; SND.tape(Math.min(1, d * 14)); if (d > 0.004) SND.buzz(7, 0.07); if (!told && k > 0.02) { told = 1; S.hint('It is ALL coming off! Keep pulling!'); } },
        update(dt, t) {
          idle += dt; if (idle > 7) w = Math.max(w, 2.4); w *= Math.exp(-(held ? 0.75 : 1.25) * dt); if (over) return; k = Math.min(1, k + w * dt / 60); S.yaw += w * dt; S.yawTo = null; S.ui.meter('pull', k, 1); if (!held) tg.lerp(rest, 1 - Math.exp(-3 * dt));
          /* Mom goes round as well. She is on the same tape */
          m.rotation.y += w * dt * 1.25; m.position.y = Math.abs(Math.sin(t * 9)) * 0.02 * w; m.rotation.z = Math.sin(t * 13) * 0.012 * w; if (!calm && w > 5) S.shake = Math.max(S.shake, 0.004 * w);
          while (off < N && k > (off + 0.8) / (N + 0.6)) { pop(bands[N - 1 - off]); off++; if (off === 4) { rings[2].visible = false; S.after(Math.max(0, (S.hushT || 0) - S.t), () => { if (!over) S.say('MOM', 'Whoa, whoa, WHOA!', 'm_whoa', 1.8); }); /* after the joke, never over it */ } if (off === 7) { rings[1].visible = false; S.hint('She is on the other end! PULL!'); } if (off === 10) S.hint('Faster! It is nearly all off!'); } if (off >= N) win();
        },
        auto() { const [x, y] = S.screen(hand), q = Math.min(S.w, S.h) * 0.42; const s = x > S.w / 2 ? -1 : 1; return { pts: [[x, y], [x + s * q, y - 24], [x + s * q * 0.2, y + 14], [x + s * q, y + 6]], t: 0.75, wait: 0.06 }; }
      };
      const line = S.tick((dt, t) => {
        hand.lerp(tg, 1 - Math.exp(-22 * dt)); const A = V3(Math.sign(hand.x || -1) * W * 0.46, y0 + Math.sin(t * 3) * 0.05 + 0.1, D / 2 + 0.1), B = hand, tight = clamp(w / 6 + (held ? 0.35 : 0), 0, 1), p = g.attributes.position; for (let i = 0; i <= nx; i++) { const u = i / nx, sag = Math.sin(u * PI) * 0.34 * (1 - tight), wv = Math.sin(u * 9 - t * 16) * 0.05 * (0.3 + tight) * Math.sin(u * PI), tw = Math.sin(u * 5 + t * 2) * 0.5 * (1 - tight); for (const j of [0, 1]) p.setXYZ(j * (nx + 1) + i, lerp(A.x, B.x, u), lerp(A.y, B.y, u) - sag + wv + (0.5 - j) * 0.3 * Math.cos(tw), lerp(A.z, B.z, u) + (0.5 - j) * 0.3 * Math.sin(tw)); } p.needsUpdate = true; g.computeVertexNormals(); roll.position.copy(B); roll.rotation.z -= (0.6 + w) * dt; const s = 1 + (held ? 0 : 0.14 * Math.max(0, Math.sin(t * 5))); roll.scale.setScalar(s);
      });
      const win = () => {
        over = true; S.g = null; S.phase = 'wait'; S.untick(line); S.ui.meter(null); S.hint('You unwound the WHOLE THING! And Mom!'); roll.removeFromParent(); end.updateWorldMatrix(true, false); S.fly(end, V3(-1.6, 3.6, 1.6)); rings.forEach((r) => r.removeFromParent()); SND.boom(); SND.ripEnd(); SND.fanfare(); SND.buzz(120); if (!calm) S.shake = 0.3; S.bits(V3(0, y0, 1), ['#cfd3da', '#fff', '#ffd21e', '#ff5f8f'], 40, 2.4); S.crew.forEach((c, i) => S.after(i * 0.08, () => hop(S, c, 0.6, 0.4)));
        /* she keeps going for a bit */
        const p = m.position.clone(), r = m.rotation.y, x1 = nar ? 1.75 : 3.1; S.anim(1.5, (q) => { const e = 1 - Math.pow(1 - q, 2); m.position.set(lerp(p.x, x1, e), Math.sin(Math.min(1, q * 2) * PI) * 0.5, lerp(p.z, 0.2, e)); m.rotation.y = r + e * TAU * 3; m.rotation.z = Math.sin(q * 20) * 0.16 * (1 - q); if (Math.random() < 0.3) S.kick(m.position.x, m.position.z, 0.8); }, () => { m.position.y = 0; m.rotation.y %= TAU; m.rotation.z = 0; SND.thud(1.1); });
        const y = S.yaw; S.anim(1.2, (q) => { S.yaw = y + 5 * (1 - Math.pow(1 - q, 3)) * 0.5; });
        S.after(1.6, () => { S.say('MOM', 'Is it... is everybody else spinning?', 'm_spinning', 2.6); face(0); let s = 0; const wob = S.tick((dt, t) => { s += dt; m.rotation.z = Math.sin(t * 5) * 0.12 * Math.max(0, 1 - s / 2); if (s > 2) { m.rotation.z = 0; S.untick(wob); } }); });
        S.after(2.6, () => { for (const id in kinds) kinds[id].needsUpdate = false; me.next(S); S.after(1.4, () => me.leave(S)); });
      };
    };
  }
}));
