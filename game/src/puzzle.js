// The story chain: what happens when Wren reaches a hotspot, with or
// without an object in hand. One job: turn clicks into story. Puzzles are
// solved from what Aldo said, never by trying every object on everything.
import { addItem, awardStep } from './state.js';
import { say } from './dialogue.js';
import { ALDO_INTRO, aldoMemory } from './npc.js';
import { playPickup, playOil, playWind, playChime, playPurr } from './audio.js';

export function hotspotAction(s, id) {
  if (s.won) return;
  if (s.selected) {
    useItemOn(s, s.selected, id);
    return;
  }
  if (id === 'aldo') talkToAldo(s);
  else if (id === 'bench') takeFromBench(s);
  else if (id === 'shelf') takeFromShelf(s);
  else if (id === 'clock') lookAtClock(s);
  else if (id === 'cabinet') tryCabinet(s);
  else if (id === 'window') lookAtWindow(s);
  else if (id === 'cat') petCat(s);
}

function useItemOn(s, item, id) {
  s.selected = null;
  if (id === 'clock' && item === 'oil') {
    if (s.clockOiled) {
      say(s, 'Wren', 'The gears are oiled already. No need to drown them.');
      return;
    }
    awardStep(s, 'clockOiled');
    playOil();
    say(s, 'Wren', 'You work the oil into the gears. They sigh and loosen, one tooth at a time.');
    return;
  }
  if (id === 'clock' && item === 'key') {
    if (s.clockWound) {
      say(s, 'Wren', 'She is wound already. Listen — she ticks.');
      return;
    }
    if (!s.clockOiled) {
      say(s, 'Wren', 'The key turns half a notch and sticks. The gears are too dry — oil them first, like Aldo said.');
      return;
    }
    awardStep(s, 'clockWound');
    s.chimeAt = performance.now();
    playWind();
    playChime();
    say(s, 'Aldo', 'You wind the Great Clock. She shudders... then ticks. Somewhere, a lock clicks open.');
    return;
  }
  if (id === 'cabinet' && item === 'key') {
    say(s, 'Wren', 'The winding key is not a cabinet key. The padlock wants the clock running, not a key.');
    return;
  }
  if (id === 'cabinet' && item === 'oil') {
    say(s, 'Wren', 'Oil will not open a padlock that is locked, not rusted.');
    return;
  }
  say(s, 'Wren', 'No — that will not help here.');
}

function talkToAldo(s) {
  if (!s.metAldo) {
    s.metAldo = true;
    for (const line of ALDO_INTRO) say(s, 'Aldo', line);
    return;
  }
  say(s, 'Aldo', aldoMemory(s));
}

function takeFromBench(s) {
  if (s.hasKey) {
    say(s, 'Wren', 'The bench is tidy now. Hammers, gears, and Aldo’s cold tea.');
    return;
  }
  addItem(s, 'key');
  awardStep(s, 'hasKey');
  playPickup();
  say(s, 'Wren', 'You take the Brass Key. It is warm from the lamp.');
}

function takeFromShelf(s) {
  if (s.hasOil) {
    say(s, 'Wren', 'Jars of spare hands and springs. Nothing else you need.');
    return;
  }
  addItem(s, 'oil');
  awardStep(s, 'hasOil');
  playPickup();
  say(s, 'Wren', 'You take the Oil Can. It sloshes, full to the brim.');
}

function lookAtClock(s) {
  if (s.clockWound) {
    say(s, 'Wren', 'She ticks again, steady as a heartbeat. The festival can begin.');
    return;
  }
  say(s, 'Wren', 'The Great Clock. Stopped at midnight — both hands straight up, like a held breath.');
}

function tryCabinet(s) {
  if (s.cabinetOpen) {
    say(s, 'Wren', 'The Star Gear glows inside the cabinet, warm as a small sun.');
    return;
  }
  if (!s.clockWound) {
    say(s, 'Wren', 'Locked. The brass padlock is cold. Aldo keeps the Star Gear in here.');
    return;
  }
  awardStep(s, 'cabinetOpen');
  winGame(s);
}

function lookAtWindow(s) {
  say(s, 'Wren', 'Rain on the glass, and the festival lights across the square. They are waiting for the chime.');
}

function petCat(s) {
  if (!s.pettedCat) {
    s.pettedCat = true;
    playPurr();
    say(s, 'Wren', 'The cat purrs and kneads the cushion. She approves of you.');
    return;
  }
  say(s, 'Wren', 'The cat watches you with one lazy eye, tail high.');
}

function winGame(s) {
  s.won = true;
  playChime();
  say(s, 'Aldo', 'Listen... the Last Chime. You did it, Wren.');
}
