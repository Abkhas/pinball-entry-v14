// pieces.js — the moving pieces the conductor draws after the table: the
// flippers (thick brass capsules, never thin outlines), the score popups,
// and the staged aim guide.
import { P } from './palette.js';

export function drawFlippers(ctx, flippers) {
  for (const side of ['left', 'right']) {
    const f = flippers[side];
    const tip = f.tip();
    ctx.save();
    ctx.lineCap = 'round';
    // Shadow under the flipper.
    ctx.strokeStyle = 'rgba(0,0,0,0.45)';
    ctx.lineWidth = f.radius * 2 + 3;
    ctx.beginPath();
    ctx.moveTo(f.px + 3, f.py + 5);
    ctx.lineTo(tip.x + 3, tip.y + 5);
    ctx.stroke();
    // Brass body.
    const grad = ctx.createLinearGradient(f.px, f.py - 12, f.px, f.py + 12);
    grad.addColorStop(0, '#ffe08a');
    grad.addColorStop(0.5, '#d9a441');
    grad.addColorStop(1, '#8a5a1a');
    ctx.strokeStyle = grad;
    ctx.lineWidth = f.radius * 2;
    ctx.beginPath();
    ctx.moveTo(f.px, f.py);
    ctx.lineTo(tip.x, tip.y);
    ctx.stroke();
    // Hot tip when snapped.
    if (f.snapFlash > 0) {
      ctx.fillStyle = 'rgba(255, 220, 120, 0.9)';
      ctx.beginPath();
      ctx.arc(tip.x, tip.y, f.radius * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }
    // Pivot bolt.
    ctx.fillStyle = '#3a2410';
    ctx.beginPath();
    ctx.arc(f.px, f.py, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffc93c';
    ctx.beginPath();
    ctx.arc(f.px, f.py, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function drawPopups(ctx, popups) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 20px system-ui, sans-serif';
  for (const p of popups) {
    const a = Math.min(1, p.life / p.maxLife);
    ctx.globalAlpha = a;
    ctx.fillStyle = '#1a0f06';
    ctx.fillText(p.text, p.x + 2, p.y + 2);
    ctx.fillStyle = '#ffe08a';
    ctx.fillText(p.text, p.x, p.y);
  }
  ctx.restore();
}

export function drawAimGuide(ctx, guide) {
  if (!guide) return;
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 220, 140, 0.55)';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(guide.x0, guide.y0);
  ctx.lineTo(guide.x1, guide.y1);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(255, 220, 140, 0.8)';
  ctx.beginPath();
  ctx.arc(guide.x1, guide.y1, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
