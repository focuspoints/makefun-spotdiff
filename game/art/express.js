function drawExpress(p, changed) {
  const { rect, gradient, cloud, path, line, dot, place } = p;
  const random = seededInk(215);
  rect(0, 0, 640, 600, 0, gradient(0, 380, '#f48176', '#ffbc73', '#ffe6a3'));
  dot(155, 110, 67, '#ffec9e');
  dot(155, 110, 57, '#fff8c7');
  cloud(15, 134, 0.8, '#ffd095');
  cloud(327, 172, 1.1, '#ffe6a3');
  line('M56 77 H105 M19 86 H71 M170 141 H248', '#ffe18e', 4);
  path('M-20 247 L48 173 L81 191 L146 139 L284 247 L380 157 L513 195 L687 97 V336 H-20Z', '#c87780');
  path('M123 158 L146 139 L185 169 L157 159 L153 170 L145 156 L127 167Z M31 191 L48 173 L74 189 L53 184 L47 192Z', '#ffdeb0');
  path('M-20 293 L118 184 L210 256 L306 209 L384 266 L468 200 L661 239 V420 H-20Z', '#85557a');
  path('M-1 282 L118 184 L80 256 L85 263 L31 300Z', '#b25b71');
  if (!changed('peak')) path('M84 211 L118 184 L153 212 L130 205 L128 219 L111 204 L99 226 L98 210Z', '#ffdfb6');
  path('M-5 323 Q82 225 145 277 Q248 340 333 272 L536 435 H-5Z', '#553e66');
  for (let i = 0; i < 80; i++) {
    const x = random() * 350;
    const y = 273 + random() * 138;
    const scale = 0.36 + random() * 0.77;
    place(x, y, scale, 0, () => {
      path('M0 -47 L-14 -16 L-7 -18 L-20 8 L-10 4 L-25 34 H25 L10 3 L19 7 L8 -17 L15 -14Z', ['#623c58', '#de5744', '#fa8731', '#333d56', '#f4a935'][i % 5]);
    });
  }
  // 远处的拱桥与河谷。
  rect(0, 369, 400, 231, 0, gradient(368, 530, '#f9c168', '#7cc8b6', '#248592'));
  for (let i = 0; i < 68; i++) rect(random() * 305, 383 + random() * 140, 3 + random() * 50, 3, 1.4, i % 2 ? '#f5cb92' : '#ffeebb');
  for (let x = -64; x < 340; x += 103) {
    place(x, 345, 1, 0, () => {
      path('M0 0 H103 V78 H91 C91 6 12 6 12 78 H0Z', '#ab5851');
      line('M12 73 C12 6 91 6 91 73', '#753f51', 5);
      line('M7 25 v-41 M38 25 v-41 M73 25 v-41', '#643b4a', 3);
    });
  }
  line('M-3 328 H289 M0 346 H237', '#5a3a50', 6);
  path('M-13 570 L656 450 V623 H-13Z', '#754348', ink, 5);
  for (let i = 0; i < 12; i++) {
    place(i * 65, 570 - i * 10, 1, -0.15, () => rect(-32, -12, 36, 90, 1, '#ba6b42', ink, 3));
  }
  line('M0 576 L654 479 M0 604 L662 504', ink, 14);
  line('M0 572 L654 475 M0 600 L662 500', '#c19b86', 4);
  for (const [x, y] of [[85, 48], [213, 59], [246, 94], [182, 91]]) {
    if (x === 182 && changed('bird')) continue;
    place(x, y, x === 182 ? 1 : 0.63, -0.18, () => path('M-18 -6 Q-9 -9 0 -2 Q7 -11 18 -9 Q7 -4 0 7 Q-11 -4 -18 -6', '#5c394b'));
  }
  path('M228 189 C180 138 239 122 267 123 C242 90 284 47 330 68 C330 25 387 16 418 31 Q460 -50 538 11 Q615 -10 657 -42 V71 Q596 101 548 72 Q507 143 442 103 Q392 147 355 117 Q348 150 310 143 Q322 187 268 189Z', '#f5b0a1');
  path('M222 177 Q192 123 278 125 C251 90 289 56 333 77 C337 32 386 20 422 39 Q465 -35 525 13 Q622 -34 660 -52 V48 Q600 74 548 58 Q508 116 446 82 Q407 123 347 100 Q330 130 295 129 Q306 161 256 146Z', '#fff2cd');
  line('M306 102 Q323 82 349 99 M455 46 Q481 18 507 48 Q526 37 538 52', '#fed5a4', 6);
  locomotive(p, changed);
  for (const [x, y] of [[0, 50], [640, 51], [47, 566], [595, 610]]) {
    const flip = x < 350 ? 1 : -1;
    line(`M${x - 90 * flip} ${y - 11} l${flip * 124} 40 l${flip * 34} 3`, '#522f41', 8);
    for (let i = 0; i < 42; i++) {
      const a = random() * 6.28;
      const r = random() * 128;
      const dx = x + Math.cos(a) * r;
      const dy = y + Math.sin(a) * r * 0.9;
      if (y < 100 && dx > 47 && dx < 581) continue;
      maple(p, dx, dy, 0.5 + random() * 0.66, a, ['#922f47', '#d03d31', '#fa5c23', '#ffbc20'][i % 4]);
    }
  }
  maple(p, 103, 284, .85, -0.55, changed('maple') ? '#ffda4b' : '#e13728');
  maple(p, 369, 153, .7, 0.81, '#f14e2e');
  maple(p, 568, 119, .55, -0.8, '#fbb136');
}

function maple(p, x, y, scale, angle, color) {
  p.place(x, y, scale, angle, () => {
    p.path('M-1 15 L-19 10 L-15 6 L-24 -2 L-9 0 L-15 -16 L-5 -10 L0 -27 L6 -9 L15 -15 L11 -1 L24 -4 L16 6 L19 10Z', color, '#a53828', 1.5);
    p.line('M-2 23 L0 -12 M0 10 L-12 1 M0 8 L11 0', '#a53828', 2);
  });
}

function locomotive(p, changed) {
  const { path, line, dot, rect, gradient, oval, place } = p;
  path('M198 429 L652 367 V465 L183 534Z', '#2e2f42', ink, 5);
  for (const [x, y, r] of [[594, 450, 45], [480, 458, 59], [345, 479, 66], [213, 504, 48]]) {
    place(x, y, r / 60, 0, () => {
      dot(0, 0, 60, '#41516a', ink, 6);
      dot(0, 0, 50, '#a7363b', '#e5744c', 5);
      for (let i = 0; i < 10; i++) {
        place(0, 0, 1, i * Math.PI / 5, () => line('M0 0 V-45', '#ea5d36', 8));
      }
      dot(0, 0, 22, '#ffc24c', ink, 5);
      dot(0, 0, 11, '#7b443c', ink, 3);
    });
  }
  line('M347 497 L485 475 L596 463', ink, 19);
  line('M347 497 L485 475 L596 463', '#aac1ba', 11);
  for (const [x, y] of [[347, 497], [485, 475], [596, 463]]) {
    dot(x, y, 13, changed('bolt') && x === 347 ? '#35aab1' : gold, ink);
    dot(x, y, 5, '#495465');
  }
  path('M582 209 L655 230 V371 L583 380Z', '#f7a048', ink, 5);
  for (const x of [597, 634]) rect(x, 245, 25, 62, 10, '#7c3845', ink, 3);
  path('M405 160 L586 161 V391 L405 414Z', '#1d8289', ink, 5);
  path('M418 160 L569 164 V342 L418 356Z', '#39aba1', ink, 4);
  rect(432, 182, 125, 150, 43, gold, ink, 4);
  rect(441, 192, 106, 130, 32, '#4d344a', ink, 3);
  path('M514 303 Q564 248 614 280 L640 259 L633 294 Q568 313 522 329', scarlet, ink, 4);
  line('M557 290 Q593 292 620 281', '#ffbc57', 5);
  postcat(p, 495, 252, 0.9, changed, 0.14);
  rect(416, 313, 151, 14, 5, '#b14d3a', ink, 4);
  for (const x of [463, 533]) {
    oval(x, 318, 17, 15, '#222e45', ink, 3);
    line(`M${x - 5} 321 v7 M${x + 3} 321 v7`, '#607091', 3);
  }
  path('M381 158 Q480 105 585 136 L609 151 L605 171 L381 179Z', '#ad3639', ink, 5);
  path('M382 156 Q496 94 587 135 L602 150Z', '#f96838', ink, 4);
  line('M409 149 Q480 116 544 127', '#ffb352', 5);
  rect(477, 348, 77, 29, 6, '#206375', ink);
  for (const x of [489, 515, 541]) {
    if (x !== 515 || !changed('ticket')) p.star(x, 362, 10, '#ffdb69');
  }
  // 汽笛、烟囱和带黄铜箍的锅炉。
  rect(382, 208, 21, 86, 6, '#c46b39', ink);
  path('M368 227 Q389 219 380 191 Q393 176 406 191 Q399 219 420 227Z', '#ffba29', ink, 4);
  if (!changed('bell')) dot(394, 236, 10, '#ffe06b', ink);
  line('M363 227 H425', ink, 6);
  rect(297, 211, 59, 92, 29, '#297a81', ink, 4);
  rect(294, 233, 66, 14, 4, '#fa9e39', ink, 4);
  path('M223 274 L223 223 L202 188 L203 165 H279 L280 189 L261 221 L261 274Z', '#374662', ink, 5);
  path('M213 186 H235 L236 213 H229Z', '#68748c');
  rect(198, 155, 86, 20, 6, '#99363c', ink, 5);
  line('M208 162 H260', '#f97545', 4);
  rect(215, 216, 55, 14, 4, changed('chimney') ? '#e84736' : '#ffc43c', ink, 4);
  path('M233 262 L393 248 C475 249 494 392 415 419 L229 454Z', gradient(247, 427, '#55beb3', '#18888d', '#15516a', '#123748'), ink, 5);
  for (const x of [331, 380]) {
    place(x, 0, 1, 0, () => {
      path('M-16 255 C68 275 59 399 6 428 L21 424 C84 368 62 273 4 251Z', '#f1a62f', ink, 3);
      line('M6 259 Q32 280 38 301', '#ffdd6a', 5);
    });
  }
  line('M313 345 L454 330', ink, 12);
  line('M313 343 L454 328', '#f7b347', 5);
  dot(244, 356, 102, '#16777b', ink, 6);
  dot(244, 356, 92, '#ffab3a', ink, 4);
  dot(244, 356, 80, '#384059', ink, 5);
  for (let i = 0; i < 16; i++) {
    place(244, 356, 1, i * Math.PI / 8, () => dot(0, -69, 4, '#edb76c', ink, 1.8));
  }
  dot(244, 356, 49, '#c03b36', ink, 4);
  dot(244, 356, 42, '#ff633d', '#ffba53', 3);
  if (changed('crest')) p.star(244, 356, 33, gold, ink);
  else paw(p, 244, 355, 1.61, '#ffe681', -0.15);
  rect(118, 439, 208, 26, 6, '#a8393e', ink, 5);
  path('M322 439 L650 386 V409 L322 465Z', '#a8433c', ink, 4);
  line('M335 445 L635 396', '#fa8642', 4);
  for (const x of [153, 298]) {
    rect(x - 16, 402, 32, 45, 9, ink);
    dot(x, 401, 21, '#d67338', ink, 4);
    dot(x, 401, 15, changed('light') && x === 153 ? '#68e6d9' : '#fff28b', ink, 3);
    dot(x - 5, 396, 5, 'white');
  }
  path('M125 468 H277 L234 541 L69 563Z', '#6f3642', ink, 5);
  for (let i = 0; i < 7; i++) {
    path(`M${127 + i * 22} 469 h11 L${94 + i * 24} ${555 - i * 3} l-13 2Z`, '#f75837', ink, 3);
  }
  rect(162, 450, 101, 34, 9, '#4a3c4b', ink, 5);
  letter(p, 211, 465, .76, -0.06, !changed('seal'));
  p.glint(185, 279, 13);
  p.glint(362, 273, 8);
  p.glint(102, 405, 9);
}
