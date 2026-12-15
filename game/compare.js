function printPostcard(scene, changes) {
  const card = document.createElement('canvas');
  card.width = 1280;
  card.height = 1200;
  // 两张静态底图还要供放大镜反复读取，采用相同的软件光栅化路径。
  const ctx = card.getContext('2d', { willReadFrequently: true });
  ctx.scale(2, 2);
  scene.draw(makeBrush(ctx), key => changes.has(key));

  // 纸张纤维在图案画好以后叠印，只在换关时执行一次。
  const grain = document.createElement('canvas');
  grain.width = grain.height = 256;
  const noise = grain.getContext('2d');
  const texture = noise.createImageData(256, 256);
  const random = seededInk(24);
  for (let i = 0; i < texture.data.length; i += 4) {
    const tone = random() < 0.5 ? 255 : 0;
    texture.data.fill(tone, i, i + 3);
    texture.data[i + 3] = random() * 17;
  }
  noise.putImageData(texture, 0, 0);
  ctx.fillStyle = ctx.createPattern(grain, 'repeat');
  ctx.fillRect(0, 0, 640, 600);
  return card;
}

function circleFind(p, target, progress) {
  const { x, y, radius } = target;
  const size = Math.max(29, radius + 7);
  const { ctx } = p;
  ctx.beginPath();
  ctx.ellipse(x, y, size, size * 0.96, -0.3, -1.5, -1.5 + 6.46 * progress);
  for (const [width, color] of [[11, '#411b3659'], [9, '#fffdf0'], [5.1, '#f93250']]) {
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  if (progress === 1) {
    p.place(x + size * 0.74, y - size * 0.69, 1, 0, () => {
      p.dot(0, 0, 12, '#098568', '#fffdf0', 2.8);
      p.line('M-5 0 L-1 4 L6 -4', 'white', 3.2);
    });
  }
}

function revealClue(p, clue, time) {
  const { x, y, radius } = clue.target;
  const r = radius + 24 + Math.sin(time / 155) * 5 + Math.max(0, clue.until - time - 3550) / 17;
  p.place(x, y, 1, time / 930, () => {
    p.ctx.setLineDash([12, 9]);
    p.dot(0, 0, r, '#fff7b118', '#3f2a28', 7);
    p.dot(0, 0, r, null, '#ffe651', 4);
  });
}

function feedback(p, effect, dt) {
  const { x, y, miss, points, combo } = effect;
  p.ctx.save();
  p.ctx.globalAlpha = Math.min(1, (900 - dt) / 300);
  if (miss) {
    p.place(x, y, 1, 0, () => {
      p.dot(0, 0, 16, '#c92d40', ivory, 3);
      p.line('M-6 -6 L6 6 M-6 6 L6 -6', ivory, 4);
    });
  } else {
    for (let n = 0; n < 7; n++) {
      const a = n * 2 * Math.PI / 7;
      const d = 32 + dt * 0.065;
      p.star(x + d * Math.cos(a), y + d * Math.sin(a), (900 - dt) / 100, gold, ink, a + dt / 150);
    }
  }
  const cx = Math.max(58, Math.min(582, x));
  const cy = y < 94 ? y + 67 : y - 45 - dt / 28;
  const text = miss ? '−5s' : `+${points}${combo > 1 ? ` ×${combo}` : ''}`;
  p.ctx.font = '1000 25px system-ui';
  p.ctx.textAlign = 'center';
  p.ctx.lineWidth = 6;
  p.ctx.strokeStyle = ink;
  p.ctx.strokeText(text, cx, cy);
  p.ctx.fillStyle = miss ? '#ff8b79' : '#ffe460';
  p.ctx.fillText(text, cx, cy);
  p.ctx.restore();
}

function inspectionLens(p, card, cursor, zoom) {
  const { x, y } = cursor;
  if (zoom) {
    p.ctx.save();
    p.ctx.beginPath();
    p.ctx.arc(x, y, 81, 0, Math.PI * 2);
    p.ctx.clip();
    p.ctx.fillStyle = ivory;
    p.ctx.fillRect(x - 82, y - 82, 164, 164);
    p.ctx.drawImage(card, x * 2 - 81, y * 2 - 81, 162, 162, x - 81, y - 81, 162, 162);
    p.ctx.restore();
    p.dot(x, y, 81, null, ink, 8);
    p.dot(x, y, 81, null, ivory, 4);
  }
  p.place(x, y, 1, 0, () => {
    for (const [width, color] of [[5, ink], [2, 'white']]) {
      p.dot(0, 0, 12, null, color, width);
      p.line('M-17 0 H-8 M8 0 H17 M0 -17 V-8 M0 8 V17', color, width);
    }
  });
}

class Comparison {
  constructor(round, canvases) {
    this.round = round;
    this.cursor = { x: 320, y: 300 };
    this.aiming = false;
    this.zoom = false;
    this.effects = [];
    const changes = new Set(round.targets.map(t => t.id));
    this.cards = canvases.map((canvas, side) => {
      const base = printPostcard(round.scene, side ? changes : new Set());
      const ctx = canvas.getContext('2d');
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      return { base, brush: makeBrush(ctx) };
    });
    this.draw();
  }

  draw() {
    const { found, clue, elapsed } = this.round;
    this.effects = this.effects.filter(effect => elapsed - effect.start < 900);
    for (const { base, brush } of this.cards) {
      brush.ctx.drawImage(base, 0, 0, 640, 600);
      for (const target of found) {
        const fresh = this.effects.find(effect => effect.id === target.id);
        const progress = fresh ? Math.min(1, (elapsed - fresh.start) / 235) : 1;
        circleFind(brush, target, progress);
      }
      if (this.aiming || this.zoom) inspectionLens(brush, base, this.cursor, this.zoom);
      if (clue) revealClue(brush, clue, elapsed);
      for (const effect of this.effects) feedback(brush, effect, elapsed - effect.start);
    }
  }
}
