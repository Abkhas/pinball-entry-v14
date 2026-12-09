// modes.js — the interlocking economy. One mechanic feeds the next, never a
// flat checklist: shovel COAL -> build STEAM -> stoke the BOILER -> climb the
// EXPRESS ladder -> lock freight cars -> GRAND EXPRESS multiball. The six yard
// jobs and the five-station freight tour ride on the same hits.
import { JOBS, STATIONS, STEAM_PER_BOILER, EXPRESS_RUNGS, LOCKS_NEEDED, TOUR_BONUS } from './constants.js';
import { addScore, aimedHit } from './scoring.js';
import { payTier } from './skillshot.js';

export function makeModes() {
  return {
    coal: 0, // bank completions banked this ball
    steam: 0, // steam built toward the boiler (0..3)
    boiler: 0, // boilers stoked this ball
    rung: 0, // EXPRESS ladder rung index 0..3
    locks: 0, // freight cars locked
    multiball: false,
    jackpotLit: false,
    jackpotsCollected: 0,
    banner: null, // {text, sub}
    bannerLife: 0,
    missions: JOBS.map((j) => ({ ...j, progress: 0, done: false })),
    tour: {
      stations: STATIONS.map((s) => ({ ...s, lit: false })),
      toursCompleted: 0,
      tourBonusEarned: 0,
    },
  };
}

export function setMission(game, id, progress, done) {
  const m = game.modes.missions.find((mm) => mm.id === id);
  if (m) { m.progress = progress; m.done = done; }
}

export function bumpMission(game, id, amount = 1) {
  const m = game.modes.missions.find((mm) => mm.id === id);
  if (!m || m.done) return;
  m.progress = Math.min(m.goal, m.progress + amount);
  if (m.progress >= m.goal) {
    m.done = true;
    addScore(game, 15000, 480, 300, `JOB DONE ${m.name}`);
    showBanner(game, `${m.name} — JOB DONE!`, '+15,000 — the yard runs on your work');
  }
}

export function lightStation(game, id) {
  const st = game.modes.tour.stations.find((s) => s.id === id);
  if (!st || st.lit) return;
  st.lit = true;
  if (game.modes.tour.stations.every((s) => s.lit)) {
    game.modes.tour.toursCompleted++;
    game.modes.tour.tourBonusEarned += TOUR_BONUS;
    addScore(game, TOUR_BONUS, 480, 340, 'FREIGHT TOUR COMPLETE');
    showBanner(game, 'FREIGHT TOUR COMPLETE!', `All five stations lit — +${TOUR_BONUS.toLocaleString('en-US')}`);
    for (const s of game.modes.tour.stations) s.lit = false;
  }
}

export function showBanner(game, text, sub) {
  game.modes.banner = { text, sub: sub || '' };
  game.modes.bannerLife = 3.2;
}

export function tickModes(modes, dt) {
  if (modes.bannerLife > 0) {
    modes.bannerLife -= dt;
    if (modes.bannerLife <= 0) modes.banner = null;
  }
}

// A bank completion banks STEAM; three steam stoke the BOILER; a stoked
// boiler climbs the EXPRESS ladder one rung.
export function onBankComplete(game) {
  const m = game.modes;
  m.coal++;
  m.steam++;
  game.bank.completions++;
  if (m.steam >= STEAM_PER_BOILER) {
    m.steam = 0;
    m.boiler++;
    if (m.rung < EXPRESS_RUNGS.length - 1) {
      m.rung++;
      showBanner(game, `BOILER STOKED — ${EXPRESS_RUNGS[m.rung]} SERVICE!`, 'The express ladder climbs: LOCAL → REGIONAL → EXPRESS → GRAND EXPRESS');
    } else {
      showBanner(game, 'BOILER STOKED — GRAND EXPRESS READY!', 'Lock the freight cars to start the multiball');
    }
    addScore(game, 10000, 480, 300, 'BOILER STOKED');
  } else {
    showBanner(game, `STEAM ${m.steam}/${STEAM_PER_BOILER} — BANK THE COAL AGAIN`, 'Shovel coal to build steam for the boiler');
  }
  lightStation(game, 'coal');
}

// A freight lock: one car coupled. Three locks start GRAND EXPRESS.
export function onFreightLock(game) {
  const m = game.modes;
  m.locks++;
  if (m.locks >= LOCKS_NEEDED) {
    m.multiball = true;
    m.jackpotLit = true;
    showBanner(game, 'GRAND EXPRESS — MULTIBALL!', 'Three balls on the main line — the express ramp pays the 250,000 JACKPOT');
  } else {
    showBanner(game, `FREIGHT CAR ${m.locks}/3 LOCKED`, 'Couple all three cars to start GRAND EXPRESS');
  }
}

export function tickModesExtra(game, dt) {
  tickModes(game.modes, dt);
}

export function maybeSpawnMultiball(game) {
  if (!game.modes.multiball || game.modes.spawned) return;
  game.modes.spawned = true;
  return true;
}

// Pay the skill-shot tier and light a tour station for a FULL launch.
export function paySkillShot(game, tier) {
  const v = payTier(game.skill, tier);
  addScore(game, v, 880, 300, `${tier.name} SKILL SHOT`);
  if (tier.id === 'full') lightStation(game, 'ticket');
  showBanner(game, `${tier.name} SKILL SHOT +${v.toLocaleString('en-US')}`, tier.id === 'full' ? 'Full power — the TICKET OFFICE lamp lights' : 'Time the release for the FULL tier');
}
