// skyline.js — the railyard skyline behind the dome: water towers, signal
// gantries, a distant roundhouse roof and chimney stacks with lit windows,
// all in silhouette so the locomotive stays the brightest shape.
export function drawSkyline(ctx, t) {
  ctx.save();
  ctx.fillStyle = '#1e1108';
  // Roundhouse roof.
  ctx.beginPath();
  ctx.moveTo(60, 150);
  ctx.lineTo(200, 96);
  ctx.lineTo(340, 150);
  ctx.closePath();
  ctx.fill();
  // Chimney stacks.
  ctx.fillRect(120, 70, 22, 80);
  ctx.fillRect(168, 58, 22, 92);
  ctx.fillRect(820, 78, 20, 72);
  // Water tower silhouette, right.
  ctx.fillRect(836, 96, 10, 54);
  ctx.beginPath();
  ctx.ellipse(841, 92, 34, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  // Signal gantry, left.
  ctx.fillRect(84, 96, 8, 54);
  ctx.fillRect(84, 96, 70, 8);
  // Lit windows: warm dots in the dark shapes.
  ctx.fillStyle = '#ffb347';
  const wins = [[100, 118], [150, 122], [210, 118], [260, 128], [300, 118], [830, 112]];
  for (const [x, y] of wins) {
    ctx.globalAlpha = 0.55 + 0.25 * Math.sin(t * 2 + x);
    ctx.fillRect(x, y, 7, 9);
  }
  ctx.restore();
}
