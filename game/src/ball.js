// ball.js — the ball: a glowing coal, the brightest object on the table.
// A hot white-gold core, a coal-orange halo, and a fading five-ghost trail
// so the eye finds it in under a second at thumbnail size.
import { P } from './palette.js';

export function drawBall(ctx, b, index = 0) {
  // Ghost trail, oldest faintest.
  for (let i = b.trail.length - 1; i >= 0; i--) {
    const p = b.trail[i];
    const a = 0.16 * (1 - i / Math.max(1, b.trail.length));
    ctx.fillStyle = `rgba(255, 190, 80, ${a})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, b.r * (0.9 - i * 0.04), 0, Math.PI * 2);
    ctx.fill();
  }
  // Halo.
  const g = ctx.createRadialGradient(b.x, b.y, 1, b.x, b.y, b.r * 3.2);
  g.addColorStop(0, 'rgba(255, 200, 90, 0.85)');
  g.addColorStop(0.4, 'rgba(255, 120, 40, 0.35)');
  g.addColorStop(1, 'rgba(255, 90, 20, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(b.x, b.y, b.r * 3.2, 0, Math.PI * 2);
  ctx.fill();
  // Core: bright gold-white with a coal-red rim.
  const core = ctx.createRadialGradient(b.x - 3, b.y - 4, 1, b.x, b.y, b.r);
  core.addColorStop(0, '#fffdf5');
  core.addColorStop(0.55, '#ffd76a');
  core.addColorStop(1, '#ff6a2a');
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(60, 20, 0, 0.6)';
  ctx.lineWidth = 1;
  ctx.stroke();
  // Sparkle dot.
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.beginPath();
  ctx.arc(b.x - 3.5, b.y - 4.5, 2.4, 0, Math.PI * 2);
  ctx.fill();
}
