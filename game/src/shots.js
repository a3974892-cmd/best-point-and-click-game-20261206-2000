// Screenshot staging: fixed states for the three screenshots, so each one
// shows the game at its best. One job: set the state, nothing else.
import { resetState, addItem } from './state.js';
import { say } from './dialogue.js';

export function stageShot(name, s, now) {
  resetState(s);
  if (name === 'start') {
    s.wrenX = 210;
    s.wrenTarget = 210;
    say(s, 'Aldo', 'Wren! The Great Clock stopped at midnight — and the festival waits for no one.');
  } else if (name === 'play') {
    addItem(s, 'key');
    addItem(s, 'oil');
    s.hasKey = true;
    s.hasOil = true;
    s.score = 2;
    s.wrenX = 640;
    s.wrenTarget = 640;
    s.wrenFacing = -1;
    say(s, 'Aldo', 'Oil the gears first, then wind her with the brass key. She will remember it.');
  } else if (name === 'end') {
    addItem(s, 'key');
    addItem(s, 'oil');
    s.hasKey = true;
    s.hasOil = true;
    s.clockOiled = true;
    s.clockWound = true;
    s.cabinetOpen = true;
    s.score = 5;
    s.won = true;
    s.elapsed = 187;
    s.wrenX = 1165;
    s.wrenTarget = 1165;
    s.wrenFacing = -1;
    s.chimeAt = now;
    say(s, 'Aldo', 'Listen... the Last Chime. You did it, Wren.');
  }
}
