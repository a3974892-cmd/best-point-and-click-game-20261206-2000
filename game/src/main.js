// Boot and the one loop: read input every frame, advance the world in fixed
// steps, paint what is there. ?shot=start|play|end stages that scene instead
// of running the loop, paints it twice and sets window.__shotReady for a
// screenshot. ?selftest=1 plays the whole story chain and reports in
// document.title, so a headless run can prove the game plays end to end.
import { createState, tickTimer } from './state.js';
import { createInput } from './input.js';
import { render } from './render.js';
import { stageShot } from './shots.js';
import { updateWren } from './character.js';
import { updateDialogue } from './dialogue.js';
import { hotspotAction } from './puzzle.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const selftest = params.get('selftest') === '1';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const s = createState();
const ui = { hover: null, hoverLabel: '', mouseX: 0, mouseY: 0, winButton: null };
createInput(canvas, s, ui);

window.addEventListener('error', (e) => {
  document.title = 'ERROR: ' + (e.message || 'unknown');
});

if (shot) {
  stageShot(shot, s, performance.now());
  let painted = 0;
  const paint = () => {
    render(ctx, s, ui, performance.now());
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  };
  requestAnimationFrame(paint);
} else if (selftest) {
  runSelfTest();
  render(ctx, s, ui, performance.now());
  window.__shotReady = true;
} else {
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    tickTimer(s, now);
    updateDialogue(s, now);
    const arrived = updateWren(s, dt);
    if (arrived && s.pendingAction) {
      const action = s.pendingAction;
      s.pendingAction = null;
      action();
    }
    render(ctx, s, ui, now);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

// Play the story chain the way a player's clicks would: meet Aldo, take the
// key and the oil, oil the clock, wind it, open the cabinet. Every step
// must land, or the title says which one failed.
function runSelfTest() {
  try {
    hotspotAction(s, 'aldo');
    if (!s.metAldo) throw new Error('aldo did not meet');
    hotspotAction(s, 'bench');
    if (!s.hasKey || s.score !== 1) throw new Error('key not taken');
    hotspotAction(s, 'shelf');
    if (!s.hasOil || s.score !== 2) throw new Error('oil not taken');
    s.selected = 'oil';
    hotspotAction(s, 'clock');
    if (!s.clockOiled || s.score !== 3) throw new Error('clock not oiled');
    s.selected = 'key';
    hotspotAction(s, 'clock');
    if (!s.clockWound || s.score !== 4) throw new Error('clock not wound');
    s.selected = null;
    hotspotAction(s, 'cabinet');
    if (!s.cabinetOpen || !s.won || s.score !== 5) throw new Error('cabinet did not open');
    document.title = 'SELFTEST PASS';
  } catch (err) {
    document.title = 'SELFTEST FAIL: ' + err.message;
  }
}
