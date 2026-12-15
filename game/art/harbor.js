function drawHarbor(p, changed) {
  const { rect, path, dot, oval, line, place, cloud, gradient, glint } = p;
  const random = seededInk(57);
  rect(0, 0, 640, 280, 0, gradient(0, 270, '#58bded', '#99e6f4', '#fff1be'));
  dot(244, 94, 52, '#fff3a0');
  dot(244, 94, 43, '#ffce55');
  line('M206 109 h76 M217 120 h55', '#ffe98d', 4);
  cloud(15, 161, 1.26);
  cloud(395, 129, 1.32);
  cloud(558, 153, 0.9);
  cloud(169, 169, 0.64);
  line('M141 57 h55 M158 66 h19 M31 87 h42 M346 33 h62', '#d2f6f7', 4);
  path('M0 250 Q87 169 183 241 Q220 189 286 225 Q383 138 502 208 L640 104 V290 H0Z', '#8ccbd3');
  path('M0 264 L76 241 Q133 211 192 251 Q248 216 300 263 Q349 231 423 239 Q504 175 640 174 V290 H0Z', '#4ca8b8');
  rect(0, 268, 640, 198, 0, gradient(268, 442, '#167eae', '#24bbc2', '#87e6cc'));
  line('M0 268 H640', ivory, 3);
  for (let i = 0; i < 142; i++) {
    const x = random() * 650;
    const y = 273 + random() * 160;
    const shine = Math.abs(x - 240) < 24 + (y - 270) * 0.21;
    rect(x, y, random() * 32 + 3, 1.5 + random() * 3, 2, shine ? '#fff3b1' : i % 3 ? '#8df3df' : '#228daa');
  }
  for (const [x, y] of [[41, 343], [97, 374], [279, 293], [298, 356], [150, 308], [89, 408]]) glint(x, y, 7);

  // 远岸叠在一起的白墙和彩瓦。
  path('M446 287 Q478 222 520 227 Q596 132 660 154 V300Z', '#307e77');
  for (const [x, y, s, color] of [[570, 154, 1.4, ivory], [520, 195, 1, '#ffc76c'], [577, 226, 1.15, '#ff9473'], [480, 243, 0.9, ivory], [615, 202, 1.5, '#fff3bb']]) {
    place(x, y, s, 0, () => {
      rect(0, 0, 48, 65, 1, color);
      rect(35, 0, 13, 65, 0, '#d47769');
      path('M-6 2 L4 -13 H42 L54 2Z', '#ed6041', '#a24344', 2);
      for (let j = 0; j < 4; j++) rect(5 + (j % 2) * 16, 11 + (j >> 1) * 24, 9, 14, 3, '#285475');
    });
  }
  for (const [x, y] of [[478, 219], [495, 233], [568, 216], [631, 225]]) {
    line(`M${x} ${y} v68`, '#7b4845', 5);
    oval(x, y, 12, 49, '#115867');
    oval(x - 5, y - 10, 5, 34, '#2d947a');
  }
  path('M446 281 Q469 271 494 279 Q520 263 538 276 Q553 283 570 275 Q603 263 650 278 V302 H446Z', '#19695e');
  path('M456 295 H645 V307 H456Z', '#ffbc87');
  line('M466 295 H645 M552 313 H585 M606 314 H631', '#fff0bd', 3);
  path('M-10 209 Q22 204 40 242 Q72 211 124 261 L153 261 L197 289 H-10', '#177775');
  path('M-5 263 L47 253 L67 264 L133 251 L191 276 L204 292 L128 300 L81 291 L-5 305Z', '#316384');
  path('M-10 251 L60 254 L72 271 L10 292 L-5 283Z M107 278 L143 259 L180 280 L169 293Z', '#fea262');
  path('M-10 251 L38 244 L58 254 L11 267Z M107 278 L136 257 H154 L132 281Z', '#ffe396');
  line('M0 307 H45 M76 298 H120 M148 304 H177 M187 295 H213', '#bafaea', 4);
  lighthouse(p, changed);

  const birds = [[52, 48, 0.7], [282, 182, 0.55], [405, 75, 0.67], [236, 212, 0.42]];
  if (!changed('gull')) birds.push([334, 81, 1.1]);
  for (const [x, y, s] of birds) {
    place(x, y, s, -0.18, () => {
      path('M-22 -8 Q-9 -10 0 0 Q7 -11 22 -6 Q5 -3 0 8 Q-9 -3 -22 -8', ivory, '#234065', 2.7);
    });
  }
  place(173, 356, 1, 0, () => {
    oval(0, 17, 47, 5, '#1788a1');
    line('M0 -63 V1', ink, 3);
    path('M-5 -54 L-29 -6 H-5Z', changed('sail') ? '#ff6647' : ivory, '#254863', 2);
    path('M5 -48 Q30 -21 29 -6 H5Z', '#fff7dc', '#254863', 2);
    path('M-37 0 H39 L26 13 H-26Z', '#ed5842', ink, 3);
    line('M-29 4 H30', '#ffe794', 3);
    path('M0 -63 L16 -59 L0 -53Z', scarlet);
  });
  quayAndScooter(p, changed, random);
}

function lighthouse(p, changed) {
  const { rect, path, dot, line, oval } = p;
  line('M116 54 V91', ink, 3);
  path('M118 55 Q130 51 149 60 L135 66 L148 74 Q131 68 118 72Z', changed('flag') ? '#189699' : scarlet, ink, 2.4);
  path('M92 123 L78 262 Q116 273 154 262 L140 123Z', '#fff3ce', ink, 3.5);
  path('M90 140 Q116 146 142 140 L145 175 Q118 182 87 175Z M83 228 Q116 238 150 228 L154 261 Q116 272 78 261Z', '#ff5943');
  path('M121 126 L140 125 L154 262 Q144 266 135 266Z', '#8d3b5350');
  if (changed('window')) rect(105, 195, 22, 23, 3, '#235171', ink);
  else dot(116, 206, 12, '#235171', ink);
  dot(112, 202, 3.5, '#a3f6eb');
  rect(96, 93, 40, 35, 0, '#ffe567', ink);
  line('M107 95 V123 M125 95 V123 M84 110 V124 M148 110 V124 M84 111 H148', ink, 2.8);
  path('M89 94 Q96 76 116 75 Q136 77 143 94Z', scarlet, ink);
  oval(116, 75, 4, 4, gold, ink, 2);
  rect(81, 122, 70, 10, 4, '#244665', ink);
  line('M88 126 h39', '#74b6ba', 2);
}

function quayAndScooter(p, changed, random) {
  const { path, line, dot, oval, rect, gradient, leaf, flower } = p;
  path('M-10 436 L649 392 V610 H-10Z', gradient(424, 600, '#fff0ac', '#f7af67'), ink, 4);
  for (let i = 0; i < 80; i++) {
    const x = random() * 650;
    const y = 451 + random() * 144;
    rect(x, y, random() * 40 + 10, 4 + random() * 6, 5, i % 2 ? '#f69c57' : '#ffeaaa');
  }
  path('M-5 416 L645 377 L645 396 L-5 440Z', '#ffbc73', ink);
  line('M0 420 L640 382', ivory, 6);
  for (const x of [51, 590]) {
    const y = 385 - x / 15;
    rect(x - 15, y, 30, 52, 4, '#af5e46', ink, 3);
    rect(x - 9, y, 9, 47, 2, '#f2a353');
    oval(x, y, 16, 5, '#ffdc85', ink);
    line(`M${x - 15} ${y + 13} h30 m-30 6 h30`, ivory, 4);
  }
  oval(382, 541, 234, 19, '#c87352');
  oval(381, 538, 179, 10, '#934d47');
  // 邮袋、行李架与随风扬起的围巾。
  path('M411 335 C468 268 522 329 605 294 L580 321 L610 337 C551 358 512 303 438 349Z', scarlet, ink, 4);
  line('M508 317 Q560 330 578 322', '#ffad57', 5);
  parcel(p, 549, 370, 0.88, 0.045, changed('ribbon') ? '#208e99' : '#ea4d40');
  rect(464, 398, 141, 13, 6, '#50728a', ink, 4);
  path('M467 392 Q534 404 502 368 Q494 356 509 353 Q539 350 537 382 Q535 418 474 413', '#202c46', ink, 4);
  path('M337 399 Q338 329 380 306 Q460 321 457 421Z', '#176691', ink, 5);
  path('M343 398 Q331 362 365 329 L402 340 L394 398Z', '#2da6ac', ink, 3);
  path('M402 333 L446 392 L428 405 L384 337Z', '#ac5739', ink);
  postcat(p, 391, 247, 1.16, changed, -0.02);
  for (const x of [259, 485]) {
    dot(x, 493, 49, '#25334d', '#132539', 5);
    dot(x, 493, 33, '#f6f1c9', ink, 4);
    dot(x, 493, 23, '#86c6c7', ink, 3);
    if (x === 259 && changed('hub')) p.star(x, 493, 18, gold, ink);
    else dot(x, 493, 10, '#54778f', ink);
    line(`M${x - 21} 526 q12 9 31 6`, '#526581', 3);
  }
  rect(318, 470, 115, 21, 10, ink);
  path('M328 388 Q339 423 339 464 H384 C381 430 405 412 442 411 L510 411 Q566 414 575 470 Q569 483 540 483 H319 L301 410Z', '#ffb523', ink, 5);
  path('M382 469 Q394 427 437 428 H506 Q551 429 562 469Z', '#ffd752', ink, 3);
  line('M461 439 H512 M456 449 H507 M451 459 H502', '#b1612a', 5);
  rect(545, 425, 30, 22, 7, '#ec4646', ink, 4);
  line('M552 431 H567', '#ffa490', 3);
  rect(374, 393, 126, 28, 12, '#7b4040', ink, 5);
  line('M385 401 H479', '#ca7051', 5);
  path('M262 356 Q323 351 325 398 L307 460 L262 456 Q289 408 262 356', '#ffd243', ink, 5);
  path('M275 375 Q291 401 274 442 L287 441 Q301 408 290 383Z', '#fff18b');
  path('M197 482 Q210 439 259 439 Q301 441 314 472 Q315 480 306 479 Q255 463 203 490 Q197 493 197 482', '#ffc531', ink, 5);
  line('M213 469 Q235 447 258 448', '#ffef96', 6);
  line('M294 356 L277 303 L259 297', ink, 8);
  line('M294 356 L277 303 L259 297', '#d2ded3', 3);
  oval(260, 291, 17, 15, changed('mirror') ? '#f07355' : '#91d8db', ink, 4, 0.38);
  line('M253 286 l10 2', ivory, 4);
  rect(248, 342, 58, 42, 18, gold, ink, 5);
  oval(250, 363, 17, 22, '#fff5be', ink, 4);
  line('M245 358 l7 -7', '#fff', 5);
  line('M289 362 L346 355', ink, 12);
  path('M381 344 Q370 361 322 345 Q301 352 319 375 C360 397 401 376 412 358', '#2594ac', ink, 4);
  oval(322, 360, 20, 17, '#25334a', ink, 4);
  line('M310 360 l2 8 M319 359 l2 8', '#516082', 3);
  letter(p, 421, 446, 0.55, -0.14);
  p.glint(232, 343, 10);

  // 两角的花叶让前景越过画面边界。
  for (const [x, y, size] of [[5, 561, 115], [81, 612, 102], [161, 655, 95], [632, 589, 115], [555, 641, 95]]) {
    dot(x, y, size * 0.74, '#115361');
    for (let j = 0; j < 11; j++) {
      leaf(x, y, size * (0.65 + random() * 0.55), j * 0.39 - 1.85, ['#177d71', '#43a865', '#0b605e'][j % 3], '#99cf68');
    }
    for (let j = 0; j < 9; j++) {
      flower(x + (random() - 0.5) * size * 1.32, y - size * random() * 0.88, 9 + random() * 11, ['#fe6477', '#f93f54', '#ffb950', '#fff1b1'][j % 4]);
    }
  }
  path('M403 -20 Q470 24 526 23 Q592 74 612 135 L650 126 V-20Z', '#11495a');
  for (let j = 0; j < 17; j++) {
    const x = 444 + j * 13;
    leaf(x, (x - 430) * 0.43 - 26, 50 + random() * 40, 2 + random() * 2.8, ['#197563', '#51ae60', '#198674'][j % 3], '#97c86b');
  }
  line('M530 45 Q515 55 510 64', '#17585a', 4);
  if (!changed('lemon')) {
    oval(503, 78, 20, 27, '#ffca28', '#8d5a25', 2, 0.56);
    oval(496, 72, 5, 12, '#fff284', null, 0, 0.5);
    dot(490, 100, 4, '#ffcf21');
  }
  flower(554, 45, 16, ivory);
  flower(573, 65, 12, ivory);
  flower(470, 28, 11, ivory);
}
