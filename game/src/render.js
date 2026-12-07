// The painter: one frame of the whole game. One job: draw the scene, the
// people, the bars and the labels, in that order.
import { VIEW_W, VIEW_H, TOP_BAR_H, MAX_SCORE } from './config.js';
import { drawScene } from './scene.js';
import { drawWren } from './character.js';
import { drawAldo } from './npc.js';
import { drawInventory } from './inventory.js';
import { drawDialogue } from './dialogue.js';
import { isMuted } from './audio.js';

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const r = Math.floor(sec % 60);
  return `${m}:${String(r).padStart(2, '0')}`;
}

function drawTopBar(ctx, s) {
  ctx.fillStyle = '#241a10';
  ctx.fillRect(0, 0, VIEW_W, TOP_BAR_H);
  ctx.fillStyle = '#f4ead2';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('The Clockmaker’s Last Chime', 24, TOP_BAR_H / 2 + 1);
  ctx.fillStyle = '#d8cba6';
  ctx.font = '17px Georgia, serif';
  ctx.fillText('Objective: restart the Great Clock before the festival', 340, TOP_BAR_H / 2 + 1);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#c9a227';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText(`Score ${s.score}/${MAX_SCORE}   ${formatTime(s.elapsed)}`, 1232, TOP_BAR_H / 2 + 1);
  ctx.fillStyle = '#8f8f8f';
  ctx.font = '15px Georgia, serif';
  ctx.fillText(isMuted() ? 'sound off (M)' : 'sound on (M)', 1060, TOP_BAR_H / 2 + 1);
}

function drawHoverLabel(ctx, ui) {
  if (!ui.hoverLabel) return;
  const x = Math.min(ui.mouseX + 18, VIEW_W - 260);
  const y = Math.max(ui.mouseY - 34, TOP_BAR_H + 8);
  ctx.font = '16px Georgia, serif';
  const w = ctx.measureText(ui.hoverLabel).width + 20;
  ctx.fillStyle = 'rgba(36, 26, 16, 0.92)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, 28, 6);
  ctx.fill();
  ctx.fillStyle = '#f4ead2';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(ui.hoverLabel, x + 10, y + 15);
}

function drawWinOverlay(ctx, s, ui) {
  ctx.fillStyle = 'rgba(20, 12, 6, 0.72)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = '#efe3c2';
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(340, 150, 600, 380, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#8f7118';
  ctx.font = 'bold 40px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('The Last Chime', 640, 230);
  ctx.fillStyle = '#2b1d12';
  ctx.font = '21px Georgia, serif';
  ctx.fillText('The Great Clock strikes twelve.', 640, 286);
  ctx.fillText('Rain, light, and the whole square holds its breath —', 640, 318);
  ctx.fillText('then cheers.', 640, 350);
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText(`Score ${s.score}/${MAX_SCORE}    Time ${formatTime(s.elapsed)}`, 640, 404);
  const btn = { x: 520, y: 440, w: 240, h: 52 };
  ui.winButton = btn;
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.roundRect(btn.x, btn.y, btn.w, btn.h, 10);
  ctx.fill();
  ctx.fillStyle = '#241a10';
  ctx.font = 'bold 21px Georgia, serif';
  ctx.fillText('Play again', 640, btn.y + 35);
}

export function render(ctx, s, ui, now) {
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = '#1a120b';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  drawTopBar(ctx, s);
  drawScene(ctx, s, now);
  drawAldo(ctx, s, now);
  drawWren(ctx, s);
  drawDialogue(ctx, s);
  drawInventory(ctx, s);
  drawHoverLabel(ctx, ui);
  if (s.won) drawWinOverlay(ctx, s, ui);
  else ui.winButton = null;
}
