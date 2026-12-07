// Master Aldo, the clockmaker: tall, white beard, green apron. One job:
// paint him, and choose what he says from what the player has already done.
import { FLOOR_BOTTOM } from './config.js';

export const ALDO_INTRO = [
  'Wren! The Great Clock stopped at midnight — and the festival waits for no one.',
  'The winding key is on the workbench, and the oil can is on the shelf. Oil the gears first, then wind her.',
  'The Star Gear sleeps in the cabinet. Wake the clock, and the cabinet will wake too.',
];

// What Aldo says when talked to again: he remembers what you did.
export function aldoMemory(s) {
  if (s.won) return 'Listen... the Last Chime. You did it, Wren.';
  if (s.clockWound) return 'She ticks! Now the cabinet — the Star Gear is inside.';
  if (s.clockOiled) return 'The gears are oiled. Now wind her with the brass key.';
  if (s.hasKey) return 'You found the winding key — good. The gears are dry as bone, though.';
  return 'The key is on the workbench, and the oil can is on the shelf.';
}

export function drawAldo(ctx, s, now) {
  const x = 850;
  const feet = FLOOR_BOTTOM;
  const breathe = Math.sin(now / 800) * 1.5;
  ctx.save();
  ctx.translate(x, feet);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs and long apron.
  ctx.fillStyle = '#2b2b2b';
  ctx.fillRect(-13, -34, 10, 34);
  ctx.fillRect(3, -34, 10, 34);
  ctx.fillStyle = '#2e7d4f';
  ctx.beginPath();
  ctx.moveTo(-20, -34);
  ctx.lineTo(20, -34);
  ctx.lineTo(24, -96);
  ctx.lineTo(-24, -96);
  ctx.closePath();
  ctx.fill();
  // Arms: one rests, one holds a tiny gear.
  ctx.fillStyle = '#5d3d24';
  ctx.fillRect(-28, -92, 9, 40);
  ctx.fillRect(19, -92, 9, 40);
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(26, -46, 7, 0, Math.PI * 2);
  ctx.fill();
  // Head and white beard.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(0, -110, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f4ead2';
  ctx.beginPath();
  ctx.moveTo(-13, -104);
  ctx.lineTo(13, -104);
  ctx.lineTo(6, -78 + breathe);
  ctx.lineTo(-6, -78 + breathe);
  ctx.closePath();
  ctx.fill();
  // Spectacles and cap.
  ctx.strokeStyle = '#2b1d12';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-6, -112, 5, 0, Math.PI * 2);
  ctx.arc(6, -112, 5, 0, Math.PI * 2);
  ctx.moveTo(-1, -112);
  ctx.lineTo(1, -112);
  ctx.stroke();
  ctx.fillStyle = '#2e7d4f';
  ctx.beginPath();
  ctx.arc(0, -122, 15, Math.PI, 0);
  ctx.fill();
  ctx.restore();
}
