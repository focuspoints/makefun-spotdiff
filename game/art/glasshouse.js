function drawGlasshouse(p, changed) {
  const { rect, gradient, dot, oval, path, line, leaf, flower, place } = p;
  const random = seededInk(806);
  rect(0, 0, 640, 600, 0, gradient(0, 420, '#7bddd3', '#fff8ae', '#66c787'));
  dot(416, 115, 64, '#fffaaf');
  p.cloud(251, 144, 0.79, '#ffffdb');
  for (let i = 0; i < 54; i++) {
    const x = random() * 690;
    const y = 245 + random() * 185;
    dot(x, y, random() * 60, i < 33 ? '#b7e77f' : '#89cf69');
  }
  for (const [d, color] of [
    ['M-65 -50 L-65 600 L145 600 L342 -50Z', '#fffed843'],
    ['M460 -50 L115 600 H161 L494 -50Z', '#fffed861'],
  ]) path(d, color);
  const beams = 'M32 395 V234 C32 -102 608 -102 608 234 V395 M110 395 V231 Q110 36 310 -17 Q523 46 523 232 V395 M211 395 V220 Q211 31 310 -17 Q415 55 415 222 V395 M-15 145 Q305 112 657 144 M-20 247 Q323 223 670 247 M310 0 V396';
  line(beams, '#136068', 15);
  line(beams, '#43a697', 9);
  line('M118 131 Q159 128 206 127 M220 126 L295 123 M320 123 L397 124 M419 126 L504 130', '#a8ebc3', 3);

  // 檐下的吊钟。
  line('M298 -6 V42', ink, 11);
  rect(277, 30, 42, 21, 6, '#258e79', ink, 4);
  dot(298, 96, 59, '#085061', ink, 4);
  dot(298, 96, 51, gold, ink);
  dot(298, 96, 45, '#fff3c8', ink, 2);
  for (let n = 0; n < 12; n++) {
    place(298, 96, 1, n * Math.PI / 6, () => line('M0 -39 V-34', ink, n % 3 ? 2 : 5));
  }
  line('M298 96 L315 72', ink, 4);
  line(changed('hour') ? 'M298 96 L280 109' : 'M298 96 L279 86', '#cc4940', 6);
  dot(298, 96, 5, gold, ink, 2);

  // 吊篮与垂下的藤蔓。
  line('M80 -15 L24 143 H169 L83 -12', '#60413e', 5);
  path('M17 133 Q21 200 93 198 Q156 196 173 134Z', '#ca6141', ink, 4);
  path('M45 145 Q49 183 97 195 Q150 180 153 145', '#f59350');
  rect(11, 130, 170, 20, 7, '#faad57', ink, 4);
  line('M47 164 l9 8 l9 -8 l9 8 l9 -8 l9 8 l9 -8 l9 8 l9 -8 l9 8 l9 -8', '#ffe8ac', 4);
  for (let i = 0; i < 14; i++) {
    leaf(20 + i * 10, 136, 47 + random() * 74, (random() - 0.5) * 2.4, ['#197166', '#5abd67', '#2d9455'][i % 3], '#cfe369');
  }
  for (const [x, y] of [[42, 93], [116, 79], [144, 114], [19, 127], [60, 127]]) {
    flower(x, y, 16, '#ff6a62');
    flower(x + 13, y - 10, 9, ivory, '#ffc236');
  }
  flower(84, 105, 22, changed('bloom') ? '#fffddb' : '#ff4762', '#ffa732');
  for (let i = 0; i < 14; i++) {
    leaf(11 + i * 12, 144, 30 + random() * 14, i % 2 ? 2.5 : 3.8, '#2da168', '#a9db74');
  }
  for (const [x, y] of [[24, 158], [151, 156], [26, 192], [142, 194], [37, 223]]) {
    line(`M${x} ${y} q-24 18 2 38`, '#255452', 3);
    leaf(x, y, 31, 2.28, '#186959', '#64b569');
    leaf(x - 10, y + 15, 30, 3.87, '#258257', '#b2dd6d');
  }
  for (let i = 0; i < 16; i++) {
    leaf(448 + i * 14, -20, 64 + random() * 110, 2.96 + random(), ['#1a6956', '#149a68', '#05525a'][i % 3], '#91ce6d');
  }
  for (const [x, y] of [[60, 438], [332, 443], [608, 378], [617, 499]]) {
    for (let i = 0; i < 14; i++) {
      leaf(x, y, 72 + random() * 134, (random() - 0.5) * 3.45, ['#147464', '#278e5e', '#125357', '#5aa747'][i % 4], '#9ec858');
    }
    for (let n = 0; n < 8; n++) {
      flower(x - 58 + random() * 104, y - random() * 124, 9 + random() * 14, n % 2 ? '#ff8b38' : '#ffd44a', '#b95732');
    }
  }
  p.glint(204, 73, 10);
  p.glint(394, 159, 12);
  if (!changed('butterfly')) {
    place(369, 209, 1, 0.35, () => {
      path('M0 0 C-35 -45 -33 0 -11 2 Q-27 21 -10 17 Q0 16 0 0 M0 0 C35 -45 33 0 11 2 Q27 21 10 17 Q0 16 0 0', '#ff8336', ink, 3);
      line('M0 6 V-6 M0 -5 L-5 -15 M0 -5 L5 -15', ink, 3);
      dot(-16, -9, 3.5, ivory);
      dot(16, -9, 3.5, ivory);
    });
  }
  path('M660 315 Q521 382 423 318 Q468 374 636 354', '#965237', ink, 4);
  drawParrot(p, changed);
  botanistDesk(p, changed);
}

function drawParrot(p, changed) {
  const { path, line, dot, oval } = p;
  path('M519 284 Q601 325 619 417 Q576 403 506 314Z', '#c64054', ink, 4);
  path('M540 297 Q573 343 594 386 L569 371Z', '#ffa970');
  line('M484 296 V337 M516 308 V340', '#673c3e', 8);
  path('M478 152 C453 135 464 87 497 78 Q490 101 514 123 C516 104 545 78 564 88 Q543 109 543 138Z', '#ff805b', ink, 4);
  if (!changed('crest')) path('M503 126 Q479 53 547 52 Q523 87 527 130', '#ffdf55', ink, 4);
  path('M456 180 C435 121 515 91 548 138 C575 170 539 185 562 246 C581 309 508 346 461 306 Q415 276 458 222Z', '#f87486', ink, 5);
  path('M456 180 Q452 124 503 127 Q551 127 551 168 C541 133 482 146 504 202 Q519 217 461 233Z', '#ffb587');
  path('M462 224 Q481 236 504 229 Q530 263 481 311 Q420 295 462 224', '#ffb595');
  oval(476, 177, 27, 35, '#fff3cd');
  dot(474, 177, 12, ink);
  dot(470, 172, 4, '#fff');
  path('M454 181 Q404 174 415 227 Q424 215 456 217Z', '#ffc442', ink, 4);
  path('M419 216 Q436 210 456 214 Q441 245 419 216', '#b86242', ink, 3);
  path('M502 250 Q510 196 545 211 Q571 219 579 270 L597 321 L555 302 Q489 293 502 250Z', '#dc455f', ink, 4);
  path('M525 264 Q531 302 585 310 L574 283Z', '#287d9d', ink);
  path('M509 255 Q519 284 534 276 Q550 291 556 279 Q570 291 575 270 L565 247Z', changed('wing') ? '#ffdb52' : '#72dcce', ink, 3);
  path('M502 250 Q505 207 536 212 Q557 211 570 247 Q568 265 551 257 Q542 271 529 256 Q509 269 502 250', '#ff8583', ink, 3);
  line('M518 228 q8 10 14 0 M535 241 q8 10 14 0', '#ce4d56', 3);
  for (const x of [477, 488, 510, 521]) {
    line(`M${x} 345 q-1 -16 8 -13`, ink, 11);
    line(`M${x} 345 q-1 -16 8 -13`, '#f09a42', 6);
  }
}

function botanistDesk(p, changed) {
  const { path, line, rect, dot, oval, place } = p;
  path('M110 439 Q108 312 202 298 Q294 304 307 448', '#197783', ink, 5);
  path('M133 332 L157 321 L245 430 H201Z', '#d58a45', ink, 4);
  postcat(p, 200, 264, 1.24, changed, 0.067);
  letter(p, 214, 397, 1.71, -0.15, !changed('wax'));
  for (const [x, angle] of [[152, -0.65], [266, 0.34]]) {
    oval(x, 401, 27, 32, '#242f49', ink, 4, angle);
    line(`M${x - 6} 382 v9 M${x + 4} 381 v10`, '#58647c', 4);
  }
  rect(-5, 429, 650, 182, 0, p.gradient(429, 580, '#ffcb79', '#dc8048'), ink, 5);
  for (const y of [466, 517, 578]) {
    line(`M0 ${y} H640`, '#9b5140', 4);
    line(`M0 ${y + 4} H640`, '#ffda85', 3);
    for (let x = 25; x < 640; x += 167) line(`M${x} ${y - 19} q25 -7 75 0 h34`, '#e3964f', 3);
  }
  oval(490, 530, 136, 25, '#a95837');
  rect(400, 416, 161, 117, 24, '#298683', ink, 5);
  rect(386, 512, 189, 24, 10, '#247069', ink, 5);
  line('M396 520 H541', '#66c4a4', 5);
  rect(459, 382, 44, 44, 6, '#d88c2e', ink, 4);
  dot(481, 462, 53, gold, ink, 4);
  dot(481, 462, 43, ivory, ink, 3);
  for (let i = -4; i <= 4; i++) {
    place(481, 462, 1, i / 2.4, () => line('M0 -36 v7', ink, 3));
  }
  line(changed('scale') ? 'M482 462 l-17 -19' : 'M482 462 l14 -22', scarlet, 6);
  dot(481, 462, 6, ink);
  paw(p, 481, 484, 0.51, '#189586');
  parcel(p, 444, 377, 1.17, 0, '#ac4661');
  letter(p, 525, 378, 1, 0.2);
  path('M353 388 H604 Q580 421 483 421 Q364 421 353 388Z', '#ffbd40', ink, 4);
  line('M364 395 H586', '#fff197', 4);
  oval(218, 520, 99, 14, '#bd6943');
  letter(p, 211, 494, 1.43, -0.21);
  letter(p, 231, 478, 1.48, 0.17);
  place(301, 546, 1, -0.21, () => {
    rect(-66, -8, 136, 16, 5, '#21839a', ink);
    path('M-66 -8 L-90 0 L-66 8Z', changed('nib') ? '#a1e5de' : gold, ink);
    line('M21 -8 V8 M32 -8 V8 M42 -1 H65', gold, 4);
  });
  oval(86, 548, 75, 12, '#a75336');
  oval(130, 506, 29, 24, ivory, ink, 4);
  oval(130, 506, 18, 13, '#d88d4b', ink, 3);
  path('M33 467 Q29 548 78 548 Q131 548 129 467Z', '#fff0c7', ink, 4);
  oval(81, 466, 48, 16, ivory, ink, 4);
  oval(81, 468, 41, 10, '#944932');
  line('M64 468 q18 -10 32 0 q-2 5 -19 3', '#efb96a', 3);
  if (changed('mug')) p.star(81, 510, 20, '#16857d');
  else paw(p, 81, 510, 0.93, '#16857d');
  for (const [x, y] of [[618, 610], [649, 577], [15, 640]]) {
    for (let i = 0; i < 7; i++) p.leaf(x, y, 92, i * 0.49 - 1.6, i % 2 ? '#0d6f60' : '#238955', '#8cc853');
    for (let i = 0; i < 3; i++) p.flower(x + i * 27 - 41, y - 51 - 10 * i, 19, i % 2 ? '#ffe892' : '#ff6274');
  }
}
