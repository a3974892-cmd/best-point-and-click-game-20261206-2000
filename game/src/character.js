// Wren, the apprentice: a small figure with a red scarf, drawn to read by
// silhouette. One job: walk her toward a target and paint her.
import { FLOOR_BOTTOM, WALK_SPEED } from './config.js';

let bobPhase = 0;

// Move Wren toward her target. Returns true only on the frame she arrives.
export function updateWren(s, dt) {
  if (!s.walking) return false;
  const dx = s.wrenTarget - s.wrenX;
  const step = WALK_SPEED * dt;
  if (Math.abs(dx) <= step) {
    s.wrenX = s.wrenTarget;
    s.walking = false;
    return true;
  }
  s.wrenX += Math.sign(dx) * step;
  s.wrenFacing = dx > 0 ? 1 : -1;
  bobPhase += dt * 11;
  return false;
}

export function drawWren(ctx, s) {
  const x = s.wrenX;
  const feet = FLOOR_BOTTOM;
  const bob = s.walking ? Math.abs(Math.sin(bobPhase)) * 4 : 0;
  const y = feet - bob;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s.wrenFacing, 1);
  // Shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 22, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs: they swing while she walks.
  const swing = s.walking ? Math.sin(bobPhase) * 8 : 0;
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(-10 + swing, -26, 8, 26);
  ctx.fillRect(2 - swing, -26, 8, 26);
  // Tunic.
  ctx.fillStyle = '#7d5a2e';
  ctx.beginPath();
  ctx.moveTo(-14, -26);
  ctx.lineTo(14, -26);
  ctx.lineTo(18, -58);
  ctx.lineTo(-18, -58);
  ctx.closePath();
  ctx.fill();
  // Belt.
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(-18, -34, 36, 5);
  // Arm.
  ctx.fillStyle = '#7d5a2e';
  ctx.fillRect(12, -56, 7, 26);
  // Head, hair bun, red scarf.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(0, -70, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a3220';
  ctx.beginPath();
  ctx.arc(0, -74, 13, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-4, -86, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(-13, -60, 26, 7);
  ctx.beginPath();
  ctx.moveTo(-12, -53);
  ctx.lineTo(-24, -40 + (s.walking ? Math.sin(bobPhase) * 3 : 0));
  ctx.lineTo(-8, -53);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
