// ramps.js — the express ramp's drawn dressing: the gate arch over the
// crown, the mile-post markers along the track, and the lit JACKPOT sign
// that burns while GRAND EXPRESS runs.
import { P } from './palette.js';

export function drawRampDressing(ctx, game, t) {
  const gate = game.table.expressGate;
  // Gate arch over the crown.
  ctx.save();
  ctx.strokeStyle = game.express.jackpotLit ? '#ffc93c' : '#8a5a1a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(gate.x, gate.y, 52, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  // Mile posts along the ramp.
  ctx.fillStyle = '#d9a441';
  ctx.font = 'bold 10px system-ui, sans-serif';
  ctx.textAlign = 'center';
  const posts = [[200, 668, 'MILE 1'], [760, 668, 'MILE 2']];
  for (const [x, y, txt] of posts) {
    ctx.fillRect(x - 1, y - 14, 2, 14);
    ctx.fillText(txt, x, y + 12);
  }
  // Jackpot sign: the gate itself carries the JACKPOT label; no extra text
  // here, so nothing overlaps the SHOVEL COAL label above the gate.
  ctx.restore();
}
