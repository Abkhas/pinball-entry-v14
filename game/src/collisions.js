// collisions.js — one pass over every ball against every wall, post, bumper,
// target, rollover, sling, spinner and flipper. Cooldowns keep a bumper or
// sling from re-triggering on the same touch. Speed is capped after every
// collision so a flipper snap can never tunnel the ball through a wall.
import { collideSegment, collideCircle, collideFlipper, clampSpeed } from './physics.js';
import { popperHit } from './bumpers.js';
import { bankHit, freightHit, bankComplete, resetBank } from './targets.js';
import { rolloverHit, rolloversAllLit, resetRollovers } from './lanes.js';
import { spinSpinner } from './spinner.js';
import { addScore, aimedHit } from './scoring.js';
import { bumpMission, onBankComplete, onFreightLock, lightStation } from './modes.js';
import { payJackpot, relightJackpot } from './express.js';
import { RAMP_VALUE, SLING_VALUE, TARGET_VALUE, ROLLOVER_VALUE, SPINNER_VALUE } from './constants.js';
import { sfx } from './audio.js';

export function collideBall(game, b) {
  const t = game.table;
  for (const w of t.walls) collideSegment(b, w[0], w[1], w[2], w[3]);
  for (const p of t.posts) collideCircle(b, p.x, p.y, p.r);
  for (const f of [game.flippers.left, game.flippers.right]) collideFlipper(b, f);

  // Coal poppers: kick, pay, stoke.
  for (const p of game.poppers) {
    const d = Math.hypot(b.x - p.x, b.y - p.y);
    if (d < p.r + b.r) {
      const v = popperHit(p, b);
      if (v > 0) {
        addScore(game, v, p.x, p.y - 40, 'COAL POPPER');
        aimedHit(game);
        bumpMission(game, 'stoke');
        sfx.pop();
      }
    }
  }

  // C-O-A-L drop bank.
  const hit = bankHit(game.bank, b);
  if (hit) {
    addScore(game, TARGET_VALUE, hit.x, hit.y - 30, `COAL ${hit.letter}`);
    aimedHit(game);
    bumpMission(game, 'shovel');
    sfx.target();
    if (bankComplete(game.bank)) {
      onBankComplete(game);
      sfx.bank();
      resetBank(game.bank);
    }
  }

  // Freight lock targets.
  const fr = freightHit(game.freight, b);
  if (fr) {
    addScore(game, TARGET_VALUE, fr.x, fr.y - 30, `FREIGHT CAR ${fr.car}`);
    aimedHit(game);
    sfx.target();
    onFreightLock(game);
    relightJackpot(game);
  }

  // W-A-T rollovers.
  const ro = rolloverHit(t.rollovers, b);
  if (ro) {
    addScore(game, ROLLOVER_VALUE, ro.x, ro.y - 26, `WATER ${ro.letter}`);
    aimedHit(game);
    sfx.rollover();
    if (rolloversAllLit(t.rollovers)) {
      bumpMission(game, 'water');
      lightStation(game, 'water');
      resetRollovers(t.rollovers);
    }
  }

  // Signal spinner: a sideways pass spins it. One mission bump per fresh
  // spin, so a long pass through the gate cannot farm the job.
  if (Math.abs(b.x - game.spinner.x) < 14 && Math.abs(b.y - game.spinner.y) < game.spinner.len) {
    if (Math.abs(b.vx) > 120 && game.spinner.spin < 1) {
      spinSpinner(game.spinner, b);
      bumpMission(game, 'signal');
      lightStation(game, 'signal');
      sfx.spinner();
    }
  }

  // Slingshots: kick the ball away with a cooldown.
  for (const s of t.slings) {
    if (s.cooldown > 0) continue;
    const d = Math.hypot(b.x - s.cx, b.y - s.cy);
    if (d < s.r) {
      s.cooldown = 0.25;
      s.flash = 6;
      const dx = b.x - s.cx;
      const dy = b.y - s.cy;
      const dd = Math.hypot(dx, dy) || 1;
      b.vx = (dx / dd) * 520;
      b.vy = (dy / dd) * 520 - 160;
      addScore(game, SLING_VALUE, s.cx, s.cy - 40, 'SLINGSHOT');
      aimedHit(game);
      bumpMission(game, 'switch');
      lightStation(game, 'switch');
      sfx.sling();
    }
  }

  // Express ramp gate: crossing the crown of the ramp pays the ramp value,
  // and pays the 250,000 jackpot while GRAND EXPRESS runs.
  const g = t.expressGate;
  const gd = Math.hypot(b.x - g.x, b.y - g.y);
  if (gd < g.r && !b.gateHit) {
    b.gateHit = true;
    if (game.express.active && game.express.jackpotLit) {
      payJackpot(game);
      sfx.jackpot();
    } else {
      addScore(game, RAMP_VALUE, g.x, g.y - 40, 'EXPRESS RAMP');
      aimedHit(game);
      bumpMission(game, 'express');
      lightStation(game, 'ticket');
      sfx.ramp();
    }
  } else if (gd >= g.r + 30) {
    b.gateHit = false;
  }

  clampSpeed(b);
}

export function tickCollisionFx(game, dt) {
  for (const s of game.table.slings) {
    if (s.cooldown > 0) s.cooldown -= dt;
    if (s.flash > 0) s.flash--;
  }
}
