// The inventory strip: the objects Wren carries. One job: draw the slots
// and say which one a click lands on.
import { INVENTORY_Y, INVENTORY_H } from './config.js';
import { drawBrassKey, drawOilCan } from './scene.js';

export const ITEMS = {
  key: { name: 'Brass Key', blurb: 'Warm from the lamp. It winds the Great Clock.' },
  oil: { name: 'Oil Can', blurb: 'For gears gone dry as bone.' },
};

const SLOT = 64;
const GAP = 12;

export function slotRect(index) {
  return { x: 24 + index * (SLOT + GAP), y: INVENTORY_Y + 8, w: SLOT, h: SLOT };
}

export function inventorySlotAt(x, y, s) {
  for (let i = 0; i < s.inventory.length; i += 1) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return s.inventory[i];
  }
  return null;
}

function drawKeyIcon(ctx, x, y) {
  ctx.save();
  ctx.translate(x + 14, y + 28);
  ctx.scale(1.15, 1.15);
  drawBrassKey(ctx, 0, 0);
  ctx.restore();
}

function drawOilIcon(ctx, x, y) {
  ctx.save();
  ctx.translate(x + 10, y + 14);
  ctx.scale(1.15, 1.15);
  drawOilCan(ctx, 0, 0);
  ctx.restore();
}

export function drawInventory(ctx, s) {
  ctx.fillStyle = '#241a10';
  ctx.fillRect(0, INVENTORY_Y, 1280, INVENTORY_H);
  ctx.fillStyle = '#8f7118';
  ctx.fillRect(0, INVENTORY_Y, 1280, 3);
  ctx.fillStyle = '#c9a227';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('INVENTORY', 1256, INVENTORY_Y + 46);
  ctx.textAlign = 'left';
  for (let i = 0; i < 4; i += 1) {
    const r = slotRect(i);
    ctx.fillStyle = '#3a2c1c';
    ctx.strokeStyle = i < s.inventory.length ? '#c9a227' : '#5d4a2c';
    ctx.lineWidth = s.selected === s.inventory[i] ? 3 : 2;
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 8);
    ctx.fill();
    ctx.stroke();
    const id = s.inventory[i];
    if (id === 'key') drawKeyIcon(ctx, r.x, r.y);
    if (id === 'oil') drawOilIcon(ctx, r.x, r.y);
  }
  const hint = s.selected
    ? `${ITEMS[s.selected].name} — click a hotspot to use it (click again to put it away)`
    : s.inventory.length === 0
      ? 'Empty for now — look around the workshop.'
      : 'Click an object, then click where to use it.';
  ctx.fillStyle = '#d8cba6';
  ctx.font = '17px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(hint, 320, INVENTORY_Y + 46);
}
