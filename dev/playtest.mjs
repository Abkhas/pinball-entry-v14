// playtest.mjs — drive the live game in desktop Chromium the way a player
// would: start, launch, flip, nudge, let balls drain, and read the game
// state back. Fails loudly on page errors or a stuck game.
import { chromium } from 'playwright-core';

const BASE = process.env.STEAM_URL || 'http://localhost:8123/game/index.html';
const CHROME = `${process.env.HOME}/.cache/ms-playwright/chromium-1148/chrome-linux/chrome`;

const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 960, height: 1280 } });
const errors = [];
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });

const state = () => page.evaluate(() => {
  const g = window.__steamworks;
  if (!g) return null;
  return {
    phase: g.phase, score: g.scoring.score, ball: g.ballNumber,
    balls: g.balls.map((b) => ({ x: Math.round(b.x), y: Math.round(b.y), vx: Math.round(b.vx), vy: Math.round(b.vy) })),
    mult: g.scoring.multiplier, combo: g.scoring.combo,
    steam: g.modes.steam, boiler: g.modes.boiler, rung: g.modes.rung,
    locks: g.modes.locks, multiball: g.modes.multiball,
    jobs: g.modes.missions.map((m) => `${m.id}:${m.progress}/${m.goal}${m.done ? '!' : ''}`),
    tour: `${g.modes.tour.stations.filter((s) => s.lit).length}/5 done:${g.modes.tour.toursCompleted}`,
    skill: `earned:${g.skill.earned}`,
    scoreLog: (window.__scoreLog || []).slice(-8),
  };
});

await page.goto(BASE, { waitUntil: 'load' });
await page.waitForTimeout(800);
console.log('attract:', JSON.stringify(await state()));
await page.keyboard.press('Enter');
await page.waitForTimeout(500);
console.log('started:', JSON.stringify(await state()));
// Charge the plunger ~0.7s (MEDIUM tier), release.
await page.keyboard.down('Space');
await page.waitForTimeout(700);
await page.keyboard.up('Space');
await page.waitForTimeout(1000);
console.log('launched:', JSON.stringify(await state()));

// Play for up to 90s: flip when the ball is low, nudge once, watch it live.
let stuckChecks = 0;
let lastPos = '';
for (let i = 0; i < 45; i++) {
  const s = await state();
  if (!s) { console.log('NO STATE at tick', i); break; }
  const b0 = s.balls[0];
  const pos = b0 ? `${b0.x},${b0.y}` : 'none';
  if (pos === lastPos && b0 && Math.abs(b0.vx) < 5 && Math.abs(b0.vy) < 5 && b0.y < 1150) stuckChecks++;
  lastPos = pos;
  if (b0 && b0.y > 950 && b0.x < 480) await page.keyboard.press('KeyZ');
  if (b0 && b0.y > 950 && b0.x >= 480) await page.keyboard.press('Slash');
  if (i === 20) await page.keyboard.press('KeyN');
  if (i % 10 === 0) console.log(`t+${i * 2}s:`, JSON.stringify(s));
  if (s.phase === 'gameover') { console.log('GAME OVER reached:', JSON.stringify(s)); break; }
  await page.waitForTimeout(2000);
}
const final = await state();
console.log('final:', JSON.stringify(final));
if (final && final.score > 0) console.log('PLAYTEST: score increased, game plays');
else console.log('PLAYTEST WARNING: score stayed 0');
await page.screenshot({ path: 'dev/playtest-final.jpg', type: 'jpeg', quality: 85 });
await browser.close();
if (errors.length) {
  console.error('PAGE ERRORS:\n' + errors.join('\n'));
  process.exit(1);
}
if (stuckChecks >= 3) { console.error(`PLAYTEST: ball looked stuck ${stuckChecks} times`); process.exit(1); }
console.log('playtest: OK, no page errors');
