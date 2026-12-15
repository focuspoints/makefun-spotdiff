// 明信片以 640 × 600 为设计坐标。近景用墨线，远景只叠色块。
const ink = '#192c43';
const ivory = '#fff6dc';
const scarlet = '#ff5341';
const gold = '#ffbe35';

function makeBrush(ctx) {
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  function paint(shape, fill, stroke, weight) {
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(shape);
    }
    if (stroke) {
      ctx.lineWidth = weight;
      ctx.strokeStyle = stroke;
      ctx.stroke(shape);
    }
  }

  function path(data, fill, stroke, weight = 3) {
    paint(new Path2D(data), fill, stroke, weight);
  }

  function line(data, color = ink, weight = 3) {
    path(data, null, color, weight);
  }

  function rect(x, y, w, h, r, fill, stroke, weight = 3) {
    const shape = new Path2D();
    shape.roundRect(x, y, w, h, r);
    paint(shape, fill, stroke, weight);
  }

  function oval(x, y, rx, ry, fill, stroke, weight = 3, angle = 0) {
    const shape = new Path2D();
    shape.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    paint(shape, fill, stroke, weight);
  }

  function dot(x, y, r, fill, stroke, weight) {
    oval(x, y, r, r, fill, stroke, weight);
  }

  function place(x, y, scale, angle, draw) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    draw();
    ctx.restore();
  }

  function gradient(top, bottom, ...colors) {
    const paint = ctx.createLinearGradient(0, top, 0, bottom);
    colors.forEach((color, i) => paint.addColorStop(i / (colors.length - 1), color));
    return paint;
  }

  function star(x, y, radius, fill = ivory, stroke, angle = 0) {
    const shape = new Path2D();
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5 + angle;
      const r = i % 2 ? 0.53 * radius : radius;
      shape.lineTo(x + Math.sin(a) * r, y - Math.cos(a) * r);
    }
    shape.closePath();
    paint(shape, fill, stroke, radius * 0.15);
  }

  function glint(x, y, size, fill = ivory) {
    place(x, y, size / 10, 0, () => {
      path('M0 -12 Q1 -1 9 0 Q1 1 0 12 Q-1 1 -9 0 Q-1 -1 0 -12', fill);
    });
  }

  function leaf(x, y, size, angle, fill, vein) {
    place(x, y, size / 50, angle, () => {
      path('M0 0 Q-26 -21 1 -50 Q25 -26 0 0', fill);
      if (vein) line('M0 0 Q-2 -18 1 -35 M-1 -14 L-9 -26 M0 -22 L8 -32', vein, 2);
    });
  }

  function flower(x, y, r, color, center = gold) {
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 0.4 + x;
      oval(x + Math.cos(a) * r * 0.54, y + Math.sin(a) * r * 0.54, r * 0.51, r * 0.4, color, null, 0, a);
    }
    dot(x, y, r * 0.31, center);
  }

  function cloud(x, y, scale, color = '#fffada') {
    place(x, y, scale, 0, () => {
      path('M-110 0 Q-108 -12 -82 -12 Q-70 -36 -45 -29 C-36 -76 24 -85 40 -38 Q69 -45 78 -15 Q102 -19 110 0Z', color);
      rect(-67, 7, 85, 5, 3, color);
      rect(27, 7, 26, 5, 3, color);
    });
  }

  return { ctx, path, line, rect, oval, dot, place, gradient, star, glint, leaf, flower, cloud };
}

// 固定的纸纹和远景细节在两张画中必须逐像素一致。
function seededInk(seed) {
  return function next() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
