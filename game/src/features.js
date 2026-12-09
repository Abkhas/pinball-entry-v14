// features.js — the yard features that fill the mid-table with real,
// labelled payoffs: the water tower, the signal gantry, the freight tour
// station lamps, and the boiler gauge. Every dot is a payoff.
import { P } from './palette.js';

function label(ctx, text, x, y, size, color, bg) {
  ctx.save();
  ctx.font = `bold ${size}px system-ui, sans-serif`;
  ctx.textAlign = 'center';
  const w = ctx.measureText(text).width + 12;
  if (bg) {
    ctx.fillStyle = bg;
    ctx.fillRect(x - w / 2, y - size / 2 - 4, w, size + 8);
  }
  ctx.fillStyle = color;
  ctx.fillText(text, x, y + size * 0.35);
  ctx.restore();
}

export function drawFeatures(ctx, game, t) {
  // Water tower, left edge above the outlane.
  ctx.save();
  ctx.fillStyle = '#3a2410';
  ctx.fillRect(76, 830, 8, 100);
  ctx.fillRect(112, 830, 8, 100);
  ctx.fillStyle = '#5f3a17';
  ctx.beginPath();
  ctx.ellipse(98, 824, 40, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#2ec4b6';
  ctx.beginPath();
  ctx.ellipse(98, 824, 30, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  label(ctx, 'WATER', 98, 878, 10, '#ffc93c', 'rgba(26,15,6,0.8)');
  ctx.restore();

  // Signal gantry, right edge.
  ctx.save();
  ctx.fillStyle = '#3a2410';
  ctx.fillRect(836, 830, 8, 100);
  ctx.fillRect(872, 830, 8, 100);
  ctx.fillRect(836, 830, 44, 8);
  ctx.fillStyle = game.spinner.spin > 1 ? '#80ed99' : '#ff5a2a';
  ctx.beginPath();
  ctx.arc(858, 856, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.stroke();
  label(ctx, 'GANTRY', 858, 878, 10, '#ffc93c', 'rgba(26,15,6,0.8)');
  ctx.restore();

  // Coal heap, lower-left: a mound of glowing coals beside the track.
  ctx.save();
  ctx.fillStyle = '#241407';
  ctx.beginPath();
  ctx.moveTo(140, 960);
  ctx.quadraticCurveTo(200, 880, 260, 960);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a5a1a';
  ctx.lineWidth = 2;
  ctx.stroke();
  for (const [cx2, cy2, r2] of [[175, 940, 7], [200, 925, 9], [225, 942, 7], [190, 950, 6], [215, 952, 6]]) {
    ctx.fillStyle = '#ff5a2a';
    ctx.beginPath();
    ctx.arc(cx2, cy2, r2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffc93c';
    ctx.beginPath();
    ctx.arc(cx2 - 2, cy2 - 2, r2 * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  label(ctx, 'COAL HEAP', 200, 978, 11, '#ffc93c', 'rgba(26,15,6,0.8)');
  ctx.restore();

  // Ticket booth, lower-right: a lit booth with a striped awning.
  ctx.save();
  ctx.fillStyle = '#5f2a12';
  ctx.fillRect(716, 900, 88, 60);
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.strokeRect(716, 900, 88, 60);
  ctx.fillStyle = '#2a1508';
  ctx.fillRect(736, 920, 48, 40);
  ctx.fillStyle = '#ffb347';
  ctx.fillRect(740, 924, 40, 32);
  ctx.fillStyle = '#e63946';
  for (let i = 0; i < 4; i++) ctx.fillRect(716 + i * 22, 888, 11, 12);
  ctx.fillStyle = '#fff3d6';
  for (let i = 0; i < 4; i++) ctx.fillRect(727 + i * 22, 888, 11, 12);
  label(ctx, 'TICKETS', 760, 978, 11, '#ffc93c', 'rgba(26,15,6,0.8)');
  ctx.restore();

  // Freight tour station lamps, across the lower mid-table.
  const stations = game.modes.tour.stations;
  const xs = [180, 330, 480, 630, 780];
  stations.forEach((st, i) => {
    const x = xs[i], y = 880;
    ctx.save();
    ctx.fillStyle = st.lit ? '#ffc93c' : '#241407';
    ctx.strokeStyle = st.lit ? '#fff3d6' : '#8a5a1a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = st.lit ? '#1a0f06' : '#d9a441';
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(st.short[0], x, y + 4);
    ctx.font = '9px system-ui, sans-serif';
    ctx.fillStyle = st.lit ? '#ffe08a' : '#8a6a3a';
    ctx.fillText(st.short, x, y + 26);
    ctx.restore();
  });
  label(ctx, 'FREIGHT TOUR — LIGHT ALL FIVE STATIONS', 480, 852, 11, '#fff3d6', 'rgba(26,15,6,0.85)');

  // Boiler gauge, left wall.
  ctx.save();
  const bx = 76, by = 640;
  ctx.fillStyle = '#241407';
  ctx.strokeStyle = '#8a5a1a';
  ctx.lineWidth = 2;
  ctx.fillRect(bx, by, 44, 120);
  ctx.strokeRect(bx, by, 44, 120);
  const fillH = 116 * (game.modes.steam / 3);
  const grad = ctx.createLinearGradient(0, by + 120, 0, by);
  grad.addColorStop(0, '#ff5a2a');
  grad.addColorStop(1, '#ffc93c');
  ctx.fillStyle = grad;
  ctx.fillRect(bx + 2, by + 118 - fillH, 40, fillH);
  label(ctx, 'STEAM', bx + 22, by - 8, 10, '#ffc93c', null);
  label(ctx, `${game.modes.steam}/3`, bx + 22, by + 138, 11, '#fff3d6', null);
  ctx.restore();

  // Express ladder rungs, left wall above the boiler gauge.
  ctx.save();
  const rx = 76, ry = 340;
  const rungs = ['LOCAL', 'REGIONAL', 'EXPRESS', 'GRAND'];
  rungs.forEach((name, i) => {
    const y = ry + i * 30;
    const lit = game.modes.rung > i || (game.modes.rung === 3 && i === 3);
    const cur = game.modes.rung === i;
    ctx.fillStyle = lit ? '#ffc93c' : '#241407';
    ctx.strokeStyle = cur ? '#fff3d6' : '#8a5a1a';
    ctx.lineWidth = cur ? 3 : 2;
    ctx.fillRect(rx, y, 80, 24);
    ctx.strokeRect(rx, y, 80, 24);
    ctx.fillStyle = lit ? '#1a0f06' : '#d9a441';
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(name, rx + 40, y + 16);
  });
  label(ctx, 'EXPRESS', rx + 40, ry - 8, 10, '#ffc93c', null);
  ctx.restore();
}
