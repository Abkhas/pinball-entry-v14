// controls.js — what the keys DO in each phase. Enter starts the game,
// Space charges and releases the plunger, Z/Slash snap the flippers, N
// nudges the table (too much nudging tilts).
import { startCharge, releasePlunger } from './plunger.js';
import { serveBall } from './gameflow.js';
import { armWhiff } from './scoring.js';
import { sfx } from './audio.js';

export function bindControls(game, input, announce) {
  game._controls = { input, announce, nudgeCount: 0, tiltUntil: 0 };
}

export function tickControls(game, dt) {
  const c = game._controls;
  if (!c) return;
  const input = c.input;
  if (game.tilted) {
    input.leftDown = false;
    input.rightDown = false;
  }
  if (input.enterPressed) {
    input.enterPressed = false;
    if (game.phase === 'attract') {
      game.phase = 'playing';
      game.ballNumber = 1;
      serveBall(game);
      if (c.announce) c.announce('Ball 1 — pull the plunger with Space!');
    } else if (game.phase === 'gameover') {
      location.reload();
    }
  }
  // Plunger: hold Space to charge, release to launch.
  if (game.phase === 'playing' && game.plunger.ballStaged) {
    if (input.spaceDown && !game.plunger.charging) {
      startCharge(game.plunger);
    } else if (!input.spaceDown && game.plunger.charging) {
      const b = game.balls[0];
      if (b) {
        game.launchSpeed = releasePlunger(game.plunger, b);
        sfx.launch();
      }
    }
  }
  // Nudge: one queued nudge per press; three quick nudges tilt.
  if (input.nudgeQueued !== 0 && game.phase === 'playing') {
    const dir = input.nudgeQueued;
    input.nudgeQueued = 0;
    c.nudgeCount++;
    if (c.nudgeCount >= 3) {
      game.tilted = true;
      game.tiltUntil = game.time + 2.5;
      c.nudgeCount = 0;
      sfx.tilt();
      if (c.announce) c.announce('TILT! Flippers dead for a moment.');
    } else {
      for (const b of game.balls) b.vx += dir * 160;
      sfx.nudge();
      setTimeout(() => { c.nudgeCount = Math.max(0, c.nudgeCount - 1); }, 2500);
    }
  }
  if (game.tilted && game.time > game.tiltUntil) game.tilted = false;
}
