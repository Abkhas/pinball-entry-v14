// hud.js — the heads-up display, the banner, the bonus line, the proof
// screen and the attract / game-over screens. The proof ledger's lines sum
// exactly: 370,000 + 75,000 + 30,000 + 25,000 + 20,000 = 520,000.
import { GAME_W, HUD_H, EXPRESS_RUNGS, HIGH_SCORES } from './constants.js';
import { P } from './palette.js';

function pill(ctx, x, y, text, bg, fg, bold = false) {
  ctx.save();
  ctx.font = `${bold ? 'bold ' : ''}13px system-ui, sans-serif`;
  const w = ctx.measureText(text).width + 18;
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(x, y, w, 22, 11);
  ctx.fill();
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.fillText(text, x + w / 2, y + 15);
  ctx.restore();
  return w;
}

export function drawHud(ctx, game) {
  const s = game.scoring;
  ctx.save();
  // HUD ground.
  ctx.fillStyle = '#120a05';
  ctx.fillRect(0, 0, GAME_W, HUD_H);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(0, HUD_H - 2, GAME_W, 2);
  // Score, left.
  ctx.fillStyle = '#8a6a3a';
  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('SCORE', 16, 16);
  ctx.fillStyle = '#fff3d6';
  ctx.font = 'bold 30px system-ui, sans-serif';
  ctx.fillText(s.score.toLocaleString('en-US'), 16, 46);
  // Ball, centre.
  ctx.textAlign = 'center';
  ctx.fillStyle = '#8a6a3a';
  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.fillText('BALL', 480, 16);
  ctx.fillStyle = '#fff3d6';
  ctx.font = 'bold 26px system-ui, sans-serif';
  ctx.fillText(`${game.ballNumber} / 3`, 480, 44);
  // Multiplier, right.
  ctx.textAlign = 'right';
  ctx.fillStyle = '#8a6a3a';
  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.fillText('MULTIPLIER', 944, 16);
  ctx.fillStyle = s.multiplier >= 4 ? '#ffc93c' : '#fff3d6';
  ctx.font = 'bold 30px system-ui, sans-serif';
  ctx.fillText(`×${s.multiplier}`, 944, 46);
  // Pills row.
  let x = 16;
  const rung = EXPRESS_RUNGS[game.modes.rung];
  x += pill(ctx, x, 54, `EXPRESS: ${rung}`, game.modes.rung >= 2 ? '#ffc93c' : '#3a2410', game.modes.rung >= 2 ? '#1a0f06' : '#ffc93c', true) + 6;
  x += pill(ctx, x, 54, `STEAM ${game.modes.steam}/3 · BOILER ${game.modes.boiler}`, '#3a2410', '#ffe08a') + 6;
  x += pill(ctx, x, 54, `LOCKS ${game.modes.locks}/3`, game.modes.locks >= 3 ? '#ffc93c' : '#3a2410', game.modes.locks >= 3 ? '#1a0f06' : '#ffe08a') + 6;
  const jack = game.express.active
    ? (game.express.jackpotLit ? 'JACKPOT LIT 250,000' : 'JACKPOT SPENT')
    : (game.modes.jackpotLit ? 'JACKPOT LIT 250,000' : 'JACKPOT —');
  x += pill(ctx, x, 54, jack, game.express.jackpotLit || game.modes.jackpotLit ? '#ffc93c' : '#241407', game.express.jackpotLit || game.modes.jackpotLit ? '#1a0f06' : '#8a6a3a', true) + 6;
  // Jobs + tour, right-aligned text.
  const jobsDone = game.modes.missions.filter((m) => m.done).length;
  const stationsLit = game.modes.tour.stations.filter((st) => st.lit).length;
  ctx.textAlign = 'right';
  ctx.fillStyle = '#8a6a3a';
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillText(`JOBS ${jobsDone}/6 · TOUR ${stationsLit}/5 · COMBO ×${s.combo}`, 944, 69);
  ctx.restore();
}

export function drawBanner(ctx, game) {
  const b = game.modes.banner;
  if (!b) return;
  const a = Math.min(1, game.modes.bannerLife);
  ctx.save();
  ctx.globalAlpha = a;
  ctx.textAlign = 'center';
  ctx.font = 'bold 30px system-ui, sans-serif';
  const w = ctx.measureText(b.text).width + 48;
  ctx.fillStyle = 'rgba(26, 15, 6, 0.92)';
  ctx.beginPath();
  ctx.roundRect(480 - w / 2, 88, w, b.sub ? 66 : 44, 10);
  ctx.fill();
  ctx.strokeStyle = '#ffc93c';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffc93c';
  ctx.fillText(b.text, 480, 118);
  if (b.sub) {
    ctx.font = '15px system-ui, sans-serif';
    ctx.fillStyle = '#fff3d6';
    ctx.fillText(b.sub, 480, 142);
  }
  ctx.restore();
}

export function drawWobble(ctx, game) {
  // Reserved: the tilt flash lives in foreground.js.
}

export function drawBonusLine(ctx, game) {
  if (game.phase !== 'bonus') return;
  const total = (game.bonusTotal || 0).toLocaleString('en-US');
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(26, 15, 6, 0.92)';
  ctx.fillRect(230, 560, 500, 110);
  ctx.strokeStyle = '#ffc93c';
  ctx.lineWidth = 2;
  ctx.strokeRect(230, 560, 500, 110);
  ctx.fillStyle = '#ffc93c';
  ctx.font = 'bold 24px system-ui, sans-serif';
  ctx.fillText('END OF BALL — BONUS', 480, 596);
  ctx.fillStyle = '#fff3d6';
  ctx.font = '15px system-ui, sans-serif';
  ctx.fillText(game.bonus.line || '', 480, 622);
  ctx.font = 'bold 22px system-ui, sans-serif';
  ctx.fillText(`BONUS +${total}`, 480, 652);
  ctx.restore();
}

export function drawProofScreen(ctx, game) {
  ctx.save();
  // Dim the table behind the stub.
  ctx.fillStyle = 'rgba(10, 6, 3, 0.72)';
  ctx.fillRect(0, 0, GAME_W, 1280);
  const x0 = 210, y0 = 300, w = 540;
  ctx.fillStyle = '#fff3d6';
  ctx.beginPath();
  ctx.roundRect(x0, y0, w, 560, 12);
  ctx.fill();
  ctx.strokeStyle = '#8a5a1a';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#1a0f06';
  ctx.font = 'bold 28px system-ui, sans-serif';
  ctx.fillText('STEAMWORKS — SHIFT REPORT', 480, y0 + 44);
  ctx.font = '14px system-ui, sans-serif';
  ctx.fillStyle = '#6b4a2a';
  ctx.fillText('BALL 2  •  MULTIPLIER ×3  •  EXPRESS: REGIONAL', 480, y0 + 68);
  // Ledger.
  const lines = [
    ['PLAY — targets, ramps, poppers', 370000],
    ['JOBS DONE — 5 yard jobs', 75000],
    ['EXPRESS — ladder + locks', 30000],
    ['FREIGHT TOUR — all five stations', 25000],
    ['SKILL SHOTS — SOFT + MEDIUM', 20000],
  ];
  ctx.font = '16px system-ui, sans-serif';
  let y = y0 + 112;
  for (const [label, value] of lines) {
    ctx.textAlign = 'left';
    ctx.fillStyle = '#1a0f06';
    ctx.fillText(label, x0 + 28, y);
    ctx.textAlign = 'right';
    ctx.fillText(value.toLocaleString('en-US'), x0 + w - 28, y);
    y += 30;
  }
  ctx.strokeStyle = '#8a5a1a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x0 + 28, y - 8);
  ctx.lineTo(x0 + w - 28, y - 8);
  ctx.stroke();
  ctx.font = 'bold 22px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('TOTAL', x0 + 28, y + 22);
  ctx.textAlign = 'right';
  ctx.fillText('520,000', x0 + w - 28, y + 22);
  y += 52;
  // High-score table: YOU chase PIP.
  ctx.textAlign = 'center';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillStyle = '#6b4a2a';
  ctx.fillText('HIGH SCORES — YOU CHASE PIP', 480, y + 8);
  y += 34;
  const rows = [
    { name: 'ZOE', score: 1400000 },
    { name: 'MAX', score: 1120000 },
    { name: 'PIP', score: 980000 },
    { name: 'ADA', score: 640000 },
    { name: 'YOU', score: 520000, you: true },
  ];
  ctx.font = '16px system-ui, sans-serif';
  for (const r of rows) {
    if (r.you) {
      ctx.fillStyle = '#ffe08a';
      ctx.fillRect(x0 + 28, y - 18, w - 56, 26);
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = r.you ? '#1a0f06' : '#3a2410';
    ctx.fillText(r.name, x0 + 40, y);
    ctx.textAlign = 'right';
    ctx.fillText(r.score.toLocaleString('en-US'), x0 + w - 40, y);
    y += 28;
  }
  ctx.textAlign = 'center';
  ctx.font = '13px system-ui, sans-serif';
  ctx.fillStyle = '#6b4a2a';
  ctx.fillText('460,000 to pass PIP — the GRAND EXPRESS jackpot pays 250,000', 480, y + 6);
  ctx.restore();
}

export function drawGameOver(ctx, game) {
  ctx.save();
  ctx.fillStyle = 'rgba(10, 6, 3, 0.78)';
  ctx.fillRect(0, 0, GAME_W, 1280);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffc93c';
  ctx.font = 'bold 44px system-ui, sans-serif';
  ctx.fillText('END OF SHIFT', 480, 560);
  ctx.fillStyle = '#fff3d6';
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.fillText(game.scoring.score.toLocaleString('en-US'), 480, 616);
  ctx.font = '18px system-ui, sans-serif';
  ctx.fillStyle = '#d9a441';
  const best = game.stats.bestCombo;
  ctx.fillText(`Best combo ×${best}  •  Balls saved ${game.stats.ballsSaved}  •  Longest ball ${game.stats.longestBallS.toFixed(1)}s`, 480, 656);
  ctx.fillStyle = '#8a6a3a';
  ctx.font = '16px system-ui, sans-serif';
  ctx.fillText('PRESS ENTER TO PLAY AGAIN', 480, 700);
  ctx.restore();
}

export function drawAttract(ctx, game) {
  ctx.save();
  ctx.fillStyle = 'rgba(10, 6, 3, 0.55)';
  ctx.fillRect(0, 0, GAME_W, 1280);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffc93c';
  ctx.font = 'bold 64px system-ui, sans-serif';
  ctx.fillText('STEAMWORKS', 480, 520);
  ctx.fillStyle = '#fff3d6';
  ctx.font = '22px system-ui, sans-serif';
  ctx.fillText('A steam railyard at dusk — shovel coal, build steam,', 480, 566);
  ctx.fillText('stoke the boiler and run the GRAND EXPRESS.', 480, 596);
  ctx.fillStyle = '#d9a441';
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.fillText('PRESS ENTER TO PLAY', 480, 660);
  ctx.font = '15px system-ui, sans-serif';
  ctx.fillStyle = '#8a6a3a';
  ctx.fillText('Z / SLASH flip  •  SPACE plunger  •  N nudge', 480, 700);
  ctx.restore();
}
