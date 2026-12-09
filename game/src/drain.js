// drain.js — the drain line and the outlanes. A ball past the drain line is
// gone unless STEAM SAVE catches it; the plunger lane never drains.
import { inPlungerLane } from './table.js';

export function isDrained(game, b) {
  if (inPlungerLane(b)) return false;
  return b.y > game.table.drainY;
}

export function outlaneSide(b) {
  if (b.x < 150) return 'left';
  if (b.x > 810) return 'right';
  return null;
}
