// palette.js — the one warm light of STEAMWORKS. Every hue is pushed toward
// amber lamp-light and coal glow on a dark dusk ground, so the table reads as
// one place with one light. The ball is the brightest object on it.
import { PALETTE } from './constants.js';

export const P = PALETTE;

// Lit-state ramp: off / armed / lit / jackpot. Big jumps, never subtle.
export function litColor(state) {
  switch (state) {
    case 'jackpot': return P.gold;
    case 'lit': return P.amber;
    case 'armed': return P.brass;
    default: return '#6b4a2a';
  }
}

export function lampGlow(ctx, x, y, r, color, on) {
  if (!on) return;
  const g = ctx.createRadialGradient(x, y, 1, x, y, r * 2.2);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.2, 0, Math.PI * 2);
  ctx.fill();
}
