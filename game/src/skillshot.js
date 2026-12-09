// skillshot.js — three launch tiers on the plunger. Timing the release is
// the skill: SOFT pays 5,000, MEDIUM 15,000, FULL 25,000 and lights a
// station lamp on the freight tour directly.
export const SKILL_TIERS = [
  { id: 'soft', name: 'SOFT', min: 0.0, max: 0.4, value: 5000 },
  { id: 'med', name: 'MEDIUM', min: 0.4, max: 0.75, value: 15000 },
  { id: 'full', name: 'FULL', min: 0.75, max: 1.01, value: 25000 },
];

export function tierForPower(power) {
  return SKILL_TIERS.find((t) => power >= t.min && power < t.max) || null;
}

export function makeSkillShot() {
  return { earned: 0, tiersLit: { soft: false, med: false, full: false } };
}

export function payTier(skill, tier) {
  skill.earned += tier.value;
  skill.tiersLit[tier.id] = true;
  return tier.value;
}
