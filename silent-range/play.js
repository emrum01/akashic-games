import {
  waveSize,
  rooms,
  advance,
  bellSequence,
  refill,
  start,
  countdown,
  shift,
  criticalFraction,
} from "./rules.js";
import { copy, localeFor } from "./locale.js?v=languages-1";
import "./completion-record.js?v=69cad914a3a2";
import { emitGameTelemetry, initializeGameTelemetry } from "./game-telemetry-client.js";
const telemetryId = "silent-range-r1";
initializeGameTelemetry(telemetryId);
function track(type, stage, step) {
  emitGameTelemetry(telemetryId, type, stage === undefined ? undefined : { stage, step });
}
const publicUrl =
  location.hostname === "games.escape-safari.com"
    ? "https://games.escape-safari.com/silent-range/"
    : "";

import { makeKitchen } from "./kitchen.js";
import { effects } from "./audio.js";
import { apartment, performers } from "./house.js";

const $ = (id) => document.getElementById(id);
const scene = $("scene"),
  heading = scene.querySelector("h1"),
  language = $("language"),
  languages = $("languages"),
  board = $("board"),
  canvas = $("models"),
  action = $("action"),
  block = $("block");
const home = $("home"),
  sound = $("sound"),
  score = $("score"),
  announcement = $("status"),
  line = $("line");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const sfx = effects();
const soundPreference = "silent-range:sound:v1";
const localePreference = "silent-range:locale:v1";
const automatic = localeFor(navigator.languages ?? [navigator.language]);
let text,
  selected = "";
try {
  const saved = localStorage.getItem(localePreference);
  if (saved && Object.hasOwn(copy, saved)) {
    selected = saved;
  }
} catch {}
try {
  if (localStorage.getItem(soundPreference) === "on") {
    sound.setAttribute("aria-pressed", "true");
  }
} catch {}

const ringing = new Set();
let best = 0,
  ringPlan = null,
  ringStep = 0,
  draw = null,
  labels = [],
  layout,
  game,
  mode = "menu",
  paused = null,
  raf = 0,
  lastDraw = -1,
  lastMoving = false,
  knockAt = 0,
  wallFrame = null;
const modelImage = $("oven-skin");
const say = (message) => {
  announcement.textContent = message;
};
const impactBanner = $("impact-banner"),
  bestLabel = $("best"),
  share = $("share"),
  footer = line.parentElement;
function localize() {
  const locale = selected || automatic;
  text = copy[locale];
  document.documentElement.lang = locale;
  document.title = heading.textContent = text.title;
  document.querySelector('meta[name="description"]').content = text.description;
  language.setAttribute("aria-label", text.language + " · " + text.name);
  language.querySelector("span").textContent = text.name;
  languages.setAttribute("aria-label", text.language);
  for (const button of languages.children) {
    button.setAttribute("aria-pressed", String(button.value === selected));
    if (!button.value) {
      button.textContent = text.auto + " (" + copy[automatic].name + ")";
    }
  }
  home.setAttribute("aria-label", text.home);
  sound.setAttribute("aria-label", text.sound);
  board.setAttribute("aria-label", text.board);
  block.setAttribute("aria-label", text.knock);
  $("middle").querySelector("b").textContent = text.bell;
  impactBanner.textContent = text.impact;
  share.textContent = text.share;
  $("cutaway").replaceChildren(
    new DOMParser().parseFromString(apartment(text.wall), "image/svg+xml").documentElement
  );
  wallFrame = performers($("cutaway"), $("middle"));
  showMenu();
}

const display = (element, value) => (element.hidden = !value);
const status = (state) => {
  mode = scene.dataset.state = state;
  lastDraw = -1;
};
const pct = (n) => Math.max(0, Math.min(1, n));

function position() {
  const width = scene.clientWidth,
    height = scene.clientHeight;
  const count = game?.cells.length || 1;
  const wide = width > height;
  const visible =
    visualViewport?.scale > 1.01
      ? height
      : Math.min(height, Math.max(1, visualViewport?.height ?? height));
  const safe = Math.min(height * 0.7, visible) - 14;
  scene.style.setProperty("--puzzle-safe-limit", safe + "px");
  const upper =
    mode === "menu" && !wide
      ? heading.offsetTop + heading.offsetHeight + 8
      : Math.max(52, height * 0.11);
  // Keep play controls above potential host chrome, but allow the scenery to fill the screen.
  const lower = !wide && !line.hidden ? safe - footer.offsetHeight - 8 : safe;
  const unitW = wide ? width * 0.51 : width * (count === 1 ? 0.95 : count === 2 ? 0.74 : 0.98);
  const hCap = Math.max(48, lower - upper);
  const ratio = count >= 16 ? 0.86 : count > 2 ? 0.801 : 0.793;
  const minCols = wide
    ? Math.max(1, Math.ceil(Math.sqrt(count)))
    : count < 16
      ? [1, 1, 2, 2][game?.round || 0]
      : count === 16
        ? 4
        : 5;
  const cols =
    count <= 16
      ? minCols
      : Math.max(minCols, Math.ceil(count / Math.max(1, Math.floor(hCap / 44))));
  const rows = Math.ceil(count / cols);
  const cw = Math.min(unitW / cols, hCap / (ratio * rows));
  const ch = cw * ratio;
  const x = width * (wide ? 0.717 : 0.5);
  const y = wide ? safe * 0.56 : (upper + lower) * 0.5;
  layout = {
    width,
    height,
    count,
    cw,
    ch,
    cols,
    left: x - (cw * cols) / 2,
    top: y - (ch * rows) / 2,
  };
  Object.assign(board.style, {
    width: cw * cols + "px",
    height: ch * rows + "px",
    left: x + "px",
    top: y + "px",
    gridTemplateColumns: "repeat(" + cols + ",1fr)",
    gridTemplateRows: "repeat(" + rows + ",1fr)",
  });
  lastDraw = -1;
  request();
}
function buttons() {
  labels = [];
  board.replaceChildren();
  const n = game?.cells.length || 1;
  for (let i = 0; i < n; i++) {
    const b = $("oven-button").content.firstElementChild.cloneNode(true);
    b.disabled = !game;
    const food = document.createElement("span"),
      chime = document.createElement("span");
    food.className = "food";
    chime.className = "chime";
    for (const el of [food, chime]) {
      el.setAttribute("aria-hidden", "true");
    }
    for (const tag of ["span", "b", "i"]) {
      food.append(document.createElement(tag));
    }
    b.append(food, chime);
    b.querySelector(".chime").textContent = text.bell;
    b.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) {
        return;
      }
      e.preventDefault();
      hit(i);
    });
    b.addEventListener("click", (e) => {
      if (e.detail === 0) {
        hit(i);
      }
    });
    labels.push(b);
    board.append(b);
  }
  position();
}
function hit(index) {
  if (mode !== "play" || document.hidden) {
    return;
  }
  const now = performance.now();
  effect(advance(game, now, index));
  render(now);
}
function showMenu() {
  game = null;
  status("menu");
  sfx.stop();
  display(block, false);
  display(impactBanner, false);
  display(score, false);
  display(home, false);
  display(action, true);
  display(line, true);
  best = 0;
  ringPlan = null;
  ringStep = 0;
  ringing.clear();
  line.textContent = text.hint;
  display(bestLabel, false);
  display(share, false);
  share.removeAttribute("href");
  action.textContent = text.start;
  say("");
  buttons();
}
function play(round) {
  sfx.stop();
  ringPlan = null;
  ringStep = 0;
  ringing.clear();
  canvas.classList.remove("ring");
  display(bestLabel, false);
  display(share, false);
  share.removeAttribute("href");
  status("play");
  game = start(round, performance.now());
  display(block, false);
  display(impactBanner, false);
  display(home, true);
  display(score, true);
  display(action, false);
  display(line, round === 0);
  say(text.round(game.target));
  line.textContent = text.hint;
  score.firstElementChild.textContent = "0";
  score.lastElementChild.textContent = " / " + text.round(game.target);
  buttons();
}
function result(caption) {
  line.textContent = caption;
  display(line, Boolean(caption));
  display(action, true);
  action.textContent = game.round === 0 ? text.replay : text.retry(game.target);
  bestLabel.textContent = text.cleared(best);
  display(bestLabel, true);
  share.href = globalThis.AkashicCompletion.createShareIntent(
    text.shareText(best, game.count, game.target),
    publicUrl,
    ""
  );
  display(share, true);
  position();
}
function effect(event) {
  if (!event) {
    return;
  }
  lastDraw = -1;
  if (event === "opened" || event === "next") {
    score.firstElementChild.textContent = game.count;
    sfx.open();
    if (event === "opened") {
      return;
    }
  }
  status(event);
  labels.forEach((b) => (b.disabled = true));
  if (event === "next") {
    best = game.target;
    track("progress", "wave_cleared", game.round + 1);
    line.textContent = text.next(waveSize(game.round + 1));
    display(line, true);
    say(text.cleared(best) + " " + line.textContent);
  } else if (event === "early") {
    track("fail", "too_early", game.round + 1);
    say(text.early);
    result(text.early);
  } else if (event === "ding") {
    track("fail", "bell_rang", game.round + 1);
    ringPlan = bellSequence(game);
    ringStep = 0;
    ringing.clear();
    display(line, false);
  }
}
function render(now) {
  if (mode === "play") {
    effect(advance(game, now));
    if (refill(game, now)) {
      lastDraw = -1;
    }
  }
  if (mode === "next" && now - game.at >= 660) {
    play(game.round + 1);
  }
  if (mode === "ding" && ringPlan) {
    const elapsed = now - game.at;
    let struck = null;
    while (ringStep < ringPlan.beats.length && ringPlan.beats[ringStep].ms <= elapsed) {
      const beat = ringPlan.beats[ringStep++];
      ringing.add(beat.i);
      if (elapsed - beat.ms < 130) {
        struck = beat;
      }
    }
    // One voice per rendered frame; never dump stale strikes after a stall.
    if (struck) {
      const p = labels.length > 1 ? (struck.i / (labels.length - 1) - 0.5) * 0.9 : 0;
      sfx.bell(p, ringStep === 1 ? 1 : 0.72);
      canvas.classList.add("ring");
      say(text.bell);
    }
  }
  if (mode === "ding" && ringPlan && now - game.at >= ringPlan.duration) {
    status("knock");
    knockAt = now;
    sfx.knock(rooms);
    say(block.getAttribute("aria-label"));
    display(block, true);
    display(score, false);
    result(text.result(game.count, game.target));
    wallFrame(0, motion.matches);
    request();
    return;
  }
  if (mode === "knock") {
    const since = now - knockAt;
    if (since >= 1120 && impactBanner.hidden) {
      display(impactBanner, true);
      say(text.impact);
    }
    if (wallFrame(since, motion.matches) || since < 1120) {
      request();
    }
    return;
  }
  const states = [];
  let moving = false,
    dirty = lastDraw < 0;
  for (let i = 0; i < labels.length; i++) {
    const c = game?.cells[i],
      b = labels[i];
    const t = c ? countdown(c, mode === "play" ? now : game.at) : 1;
    const opening = c?.opened != null;
    const phase = opening ? (motion.matches ? 1 : pct((now - c.opened) / 180)) : 0;
    const open = 1 - (1 - phase) ** 3;
    const fraction = c && mode === "play" ? criticalFraction(c, now) : 0;
    const active = fraction > 0 && !opening;
    const token =
      (opening ? "open" : t) + ":" + mode + ":" + (c?.number ?? i) + ":" + ringing.has(i);
    if (b.dataset.readout !== token) {
      b.dataset.readout = token;
      b.setAttribute(
        "aria-label",
        text.oven(c?.number ?? i + 1, opening ? text.opened : text.remain(t))
      );
      b.classList.toggle("active", active);
      b.classList.toggle("ringing", mode === "ding" && ringing.has(i));
      b.classList.toggle("open", opening);
      b.querySelector("b").textContent =
        labels.length <= 2 ? "0:" + String(t).padStart(2, "0") : String(t);
      b.disabled = mode !== "play" || opening;
      dirty = true;
    }
    if (active && !draw) {
      b.style.setProperty("--puzzle-second", fraction);
    }
    if (active || (opening && phase < 1)) {
      moving = true;
    }
    states.push({
      time: t,
      open,
      fraction: active ? fraction : 0,
      lit: opening && i === game.culprit ? 0.27 : 1 - 0.82 * open,
    });
  }
  if (
    draw &&
    (dirty ||
      (lastMoving && !moving) ||
      (moving && now - lastDraw > 30) ||
      (mode === "menu" && !motion.matches && now - lastDraw > 55))
  ) {
    draw(layout, states, mode === "menu", motion.matches ? 0 : now);
    lastDraw = now;
    lastMoving = moving;
  }

  if (
    moving ||
    mode === "play" ||
    mode === "next" ||
    mode === "ding" ||
    (mode === "menu" && !motion.matches)
  ) {
    request();
  }
}
function request() {
  if (!raf && paused === null) {
    raf = requestAnimationFrame(() => {
      raf = 0;
      if (paused === null) {
        render(performance.now());
      }
    });
  }
}
const restore = () => {
  draw = makeKitchen(canvas, modelImage);
  board.classList.toggle("fallback", !draw);
  lastDraw = -1;
  request();
};
canvas.addEventListener("webglcontextlost", (e) => {
  e.preventDefault();
  draw = null;
  board.classList.add("fallback");
});
canvas.addEventListener("webglcontextrestored", restore);
modelImage
  .decode()
  .then(restore)
  .catch(() => {
    board.classList.add("fallback");
  });
board.classList.add("fallback");
action.addEventListener("click", () => {
  if (sound.getAttribute("aria-pressed") === "true") {
    sfx.enable(true);
  }
  const round = mode === "menu" ? 0 : game.round;
  track("start", "wave_start", round + 1);
  play(round);
});
home.addEventListener("click", () => {
  track("reset");
  showMenu();
});
sound.addEventListener("click", () => {
  const value = sfx.enable(sound.getAttribute("aria-pressed") !== "true");
  sound.setAttribute("aria-pressed", String(value));
  try {
    localStorage.setItem(soundPreference, value ? "on" : "off");
  } catch {}
  if (value) {
    sfx.preview();
  }
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    paused = performance.now();
    sfx.stop();
  } else if (paused !== null) {
    if (game) {
      shift(game, performance.now() - paused);
    }
    paused = null;
    request();
  }
});
new ResizeObserver(position).observe(scene);
motion.addEventListener("change", position);
visualViewport?.addEventListener("resize", position);
function toggleLanguages(open) {
  languages.hidden = !open;
  language.setAttribute("aria-expanded", String(open));
  scene.toggleAttribute("data-choosing", open);
  if (open) {
    languages.querySelector('[aria-pressed="true"]').focus();
  } else {
    language.focus();
  }
}
language.addEventListener("click", () => toggleLanguages(languages.hidden));
scene.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !languages.hidden) {
    toggleLanguages(false);
  }
});
for (const code of [...Object.keys(copy), ""]) {
  const button = $("locale-button").content.firstElementChild.cloneNode(true);
  button.value = code;
  if (code) {
    button.lang = code;
    button.textContent = copy[code].name;
  }
  button.addEventListener("click", () => {
    selected = code;
    try {
      if (code) {
        localStorage.setItem(localePreference, code);
      } else {
        localStorage.removeItem(localePreference);
      }
    } catch {}
    toggleLanguages(false);
    localize();
  });
  languages.append(button);
}
localize();
