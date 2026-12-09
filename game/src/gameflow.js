// gameflow.js — the ball lifecycle: serve, play, drain, save, bonus, next
// ball, game over. A drain during STEAM SAVE is forgiven; a drain during
// GRAND EXPRESS only ends the multiball while balls remain.
import { makeBall, stepBall, pushTrail } from './physics.js';
import { collideBall } from './collisions.js';
import { stageBall, trySkillShot, PLUNGER_X, PLUNGER_REST_Y } from './plunger.js';
import { armBallSave, tryBallSave } from './ballsave.js';
import { drainPenalty } from './scoring.js';
import { startBonus } from './bonus.js';
import { endGrandExpress } from './express.js';
import { addScore } from './scoring.js';
import { paySkillShot } from './modes.js';
import { BALLS_PER_GAME, MULTIBALL_BALLS } from './constants.js';
import { sfx } from './audio.js';

// One ball, one fixed step. Returns true when the ball drained this step.
export function tickBall(game, b, dt, announce) {
  stepBall(b, dt, (bb) => collideBall(game, bb));
  pushTrail(b);

  const sk = trySkillShot(game, b);
  if (sk) paySkillShot(game, sk.tier);

  if (b.y > game.table.drainY) {
    return onDrain(game, b, announce);
  }
  return false;
}

export function onDrain(game, b, announce) {
  game.balls = game.balls.filter((x) => x !== b);
  drainPenalty(game);
  if (tryBallSave(game, performance.now())) {
    serveBall(game, true);
    if (announce) announce('STEAM SAVE — ball served again!');
    sfx.save();
    return false;
  }
  sfx.drain();
  if (game.balls.length > 0) {
    // Multiball: balls remain, play goes on.
    if (game.balls.length <= 1 && game.express.active) endGrandExpress(game);
    return false;
  }
  // Last ball gone: bonus count-up, then the next ball or game over.
  const total = startBonus(game);
  game.phase = 'bonus';
  game.bonusTotal = total;
  if (announce) announce('Ball over — bonus counting up.');
  return true;
}

export function serveBall(game, rescued = false) {
  const b = makeBall(PLUNGER_X, PLUNGER_REST_Y);
  game.balls = [b];
  stageBall(game.plunger);
  if (!rescued) armBallSave(game.ballSave, performance.now());
  game.stats.ballStartT = game.time;
  return b;
}

export function serveMultiball(game) {
  // The extra balls join from the top of the orbit, already moving down
  // the table — never inside the plunger lane, never outside the walls.
  const spots = [
    { x: 240, y: 260, vx: 180, vy: 120 },
    { x: 720, y: 260, vx: -180, vy: 120 },
  ];
  for (const s of spots) {
    const b = makeBall(s.x, s.y);
    b.vx = s.vx;
    b.vy = s.vy;
    game.balls.push(b);
  }
  game.express.ballsServed = MULTIBALL_BALLS;
  sfx.multiball();
}

export function nextBallOrGameOver(game, announce) {
  if (game.bonusTotal) {
    game.scoring.score += game.bonusTotal;
    game.bonusTotal = 0;
  }
  game.phase = 'playing';
  if (game.ballNumber >= BALLS_PER_GAME) {
    game.phase = 'gameover';
    if (announce) announce(`Game over — final score ${game.scoring.score.toLocaleString('en-US')}.`);
    sfx.gameover();
    return;
  }
  game.ballNumber++;
  game.scoring.multiplier = 1;
  game.scoring.combo = 0;
  game.modes.steam = 0;
  game.modes.locks = 0;
  game.modes.jackpotLit = false;
  game.modes.spawned = false;
  game.express.active = false;
  game.express.jackpotLit = false;
  game.express.spawned = false;
  serveBall(game);
  if (announce) announce(`Ball ${game.ballNumber} — serve!`);
}

export function tickBallClock(game) {
  const alive = game.balls[0];
  if (alive && game.phase === 'playing') {
    const t = game.time - game.stats.ballStartT;
    if (t > game.stats.longestBallS) game.stats.longestBallS = t;
  }
}
