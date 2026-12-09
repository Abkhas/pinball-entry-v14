// ballsave.js — STEAM SAVE: the first 5 seconds of a ball, a drain is
// forgiven and the ball is served again. One save per ball, never farmed.
import { BALL_SAVE_MS } from './constants.js';

export function makeBallSave() {
  return {
    active: false,
    until: 0,
    used: false,
    savedCount: 0,
  };
}

export function armBallSave(save, now) {
  save.active = true;
  save.until = now + BALL_SAVE_MS;
  save.used = false;
}

export function tickBallSave(save, now) {
  if (save.active && now > save.until) save.active = false;
}

// A drain while the save is live: rescue the ball. Returns true when saved.
export function tryBallSave(game, now) {
  const s = game.ballSave;
  if (s.active && !s.used) {
    s.used = true;
    s.active = false;
    s.savedCount++;
    game.stats.ballsSaved++;
    return true;
  }
  return false;
}
