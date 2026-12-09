// bonus.js — the end-of-ball bonus count-up. Jobs done, stations lit and
// the multiplier are tallied on screen, then the next ball serves.
export function makeBonus() {
  return { value: 0, mult: 1, t: 0, done: false, line: '' };
}

export function startBonus(game) {
  const jobsDone = game.modes.missions.filter((m) => m.done).length;
  const stations = game.modes.tour.stations.filter((s) => s.lit).length;
  const value = jobsDone * 5000 + stations * 2500 + game.modes.boiler * 10000;
  game.bonus.value = value;
  game.bonus.mult = game.scoring.multiplier;
  game.bonus.t = 0;
  game.bonus.done = false;
  game.bonus.line = `${jobsDone} jobs × 5,000 + ${stations} stations × 2,500 + ${game.modes.boiler} boilers × 10,000`;
  return value * game.bonus.mult;
}

export function tickBonus(bonus, dt, onDone) {
  bonus.t += dt;
  if (bonus.t >= 2.2 && !bonus.done) {
    bonus.done = true;
    onDone();
  }
}
