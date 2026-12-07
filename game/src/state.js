// The game's memory: flags, inventory, score and clock. One job: hold what
// has happened so the NPC, the puzzles and the renderer all read one truth.
export function createState() {
  return {
    // Story flags: the chain the player walks through.
    metAldo: false,
    hasKey: false,
    hasOil: false,
    clockOiled: false,
    clockWound: false,
    cabinetOpen: false,
    pettedCat: false,
    won: false,
    // Inventory: item ids in the order they were picked up.
    inventory: [],
    selected: null,
    // Score is the count of story steps done; time runs from the first click.
    score: 0,
    startedAt: 0,
    elapsed: 0,
    // Wren's walk: x on the floor, the x she is heading for, and what to do
    // when she gets there (null means she just walks).
    wrenX: 210,
    wrenTarget: 210,
    wrenFacing: 1,
    walking: false,
    pendingAction: null,
    // Chime rings after the clock is wound, for the renderer's rings.
    chimeAt: 0,
    // Dialogue queue: { speaker, text } lines waiting to be shown.
    queue: [],
    dialogue: null,
    dialogueUntil: 0,
  };
}

export function resetState(s) {
  const fresh = createState();
  for (const key of Object.keys(fresh)) s[key] = fresh[key];
}

// Add one story step to the score, once per flag.
export function awardStep(s, flag) {
  if (s[flag]) return false;
  s[flag] = true;
  s.score += 1;
  return true;
}

export function addItem(s, id) {
  if (!s.inventory.includes(id)) s.inventory.push(id);
}

export function hasItem(s, id) {
  return s.inventory.includes(id);
}

export function startTimer(s, now) {
  if (s.startedAt === 0) s.startedAt = now;
}

export function tickTimer(s, now) {
  if (s.startedAt !== 0 && !s.won) s.elapsed = (now - s.startedAt) / 1000;
}
