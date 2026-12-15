function drawRooftops(p, changed) {
  const { ctx, path, rect, gradient, cloud, line, dot, star, place, glint } = p;
  const random = seededInk(927);
  rect(0, 0, 640, 600, 0, gradient(0, 442, '#191749', '#343583', '#6a57b9', '#ef87a0', '#ffc87f'));
  path('M-100 400 Q242 -35 575 -65 Q166 48 30 380', '#afa8ff20');
  for (let i = 0; i < 250; i++) {
    dot(random() * 650, random() * 315, random() * 1.8, i % 2 ? '#f5bcf2' : '#f6efdb');
  }
  for (const [x, y, r] of [[47, 43, 9], [42, 181, 7], [202, 44, 8], [320, 129, 10], [574, 191, 6], [257, 70, 5], [151, 190, 9], [600, 68, 11], [280, 178, 5]]) {
    glint(x, y, r, '#ffef99');
  }
  const halo = ctx.createRadialGradient(113, 99, 24, 113, 99, 116);
  halo.addColorStop(0, '#ffdd7966');
  halo.addColorStop(1, '#ffc58f00');
  dot(113, 99, 116, halo);
  path('M138 40 C49 10 5 154 116 162 Q165 161 178 107 C119 143 72 64 138 40Z', '#ffbc48');
  path('M138 40 C65 20 9 140 116 156 Q152 156 178 107 C118 151 52 75 138 40Z', '#fff3a0');
  if (changed('moon')) glint(146, 81, 14);
  else star(146, 81, 15, '#ffdc6b', null, 0.21);
  dot(73, 110, 7, '#ffda73');
  dot(83, 124, 4, '#ffda73');
  line('M230 125 L302 83 M244 129 L273 110', '#8e88cf', 3);
  star(230, 125, 14, changed('comet') ? '#ff8b97' : '#fffca5', null, -0.3);
  cloud(46, 247, 0.95, '#9881d4');
  cloud(533, 231, 1.2, '#8376c8');
  cloud(316, 273, 1.2, '#b08ccd');
  cloud(131, 279, 0.65, '#d293bd');

  // 天空邮船。
  place(452, 95, 1, -0.13, () => {
    path('M66 -18 L108 -55 L133 -48 L118 -7 L137 26 L102 34 L64 13Z', '#ee5844', ink, 4);
    line('M106 -40 L124 -38 M109 23 L127 18', gold, 6);
    line('M-60 24 L-24 63 M49 24 L22 63 M-17 37 V64', ink, 4);
    path('M-43 53 H41 L32 75 H-30Z', '#9c4a48', ink, 4);
    for (const x of [-23, -8, 7, 22]) {
      dot(x, 63, 6.5, x === -8 && changed('port') ? '#17264b' : '#ffeb86', ink, 2);
    }
    path('M-109 0 C-111 -72 22 -61 91 -14 Q119 -1 91 15 C-4 62 -102 59 -109 0Z', '#f69549', ink, 4);
    path('M-108 0 Q-89 -65 95 -9 Q-16 -84 -98 -27Z', '#ffca67');
    path('M-104 9 Q-64 71 91 13 Q-54 84 -104 9', '#cd4844');
    path('M-71 -43 Q-95 -1 -64 41 L-40 45 Q-66 3 -46 -50Z M36 -35 Q57 -4 42 32 L58 26 Q71 1 54 -30Z', '#f24e43', '#ad3f36', 2.5);
    path('M-108 2 Q-77 -19 104 -2 Q-81 -9 -101 15Z', '#ffdc74');
    line('M-65 -29 Q-38 -45 11 -33', '#ffe887', 4);
    letter(p, -5, -4, 0.72, changed('airmail') ? 0.38 : -0.11);
    dot(100, 1, 8, gold, ink);
  });
  // 暮色中的烟囱和远处屋顶。
  for (let i = 0; i < 21; i++) {
    const x = (i * 71) % 701 - 45;
    const y = 285 + random() * 105 + i * 2;
    place(x, y, 0.78 + random() * 0.46, 0, () => {
      const color = i < 9 ? '#73519b' : i % 2 ? '#443d82' : '#363466';
      rect(0, 0, 79, 212, 0, color);
      rect(52, -38, 9, 40, 0, color);
      path('M-7 0 L21 -31 H56 L85 0Z', '#27285d');
      for (let j = 0; j < 9; j++) {
        rect(9 + j % 3 * 23, 9 + Math.floor(j / 3) * 29, 11, 18, 5, random() < 0.51 ? '#ffb759' : '#242857');
      }
    });
  }
  observatory(p, changed);
  roofDelivery(p, changed, random);
}

function observatory(p, changed) {
  const { path, line, dot, star, place, rect, gradient } = p;
  rect(396, 328, 175, 193, 0, gradient(330, 484, '#82527c', '#d67160'), ink, 5);
  for (const x of [424, 483, 542]) {
    rect(x - 19, 363, 38, 85, 18, '#583665', ink, 4);
    rect(x - 13, 370, 26, 73, 13, '#ffb840');
    rect(x - 10, 371, 20, 45, 10, '#fffba1');
    line(`M${x - 13} 399 h26 M${x} 370 V442`, '#6c3654', 4);
    if (x === 483 && !changed('crossbar')) line('M470 419 h26', '#6c3654', 5);
    rect(x - 22, 440, 44, 9, 3, gold, ink);
  }
  path('M390 329 Q387 241 480 224 C545 228 579 269 576 329Z', '#2f5590', ink, 5);
  path('M397 308 Q409 224 501 232 Q438 238 430 316Z', '#417bbb');
  line('M435 325 Q436 243 483 226 Q522 243 529 326 M483 228 V328', '#202947', 10);
  line('M435 325 Q436 243 483 226 Q522 243 529 326 M483 228 V328', '#dd8d47', 5);
  rect(376, 322, 211, 24, 6, '#bb5748', ink, 5);
  line('M384 330 H579', '#ffbc55', 5);
  star(483, 334, 19, '#ffda54', ink);
  for (const x of [412, 457, 506, 551]) dot(x, 303, 6, '#ffcc56', ink, 2);
  place(490, 269, 1, -0.59, () => {
    rect(-14, -13, 98, 26, 4, '#a35147', ink, 4);
    rect(35, -19, 89, 38, 5, '#eb9442', ink, 4);
    rect(82, -21, 14, 42, 3, changed('scope') ? '#42bcb7' : '#f7be44', ink, 3);
    rect(112, -24, 20, 48, 4, '#ffcd5c', ink, 4);
    p.oval(132, 0, 9, 22, '#56d5e0', ink, 4);
    line('M42 -11 h29 M119 -14 v11', '#ffde78', 5);
    dot(-11, 0, 16, '#ef9341', ink, 4);
    dot(-11, 0, 6, '#a75938', ink, 3);
  });
  p.glint(607, 185, 11);
}

function roofDelivery(p, changed, random) {
  const { rect, gradient, path, line, oval, dot, place, glint } = p;
  path('M-16 440 L640 471 V626 H-16Z', '#1d234a', ink, 6);
  for (let j = 0; j < 5; j++) {
    for (let i = 0; i < 12; i++) {
      const x = i * 70 - (j % 2) * 35 - 20;
      const y = 597 - j * 38 + x / 22;
      place(x, y, 1, .05, () => {
        path('M0 0 H70 V33 Q39 60 0 33Z', ['#444187', '#344584', '#295389'][Math.floor(random() * 3)], '#1a1e42', 4);
        line('M10 28 Q33 42 57 29', '#5a70b8', 3);
      });
    }
  }
  line('M-10 440 L650 472', ink, 20);
  line('M-10 439 L650 471', '#a9628a', 10);
  line('M0 435 L640 466', '#ed998b', 4);
  oval(236, 504, 151, 24, '#172244');
  path('M258 469 Q393 549 366 430 Q354 406 336 422 Q318 438 336 459 Q322 477 238 441Z', '#222944', ink, 4);
  line('M272 448 Q352 483 341 454 Q334 430 354 427', '#576093', 4);
  path('M145 461 Q127 392 199 352 Q297 347 303 469 Q295 506 218 496 Q151 501 145 461Z', '#216592', ink, 5);
  path('M182 376 L209 371 L276 477 L254 486Z', '#cd7142', ink, 4);
  oval(177, 490, 31, 16, '#28334e', ink, 4);
  oval(275, 495, 32, 18, '#28334e', ink, 4);
  path('M161 351 C113 330 100 380 36 311 L48 349 L19 351 Q75 408 177 372Z', '#ec4247', ink, 4);
  line('M43 358 Q97 381 130 364', '#ffa55a', 5);
  postcat(p, 200, 300, 1.17, changed, -0.12);
  path('M250 391 Q277 378 297 354 Q331 336 327 371 Q300 406 272 419Z', '#3c86b0', ink, 4);
  oval(313, 357, 19, 21, '#222b42', ink, 4);
  path('M276 340 L396 283 L341 362 L320 349 L300 370 L303 347Z', '#fff1c1', ink, 4);
  path('M300 370 L308 345 L393 285 L320 349Z', '#e7aa85', ink, 2);
  if (!changed('plane')) p.star(340, 343, 10, '#f14b44', null, .3);
  p.ctx.save();
  p.ctx.setLineDash([6, 9]);
  line('M303 348 Q244 334 304 277 C389 214 335 169 311 210 Q298 229 322 232 Q363 236 413 161', ivory, 2.4);
  p.ctx.restore();
  glint(362, 299, 11);
  glint(276, 241, 7);

  // 提灯、信件与夜里开放的花。
  const light = p.ctx.createRadialGradient(78, 482, 7, 78, 482, 129);
  light.addColorStop(0, '#ffcc4fa0');
  light.addColorStop(1, '#ffb12b00');
  dot(78, 482, 129, light);
  oval(80, 550, 68, 13, '#182344');
  oval(80, 415, 22, 28, null, '#ed9b3c', 6);
  rect(42, 442, 76, 97, 8, gradient(442, 538, '#ffb735', '#ffe976', '#fff7ab'), ink, 5);
  path('M28 444 L66 416 H94 L132 444Z', '#da6747', ink, 4);
  rect(63, 406, 34, 15, 5, '#ffbd45', ink, 4);
  rect(31, 531, 99, 18, 5, '#a24b45', ink, 4);
  line('M43 453 H117 M54 453 V529 M105 453 V530', '#883e47', 4);
  if (changed('lamp')) p.star(80, 492, 17, '#dd6730');
  else path('M80 473 L94 492 L80 511 L66 492Z', '#dd6730');
  line('M38 538 H103', '#ffbc39', 3);
  oval(451, 557, 105, 17, '#1d2143');
  parcel(p, 454, 509, 1.35, 0.1, '#cb3e4e');
  letter(p, 410, 471, 1, -0.15);
  letter(p, 321, 546, 1.32, 0.2, !changed('seal'));
  glint(163, 546, 9);
  for (const [x, y] of [[594, 596], [668, 477], [645, 357], [15, 647]]) {
    dot(x, y, 64, '#171f4a');
    for (let i = 0; i < 14; i++) {
      p.leaf(x, y, 66 + random() * 62, random() * 5 - 2.5, ['#17507a', '#206797', '#202750', '#307e92'][i % 4], '#699bc1');
    }
    for (let i = 0; i < 9; i++) {
      p.flower(x + random() * 104 - 80, y + random() * 102 - 75, 9 + random() * 12, ['#f69ac6', '#e45b99', '#9d71e7'][i % 3]);
    }
  }
  if (!changed('firefly')) glint(552, 449, 13, '#ffed7d');
  p.flower(566, 531, 19, changed('violet') ? '#9d6fe8' : '#ffba6f', '#fff4bd');
}
