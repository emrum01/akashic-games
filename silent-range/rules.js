const waves = [1, 2, 4, 8, 16];
export const activeLimit = 24;
export function waveSize(round) {
  if (!Number.isSafeInteger(round) || round < 0) {
    throw Error("Invalid round");
  }
  const count = waves[round] ?? 16 + 4 * (round - 4);
  if (!Number.isSafeInteger(count)) {
    throw Error("Wave is too large");
  }
  return count;
}
export const rooms = Array.from({ length: 9 }, (_, i) => i).filter((i) => i !== 4);
export const knockDelay = 390;
const cascadeWindow = 3000;
const cascadeEnd = 2520;
export function bellSequence(game) {
  if (game.status !== "ding") {
    return { beats: [], duration: 0 };
  }
  const waiting = game.cells
    .map((cell, i) => ({ cell, i }))
    .filter(({ cell }) => cell.opened === null);
  waiting.sort((a, b) => a.cell.due - b.cell.due);
  const count = waiting.length;
  if (count <= 1) {
    return { beats: waiting.map(({ i }) => ({ i, ms: 0 })), duration: knockDelay };
  }
  // Keep the timer order, but stage later ovens inside a fixed post-loss window.
  const span = Math.min(cascadeEnd, Math.max(380, (count - 1) * 280));
  const rest = waiting.slice(1);
  return {
    beats: [
      { i: waiting[0].i, ms: 0 },
      ...rest.map(({ i }, j) => ({
        i,
        ms: Math.round((span * (j + 1)) / rest.length),
      })),
    ],
    duration: cascadeWindow,
  };
}
const firstImpact = [610, 680, 705, 560, null, 235, 740, 800, 845];
export function wallBeats(room) {
  const hit = firstImpact[room];
  return [hit, hit + 170];
}
export function criticalFraction(cell, now) {
  const remaining = cell.due - now;
  return remaining > 0 && remaining <= 1000 ? remaining / 1000 : 0;
}
export function countdown(cell, now) {
  return Math.max(0, Math.ceil((cell.due - now) / 1000));
}

function queueCell(game, now) {
  game.lastDue = Math.max(game.lastDue + game.step + Math.floor(game.rng() * 125), now + 1650);
  return { due: game.lastDue, opened: null, number: ++game.scheduled };
}
export function start(round, now, rng = Math.random) {
  const target = waveSize(round);
  const step = [0, 920, 770, 640, 490][round] ?? 490;
  let due = now + (round === 0 ? 3900 : 3000);
  const cells = Array.from({ length: Math.min(target, activeLimit) }, (_, i) => {
    if (i) {
      due += step + Math.floor(rng() * 125);
    }
    return { due, opened: null, number: i + 1 };
  });
  for (let i = cells.length - 1; i > 0; --i) {
    const j = Math.floor(rng() * (i + 1));
    [cells[i], cells[j]] = [cells[j], cells[i]];
  }
  return {
    round,
    target,
    cells,
    count: 0,
    scheduled: cells.length,
    lastDue: due,
    step,
    rng,
    status: "play",
    at: now,
    culprit: -1,
  };
}
export function advance(game, now, tap = -1) {
  if (game.status !== "play") {
    return;
  }
  const { cells } = game;
  const finish = (status, culprit = -1) => {
    game.status = status;
    game.at = now;
    game.culprit = culprit;
    return status;
  };
  // Check every deadline first. A tap between two frames must not hide another oven ringing.
  let first = -1;
  for (let i = 0; i < cells.length; i++) {
    if (
      cells[i].opened === null &&
      cells[i].due <= now &&
      (first < 0 || cells[i].due < cells[first].due)
    ) {
      first = i;
    }
  }
  if (first !== -1) {
    return finish("ding", first);
  }
  const c = cells[tap];
  if (!c || c.opened !== null) {
    return;
  }
  c.opened = now;
  if (c.due - now > 1000) {
    return finish("early", tap);
  }
  game.count++;
  if (game.count === game.target) {
    return finish("next");
  }
  return "opened";
}

export function refill(game, now) {
  if (game.status !== "play" || game.scheduled >= game.target) {
    return false;
  }
  let updated = false;
  for (let i = 0; i < game.cells.length && game.scheduled < game.target; i++) {
    const cell = game.cells[i];
    if (cell.opened === null || now - cell.opened < 240) {
      continue;
    }
    game.cells[i] = queueCell(game, now);
    updated = true;
  }
  return updated;
}
export function shift(game, dt) {
  game.at += dt;
  game.lastDue += dt;
  for (const c of game.cells) {
    c.due += dt;
    if (c.opened !== null) {
      c.opened += dt;
    }
  }
}
