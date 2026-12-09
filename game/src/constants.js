// STEAMWORKS — a steam railyard at dusk. Shared constants for every module.
// One warm light on a dark ground: amber lamp-light, coal red, brass gold.
// The ball is a glowing coal, the brightest object on the table.
export const GAME_W = 960;
export const GAME_H = 1280;
export const HUD_H = 76;

// Table geometry (logical pixels, y down).
export const TABLE_LEFT = 48;
export const TABLE_RIGHT = 912;
export const TABLE_TOP = 84;
export const LANE_DIVIDER_X = 848; // plunger lane starts here
export const DRAIN_Y = 1204;
export const APRON_Y = 1184;

// Physics.
export const GRAVITY = 1500;
export const RESTITUTION = 0.42;
export const BALL_RADIUS = 11;
export const SUBSTEPS = 4;
export const FIXED_DT = 1 / 120;
export const MAX_BALL_SPEED = 2100;
export const AIR_DRAG = 0.12;

// Scoring and the express ladder.
export const GRAND_JACKPOT = 250000;
export const JACKPOT_BASE = 250000;
export const LOCKS_NEEDED = 3;
export const BALL_SAVE_MS = 5000;
export const POP_BUMPER_VALUE = 250;
export const RAMP_VALUE = 5000;
export const TARGET_VALUE = 1000;
export const ROLLOVER_VALUE = 500;
export const SPINNER_VALUE = 100;
export const SLING_VALUE = 100;
export const SKILL_SHOT_VALUE = 25000;
export const MULTIPLIER_MAX = 5;
export const BALLS_PER_GAME = 3;
export const MULTIBALL_BALLS = 3;
export const TOUR_BONUS = 25000;
export const STEAM_PER_BOILER = 3;

// The EXPRESS ladder: LOCAL -> REGIONAL -> EXPRESS -> GRAND EXPRESS.
export const EXPRESS_RUNGS = ['LOCAL', 'REGIONAL', 'EXPRESS', 'GRAND EXPRESS'];

// Six yard jobs: the work that earns the score.
export const JOBS = [
  { id: 'shovel', name: 'SHOVEL COAL', goal: 4, hint: 'Drop all four C-O-A-L targets' },
  { id: 'water', name: 'WATER TOWER', goal: 3, hint: 'Light all three W-A-T rollovers' },
  { id: 'stoke', name: 'STOKE THE FIRE', goal: 10, hint: 'Pop the coal bumpers 10 times' },
  { id: 'signal', name: 'SIGNAL BOX', goal: 8, hint: 'Spin the signal spinner 8 turns' },
  { id: 'switch', name: 'SWITCH YARD', goal: 6, hint: 'Kick both slingshots 6 times' },
  { id: 'express', name: 'MAIN LINE', goal: 4, hint: 'Ride the express ramp 4 times' },
];

// The five stations of the freight tour.
export const STATIONS = [
  { id: 'coal', name: 'COAL BUNKER', short: 'COAL' },
  { id: 'water', name: 'WATER TOWER', short: 'WATER' },
  { id: 'signal', name: 'SIGNAL GANTRY', short: 'SIGNAL' },
  { id: 'switch', name: 'SWITCH YARD', short: 'SWITCH' },
  { id: 'ticket', name: 'TICKET OFFICE', short: 'TICKET' },
];

// High-score table: the shown score is still chasing the top entries.
export const HIGH_SCORES = [
  { name: 'ZOE', score: 1400000 },
  { name: 'MAX', score: 1120000 },
  { name: 'PIP', score: 980000 },
  { name: 'ADA', score: 640000 },
  { name: 'SAM', score: 310000 },
];

export const PALETTE = {
  sky: '#160d08',
  dusk: '#241207',
  ground: '#1a0f06',
  sawdust: '#8a5a26',
  wood: '#5f3a17',
  woodLight: '#7d5230',
  brass: '#d9a441',
  gold: '#ffc93c',
  amber: '#ff9e2c',
  coal: '#ff5a2a',
  coalRed: '#c22e12',
  cream: '#fff3d6',
  red: '#e63946',
  teal: '#2ec4b6',
  green: '#80ed99',
  blue: '#7fb7ff',
  ball: '#fff8e7',
  bumper: '#ff5d2e',
};
