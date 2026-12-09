// lanes.js — the W-A-T rollovers of the water tower. Lighting all three
// finishes the WATER TOWER job and lights the WATER station on the tour.
import { ROLLOVER_VALUE } from './constants.js';

export function tickRollovers(rollovers) {
  for (const r of rollovers) if (r.flash > 0) r.flash--;
}

// A ball rolling over an unlit button lights it. Returns the rollover or null.
export function rolloverHit(rollovers, b) {
  for (const r of rollovers) {
    if (r.lit) continue;
    const d = Math.hypot(b.x - r.x, b.y - r.y);
    if (d < r.r + b.r) {
      r.lit = true;
      r.flash = 8;
      return r;
    }
  }
  return null;
}

export function rolloversAllLit(rollovers) {
  return rollovers.every((r) => r.lit);
}

export function resetRollovers(rollovers) {
  for (const r of rollovers) { r.lit = false; r.flash = 0; }
}

export function rolloverValue() {
  return ROLLOVER_VALUE;
}
