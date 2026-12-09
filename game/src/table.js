// table.js — the playfield layout: walls, lanes, the express ramp, rollovers,
// slingshots, outlanes and the drain. The dome is an ellipse spanning the
// full width so the plunger lane is part of the orbit; no wall crosses the
// plunger lane.
import { TABLE_LEFT, TABLE_RIGHT, TABLE_TOP, LANE_DIVIDER_X, DRAIN_Y } from './constants.js';

export const LOCO_CX = 480;
export const LOCO_CY = 235;
export const LOCO_R = 105;
export const ROLLOVER_Y = 440;

// Sample an arc into path points.
function arcSamples(cx, cy, r, a0, a1, steps) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const a = a0 + ((a1 - a0) * i) / steps;
    pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r });
  }
  return pts;
}

function bezierPath(p0, p1, p2, p3, steps) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    pts.push({
      x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
      y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
    });
  }
  return pts;
}

// EXPRESS ramp: entry low-left, a hump over the middle, exit low-right.
// The ramp is a drawn steel track with a gate sensor at its crown.
export const EXPRESS_PATH = bezierPath(
  { x: 132, y: 712 }, { x: 300, y: 556 }, { x: 660, y: 556 }, { x: 828, y: 712 }, 40,
);
export const EXPRESS_GATE = { x: 480, y: 596, r: 46 };

// Orbit lane hugging the dome, over the locomotive's roof.
export const ORBIT_PATH = [
  { x: 96, y: 560 }, { x: 96, y: 280 },
  ...arcSamples(228, 280, 132, Math.PI, Math.PI * 1.5, 10),
  { x: 732, y: 148 },
  ...arcSamples(732, 280, 132, Math.PI * 1.5, Math.PI * 2, 10),
  { x: 864, y: 280 }, { x: 864, y: 560 },
];

// Wall segments: [x1, y1, x2, y2]. The ball bounces off every one of these.
export function buildWalls() {
  const walls = [];
  const seg = (x1, y1, x2, y2) => walls.push([x1, y1, x2, y2]);
  const arc = (cx, cy, r, a0, a1, n) => {
    for (let i = 0; i < n; i++) {
      const b0 = a0 + ((a1 - a0) * i) / n;
      const b1 = a0 + ((a1 - a0) * (i + 1)) / n;
      seg(cx + Math.cos(b0) * r, cy + Math.sin(b0) * r, cx + Math.cos(b1) * r, cy + Math.sin(b1) * r);
    }
  };
  arc(228, 280, 180, Math.PI, Math.PI * 1.5, 8);
  seg(228, 100, 732, 100);
  arc(732, 280, 180, Math.PI * 1.5, Math.PI * 2, 8);
  seg(TABLE_LEFT, 280, TABLE_LEFT, 1010);
  seg(LANE_DIVIDER_X, 280, LANE_DIVIDER_X, 1010);
  seg(TABLE_RIGHT, 280, TABLE_RIGHT, 1180);
  seg(TABLE_LEFT, 1180, 96, 1180);
  seg(864, 1180, TABLE_RIGHT, 1180);
  // Outlane dividers: left channel (48..150) and right channel (810..848).
  seg(150, 940, 150, 1140);
  seg(810, 940, 810, 1140);
  // Inlane return guides: roll the ball onto each flipper at mid-length,
  // never into the pocket beside the pivot where a cradled ball could sit
  // where the flipper has no leverage.
  seg(150, 1100, 380, 1155);
  seg(810, 1100, 580, 1155);
  // Slingshot triangles (two segments each, apex up-out).
  seg(186, 992, 282, 1052);
  seg(282, 1052, 186, 1082);
  seg(774, 992, 678, 1052);
  seg(678, 1052, 774, 1082);
  return walls;
}

export function buildPosts() {
  return [
    { x: 150, y: 940, r: 8, id: 'lane-post-l' },
    { x: 810, y: 940, r: 8, id: 'lane-post-r' },
    { x: 282, y: 1052, r: 9, id: 'sling-tip-l' },
    { x: 678, y: 1052, r: 9, id: 'sling-tip-r' },
    { x: 240, y: 620, r: 7, id: 'ramp-post-l' },
    { x: 720, y: 620, r: 7, id: 'ramp-post-r' },
  ];
}

// Rollover lanes under the bumpers: the W-A-T of the water tower.
export function buildRollovers() {
  return [
    { x: 300, y: ROLLOVER_Y, r: 17, letter: 'W', lit: false, flash: 0 },
    { x: 480, y: ROLLOVER_Y, r: 17, letter: 'A', lit: false, flash: 0 },
    { x: 660, y: ROLLOVER_Y, r: 17, letter: 'T', lit: false, flash: 0 },
  ];
}

export function buildSlings() {
  return [
    { cx: 216, cy: 1038, r: 52, side: 'left', flash: 0, cooldown: 0 },
    { cx: 744, cy: 1038, r: 52, side: 'right', flash: 0, cooldown: 0 },
  ];
}

export function buildTable() {
  return {
    walls: buildWalls(),
    posts: buildPosts(),
    rollovers: buildRollovers(),
    slings: buildSlings(),
    expressPath: EXPRESS_PATH,
    expressGate: EXPRESS_GATE,
    orbitPath: ORBIT_PATH,
    drainY: DRAIN_Y,
    laneDividerX: LANE_DIVIDER_X,
  };
}

export function inPlungerLane(b) {
  return b.x > LANE_DIVIDER_X + 6 && b.y > TABLE_TOP;
}

export function pathPointAt(path, t) {
  const f = t * (path.length - 1);
  const i = Math.min(Math.floor(f), path.length - 2);
  const u = f - i;
  const a = path[i];
  const b = path[i + 1];
  return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u };
}

export function pathTangentAt(path, t) {
  const f = t * (path.length - 1);
  const i = Math.min(Math.floor(f), path.length - 2);
  const a = path[i];
  const b = path[i + 1];
  const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  return { x: (b.x - a.x) / len, y: (b.y - a.y) / len };
}
