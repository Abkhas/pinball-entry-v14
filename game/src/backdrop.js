// backdrop.js — the dusk sky behind the playfield: a deep ember gradient,
// a low sun sinking behind the yard, drifting coal smoke and a faint moon
// of lamp-light. Painted first, under everything.
import { P } from './palette.js';

export function drawBackdrop(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 1280);
  g.addColorStop(0, '#160d08');
  g.addColorStop(0.35, '#2a1508');
  g.addColorStop(0.7, '#1a0f06');
  g.addColorStop(1, '#120a05');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 960, 1280);
  // Low sun, sinking behind the yard.
  const sg = ctx.createRadialGradient(760, 180, 4, 760, 180, 190);
  sg.addColorStop(0, 'rgba(255, 170, 60, 0.55)');
  sg.addColorStop(0.4, 'rgba(255, 120, 40, 0.22)');
  sg.addColorStop(1, 'rgba(255, 120, 40, 0)');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(760, 180, 190, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffb347';
  ctx.beginPath();
  ctx.arc(760, 180, 34, 0, Math.PI * 2);
  ctx.fill();
  // Drifting smoke, slow and faint.
  ctx.save();
  ctx.globalAlpha = 0.10;
  ctx.fillStyle = '#cbb89a';
  for (let i = 0; i < 5; i++) {
    const x = ((t * 12 + i * 190) % 1100) - 70;
    const y = 120 + i * 46;
    ctx.beginPath();
    ctx.ellipse(x, y, 60 + i * 8, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
