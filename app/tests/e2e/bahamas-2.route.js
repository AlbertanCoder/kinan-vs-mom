/* 12-2 THE CORAL GARDEN, from Dr. Nia's hut to the last beach: a child who likes the fish, waits for the slow ones and touches a coral now and then.
   Played by tools/sea-bot.js; also by hand: node tools/sea-run.cjs 12-2 app/tests/e2e/bahamas-2.route.js */
window.seaRoute = (R) => {
  const toy = (n) => R.S().toys['andros-' + n], fish = () => toy('school').n;
  R.walk(12); R.wait(420); R.walk(31, { wet: 1 }); R.wait(200); R.hold({ right: 1 }, 60);       /* good morning; Mom sits down, and sinks */
  R.swim(49, 1); R.swim(55, 5); R.wait(90); R.swim(60, 4); R.swim(65, 2.6); R.wait(30); R.swim(74, 3); R.swim(79, 5); R.swim(83, 4); R.wait(50); R.air(89);   /* one; five; ten */
  R.swim(100, 3); R.swim(108, 4.4); R.swim(114, 3.2); R.swim(120, 5); R.swim(126, 3); R.swim(131, 4.8); R.swim(138, 3); R.swim(144, 5); R.swim(150, 2.8); R.swim(156, 5.2); R.swim(163, 2);   /* the quick stream: over, under */
  R.air(168); R.swim(174, 6); R.wait(60); R.swim(180, 5); R.until(() => fish() >= 20, 1500);
  R.swim(182, 7); R.kick(1, 0); R.until(() => toy('harold').st === 'go', 300); R.wait(120);     /* a big fish, bigger than Harold */
  R.swim(195, 7.6); R.swim(203, 7); R.swim(210, 4); R.wait(30); R.swim(216, 7); R.until(() => toy('grotto').doors[0], 200); R.wait(40);
  R.swim(224, 7.6); R.swim(225.5, 2); R.swim(230, 0.6); R.air(230); R.swim(234, 0); R.swim(240, 2); R.swim(239.6, 9); R.until(() => toy('grotto').doors[1], 200); R.wait(40);
  R.swim(247, 9); R.swim(250, 4); R.air(250); R.swim(251, 4); R.swim(256, 9.4); R.swim(260, 7.5); R.swim(260.5, 3.4); R.swim(264, 3.4); R.until(() => toy('grotto').doors[2], 200); R.wait(40);   /* three night flowers */
  R.swim(272, 3); R.swim(276, 1.4); R.swim(283, 1); R.until(() => fish() >= 30, 1500); R.air(283);
  R.swim(285, 0); R.kick(1, 0); R.swim(292, 0); R.swim(299, 0); R.swim(300, 2.4); R.wait(50); R.until(() => R.S().cd === 0, 100); R.swim(301, -0.6); R.kick(1, 0); R.swim(313, 0);   /* an arrow against the tide */
  const garden = () => toy('paint'), late = () => garden().rings.filter((e) => !e).length, wild = () => { if (toy('tooth').some((e) => e === 'count' || e === 'dash')) R.kick(R.P().vx < 0 ? -1 : 1, 0); };
  R.swim(320, 4); R.swim(326.4, 3.1); R.swim(331, 3.4); R.swim(337, 5); R.swim(342, 4); R.swim(346.5, 4.6); R.swim(349.5, 3.4); R.swim(353, 2.8); R.swim(358, 5); R.swim(364, 3); R.air(367);        /* the long garden sleeps: pink from the first coral, and on with it from one to the next */
  R.swim(371, 4); wild(); R.swim(369.5, 3); R.swim(371.5, 1); R.swim(374, 0); R.swim(374, -4);
  R.swim(384, -4.6); R.swim(390.5, -4.2); R.swim(403, -4.6); R.swim(412, -4.6); R.swim(420, -4.4); R.swim(429, -1.6); R.until(() => late() === 2, 300); R.wait(90);              /* gold, in the sun: one petal wheel opens */
  const back = () => { R.air(427); R.swim(427.5, 4); R.swim(428, 10.6); R.swim(424, 10.6); R.swim(420, 11.4); R.swim(414, 9.8); R.swim(407, 10); R.swim(403, 11); R.swim(398, 11.5); R.swim(392, 11); R.swim(389, 11.5); R.swim(383, 9.6); R.swim(376, 8.6); R.air(374); wild(); };
  back(); R.swim(384, -5.4); R.swim(391, -5.4); R.swim(403, -5); R.swim(420, -4.4); R.swim(429, -1.6); R.until(() => late() === 1, 300); R.wait(60);                              /* blue, from the deep stream, and high over the gold one */
  back(); R.swim(373, 3.6); R.swim(382.5, 5.3); R.swim(385.5, 3.6); R.swim(390, 4.6); wild(); R.swim(395.5, 3.2); R.swim(401.5, 5); R.swim(407, 3.6); R.swim(412, 3.4); R.swim(417, 5); R.swim(422, 3.4); R.swim(429, 3); R.until(() => late() === 0, 300);   /* pink, out of the fast one: good morning, Grandmother */
  R.wait(230); R.swim(439, 3); R.swim(443, 3);
  R.hold({ right: 1 }, 340); R.wait(60); R.swim(494, 1); R.wait(120); R.air(503); R.hold({ right: 1 }, 200);                                               /* the silver ball; Harold sits */
  R.walk(520); R.wait(500); R.walk(532);
  return { best: toy('school').best, harold: toy('harold').st, doors: toy('grotto').doors, ball: toy('ball').st, flinches: toy('coral').flinches, tooth: toy('tooth'), garden: garden() };
};
