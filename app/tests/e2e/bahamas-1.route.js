/* 12-1 GOOD MORNING, NASSAU, from the flag he starts at to the arch on the beach: the way a child goes who looks for everything Zoe has lost.
   Played by tools/sea-bot.js; also by hand: node tools/sea-run.cjs 12-1 app/tests/e2e/bahamas-1.route.js */
window.seaRoute = (R) => {
  R.walk(46); R.hold({ right: 1 }, 40);                                                         /* down the steps, into the sea */
  R.swim(62, 4); R.swim(69, 1); R.walk(80, { wet: 1 });                                         /* the goggles; the sandbank */
  R.hold({ right: 1 }, 60); R.swim(98, 5); R.swim(121, 5); R.swim(122, 2); R.leap(1);           /* under the mail boat, up, onto the first deck */
  R.walk(133, { hop: [127] }); R.walk(140, { hop: [134] }); R.walk(147, { hop: [141] }); R.walk(155, { hop: [148] }); R.walk(164, { hop: [156] });
  R.wait(900); R.walk(177); R.hold({ right: 1 }, 70);                                           /* Sabumnim's call: he stands and listens */
  R.swim(192, 13); R.air(190);                                                                  /* the lunch box, and up for air */
  R.swim(205, 11); R.swim(213, 12); R.swim(222, 9); R.swim(226, 5); R.swim(232, 4); R.air(237); /* under the wharf, through the arches, the pocket of air */
  R.swim(244, 9); R.swim(248, 9); R.swim(254, 12); R.swim(262, 8); R.air(265); R.leap(1);       /* the lantern; the small quay */
  R.walk(275); R.hold({ right: 1 }, 50); R.swim(283, 3); R.kick(1, 0);                          /* the three bells */
  R.swim(287, 9); R.swim(294, 10); R.swim(295, 10); R.kick(1, 0); R.swim(302, 9); R.air(303); R.swim(307, 3); R.kick(1, 0);
  R.until(() => R.S().toys['nassau-bells'].open, 400); R.swim(312, 6); R.swim(320, 6); R.swim(352, 5);   /* through the gate, along with the turtle */
  R.hold({ right: 1 }, 200); R.walk(388, { wet: 1 }); R.wait(60);
  const t = R.S().toys; return { finds: t['nassau-finds'].n, bells: t['nassau-bells'].n, turtle: t['nassau-turtle'].st };
};
