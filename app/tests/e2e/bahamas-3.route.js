/* 12-3 THE SWIMMING PIGS, from Mom's sofa that is a beach to the last beach: a child who asks first, throws a carrot where the pig should go, and jumps over the posts.
   Played by tools/sea-bot.js; also by hand: node tools/sea-run.cjs 12-3 app/tests/e2e/bahamas-3.route.js */
window.pigHands = (R) => {   /* what his hands can do here; the way to the secrets uses the same */
  const T = 16, H = {}, toy = (n) => R.S().toys['exuma-' + n], X = () => R.P().x + 5, pig = (i) => { const p = toy('pigs').pigs[i]; return { x: p[1] * T, y: p[2], deep: p[3], slot: p[4] }; };
  H.toy = toy; H.pig = pig; H.X = X;
  H.face = (d) => { R.frame({ right: d > 0, left: d < 0 }); R.frame(); };
  H.toss = (d, up) => { H.face(d); R.frame({ kick: true, up: up > 0, down: up < 0 }); R.wait(16); };
  /* stand on pig i, throw ahead, jump over the posts, until he is at col */
  H.board = (i) => { R.say('board ' + i); for (let t = 0; t < 900; t++) { const p = pig(i), d = p.x - X(); if (R.P().onGround && Math.abs(d) < 14 && R.P().y + 16 < p.y - 14) { R.wait(6); return; } R.frame({ right: d > 5, left: d < -5, jump: t % 70 > 30 && t % 70 < 54 && Math.abs(d) < 60 }); } R.fail('board: no pig'); };
  H.ferry = (i, col, o) => {
    o = o || {}; R.say('ferry ' + i + ' to ' + col); let jump = 0, cd = 0, wet = 0, last = 0; for (let t = 0; t < (o.max || 5200); t++) {
      const p = pig(i), d = p.x - X(), v = p.x - last, on = R.P().onGround, q = toy('pigs').posts.find((c) => c * T + 8 > X() - 12), near = q == null ? 999 : q * T + 8 - X(); last = p.x;
      if (X() >= col * T && on) { R.free(); return wet; } if (R.S().in) { if (++wet > 1500) R.fail('ferry: too long in the water'); R.frame({ left: d < -16, right: d > 16, up: true, jump: Math.abs(d) < 40 && t % 60 > 34 }); jump = 0; continue; }
      if (cd > 0) cd--; if (jump > 0) jump--; if (on && !jump && v > 0.6 && near < 40 + v * 6 && near > -4) jump = 26;
      if (on && !cd && !jump && !toy('pigs').car && Math.abs(d) < 15) { R.frame({ right: true }); R.frame({ kick: true, down: !!o.drop }); cd = 40; continue; }
      R.frame({ jump: jump > 0, right: on ? d > 9 && !jump : d > 2, left: on ? d < -12 && !jump : d < -6 });
    } R.fail('ferry: not there');
  };
  /* no carrots, and a pig after a gull: stay on top, jump over the posts, there and back, until he is at col (or until ok says so) */
  const AIR = [[20, 32], [9, 27], [5, 20], [3, 16]];   /* JUMP held so long: so many frames in the air */
  H.chase = (list, col, ok) => {
    R.say('chase to ' + col); let jump = 0, was = {}, wet = 0; for (let t = 0; t < 5200; t++) {
      const P = R.P(), at = list.map((i) => Object.assign({ i }, pig(i))).sort((a, b) => Math.abs(a.x - X()) - Math.abs(b.x - X())), p = at[0], v = p.x - (was[p.i] == null ? p.x : was[p.i]), on = P.onGround, d = p.x - X(), f = v < 0 ? -1 : 1; at.forEach((q) => { was[q.i] = q.x; });
      if ((ok ? ok() : X() >= col * T) && on) { R.free(); return wet; } if (R.S().in) { if (++wet > 2600) R.fail('chase: too long in the water'); R.frame({ left: d < -16, right: d > 16, up: true, jump: Math.abs(d) < 40 && t % 60 > 34 }); jump = 0; continue; }
      const w = Math.abs(v), next = toy('pigs').posts.map((c) => (c * T + 8 - X()) * f).filter((n) => n > -12).sort((a, b) => a - b), near = next[0] == null ? 999 : next[0]; if (jump > 0) jump--;
      if (on && !jump && w > 0.6 && near < 18 + w * 6) jump = AIR.map((a) => [a[0], w * a[1]]).find((a) => a[1] > near + 24 && !next.slice(1).some((n) => n > a[1] - 14 && n < a[1] + 16 + w * 6)) || AIR[0], jump = jump[0];   /* a long jump or a short one: he does not want to come down right in front of the next post */
      R.frame({ jump: jump > 0, right: on ? d > 9 && !jump : d > 2, left: on ? d < -12 && !jump : d < -6 });
    } R.fail('chase: not there');
  };
  /* into the bathtub, a carrot, and a bigger pig */
  H.big = (col, to) => { R.say('a bigger pig'); const o = () => toy('tank'); R.jump(1, { hold: 26 }); for (let t = 0; t < 700 && !(R.P().onGround && Math.abs(col * T + 8 - X()) < 20 && R.P().y < 95 && !R.S().in); t++) { const d = col * T + 8 - X(); R.frame({ right: d > 8, left: d < -8, jump: t % 60 > 30 && t % 60 < 54 }); } R.wait(20); for (let k = 0; k < 4 && !o().big; k++) { H.toss(1, -1); R.wait(90); } R.until(() => o().big === 'set', 900); R.wait(20); for (let t = 0; t < 400 && !(X() > to * T && R.P().onGround && R.P().y < 0); t++) R.frame({ right: X() < (to + 0.6) * T, jump: t % 60 > 30 && t % 60 < 40 }); if (X() < to * T) R.fail('not on the cliff'); R.free(); };
  /* from the back of pig i up to the ledge at col */
  H.wall = (i, col, d) => { R.say('wall ' + col); for (let t = 0; t < 900; t++) { const p = pig(i), e = p.x - X(), P = R.P(), at = Math.abs(p.x - col * T - (d > 0 ? 0 : 16)); if (P.onGround && P.y + 16 < p.y - 40) { R.free(); return; } const go = P.onGround && at < 56 && !R.S().in; R.frame({ jump: go || !P.onGround, right: d > 0 && (go || !P.onGround) || (!go && e > 6), left: d < 0 && (go || !P.onGround) || (!go && P.onGround && e < -8) }); } R.fail('wall: no way up'); };
  /* carrots into the pool and out again, until the tank is full */
  H.shower = (n, col) => { const full = () => toy('tank').have[n] >= 4; R.say('shower'); R.wait(260); for (let k = 0; k < 6 && !full(); k++) { H.toss(-1); R.wait(190); H.toss(1, -1); for (let t = 0; t < 300 && !full(); t++) R.wait(1); } if (!full()) R.fail('the tank is not full'); R.wait(80); void col; };
  /* over the wall, into the bathtub, up on the cliff */
  H.tub = (col, to) => { R.say('tub'); R.jump(1, { hold: 26 }); for (let t = 0; t < 700 && R.P().y > 60; t++) { const d = col * T + 8 - X(); R.frame({ right: d > 8, left: d < -8, jump: t % 60 > 30 && t % 60 < 54 }); } for (let t = 0; t < 700; t++) { if (X() > to * T && R.P().onGround) { R.free(); return; } R.frame({ right: R.P().onGround && t % 70 > 40 || R.P().y < 10, jump: t % 70 > 44 }); } R.fail('tub: not up'); };
  /* a carrot through the bars: Button goes after it, and the gate opens */
  H.gate = (n, col) => { R.walk(col); R.say('gate ' + n); for (let k = 0; k < 6 && !toy('gates').on[n]; k++) { H.toss(1); R.wait(200); } if (!toy('gates').on[n]) R.fail('the gate is shut'); R.wait(40); };
  /* three carrots, three pigs; Button walks over them, and so does he */
  H.bridge = () => { R.say('bridge'); for (let k = 0; k < 8 && toy('pigs').bridge < 3; k++) { H.toss(1, k % 3 === 0 ? -1 : 0); R.wait(110); } if (toy('pigs').bridge < 3) R.fail('no bridge'); };
  H.aboard = () => { R.say('aboard'); for (let t = 0; t < 900; t++) { const b = toy('boat'), d = b.x * T - 6 - X(); if (b.on) { R.free(); return; } R.frame({ right: d > 6, left: d < -6, jump: t % 60 > 30 && t % 60 < 54 }); } R.fail('aboard: no boat'); };
  return H;
};
window.seaRoute = (R, K) => {
  const H = window.pigHands(R), toy = H.toy, hp = K.petWorld().P.hp; R.walk(13); R.wait(560); R.walk(21); H.toss(1); R.wait(120);                      /* good morning; the carrots */
  R.walk(24); R.hold({ right: 1 }, 20); R.swim(33, 8.6, { near: 14 }); H.board(0); H.toss(1); H.wall(0, 37, 1);                      /* Biscuit is the step */
  R.walk(53); R.wait(300); H.board(1); H.ferry(1, 118);                                         /* the tide cut */
  R.walk(127); R.wait(200); R.walk(143, { wet: 1 }); H.shower(0, 143);                                                            /* wet pigs, and the bathtub goes up */
  H.tub(149, 155); R.walk(172); R.wait(60); R.walk(178); R.wait(300);
  R.walk(199); R.wait(120); H.gate(0, 201.5, 5);                                                                                   /* Button and her gates */
  R.walk(214); H.bridge(); R.walk(228, { hop: [] }); R.wait(60); H.gate(1, 229.5, 5);
  R.walk(243); R.wait(90); H.board(9); H.chase([9], 270, () => toy('thief').st === 'lamp' && H.X() > 268.6 * 16); H.wall(9, 272, 1);                    /* the gull borrows the bag, and Dumpling runs after it */
  R.walk(273); R.until(() => toy('thief').leg === 1, 300); R.wait(30); H.board(10); H.chase([10, 9], 300.7); R.walk(305, { wet: 1 }); R.until(() => toy('pigs').bag, 700); R.wait(120);   /* round the old pier, there and back; and he gives it back */
  R.walk(308.2, { wet: 1 }); R.wait(200); H.big(314, 319.9); R.wait(60); H.gate(2, 320, 5); R.walk(330); R.walk(336.6); R.wait(120);
  for (let k = 0; k < 9 && toy('boat').st === 'stuck'; k++) { R.walk(toy('boat').x - 4.6, { wet: 1 }); H.toss(1); R.wait(56); } R.wait(60); H.aboard(); R.until(() => toy('boat').st === 'moor', 2600); R.wait(30);   /* nine pigs, one rope, and they fly */
  const s = { throws: toy('pigs').throws, met: toy('pigs').met, tank: toy('tank').full, up: toy('tank').rides, gull: [toy('thief').n, toy('thief').bag], gates: toy('gates').on, boat: toy('boat').st, lost: Math.max(0, hp - K.petWorld().P.hp) }; R.hold({ right: 1, jump: 1 }, 30); R.walk(434, { wet: 1 }); R.wait(420); R.walk(441, { wet: 1 }); return s;
};
