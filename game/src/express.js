// express.js — GRAND EXPRESS multiball. Three balls on the main line; the
// express ramp gate pays the 250,000 JACKPOT while the multiball runs, and
// each jackpot re-lights after the next freight lock. The jackpot is the
// top of the economy: coal -> steam -> boiler -> ladder -> locks -> jackpot.
import { GRAND_JACKPOT } from './constants.js';
import { addScore } from './scoring.js';
import { showBanner } from './modes.js';

export function makeExpress() {
  return {
    active: false,
    jackpotLit: false,
    jackpotsPaid: 0,
    spawned: false,
    ballsServed: 0,
  };
}

export function startGrandExpress(game) {
  const e = game.express;
  e.active = true;
  e.jackpotLit = true;
  e.spawned = true;
  showBanner(game, 'GRAND EXPRESS — MULTIBALL!', 'Three balls on the main line — the express ramp pays the 250,000 JACKPOT');
}

export function payJackpot(game) {
  const e = game.express;
  if (!e.active || !e.jackpotLit) return 0;
  e.jackpotLit = false;
  e.jackpotsPaid++;
  addScore(game, GRAND_JACKPOT, 480, 596, 'GRAND EXPRESS JACKPOT');
  showBanner(game, `GRAND EXPRESS JACKPOT +${GRAND_JACKPOT.toLocaleString('en-US')}!`, 'Lock another freight car to re-light the jackpot');
  return GRAND_JACKPOT;
}

export function relightJackpot(game) {
  const e = game.express;
  if (e.active && !e.jackpotLit) {
    e.jackpotLit = true;
    game.modes.jackpotLit = true;
  }
}

export function endGrandExpress(game) {
  const e = game.express;
  e.active = false;
  e.jackpotLit = false;
  game.modes.multiball = false;
  game.modes.jackpotLit = false;
}

export function tickExpress(game, dt) {
  const e = game.express;
  if (!e.active) return;
  // The multiball ends when only one ball is left in play.
  if (game.balls.length <= 1 && game.phase === 'playing') {
    endGrandExpress(game);
  }
}
