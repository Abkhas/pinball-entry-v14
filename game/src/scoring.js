// scoring.js — score, multiplier and combo. The multiplier climbs on
// consecutive aimed hits and steps DOWN only on a whiff or a drain, never
// on a timer. A whiff is a flipper snap that hits nothing aimed within 0.9s.
import { MULTIPLIER_MAX } from './constants.js';

export const SCORE_LOG = [];

export function makeScoring() {
  return {
    score: 0,
    multiplier: 1,
    combo: 0,
    hitsSinceFlipper: 0,
    whiffTimer: 0, // seconds left for the last snap to find a target
    whiffArmed: false,
    popups: [], // {x, y, text, life, maxLife}
  };
}

export function logScore(text) {
  SCORE_LOG.push(text);
  if (SCORE_LOG.length > 60) SCORE_LOG.shift();
}

export function addScore(game, value, x, y, label) {
  const paid = value * game.scoring.multiplier;
  game.scoring.score += paid;
  if (x !== undefined) {
    game.scoring.popups.push({
      x, y, text: `+${paid.toLocaleString('en-US')}`,
      life: 1.1, maxLife: 1.1,
    });
  }
  if (label) logScore(`${label} +${paid.toLocaleString('en-US')}`);
  return paid;
}

// An aimed hit: combo climbs, the whiff clock is cancelled, the multiplier
// climbs one rung per 4 combo.
export function aimedHit(game) {
  const s = game.scoring;
  s.combo++;
  s.hitsSinceFlipper++;
  s.whiffArmed = false;
  s.whiffTimer = 0;
  const want = Math.min(MULTIPLIER_MAX, 1 + Math.floor(s.combo / 4));
  if (want > s.multiplier) s.multiplier = want;
}

// A flipper snap arms the whiff clock: 0.9s to hit something aimed.
export function armWhiff(game) {
  const s = game.scoring;
  s.whiffArmed = true;
  s.whiffTimer = 0.9;
}

export function tickScoring(scoring, dt) {
  if (scoring.whiffArmed) {
    scoring.whiffTimer -= dt;
    if (scoring.whiffTimer <= 0) {
      scoring.whiffArmed = false;
      scoring.combo = 0;
      if (scoring.multiplier > 1) scoring.multiplier--;
    }
  }
  for (const p of scoring.popups) p.life -= dt;
  scoring.popups = scoring.popups.filter((p) => p.life > 0);
}

export function drainPenalty(game) {
  const s = game.scoring;
  s.combo = 0;
  if (s.multiplier > 1) s.multiplier--;
}
