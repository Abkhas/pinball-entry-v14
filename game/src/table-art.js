// table-art.js — the table itself: the playfield ground, the rails and walls,
// the rollovers, the C-O-A-L bank, the freight cars, the slingshots, the
// poppers, the spinner, the plunger lane — and the great brass LOCOMOTIVE
// that fills the upper table as a place, not a label.
import { P } from './palette.js';
import { TABLE_LEFT, TABLE_RIGHT, TABLE_TOP, LANE_DIVIDER_X } from './constants.js';
import { drawRampTrack } from './rails.js';
import { lampGlow } from './palette.js';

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

// The locomotive: a brass-and-iron engine across the upper table — boiler,
// chimney with lit coal glow, three driving wheels, cab, headlamp beam.
export function drawLocomotive(ctx, game, t) {
  const cx = 480, cy = 235;
  // Headlamp beam, sweeping gently.
  const beamA = -0.5 + Math.sin(t * 0.7) * 0.06;
  ctx.save();
  ctx.translate(660, 252);
  ctx.rotate(beamA);
  const bg = ctx.createLinearGradient(0, 0, 220, 0);
  bg.addColorStop(0, 'rgba(255, 220, 130, 0.35)');
  bg.addColorStop(1, 'rgba(255, 220, 130, 0)');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(220, -52);
  ctx.lineTo(220, 52);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // Chimney with coal glow: tall, flared top, proud of the boiler.
  ctx.fillStyle = '#2a1a10';
  ctx.fillRect(300, 118, 28, 58);
  ctx.fillStyle = '#1a0f06';
  ctx.fillRect(292, 108, 44, 14);
  ctx.fillStyle = '#3a2410';
  ctx.fillRect(306, 122, 16, 50);
  const glow = 0.7 + 0.3 * Math.sin(t * 5);
  ctx.fillStyle = `rgba(255, 90, 42, ${glow})`;
  ctx.beginPath();
  ctx.arc(314, 106, 9, 0, Math.PI * 2);
  ctx.fill();
  lampGlow(ctx, 314, 106, 10, '#ff5a2a', true);
  // Boiler: long brass barrel, flatter so it reads as an engine, not a blimp.
  const boiler = ctx.createLinearGradient(0, 178, 0, 250);
  boiler.addColorStop(0, '#f0c268');
  boiler.addColorStop(0.5, '#d9a441');
  boiler.addColorStop(1, '#7a4d16');
  ctx.fillStyle = boiler;
  ctx.beginPath();
  ctx.ellipse(cx, 214, 190, 36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3a2410';
  ctx.lineWidth = 3;
  ctx.stroke();
  // Boiler bands.
  ctx.strokeStyle = 'rgba(58, 36, 16, 0.8)';
  ctx.lineWidth = 4;
  for (const bx of [360, 480, 600]) {
    ctx.beginPath();
    ctx.ellipse(bx, 214, 10, 36, 0, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
  }
  // Steam dome and whistle.
  ctx.fillStyle = '#c98f2e';
  ctx.beginPath();
  ctx.arc(430, 180, 18, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#8a5a1a';
  ctx.fillRect(560, 158, 10, 22);
  // Cab.
  ctx.fillStyle = '#5f2a12';
  ctx.fillRect(640, 158, 66, 92);
  ctx.fillStyle = '#2a1508';
  ctx.fillRect(652, 170, 42, 34);
  ctx.fillStyle = '#ffb347';
  ctx.fillRect(656, 174, 34, 26);
  ctx.fillStyle = '#7a4d16';
  ctx.fillRect(640, 150, 66, 10);
  // Cowcatcher.
  ctx.fillStyle = '#3a2410';
  ctx.beginPath();
  ctx.moveTo(668, 250);
  ctx.lineTo(706, 250);
  ctx.lineTo(688, 280);
  ctx.closePath();
  ctx.fill();
  // Running board: the steel frame tying boiler, wheels and cab together.
  ctx.fillStyle = '#2a1a10';
  ctx.fillRect(300, 248, 408, 10);
  // Driving wheels: three big brass-rimmed wheels, tucked under the frame.
  for (const wx of [360, 470, 580]) {
    ctx.fillStyle = '#241407';
    ctx.beginPath();
    ctx.arc(wx, 288, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.fillStyle = '#3a2410';
    ctx.beginPath();
    ctx.arc(wx, 288, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffc93c';
    ctx.beginPath();
    ctx.arc(wx, 288, 5, 0, Math.PI * 2);
    ctx.fill();
    // Spokes.
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI + t * 0.4;
      ctx.beginPath();
      ctx.moveTo(wx, 288);
      ctx.lineTo(wx + Math.cos(a) * 26, 288 + Math.sin(a) * 26);
      ctx.stroke();
    }
  }
  // Side rod joining the three wheels.
  ctx.strokeStyle = '#c98f2e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(360, 288);
  ctx.lineTo(580, 288);
  ctx.stroke();
  // Headlamp.
  ctx.fillStyle = '#2a1a10';
  ctx.beginPath();
  ctx.arc(668, 250, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.arc(668, 250, 8, 0, Math.PI * 2);
  ctx.fill();
  lampGlow(ctx, 668, 250, 12, '#ffe9a8', true);
  // Name plate on the boiler.
  label(ctx, 'STEAMWORKS No. 9', 480, 220, 17, '#fff3d6', 'rgba(26, 15, 6, 0.75)');
  // Tender: coal car behind the cab.
  ctx.fillStyle = '#4a2c14';
  ctx.fillRect(712, 190, 84, 56);
  ctx.fillStyle = '#1a0f06';
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.arc(722 + i * 9, 186, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#3a2410';
  ctx.beginPath();
  ctx.arc(752, 292, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 4;
  ctx.stroke();
}

export function drawTable(ctx, game, t) {
  const table = game.table;
  // Playfield ground.
  const g = ctx.createLinearGradient(0, 84, 0, 1280);
  g.addColorStop(0, '#241207');
  g.addColorStop(0.5, '#1c1005');
  g.addColorStop(1, '#160c04');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(480, 640, 432, 556, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(TABLE_LEFT, 640, TABLE_RIGHT - TABLE_LEFT, 544);
  // Ballast texture: faint dots.
  ctx.save();
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = '#8a5a26';
  for (let i = 0; i < 90; i++) {
    const x = 70 + ((i * 97) % 820);
    const y = 360 + ((i * 61) % 780);
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  // Walls: thick brass rail.
  ctx.strokeStyle = '#8a5a1a';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  for (const w of table.walls) {
    ctx.beginPath();
    ctx.moveTo(w[0], w[1]);
    ctx.lineTo(w[2], w[3]);
    ctx.stroke();
  }
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  for (const w of table.walls) {
    ctx.beginPath();
    ctx.moveTo(w[0], w[1]);
    ctx.lineTo(w[2], w[3]);
    ctx.stroke();
  }
  // The locomotive anchor.
  drawLocomotive(ctx, game, t);
  // Express ramp track.
  drawRampTrack(ctx, table.expressPath, game.modes.rung >= 2);
  // Express gate crown.
  const gate = table.expressGate;
  ctx.save();
  ctx.fillStyle = game.express.jackpotLit ? '#ffc93c' : '#2a1a10';
  ctx.strokeStyle = game.express.jackpotLit ? '#fff3d6' : '#8a5a1a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(gate.x, gate.y, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  label(ctx, game.express.jackpotLit ? 'JACKPOT' : 'EXPRESS', gate.x, gate.y - 2, 11, game.express.jackpotLit ? '#1a0f06' : '#ffc93c', null);
  label(ctx, '250,000', gate.x, gate.y + 14, 10, game.express.jackpotLit ? '#1a0f06' : '#d9a441', null);
  ctx.restore();
  // Coal poppers.
  for (const p of game.poppers) {
    const lit = p.flash > 0;
    ctx.save();
    ctx.fillStyle = lit ? '#ff8a3c' : '#3a1c0c';
    ctx.strokeStyle = lit ? '#ffe08a' : '#d9a441';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = lit ? '#fff3d6' : '#ff5a2a';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * 0.55, 0, Math.PI * 2);
    ctx.fill();
    if (lit) lampGlow(ctx, p.x, p.y, p.r, '#ff5a2a', true);
    ctx.restore();
  }
  label(ctx, 'COAL', 480, 452, 12, '#ffc93c', 'rgba(26,15,6,0.8)');
  // W-A-T rollovers.
  for (const r of table.rollovers) {
    ctx.save();
    ctx.fillStyle = r.lit ? '#ffc93c' : '#241407';
    ctx.strokeStyle = r.lit ? '#fff3d6' : '#8a5a1a';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = r.lit ? '#1a0f06' : '#d9a441';
    ctx.font = 'bold 18px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(r.letter, r.x, r.y + 6);
    if (r.lit) lampGlow(ctx, r.x, r.y, r.r, '#ffc93c', true);
    ctx.restore();
  }
  label(ctx, 'WATER TOWER', 480, 412, 12, '#ffc93c', 'rgba(26,15,6,0.8)');
  // C-O-A-L drop bank.
  for (const tg of game.bank.targets) {
    const y = tg.y + tg.fall * 22;
    ctx.save();
    ctx.fillStyle = tg.down ? '#3a2410' : (tg.flash > 0 ? '#ffe08a' : '#d9a441');
    ctx.strokeStyle = '#1a0f06';
    ctx.lineWidth = 2;
    ctx.fillRect(tg.x - tg.w / 2, y - tg.h / 2, tg.w, tg.h);
    ctx.strokeRect(tg.x - tg.w / 2, y - tg.h / 2, tg.w, tg.h);
    ctx.fillStyle = tg.down ? '#6b4a2a' : '#1a0f06';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(tg.letter, tg.x, y + 7);
    ctx.restore();
  }
  label(ctx, 'SHOVEL COAL — DROP C-O-A-L', 480, 532, 13, '#fff3d6', 'rgba(26,15,6,0.85)');
  // Signal spinner.
  const sp = game.spinner;
  ctx.save();
  ctx.translate(sp.x, sp.y);
  ctx.rotate(sp.angle);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(-4, -sp.len, 8, sp.len * 2);
  ctx.fillStyle = '#ff5a2a';
  ctx.beginPath();
  ctx.arc(0, -sp.len, 7, 0, Math.PI * 2);
  ctx.arc(0, sp.len, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.fillStyle = '#241407';
  ctx.beginPath();
  ctx.arc(sp.x, sp.y, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
  label(ctx, 'SIGNAL', sp.x, sp.y + 78, 12, '#ffc93c', 'rgba(26,15,6,0.8)');
  // Freight cars (lock targets).
  for (const f of game.freight) {
    ctx.save();
    ctx.fillStyle = f.lit ? '#ffc93c' : '#5f2a12';
    ctx.strokeStyle = f.lit ? '#fff3d6' : '#8a5a1a';
    ctx.lineWidth = 3;
    ctx.fillRect(f.x - f.w / 2, f.y - f.h / 2, f.w, f.h);
    ctx.strokeRect(f.x - f.w / 2, f.y - f.h / 2, f.w, f.h);
    ctx.fillStyle = f.lit ? '#1a0f06' : '#ffe08a';
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`FREIGHT ${f.car}`, f.x, f.y + 4);
    if (f.lit) lampGlow(ctx, f.x, f.y, 20, '#ffc93c', true);
    ctx.restore();
  }
  label(ctx, 'LOCK THE FREIGHT CARS — 3 FOR GRAND EXPRESS', 480, 748, 12, '#fff3d6', 'rgba(26,15,6,0.85)');
  // Slingshots: shaped housings with lit kick faces.
  for (const s of table.slings) {
    const left = s.side === 'left';
    ctx.save();
    ctx.fillStyle = '#4a2c14';
    ctx.strokeStyle = s.flash > 0 ? '#ffe08a' : '#d9a441';
    ctx.lineWidth = 3;
    ctx.beginPath();
    if (left) {
      ctx.moveTo(186, 992); ctx.lineTo(282, 1052); ctx.lineTo(186, 1082); ctx.closePath();
    } else {
      ctx.moveTo(774, 992); ctx.lineTo(678, 1052); ctx.lineTo(774, 1082); ctx.closePath();
    }
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = s.flash > 0 ? '#ff8a3c' : '#ff5a2a';
    ctx.beginPath();
    ctx.arc(s.cx, s.cy, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  label(ctx, 'SWITCH YARD', 480, 1010, 12, '#ffc93c', 'rgba(26,15,6,0.8)');
  // Posts.
  for (const p of table.posts) {
    ctx.fillStyle = '#d9a441';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1a0f06';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  // Plunger lane: spring + power meter.
  const pl = game.plunger;
  ctx.save();
  ctx.fillStyle = '#241407';
  ctx.fillRect(LANE_DIVIDER_X + 6, 1000, TABLE_RIGHT - LANE_DIVIDER_X - 12, 180);
  ctx.strokeStyle = '#8a5a1a';
  ctx.lineWidth = 2;
  ctx.strokeRect(LANE_DIVIDER_X + 6, 1000, TABLE_RIGHT - LANE_DIVIDER_X - 12, 180);
  // Spring coils.
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  ctx.beginPath();
  const springTop = 1120 - pl.power * 60;
  for (let y = 1120; y >= springTop; y -= 8) {
    ctx.moveTo(872, y);
    ctx.lineTo(888, y - 4);
  }
  ctx.stroke();
  // Power meter.
  ctx.fillStyle = '#1a0f06';
  ctx.fillRect(856, 1020, 48, 120);
  ctx.fillStyle = pl.power < 0.4 ? '#80ed99' : pl.power < 0.75 ? '#ffc93c' : '#ff5a2a';
  const mh = 116 * pl.power;
  ctx.fillRect(858, 1138 - mh, 44, mh);
  ctx.strokeStyle = '#d9a441';
  ctx.strokeRect(856, 1020, 48, 120);
  label(ctx, 'POWER', 880, 1006, 10, '#ffc93c', null);
  ctx.restore();
  // Apron: station lamps + name.
  ctx.save();
  ctx.fillStyle = '#1a0f06';
  ctx.fillRect(TABLE_LEFT, 1184, TABLE_RIGHT - TABLE_LEFT, 96);
  ctx.fillStyle = '#d9a441';
  ctx.font = 'bold 22px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('S T E A M W O R K S', 480, 1228);
  ctx.font = '13px system-ui, sans-serif';
  ctx.fillStyle = '#8a6a3a';
  ctx.fillText('Z / SLASH flip  •  SPACE plunger  •  N nudge  •  ENTER start', 480, 1256);
  ctx.restore();
}
