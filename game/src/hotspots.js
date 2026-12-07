// Hotspots: the things in the scene that answer a click. One job: name
// them, test a point against them, and say where Wren should stand.
export const HOTSPOTS = [
  { id: 'clock', label: 'The Great Clock', rect: { x: 544, y: 104, w: 192, h: 192 }, standX: 640 },
  { id: 'bench', label: 'Workbench', rect: { x: 900, y: 368, w: 330, h: 112 }, standX: 1000 },
  { id: 'shelf', label: 'Shelf', rect: { x: 70, y: 262, w: 200, h: 56 }, standX: 165 },
  { id: 'cabinet', label: 'Locked Cabinet', rect: { x: 1080, y: 90, w: 170, h: 270 }, standX: 1165 },
  { id: 'window', label: 'Window', rect: { x: 70, y: 80, w: 180, h: 190 }, standX: 160 },
  { id: 'cat', label: 'Sleeping Cat', rect: { x: 292, y: 492, w: 156, h: 66 }, standX: 365 },
  { id: 'aldo', label: 'Master Aldo', rect: { x: 806, y: 326, w: 88, h: 230 }, standX: 850 },
];

export function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    const r = h.rect;
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return h;
  }
  return null;
}

// The label the cursor shows: it follows the story, not just the object.
export function hotspotLabel(h, s) {
  if (h.id === 'bench') return s.hasKey ? 'Workbench' : 'Brass Key';
  if (h.id === 'shelf') return s.hasOil ? 'Shelf' : 'Oil Can';
  if (h.id === 'cabinet') {
    if (s.cabinetOpen) return 'Open Cabinet';
    if (s.clockWound) return 'Cabinet (unlocked)';
    return 'Locked Cabinet';
  }
  if (h.id === 'cat') return s.pettedCat ? 'The Cat' : 'Sleeping Cat';
  return h.label;
}
