// state.js — the game state and its staged states. One consistent save state
// across all four shots: the same game's story, score climbing, ball 1 -> 2
// -> 2 -> 3, multiplier and jobs only moving in the story's direction.
// Staging loads REAL game states (the same states live play reaches), so the
// proof screen and the staged frames are the game, not a mock.
import { makeBall } from './physics.js';
import { makeFlippers } from './flippers.js';
import { makePlunger } from './plunger.js';
import { buildTable } from './table.js';
import { makePoppers } from './bumpers.js';
import { makeDropBank, makeFreightTargets } from './targets.js';
import { makeSpinner } from './spinner.js';
import { makeScoring } from './scoring.js';
import { makeModes } from './modes.js';
import { makeExpress } from './express.js';
import { makeBallSave } from './ballsave.js';
import { makeBonus } from './bonus.js';
import { makeSkillShot } from './skillshot.js';
import { makeEffects } from './effects.js';

export function makeStats() {
  return {
    longestBallS: 0,
    ballsSaved: 0,
    bestCombo: 0,
    ballStartT: 0,
  };
}

export function makeGame() {
  return {
    phase: 'attract', // attract | playing | bonus | gameover
    showProof: false,
    frozen: false, // staged shot: render only, no physics
    frozenT: 0,
    bonusLine: null,
    bonusTotal: 0,
    time: 0,
    balls: [],
    ballNumber: 1,
    tilted: false,
    tiltUntil: 0,
    flippers: makeFlippers(),
    plunger: makePlunger(),
    table: buildTable(),
    poppers: makePoppers(),
    bank: makeDropBank(),
    freight: makeFreightTargets(),
    spinner: makeSpinner(),
    scoring: makeScoring(),
    modes: makeModes(),
    express: makeExpress(),
    ballSave: makeBallSave(),
    bonus: makeBonus(),
    skill: makeSkillShot(),
    fx: makeEffects(),
    aimGuide: null,
    stats: makeStats(),
    launchSpeed: 0,
    _controls: null,
  };
}

function setBallAt(game, x, y, vx, vy) {
  const b = makeBall(x, y);
  b.vx = vx;
  b.vy = vy;
  game.balls = [b];
  return b;
}

function setMission(game, id, progress, done) {
  const m = game.modes.missions.find((mm) => mm.id === id);
  if (m) { m.progress = progress; m.done = done; }
}

function lightStation(game, id) {
  const st = game.modes.tour.stations.find((s) => s.id === id);
  if (st) st.lit = true;
}

// Shot 1 — COVER. Full table, ball mid-flight toward the lit EXPRESS ramp,
// left flipper snapped up, a coal popper flashing with +250.
export function stageCover(game) {
  game.phase = 'playing';
  game.frozen = true;
  game.frozenT = 1.35;
  game.scoring.score = 95000;
  game.ballNumber = 1;
  game.scoring.multiplier = 2;
  game.scoring.combo = 2;
  game.modes.steam = 1;
  game.modes.boiler = 0;
  game.modes.rung = 0;
  game.modes.locks = 1;
  setMission(game, 'shovel', 2, false);
  setMission(game, 'water', 1, false);
  game.bank.targets[0].down = true;
  game.bank.targets[0].fall = 1;
  game.bank.targets[1].down = true;
  game.bank.targets[1].fall = 1;
  game.table.rollovers[0].lit = true;
  game.poppers[2].flash = 8;
  game.freight[0].lit = true;
  game.scoring.popups.push({ x: 480, y: 330, text: '+250', life: 0.8, maxLife: 1.1 });
  lightStation(game, 'coal');
  game.flippers.left.snap();
  game.flippers.left.angle = game.flippers.left.upAngle;
  game.flippers.left.angularVel = 0;
  const b = setBallAt(game, 430, 400, 260, -640);
  b.trail = [
    { x: 412, y: 448 }, { x: 396, y: 496 }, { x: 382, y: 544 },
    { x: 370, y: 592 }, { x: 360, y: 640 },
  ];
  game.stats.longestBallS = 18.4;
  game.stats.ballsSaved = 0;
  game.stats.bestCombo = 3;
}

// Shot 2 — CONTROL / AIM. Ball cradled on the right flipper, plunger held
// compressed at 68% in the MEDIUM skill tier, faint aim guide to the SIGNAL
// spinner, right sling still flashing from the last kick.
export function stageAim(game) {
  game.phase = 'playing';
  game.frozen = true;
  game.frozenT = 2.6;
  game.scoring.score = 310000;
  game.ballNumber = 2;
  game.scoring.multiplier = 3;
  game.scoring.combo = 4;
  game.modes.steam = 2;
  game.modes.boiler = 1;
  game.modes.rung = 1; // REGIONAL service
  game.modes.locks = 2;
  setMission(game, 'shovel', 4, true);
  setMission(game, 'water', 2, false);
  setMission(game, 'stoke', 7, false);
  game.bank.targets[0].down = true;
  game.bank.targets[0].fall = 1;
  game.bank.targets[1].down = true;
  game.bank.targets[1].fall = 1;
  game.bank.targets[2].down = true;
  game.bank.targets[2].fall = 1;
  game.bank.completions = 1;
  game.table.rollovers[0].lit = true;
  game.table.rollovers[1].lit = true;
  game.freight[0].lit = true;
  game.freight[1].lit = true;
  lightStation(game, 'coal');
  lightStation(game, 'water');
  game.skill.earned = 5000; // ball 1 paid the SOFT tier
  game.plunger.charging = true;
  game.plunger.power = 0.68;
  game.table.slings[1].flash = 6;
  game.ballSave.active = true;
  game.ballSave.until = performance.now() + 3200;
  game.scoring.popups.push({ x: 630, y: 660, text: 'SOFT SKILL +5,000', life: 0.9, maxLife: 1.1 });
  game.flippers.right.snap();
  game.flippers.right.angle = game.flippers.right.upAngle;
  game.flippers.right.angularVel = 0;
  const b = makeBall(592, 1085);
  b.vx = 0;
  b.vy = 0;
  b.trail = [];
  game.balls = [b];
  game.aimGuide = { x0: 592, y0: 1085, x1: 480, y1: 700 };
  game.stats.longestBallS = 31.7;
  game.stats.ballsSaved = 1;
  game.stats.bestCombo = 5;
}

// Shot 3 — PROOF SCREEN. The shift report: 520,000 with the arithmetic on
// screen. 520,000 = 370,000 play + 75,000 jobs + 30,000 express + 25,000
// tour + 20,000 skill.
export function stageProof(game) {
  game.phase = 'playing';
  game.frozen = true;
  game.frozenT = 3.1;
  game.showProof = true;
  game.scoring.score = 520000;
  game.ballNumber = 2;
  game.scoring.multiplier = 3;
  game.scoring.combo = 0;
  game.modes.steam = 0;
  game.modes.boiler = 1;
  game.modes.rung = 1;
  game.modes.locks = 2;
  setMission(game, 'shovel', 4, true);
  setMission(game, 'water', 3, true);
  setMission(game, 'stoke', 10, true);
  setMission(game, 'signal', 8, true);
  setMission(game, 'express', 4, true);
  game.modes.tour.toursCompleted = 1;
  game.modes.tour.tourBonusEarned = 25000;
  game.skill.earned = 20000;
  game.skill.tiersLit.med = true;
  game.stats.longestBallS = 42.3;
  game.stats.ballsSaved = 2;
  game.stats.bestCombo = 7;
}

// Shot 4 — GRAND EXPRESS. Three balls live, jackpot lit at 5x, all three
// freight cars locked, the express ramp paying the 250,000 jackpot.
export function stageGrandPrize(game) {
  game.phase = 'playing';
  game.frozen = true;
  game.frozenT = 4.4;
  game.scoring.score = 980000; // 730,000 of play + the 250,000 jackpot
  game.ballNumber = 3;
  game.scoring.multiplier = 5;
  game.scoring.combo = 6;
  game.modes.steam = 0;
  game.modes.boiler = 2;
  game.modes.rung = 3; // GRAND EXPRESS
  game.modes.locks = 3;
  game.modes.multiball = true;
  game.modes.jackpotLit = true;
  game.express.active = true;
  game.express.jackpotLit = true;
  game.express.spawned = true;
  game.express.jackpotsPaid = 1;
  game.modes.missions.forEach((m) => { m.progress = m.goal; m.done = true; });
  game.bank.targets.forEach((t) => { t.down = true; t.fall = 1; });
  game.bank.completions = 3;
  game.table.rollovers.forEach((r) => { r.lit = true; });
  game.freight.forEach((f) => { f.lit = true; });
  game.modes.tour.stations.forEach((s) => { s.lit = true; });
  game.modes.tour.toursCompleted = 1;
  game.modes.tour.tourBonusEarned = 25000;
  game.skill.earned = 45000;
  game.skill.tiersLit.full = true;
  game.modes.banner = { text: 'GRAND EXPRESS — JACKPOT 250,000 PAID!', sub: 'Three balls on the main line — lock a freight car to re-light the jackpot' };
  game.modes.bannerLife = 99;
  game.ballSave.active = true;
  game.ballSave.until = performance.now() + 2400;
  game.bonusLine = { value: 12500, mult: 3 };
  game.flippers.right.snap();
  game.flippers.right.angle = game.flippers.right.upAngle;
  game.flippers.right.angularVel = 0;
  const b1 = makeBall(420, 300, -320, -420);
  b1.trail = [
    { x: 452, y: 348 }, { x: 488, y: 402 }, { x: 520, y: 458 },
    { x: 548, y: 516 }, { x: 572, y: 576 },
  ];
  const b2 = makeBall(478, 1152, 60, 240);
  b2.trail = [
    { x: 470, y: 1110 }, { x: 462, y: 1072 }, { x: 456, y: 1040 },
    { x: 452, y: 1012 }, { x: 450, y: 988 },
  ];
  const b3 = makeBall(880, 900, 0, -500);
  b3.trail = [
    { x: 880, y: 950 }, { x: 880, y: 1000 }, { x: 880, y: 1050 },
  ];
  game.balls = [b1, b2, b3];
  game.stats.longestBallS = 58.9;
  game.stats.ballsSaved = 2;
  game.stats.bestCombo = 9;
}

export const STAGES = {
  cover: stageCover,
  aim: stageAim,
  proof: stageProof,
  grandprize: stageGrandPrize,
};

export function applyStagedState(game, name) {
  const fn = STAGES[name];
  if (!fn) return false;
  fn(game);
  return true;
}
