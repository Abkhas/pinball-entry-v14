// bumpers.js — three coal poppers under the locomotive. A hit kicks the ball
// away, pays, and stokes the fire: ten pops finish the STOKE THE FIRE job.
import { POP_BUMPER_VALUE } from './constants.js';

export function makePoppers() {
  return [
    { x: 300, y: 500, r: 30, flash: 0, cooldown: 0, id: 'pop-l' },
    { x: 480, y: 452, r: 34, flash: 0, cooldown: 0, id: 'pop-c' },
    { x: 660, y: 500, r: 30, flash: 0, cooldown: 0, id: 'pop-r' },
  ];
}

// A popper hit: kick + pay. Returns the value paid, or 0 when cooling down.
export function popperHit(p, b) {
  if (p.cooldown > 0) return 0;
  p.cooldown = 0.12;
  p.flash = 8;
  const dx = b.x - p.x;
  const dy = b.y - p.y;
  const d = Math.hypot(dx, dy) || 1;
  const kick = 620;
  b.vx = (dx / d) * kick;
  b.vy = (dy / d) * kick - 120;
  return POP_BUMPER_VALUE;
}

export function tickPoppers(poppers, dt) {
  for (const p of poppers) {
    if (p.cooldown > 0) p.cooldown -= dt;
    if (p.flash > 0) p.flash--;
  }
}
