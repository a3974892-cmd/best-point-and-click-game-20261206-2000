// The dialogue bar: one line at a time, speaker name in front. One job:
// queue lines, show the current one, advance on click or after a while.
import { DIALOGUE_Y, DIALOGUE_H } from './config.js';

const LINE_MS = 6000;

export function say(s, speaker, text) {
  s.queue.push({ speaker, text });
  if (!s.dialogue) nextLine(s, performance.now());
}

export function nextLine(s, now) {
  const line = s.queue.shift() || null;
  s.dialogue = line;
  s.dialogueUntil = line ? now + LINE_MS : 0;
}

export function updateDialogue(s, now) {
  if (s.dialogue && now > s.dialogueUntil) nextLine(s, now);
}

export function dialogueRect() {
  return { x: 24, y: DIALOGUE_Y, w: 1232, h: DIALOGUE_H };
}

function wrapText(ctx, text, maxW) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line === '' ? word : line + ' ' + word;
    if (ctx.measureText(test).width > maxW && line !== '') {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line !== '') lines.push(line);
  return lines;
}

export function drawDialogue(ctx, s) {
  const r = dialogueRect();
  ctx.fillStyle = '#efe3c2';
  ctx.strokeStyle = '#8f7118';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(r.x, r.y, r.w, r.h, 10);
  ctx.fill();
  ctx.stroke();
  if (!s.dialogue) {
    ctx.fillStyle = '#6e5a3a';
    ctx.font = 'italic 21px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Click something in the workshop — the clock, the bench, Aldo...', r.x + 24, r.y + r.h / 2);
    return;
  }
  ctx.fillStyle = '#8f7118';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(s.dialogue.speaker, r.x + 24, r.y + 30);
  ctx.fillStyle = '#2b1d12';
  ctx.font = '21px Georgia, serif';
  const lines = wrapText(ctx, s.dialogue.text, r.w - 48);
  for (let i = 0; i < lines.length; i += 1) {
    ctx.fillText(lines[i], r.x + 24, r.y + 56 + i * 24);
  }
  if (s.queue.length > 0) {
    ctx.fillStyle = '#8f7118';
    ctx.font = '16px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('click for more ▸', r.x + r.w - 16, r.y + r.h - 12);
  }
}
