// main.js — the conductor. Boot, the fixed-timestep loop, and the wiring:
// every tick it asks each single-job module to do its job, in order, and
// every frame it asks the draw modules to paint. It does no collisions, no
// rails, no drains, no jobs, no multiball, no bonus and no game over itself.
import { GAME_W, GAME_H, FIXED_DT } from './constants.js';
import { makeGame, applyStagedState } from './state.js';
import { tickCollisionFx } from './collisions.js';
import { nextBallOrGameOver, tickBall, tickBallClock, serveMultiball } from './gameflow.js';
import { tickModesExtra, maybeSpawnMultiball } from './modes.js';
import { tickExpress, startGrandExpress } from './express.js';
import { tickBallSave } from './ballsave.js';
import { tickBonus } from './bonus.js';
import { tickBank, tickFreight } from './targets.js';
import { tickScoring, SCORE_LOG, armWhiff } from './scoring.js';
import { tickSpinnerPaid } from './spinner.js';
import { tickPlunger } from './plunger.js';
import { tickPoppers } from './bumpers.js';
import { tickRollovers } from './lanes.js';
import { tickEffects } from './effects.js';
import { makeInput, bindInput } from './input.js';
import { bindControls, tickControls } from './controls.js';
import { drawBackdrop } from './backdrop.js';
import { drawSkyline } from './skyline.js';
import { drawTable } from './table-art.js';
import { drawFeatures } from './features.js';
import { drawRampDressing } from './ramps.js';
import { drawBall } from './ball.js';
import { drawFlippers, drawPopups, drawAimGuide } from './pieces.js';
import { drawEffects } from './effects.js';
import { drawForeground } from './foreground.js';
import { drawHud, drawBanner, drawWobble, drawProofScreen, drawGameOver, drawBonusLine, drawAttract } from './hud.js';
import { sfx } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = GAME_W;
canvas.height = GAME_H;

const game = makeGame();
window.__steamworks = game;
window.__scoreLog = SCORE_LOG;
const input = makeInput();
bindInput(input, canvas);

// ---- shot staging: ?shot=cover|aim|proof|grandprize&seed=1 -----------------
const params = new URLSearchParams(location.search);
const shotName = params.get('shot');
if (shotName) {
  applyStagedState(game, shotName);
  document.title = `STEAMWORKS — ${shotName}`;
}
const statusEl = document.getElementById('status');
function announce(msg) {
  if (statusEl) statusEl.textContent = msg;
}
bindControls(game, input, announce);

// ---- update: one fixed step, each module doing its own job ------------------
function update(dt) {
  game.time += dt;
  const g = game;
  tickControls(g, dt);
  // Flippers follow the input; a fresh press snaps with a sound and arms
  // the whiff clock.
  g.flippers.left.held = input.leftDown;
  g.flippers.right.held = input.rightDown;
  g.flippers.left.update(dt);
  g.flippers.right.update(dt);
  if (input.leftDown && !g.flippers.left.wasDown) { sfx.flipper(); armWhiff(g); }
  if (input.rightDown && !g.flippers.right.wasDown) { sfx.flipper(); armWhiff(g); }
  g.flippers.left.wasDown = input.leftDown;
  g.flippers.right.wasDown = input.rightDown;

  tickPlunger(g.plunger, dt);
  tickModesExtra(g, dt);
  tickScoring(g.scoring, dt);
  tickCollisionFx(g, dt);
  tickBank(g.bank);
  tickFreight(g.freight);
  tickPoppers(g.poppers, dt);
  tickRollovers(g.table.rollovers);
  tickEffects(g.fx, dt);
  tickExpress(g, dt);
  tickBallSave(g.ballSave, performance.now());
  const spinPaid = tickSpinnerPaid(g, dt);
  if (spinPaid > 0) {
    g.scoring.score += spinPaid * g.scoring.multiplier;
  }
  if (g.scoring.combo > g.stats.bestCombo) g.stats.bestCombo = g.scoring.combo;

  if (g.phase === 'bonus') {
    tickBonus(g.bonus, dt, () => nextBallOrGameOver(g, announce));
    return;
  }
  if (g.phase !== 'playing') return;

  if (g.modes.multiball && !g.modes.spawned) {
    g.modes.spawned = true;
    startGrandExpress(g);
    serveMultiball(g);
  }
  for (const b of [...g.balls]) {
    if (tickBall(g, b, dt, announce)) return;
  }
  tickBallClock(g);
}

// ---- render: the draw modules, in paint order -------------------------------
function render() {
  ctx.clearRect(0, 0, GAME_W, GAME_H);
  const t = game.frozen ? game.frozenT : game.time;
  drawBackdrop(ctx, t);
  drawSkyline(ctx, t);
  drawTable(ctx, game, t);
  drawFeatures(ctx, game, t);
  drawRampDressing(ctx, game, t);
  drawAimGuide(ctx, game.aimGuide);
  drawFlippers(ctx, game.flippers);
  game.balls.forEach((b, i) => drawBall(ctx, b, i));
  drawEffects(ctx, game.fx);
  drawPopups(ctx, game.scoring.popups);
  drawHud(ctx, game);
  drawBanner(ctx, game);
  drawWobble(ctx, game);
  drawBonusLine(ctx, game);
  drawForeground(ctx, game, t);
  if (game.showProof) drawProofScreen(ctx, game);
  if (game.phase === 'attract' && !game.frozen) drawAttract(ctx, game);
  if (game.phase === 'gameover' && !game.frozen) drawGameOver(ctx, game);
}

// ---- loop: fixed timestep, capped catch-up ----------------------------------
let last = performance.now();
let acc = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!game.frozen) {
    acc += dt;
    let steps = 0;
    while (acc >= FIXED_DT && steps < 8) {
      update(FIXED_DT);
      acc -= FIXED_DT;
      steps++;
    }
    if (steps === 8) acc = 0;
  }
  render();
  requestAnimationFrame(frame);
}
announce('STEAMWORKS — a steam railyard at dusk. Press ENTER to play.');
requestAnimationFrame(frame);
