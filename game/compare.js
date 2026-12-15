function findStamp({ x, y, radius }) {
  const size = Math.max(31, radius + 9);
  return { size, checkX: x + size * 0.75, checkY: y - size * 0.7 };
}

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
  const { x, y } = target;
  const { size, checkX, checkY } = findStamp(target);
  const { ctx } = p;
  ctx.beginPath();
  ctx.ellipse(x, y, size, size * 0.96, -0.3, -1.5, -1.5 + 6.46 * progress);
  for (const [width, color] of [[14, '#401a3566'], [11, '#fffdf0'], [6.5, '#ef1845']]) {
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  if (progress === 1) {
    p.place(checkX, checkY, 1, 0, () => {
      p.dot(0, 0, 14, '#007963', '#fffdf0', 3);
      p.line('M-6 0 L-1 5 L7 -5', 'white', 4);
    });
  }
}

function hintSpotlight(clue, elapsed, targets) {
  const { x, y, radius } = clue.target;
  const age = Round.hintDuration - (clue.until - elapsed);
  const r = Math.max(72, radius + 32);
  const dx = r * 0.8;
  const dy = r * 0.6;
  // 灯泡停在空的一侧，避开边框和这一趟的其他差异。
  const corners = [[x + dx, y - dy], [x - dx, y - dy], [x + dx, y + dy], [x - dx, y + dy]];
  const [bulbX, bulbY] = corners.find(([bx, by]) =>
    bx >= 25 && bx <= 615 && by >= 25 && by <= 575 &&
    targets.every(t => Math.hypot(t.x - bx, t.y - by) > findStamp(t).size + 25)
  ) || corners[0];
  return { x, y, r, bulbX, bulbY, angle: reducedMotion.matches ? 0 : age / 1600 };
}

function revealClue(p, { x, y, r, angle, bulbX, bulbY }) {
  const { ctx } = p;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, 640, 600);
  ctx.moveTo(x + r, y);
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = '#12234219';
  ctx.fill('evenodd');
  ctx.restore();
  p.place(x, y, 1, angle, () => {
    ctx.setLineDash([16, 13]);
    p.dot(0, 0, r, null, ink, 11);
    p.dot(0, 0, r, null, '#ffe139', 6);
  });
  p.dot(bulbX, bulbY, 22, '#ffdc42', ink, 3);
  ctx.drawImage(document.querySelector('#hint canvas'), bulbX - 17, bulbY - 17, 34, 34);
}

function feedback(p, effect, dt) {
  const { x, y, miss, points } = effect;
  const radius = miss ? 16 : findStamp(effect).size;
  p.ctx.save();
  p.ctx.globalAlpha = Math.min(1, (900 - dt) / 300);
  if (miss) {
    p.place(x, y, 1, 0, () => {
      p.dot(0, 0, 16, '#c92d40', ivory, 3);
      p.line('M-6 -6 L6 6 M-6 6 L6 -6', ivory, 4);
    });
  } else {
    for (let n = 0; n < 8; n++) {
      const a = (n + 0.5) * Math.PI / 4;
      const d = radius + 12 + dt * 0.058;
      const size = (n % 2 ? 10 : 15) * (1 - dt / 900);
      p.star(x + d * Math.cos(a), y + d * Math.sin(a), size, '#ffdc42', ink, a + dt / 170);
    }
  }
  const cx = Math.max(49, Math.min(591, x));
  const offset = radius + 35 + dt / 36;
  const cy = y < radius + 80 ? y + offset : y - offset;
  const text = miss ? '−5s' : `+${points}`;
  p.ctx.font = '1000 30px system-ui';
  p.ctx.textAlign = 'center';
  p.ctx.textBaseline = 'middle';
  p.ctx.lineWidth = 7;
  p.ctx.strokeStyle = ink;
  p.ctx.strokeText(text, cx, cy);
  p.ctx.fillStyle = miss ? '#ff8b79' : '#ffe460';
  p.ctx.fillText(text, cx, cy);
  p.ctx.restore();
}

function inspectionLens(p, cursor, zoom) {
  const { x, y } = cursor;
  if (zoom) {
    p.ctx.save();
    p.ctx.beginPath();
    p.ctx.arc(x, y, 81, 0, Math.PI * 2);
    p.ctx.clip();
    // 从刚画好的画面取样，让圈选和提示跟着图案一起放大。
    p.ctx.drawImage(p.ctx.canvas, x * 2 - 81, y * 2 - 81, 162, 162, x - 81, y - 81, 162, 162);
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

  onStamp(x, y) {
    if (this.spotlight) {
      const { bulbX, bulbY } = this.spotlight;
      if (Math.hypot(x - bulbX, y - bulbY) <= 24) return true;
    }
    for (const target of this.round.found) {
      const { size, checkX, checkY } = findStamp(target);
      if (Math.hypot(x - target.x, y - target.y) <= size + 7 ||
          Math.hypot(x - checkX, y - checkY) <= 16) return true;
    }
    return false;
  }

  draw() {
    const { found, clue, elapsed } = this.round;
    this.spotlight = clue && hintSpotlight(clue, elapsed, this.round.targets);
    this.effects = this.effects.filter(effect => elapsed - effect.start < 900);
    for (const { base, brush } of this.cards) {
      brush.ctx.drawImage(base, 0, 0, 640, 600);
      if (this.spotlight) revealClue(brush, this.spotlight);
      for (const target of found) {
        const fresh = this.effects.find(effect => effect.id === target.id);
        const progress = fresh ? Math.min(1, (elapsed - fresh.start) / 235) : 1;
        circleFind(brush, target, progress);
      }
      if (this.aiming || this.zoom) inspectionLens(brush, this.cursor, this.zoom);
      for (const effect of this.effects) feedback(brush, effect, elapsed - effect.start);
    }
  }
}
