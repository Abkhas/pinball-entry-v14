// rails.js — the express ramp as a drawn steel track. The ramp is a visual
// path with a gate sensor at its crown; the ball rides the playfield under
// it, and crossing the gate pays. No rail-riding state: the gate is the
// mechanic, the track is the place.
import { pathPointAt } from './table.js';

export function drawRampTrack(ctx, path, lit) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // Sleepers under the rails.
  ctx.strokeStyle = '#3a2410';
  ctx.lineWidth = 16;
  ctx.beginPath();
  path.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();
  // Twin steel rails.
  ctx.strokeStyle = lit ? '#ffc93c' : '#8a8f96';
  ctx.lineWidth = 3;
  ctx.beginPath();
  path.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y - 7) : ctx.lineTo(p.x, p.y - 7)));
  ctx.stroke();
  ctx.beginPath();
  path.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y + 7) : ctx.lineTo(p.x, p.y + 7)));
  ctx.stroke();
  ctx.restore();
}

export function rampPointAt(path, t) {
  return pathPointAt(path, t);
}
