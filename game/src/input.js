// input.js — keyboard and pointer input. Z / Left flipper, Slash / Right
// flipper, Space plunger, N nudge, Enter start. Touch: left/right halves
// flip, bottom-right corner charges the plunger.
export function makeInput() {
  return {
    leftDown: false,
    rightDown: false,
    spaceDown: false,
    nudgeLeft: false,
    nudgeRight: false,
    nudgeQueued: 0, // -1 left, +1 right, consumed by the conductor
    enterPressed: false,
  };
}

export function bindInput(input, canvas) {
  const down = (e) => {
    if (e.code === 'KeyZ' || e.code === 'ArrowLeft') input.leftDown = true;
    if (e.code === 'Slash' || e.code === 'ArrowRight') input.rightDown = true;
    if (e.code === 'Space') { input.spaceDown = true; e.preventDefault(); }
    if (e.code === 'KeyN') input.nudgeQueued = input.nudgeQueued || 1;
    if (e.code === 'Enter') input.enterPressed = true;
  };
  const up = (e) => {
    if (e.code === 'KeyZ' || e.code === 'ArrowLeft') input.leftDown = false;
    if (e.code === 'Slash' || e.code === 'ArrowRight') input.rightDown = false;
    if (e.code === 'Space') input.spaceDown = false;
  };
  window.addEventListener('keydown', down);
  window.addEventListener('keyup', up);

  canvas.addEventListener('pointerdown', (e) => {
    const r = canvas.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 960;
    const y = ((e.clientY - r.top) / r.height) * 1280;
    if (x > 848 && y > 1000) { input.spaceDown = true; return; }
    if (x < 480) input.leftDown = true;
    else input.rightDown = true;
  });
  const release = (e) => {
    input.leftDown = false;
    input.rightDown = false;
    input.spaceDown = false;
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
}
