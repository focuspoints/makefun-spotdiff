function drawIcon(canvas, icon) {
  canvas.width = canvas.height = 96;
  const p = makeBrush(canvas.getContext('2d'));
  const { ctx, line, dot, path, rect } = p;
  ctx.scale(2, 2);
  switch (icon) {
    case 'clock':
      rect(18, 2, 12, 8, 2, gold, ink);
      line('M36 15 l4 -5', ink, 5);
      dot(24, 27, 18, scarlet, ink);
      dot(24, 27, 13, ivory, ink, 2);
      line('M24 18 V27 L31 31', ink, 3.5);
      break;
    case 'star':
      p.star(24, 24, 22, gold, ink, -0.15);
      path('M7 21 L19 18 L21 10 L23 22Z', '#fff3a7');
      line('M20 24 v3 M29 23 v3', ink, 3.6);
      break;
    case 'sound':
    case 'mute':
      path('M4 17 H13 L25 7 V41 L13 31 H4Z', ink, ink, 3.8);
      line(icon === 'sound' ? 'M32 17 Q38 24 32 31 M38 11 Q50 24 38 37' : 'M33 18 L44 30 M44 18 L33 30', ink, 4.5);
      break;
    case 'pause':
      rect(9, 6, 11, 36, 4, ink);
      rect(28, 6, 11, 36, 4, ink);
      break;
    case 'loupe':
      line('M29 30 L42 43', ink, 10);
      line('M31 32 L42 43', '#ef6642', 4);
      dot(19, 19, 15, '#81dce5', ink, 4);
      line('M11 18 Q12 12 18 11', ivory, 4);
      break;
    case 'bulb':
      path('M18 35 C18 27 10 26 10 17 A14 14 0 1 1 38 17 C38 26 30 27 30 35Z', '#fff7b2', ink, 3.5);
      line('M24 33 V23 L20 19 M24 23 L28 19', '#ca6938', 3);
      rect(17, 33, 14, 9, 3, '#77b9c9', ink);
      line('M21 45 h6 M4 11 l-2 -2 M5 24 l-3 2 M43 11 l2 -2 M43 24 l3 2');
      break;
  }
}

function drawEmblems() {
  document.querySelectorAll('[data-icon]').forEach(icon => drawIcon(icon, icon.dataset.icon));
  for (const id of ['logo', 'seal']) {
    const canvas = document.getElementById(id);
    const p = makeBrush(canvas.getContext('2d'));
    const x = canvas.width / 2;
    const y = canvas.height * 0.53;
    postcat(p, x, y, canvas.height / 178, () => false, -0.08);
    letter(p, x, y + canvas.height * 0.29, canvas.height / 169, 0.07);
    p.glint(x - 0.42 * canvas.width, y - 34, 12, '#f49232');
    p.glint(x + 0.4 * canvas.width, y + 34, 11, '#f49232');
  }
}

function showRoute(level) {
  const rail = document.querySelector('.route');
  rail.replaceChildren();
  route.forEach((scene, i) => {
    const stamp = document.createElement('canvas');
    stamp.width = stamp.height = 160;
    stamp.title = `${i + 1} · ${scene.name}`;
    stamp.setAttribute('aria-label', stamp.title);
    stamp.role = 'img';
    stamp.className = i === level ? 'here' : i < level ? 'done' : '';
    const p = makeBrush(stamp.getContext('2d'));
    p.place(0, 0, 160 / 600, 0, () => scene.draw(p, () => false));
    if (i !== level) {
      p.rect(0, 0, 160, 160, 0, '#17274450');
      p.dot(80, 80, 37, i < level ? '#059775' : '#fffbde', ink, 5);
      if (i < level) p.line('M61 79 L75 94 L102 66', 'white', 10);
      else {
        p.line('M67 77 V69 A13 13 0 0 1 93 69 V77', ink, 8);
        p.rect(59, 74, 42, 30, 6, ink);
        p.dot(80, 86, 5, ivory);
        p.line('M80 86 v9', ivory, 4);
      }
    }
    rail.append(stamp);
  });
}
