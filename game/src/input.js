// Mouse and keyboard: turn pointer moves and clicks into walks, talks and
// uses. One job: read the pointer, nothing else.
import { VIEW_W, VIEW_H, WALK_MIN_X, WALK_MAX_X, FLOOR_TOP, FLOOR_BOTTOM, DIALOGUE_Y, INVENTORY_Y } from './config.js';
import { hotspotAt, hotspotLabel } from './hotspots.js';
import { inventorySlotAt } from './inventory.js';
import { dialogueRect, nextLine } from './dialogue.js';
import { hotspotAction } from './puzzle.js';
import { startTimer, resetState } from './state.js';
import { ensureAudio, playClick, toggleMute } from './audio.js';

function toScene(canvas, clientX, clientY) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (clientX - r.left) * (VIEW_W / r.width),
    y: (clientY - r.top) * (VIEW_H / r.height),
  };
}

export function createInput(canvas, s, ui) {
  canvas.addEventListener('mousemove', (e) => {
    const p = toScene(canvas, e.clientX, e.clientY);
    ui.mouseX = p.x;
    ui.mouseY = p.y;
    const h = hotspotAt(p.x, p.y);
    if (h && p.y < DIALOGUE_Y) {
      ui.hover = h;
      ui.hoverLabel = s.selected
        ? `Use ${s.selected === 'key' ? 'Brass Key' : 'Oil Can'} on ${hotspotLabel(h, s)}`
        : hotspotLabel(h, s);
      canvas.style.cursor = 'pointer';
      return;
    }
    const item = p.y >= INVENTORY_Y ? inventorySlotAt(p.x, p.y, s) : null;
    if (item) {
      ui.hover = null;
      ui.hoverLabel = item === 'key' ? 'Brass Key' : 'Oil Can';
      canvas.style.cursor = 'pointer';
      return;
    }
    ui.hover = null;
    ui.hoverLabel = '';
    canvas.style.cursor = 'default';
  });

  canvas.addEventListener('click', (e) => {
    ensureAudio();
    startTimer(s, performance.now());
    const p = toScene(canvas, e.clientX, e.clientY);
    if (s.won) {
      if (ui.winButton && p.x >= ui.winButton.x && p.x <= ui.winButton.x + ui.winButton.w
        && p.y >= ui.winButton.y && p.y <= ui.winButton.y + ui.winButton.h) {
        playClick();
        resetState(s);
      }
      return;
    }
    const d = dialogueRect();
    if (p.x >= d.x && p.x <= d.x + d.w && p.y >= d.y && p.y <= d.y + d.h) {
      nextLine(s, performance.now());
      return;
    }
    if (p.y >= INVENTORY_Y) {
      const item = inventorySlotAt(p.x, p.y, s);
      if (item) {
        playClick();
        s.selected = s.selected === item ? null : item;
      }
      return;
    }
    const h = hotspotAt(p.x, p.y);
    if (h) {
      walkTo(s, h.standX, () => hotspotAction(s, h.id));
      return;
    }
    if (p.y >= FLOOR_TOP && p.y <= FLOOR_BOTTOM + 40) {
      walkTo(s, Math.max(WALK_MIN_X, Math.min(WALK_MAX_X, p.x)), null);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'm' || e.key === 'M') toggleMute();
    if (e.key === 'Escape') s.selected = null;
  });
}

function walkTo(s, x, action) {
  s.wrenTarget = x;
  s.walking = true;
  s.pendingAction = action;
}
