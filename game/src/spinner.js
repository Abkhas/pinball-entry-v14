// spinner.js — the signal spinner on the main line. Each full turn pays and
// counts toward the SIGNAL BOX job; eight turns finish it.
import { SPINNER_VALUE } from './constants.js';

export function makeSpinner() {
  return {
    x: 480, y: 648, len: 52,
    angle: 0, spin: 0, turns: 0, paidTurns: 0,
    flash: 0,
  };
}

// Spin the spinner from a ball pass: the ball's sideways speed becomes spin.
export function spinSpinner(sp, b) {
  const s = Math.abs(b.vx);
  if (s < 120) return 0;
  sp.spin = Math.max(sp.spin, Math.min(26, s / 60));
  sp.flash = 4;
  return 0;
}

export function tickSpinner(sp, dt) {
  if (sp.spin <= 0.01) { sp.spin = 0; return; }
  sp.angle += sp.spin * dt;
  sp.spin *= Math.pow(0.12, dt);
  if (sp.angle >= Math.PI * 2) {
    sp.angle -= Math.PI * 2;
    sp.turns++;
    return SPINNER_VALUE;
  }
  return 0;
}

// Paid spinner value for the conductor's score log, one turn at a time.
export function tickSpinnerPaid(game, dt) {
  const v = tickSpinner(game.spinner, dt);
  if (v > 0) {
    game.spinner.paidTurns++;
    return v;
  }
  return 0;
}
