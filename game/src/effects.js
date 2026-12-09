// effects.js — small one-shot flourishes: a puff of steam where a bumper
// pops, a spark burst where a target drops. Kept tiny; the popups in
// scoring.js carry the numbers.
export function makeEffects() {
  return { puffs: [], sparks: [] };
}

export function addPuff(fx, x, y) {
  fx.puffs.push({ x, y, life: 0.6, maxLife: 0.6, r: 8 });
  if (fx.puffs.length > 12) fx.puffs.shift();
}

export function addSparks(fx, x, y) {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    fx.sparks.push({ x, y, vx: Math.cos(a) * 140, vy: Math.sin(a) * 140, life: 0.4, maxLife: 0.4 });
  }
  if (fx.sparks.length > 40) fx.sparks.splice(0, fx.sparks.length - 40);
}

export function tickEffects(fx, dt) {
  for (const p of fx.puffs) { p.life -= dt; p.r += 40 * dt; }
  fx.puffs = fx.puffs.filter((p) => p.life > 0);
  for (const s of fx.sparks) {
    s.life -= dt;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
  }
  fx.sparks = fx.sparks.filter((s) => s.life > 0);
}

export function drawEffects(ctx, fx) {
  ctx.save();
  for (const p of fx.puffs) {
    ctx.globalAlpha = (p.life / p.maxLife) * 0.35;
    ctx.fillStyle = '#fff3d6';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const s of fx.sparks) {
    ctx.globalAlpha = s.life / s.maxLife;
    ctx.fillStyle = '#ffc93c';
    ctx.beginPath();
    ctx.arc(s.x, s.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
