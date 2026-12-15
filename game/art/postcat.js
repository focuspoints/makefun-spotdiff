function postcat(p, x, y, scale, changed, tilt = 0) {
  const { place, path, oval, line, dot, star } = p;
  place(x, y, scale, tilt, () => {
    // 耳尖和脸颊是一条连续轮廓。
    path('M-65 -18 Q-72 -74 -62 -75 Q-57 -78 -31 -52 Q-2 -63 29 -52 Q59 -81 65 -72 Q69 -64 63 -18 C89 41 45 53 -4 53 C-48 53 -89 36 -65 -18Z', '#202c46', '#102238', 4);
    path('M-66 -3 Q-67 34 -30 39 Q39 54 68 10 C75 67 -91 69 -66 -3', '#131e37');
    path('M-61 -33 L-61 -64 Q-52 -58 -43 -45Z M44 -46 L59 -63 L59 -34Z', '#ff9a82');
    path('M-64 -15 Q-62 -26 -51 -30 L-57 -21 L-48 -24 L-60 -12Z M51 -29 L61 -21 L58 -13 L44 -26Z', '#405474');
    for (const side of [-1, 1]) {
      const eye = side * 30 - 2;
      oval(eye, -2, 15, 19, '#ffdc6b');
      oval(eye - 2, -3, 8, 15, '#112037');
      dot(eye - 5, -12, 3.8, '#fffdf1');
      dot(eye + 3, 3, 1.7, '#fffdf1');
      oval(46 * side, 17, 10, 5, '#f78774');
      place(54 * side, 14, 1, 0, () => {
        line(`M0 -3 l${26 * side} -7 M2 4 l${29 * side} 3 M1 10 l${21 * side} 10`, '#17243a', 3);
        line(`M0 -3 l${11 * side} -3 M2 4 l${9 * side} 1 M1 10 l${6 * side} 3`, ivory, 2);
      });
    }
    path('M-10 9 Q-5 5 5 9 Q2 16 -3 16 Q-9 13 -10 9', '#ff9385');
    line('M-3 15 L-3 20 Q-10 28 -16 21 M-3 20 Q2 28 9 21', ivory, 2.7);

    place(-5, -52, 1, -0.12, () => {
      path('M-41 10 C-60 -11 -35 -32 -8 -33 C20 -37 47 -26 39 -5 L32 9Z', '#29869d', ink, 4);
      path('M-40 -8 Q-31 -32 5 -29 L15 -18 Q-11 -22 -40 -8', '#52c6c5');
      path('M-42 -1 Q-7 -14 37 -5 L35 7 L-41 11Z', '#134866', ink);
      path('M-43 5 C-78 24 -34 26 6 13 L34 7 Q1 -6 -43 5Z', '#346389', ink, 4);
      line('M-48 13 Q-28 6 -4 7', '#72c4cc', 2.5);
      dot(-2, -11, 12, gold, ink);
      if (changed('badge')) {
        star(-2, -11, 9.5, '#984324');
      } else {
        p.rect(-10, -16, 16, 10, 2, ivory, '#924632', 1.7);
        line('M-9 -15 L-2 -10 L5 -15', '#924632', 1.7);
      }
    });
    path('M-50 41 Q0 58 48 40 L55 58 Q0 84 -53 58Z', scarlet, ink, 4);
    line('M-39 49 Q-14 57 11 55', '#ffb060', 4);
    path('M28 52 Q57 34 61 47 Q68 66 40 65Z', '#ec3740', ink);
  });
}

function letter(p, x, y, scale, angle, seal = true) {
  p.place(x, y, scale, angle, () => {
    p.rect(-33, -22, 66, 44, 4, '#ffe4ae', ink, 3.5);
    p.line('M-29 17 L-3 -3 Q0 -5 3 -3 L29 17', '#d98c56', 2.5);
    p.path('M-32 -19 L-5 3 Q0 7 5 3 L32 -19 L31 -21 L-31 -21Z', ivory, ink, 2.5);
    if (seal) p.dot(0, 3, 7, scarlet, '#983343', 2);
  });
}

function parcel(p, x, y, scale, angle, ribbon = '#ec5341') {
  p.place(x, y, scale, angle, () => {
    p.rect(-48, -32, 96, 64, 5, '#d99248', ink, 4);
    p.rect(-46, -30, 82, 53, 3, '#f7be6b');
    p.rect(-46, -11, 92, 9, 0, ribbon);
    p.rect(-17, -30, 9, 60, 0, ribbon);
    p.line('M-11 -7 Q-44 -52 -41 -23 Q-36 -9 -11 -7 Q20 -43 13 -25 Q13 -14 -11 -7', '#883930', 3);
    p.rect(5, 6, 28, 16, 1, ivory);
    p.line('M10 11 h10 M10 16 h18', '#934b31', 2);
  });
}

function paw(p, x, y, scale, color, angle = 0) {
  p.place(x, y, scale, angle, () => {
    p.path('M-12 8 Q0 -12 12 8 Q17 17 5 16 Q0 14 -5 16 Q-17 17 -12 8', color);
    for (const [dx, dy] of [[-14, -3], [-5, -12], [5, -12], [14, -3]]) {
      p.oval(dx, dy, 4, 6, color, null, 0, dx / 36);
    }
  });
}
