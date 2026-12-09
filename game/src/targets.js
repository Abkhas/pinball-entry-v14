// targets.js — the C-O-A-L drop bank and the three freight-car lock targets.
// Dropping all four C-O-A-L targets banks one STEAM; three freight locks
// together start the GRAND EXPRESS multiball.
import { TARGET_VALUE } from './constants.js';

export function makeDropBank() {
  const letters = ['C', 'O', 'A', 'L'];
  return {
    targets: letters.map((letter, i) => ({
      x: 280 + i * 133, y: 560, w: 56, h: 34,
      letter, down: false, fall: 0, flash: 0,
    })),
    completions: 0, // bank completions banked this ball
  };
}

export function makeFreightTargets() {
  return [0, 1, 2].map((i) => ({
    x: 300 + i * 180, y: 782, w: 64, h: 30,
    car: i + 1, lit: false, flash: 0,
  }));
}

export function tickBank(bank) {
  for (const t of bank.targets) {
    if (t.down && t.fall < 1) t.fall = Math.min(1, t.fall + 0.12);
    if (!t.down && t.fall > 0) t.fall = Math.max(0, t.fall - 0.12);
    if (t.flash > 0) t.flash--;
  }
}

export function tickFreight(freight) {
  for (const f of freight) if (f.flash > 0) f.flash--;
}

// Drop-bank hit test: the ball overlapping a standing target drops it.
// Returns the target hit, or null.
export function bankHit(bank, b) {
  for (const t of bank.targets) {
    if (t.down) continue;
    if (Math.abs(b.x - t.x) < t.w / 2 + b.r && Math.abs(b.y - t.y) < t.h / 2 + b.r) {
      t.down = true;
      t.flash = 8;
      return t;
    }
  }
  return null;
}

export function freightHit(freight, b) {
  for (const f of freight) {
    if (f.lit) continue;
    if (Math.abs(b.x - f.x) < f.w / 2 + b.r && Math.abs(b.y - f.y) < f.h / 2 + b.r) {
      f.lit = true;
      f.flash = 8;
      return f;
    }
  }
  return null;
}

export function bankComplete(bank) {
  return bank.targets.every((t) => t.down);
}

export function resetBank(bank) {
  for (const t of bank.targets) { t.down = false; t.fall = 0; }
}

export function targetValue() {
  return TARGET_VALUE;
}
