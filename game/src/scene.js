// The workshop, painted in code: wall, window, shelf, the Great Clock, the
// workbench, the cabinet, the rug, the lamp and the cat's cushion. One job:
// draw the room. State only changes the clock's hands, the padlock and the
// cat's tail.
import { CLOCK_X, CLOCK_Y, CLOCK_R, FLOOR_TOP, FLOOR_BOTTOM } from './config.js';

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawWall(ctx) {
  ctx.fillStyle = '#7a5233';
  ctx.fillRect(0, 40, 1280, FLOOR_TOP - 40);
  ctx.fillStyle = '#6e4a2c';
  for (let x = 80; x < 1280; x += 160) ctx.fillRect(x, 40, 6, FLOOR_TOP - 40);
  ctx.fillStyle = '#5d3d24';
  ctx.fillRect(0, 452, 1280, 18);
  ctx.fillStyle = '#8a6238';
  ctx.fillRect(0, FLOOR_TOP, 1280, FLOOR_BOTTOM - FLOOR_TOP + 4);
  ctx.fillStyle = '#6e4c2a';
  ctx.fillRect(0, 500, 1280, 3);
  ctx.fillRect(0, 532, 1280, 3);
  for (let x = 40; x < 1280; x += 210) ctx.fillRect(x, FLOOR_TOP, 3, 86);
}

function drawWindow(ctx, now) {
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(70, 80, 180, 190);
  const sky = ctx.createLinearGradient(70, 80, 70, 270);
  sky.addColorStop(0, '#0e1a33');
  sky.addColorStop(1, '#274067');
  ctx.fillStyle = sky;
  ctx.fillRect(82, 92, 156, 166);
  ctx.fillStyle = '#f4ead2';
  ctx.beginPath();
  ctx.arc(198, 132, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d8cba6';
  ctx.beginPath();
  ctx.arc(190, 126, 5, 0, Math.PI * 2);
  ctx.arc(206, 140, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#cfe0ff';
  const stars = [[100, 110], [130, 150], [150, 105], [110, 190], [220, 200], [160, 220]];
  for (const [x, y] of stars) ctx.fillRect(x, y, 3, 3);
  // Rain: streaks sliding down the glass.
  ctx.strokeStyle = 'rgba(127, 163, 216, 0.7)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 14; i += 1) {
    const rx = 90 + ((i * 53) % 140);
    const ry = 92 + ((now / 28 + i * 41) % 166);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 4, ry + 14);
    ctx.stroke();
  }
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(158, 92, 6, 166);
  ctx.fillRect(82, 170, 156, 6);
  ctx.fillStyle = '#5d3d24';
  ctx.fillRect(60, 270, 200, 12);
  // Festival lights across the square, far below.
  ctx.fillStyle = '#e8b13c';
  for (let i = 0; i < 5; i += 1) {
    const lx = 96 + i * 30;
    const flick = 0.6 + 0.4 * Math.sin(now / 300 + i * 2);
    ctx.globalAlpha = flick;
    ctx.beginPath();
    ctx.arc(lx, 244, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawShelf(ctx, s) {
  ctx.fillStyle = '#5d3d24';
  ctx.fillRect(70, 302, 200, 14);
  ctx.fillStyle = '#3f6d8f';
  ctx.fillRect(92, 272, 26, 30);
  ctx.fillStyle = '#7d9b57';
  ctx.fillRect(128, 278, 22, 24);
  ctx.fillStyle = '#a8673c';
  ctx.fillRect(160, 282, 20, 20);
  if (!s.hasOil) drawOilCan(ctx, 216, 282);
}

export function drawOilCan(ctx, x, y) {
  ctx.fillStyle = '#3f6d8f';
  roundRectPath(ctx, x, y, 26, 20, 4);
  ctx.fill();
  ctx.fillStyle = '#2c4f68';
  ctx.fillRect(x + 8, y - 6, 10, 8);
  ctx.beginPath();
  ctx.moveTo(x + 26, y + 4);
  ctx.lineTo(x + 38, y - 4);
  ctx.lineTo(x + 38, y + 2);
  ctx.lineTo(x + 26, y + 10);
  ctx.closePath();
  ctx.fillStyle = '#c9a227';
  ctx.fill();
}

function drawClock(ctx, s, now) {
  ctx.fillStyle = '#8f7118';
  ctx.beginPath();
  ctx.arc(CLOCK_X, CLOCK_Y, CLOCK_R + 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(CLOCK_X, CLOCK_Y, CLOCK_R + 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f4ead2';
  ctx.beginPath();
  ctx.arc(CLOCK_X, CLOCK_Y, CLOCK_R - 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2b1d12';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('XII', CLOCK_X, CLOCK_Y - 62);
  ctx.fillText('III', CLOCK_X + 62, CLOCK_Y);
  ctx.fillText('VI', CLOCK_X, CLOCK_Y + 62);
  ctx.fillText('IX', CLOCK_X - 62, CLOCK_Y);
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = '#8f7118';
  ctx.fillText('ALDO & SON', CLOCK_X, CLOCK_Y + 38);
  // Hands: stopped at midnight until wound, then the minute hand creeps.
  const mins = s.clockWound ? (now / 60000) % 60 : 0;
  const hourAngle = -Math.PI / 2 + (mins / 60) * (Math.PI / 6);
  const minAngle = -Math.PI / 2 + (mins / 60) * Math.PI * 2;
  ctx.strokeStyle = '#2b1d12';
  ctx.lineCap = 'round';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(CLOCK_X, CLOCK_Y);
  ctx.lineTo(CLOCK_X + Math.cos(hourAngle) * 44, CLOCK_Y + Math.sin(hourAngle) * 44);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(CLOCK_X, CLOCK_Y);
  ctx.lineTo(CLOCK_X + Math.cos(minAngle) * 66, CLOCK_Y + Math.sin(minAngle) * 66);
  ctx.stroke();
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(CLOCK_X, CLOCK_Y, 7, 0, Math.PI * 2);
  ctx.fill();
  // Chime rings after winding.
  if (s.clockWound && now - s.chimeAt < 2400) {
    const t = (now - s.chimeAt) / 2400;
    ctx.strokeStyle = `rgba(201, 162, 39, ${1 - t})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(CLOCK_X, CLOCK_Y, CLOCK_R + 14 + t * 46, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = `rgba(43, 29, 18, ${1 - t})`;
    ctx.font = '28px Georgia, serif';
    ctx.fillText('♪', CLOCK_X + 110, CLOCK_Y - 60 - t * 30);
    ctx.fillText('♪', CLOCK_X - 120, CLOCK_Y - 30 - t * 40);
  }
}

function drawBench(ctx, s) {
  ctx.fillStyle = '#5d3d24';
  ctx.fillRect(900, 400, 330, 24);
  ctx.fillRect(912, 424, 18, 46);
  ctx.fillRect(1200, 424, 18, 46);
  ctx.fillStyle = '#7a5233';
  ctx.fillRect(900, 400, 330, 6);
  // Tools: hammer, screwdriver, loose gears.
  ctx.fillStyle = '#8f7118';
  ctx.fillRect(940, 384, 26, 12);
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(948, 396, 6, 8);
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(1080, 386, 34, 6);
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(1150, 390, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a5233';
  ctx.beginPath();
  ctx.arc(1150, 390, 5, 0, Math.PI * 2);
  ctx.fill();
  if (!s.hasKey) drawBrassKey(ctx, 1004, 382);
}

export function drawBrassKey(ctx, x, y) {
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y, 8, 0, Math.PI * 2);
  ctx.moveTo(x + 8, y);
  ctx.lineTo(x + 30, y);
  ctx.moveTo(x + 24, y);
  ctx.lineTo(x + 24, y + 8);
  ctx.moveTo(x + 30, y);
  ctx.lineTo(x + 30, y + 6);
  ctx.stroke();
}

function drawCabinet(ctx, s) {
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(1080, 90, 170, 270);
  if (s.cabinetOpen) {
    // Open doors: dark inside, the Star Gear glowing within.
    ctx.fillStyle = '#1d1208';
    ctx.fillRect(1092, 102, 146, 246);
    const glow = ctx.createRadialGradient(1165, 225, 6, 1165, 225, 90);
    glow.addColorStop(0, 'rgba(232, 177, 60, 0.95)');
    glow.addColorStop(1, 'rgba(232, 177, 60, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(1092, 102, 146, 246);
    ctx.fillStyle = '#e8b13c';
    ctx.beginPath();
    ctx.arc(1165, 225, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8f7118';
    ctx.beginPath();
    ctx.arc(1165, 225, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4a3220';
    ctx.fillRect(1072, 96, 16, 258);
    ctx.fillRect(1226, 96, 16, 258);
    return;
  }
  ctx.fillStyle = '#5d3d24';
  ctx.fillRect(1092, 102, 66, 246);
  ctx.fillRect(1162, 102, 66, 246);
  ctx.fillStyle = '#3a2812';
  ctx.fillRect(1156, 102, 6, 246);
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(1140, 225, 6, 0, Math.PI * 2);
  ctx.arc(1190, 225, 6, 0, Math.PI * 2);
  ctx.fill();
  // Brass padlock.
  ctx.fillStyle = '#c9a227';
  roundRectPath(ctx, 1150, 296, 30, 26, 4);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(1165, 296, 10, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = '#2b1d12';
  ctx.beginPath();
  ctx.arc(1165, 309, 3, 0, Math.PI * 2);
  ctx.fill();
}

function drawRugAndLamp(ctx) {
  ctx.fillStyle = '#7d2e2e';
  ctx.beginPath();
  ctx.ellipse(640, 528, 260, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(640, 528, 236, 20, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Hanging lamp over the bench, warm pool of light.
  ctx.strokeStyle = '#2b1d12';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1000, 40);
  ctx.lineTo(1000, 96);
  ctx.stroke();
  const glow = ctx.createRadialGradient(1000, 150, 8, 1000, 150, 190);
  glow.addColorStop(0, 'rgba(232, 177, 60, 0.28)');
  glow.addColorStop(1, 'rgba(232, 177, 60, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(810, 40, 380, 320);
  ctx.fillStyle = '#2e5d3a';
  ctx.beginPath();
  ctx.moveTo(968, 96);
  ctx.lineTo(1032, 96);
  ctx.lineTo(1018, 128);
  ctx.lineTo(982, 128);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f4d47c';
  ctx.beginPath();
  ctx.arc(1000, 132, 8, 0, Math.PI * 2);
  ctx.fill();
}

function drawCat(ctx, s, now) {
  ctx.fillStyle = '#a8673c';
  ctx.beginPath();
  ctx.ellipse(365, 540, 72, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5d5d5d';
  ctx.beginPath();
  ctx.ellipse(352, 524, 46, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(396, 512, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(384, 500);
  ctx.lineTo(388, 488);
  ctx.lineTo(396, 499);
  ctx.closePath();
  ctx.moveTo(400, 498);
  ctx.lineTo(408, 488);
  ctx.lineTo(410, 501);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#f4ead2';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(402, 510);
  ctx.lineTo(414, 508);
  ctx.moveTo(402, 514);
  ctx.lineTo(414, 515);
  ctx.stroke();
  // Tail: flicks now and then, up high once petted.
  const flick = s.pettedCat ? -14 : Math.sin(now / 900) * 6;
  ctx.strokeStyle = '#5d5d5d';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(310, 528);
  ctx.quadraticCurveTo(286, 522, 288, 500 + flick);
  ctx.stroke();
}

export function drawScene(ctx, s, now) {
  drawWall(ctx);
  drawWindow(ctx, now);
  drawShelf(ctx, s);
  drawClock(ctx, s, now);
  drawBench(ctx, s);
  drawCabinet(ctx, s);
  drawRugAndLamp(ctx);
  drawCat(ctx, s, now);
  // Soft vignette so the clock stays the focal point.
  const vg = ctx.createRadialGradient(640, 300, 240, 640, 300, 760);
  vg.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vg.addColorStop(1, 'rgba(20, 10, 4, 0.28)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 40, 1280, 520);
}
