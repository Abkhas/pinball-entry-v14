// foreground.js — the front rail and the apron card: painted last over the
// lowest playfield elements so the table reads as a real machine. Also the
// STEAM SAVE countdown ribbon and the tilt flash.
export function drawForeground(ctx, game, t) {
  // Front rail across the bottom.
  ctx.save();
  ctx.fillStyle = '#2a1a10';
  ctx.fillRect(48, 1170, 864, 14);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(48, 1170, 864, 3);
  ctx.restore();
  // STEAM SAVE ribbon.
  if (game.ballSave.active && game.phase === 'playing') {
    const left = Math.max(0, (game.ballSave.until - performance.now()) / 1000);
    ctx.save();
    ctx.fillStyle = 'rgba(26, 15, 6, 0.85)';
    ctx.fillRect(330, 1120, 300, 26);
    ctx.strokeStyle = '#80ed99';
    ctx.lineWidth = 2;
    ctx.strokeRect(330, 1120, 300, 26);
    ctx.fillStyle = '#80ed99';
    ctx.font = 'bold 15px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`STEAM SAVE ${left.toFixed(1)}s`, 480, 1138);
    ctx.restore();
  }
  // Tilt flash.
  if (game.tilted) {
    ctx.save();
    ctx.globalAlpha = 0.25 + 0.1 * Math.sin(t * 20);
    ctx.fillStyle = '#e63946';
    ctx.fillRect(0, 0, 960, 1280);
    ctx.restore();
    ctx.save();
    ctx.fillStyle = '#fff3d6';
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TILT!', 480, 640);
    ctx.restore();
  }
}
