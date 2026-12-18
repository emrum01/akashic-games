import "./completion-record.js";
import { CAN_BASE, canReaction } from "./can-base.mjs";
import { createDogPages } from "./dog-pages.mjs";
import { dogFor, DOG_PAGE_COUNT } from "./dog-roster.mjs";
import { ITEMS, GOAL, newGame, move, stop, update } from "./engine.mjs";
import {
  VIEW,
  project,
  framing,
  advanceCamera,
  cameraTarget,
  screenMovement,
  screenGain,
} from "./camera.mjs";
import { render } from "./scene.mjs";
import { make3D } from "./scene-3d.mjs";
import { impactDuration } from "./maneki-impact.mjs";
import { installPlayfieldTouchGuard } from "./playfield-touch.mjs";
import { createGameAudio, eventSound } from "./game-audio.mjs";

const PUBLIC_GAME_URL = "https://games.escape-safari.com/hammer-daruma/";
const $ = (id) => document.getElementById(id);
const canvas = $("field");
const surface = document.createElement("canvas");
let drawGL = null,
  ctx = null;
function selectRenderer() {
  try {
    drawGL = make3D(surface);
  } catch {
    drawGL = null;
  }
  if (drawGL) {
    surface.className = "webgl";
    surface.setAttribute("aria-hidden", "true");
    if (!surface.isConnected) {
      canvas.before(surface);
    }
    canvas.dataset.renderer = "webgl2";
  } else {
    surface.remove();
    ctx ??= canvas.getContext("2d", { alpha: false });
    canvas.dataset.renderer = "canvas2d";
  }
}
selectRenderer();
surface.addEventListener("webglcontextlost", (e) => {
  e.preventDefault();
  if (game.mode === "playing") {
    pause();
  }
  drawGL = null;
  surface.remove();
  ctx ??= canvas.getContext("2d", { alpha: false });
  canvas.dataset.renderer = "canvas2d";
  dirty = true;
});
surface.addEventListener("webglcontextrestored", () => {
  selectRenderer();
  fit();
});
const ui = {
  cabinet: $("cabinet"),
  pause: $("pause"),
  score: $("score"),
  health: $("health"),
  overlay: $("overlay"),
  result: $("result"),
  final: $("finalScore"),
  action: $("action"),
  share: $("share-result"),
  status: $("status"),
  sound: $("sound"),
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function getSaved(k, d) {
  try {
    return localStorage.getItem("daruma-spin:" + k) ?? d;
  } catch {
    return d;
  }
}
function save(k, v) {
  try {
    localStorage.setItem("daruma-spin:" + k, v);
  } catch {
    /* Storage is optional. */
  }
}
let audible = getSaved("sound", "no") === "yes";
const audio = createGameAudio(audible);
let game = newGame(),
  camera = cameraTarget(game.p),
  pointer = null,
  scale = 1,
  bounds = { w: 0, h: 0, x: 0, y: 0 },
  last = 0,
  dirty = true;
let effects = [],
  announcement = "";
const keys = new Set();
const atlas = createDogPages(() => {
  dirty = true;
});
const can = new Image();
can.addEventListener("load", () => {
  dirty = true;
});
can.src = "./can-base.webp";
let nextAtlasSync = 0,
  roster = (Number(getSaved("roster", "0")) >>> 0) % DOG_PAGE_COUNT;
function syncAtlas() {
  const visible = game.towers.map((t) => t.dog).concat(game.dogs.map((d) => d.dog));
  const forecast =
    game.mode === "playing"
      ? [dogFor(game.serial + 1, game.roster), dogFor(game.serial + 2, game.roster)]
      : [];
  atlas.sync(visible, forecast);
}

// Some in-app browsers resize the visual viewport, not the layout viewport.
// Keep pinch zoom under browser control. ResizeObserver below refits both renderers.
function sizeViewport() {
  const view = window.visualViewport;
  if (view && Math.abs(view.scale - 1) > 0.01) {
    return;
  }
  const height = Math.min(window.innerHeight, view?.height || window.innerHeight);
  if (height > 0) {
    document.documentElement.style.setProperty("--puzzle-visible-height", height + "px");
  }
}
window.addEventListener("resize", sizeViewport);
window.visualViewport?.addEventListener("resize", sizeViewport);
sizeViewport();

function fit() {
  const r = canvas.getBoundingClientRect();
  const w = r.width,
    h = r.height,
    ratio = Math.min(devicePixelRatio || 1, 1.75);
  if (!w || !h) {
    return;
  }
  canvas.width = surface.width = Math.round(w * ratio);
  canvas.height = surface.height = Math.round(h * ratio);
  scale = Math.min(w / VIEW.width, h / VIEW.height);
  bounds = { x: (w - VIEW.width * scale) / 2, y: (h - VIEW.height * scale) / 2, w, h, ratio };
  dirty = true;
}
new ResizeObserver(fit).observe(canvas);
fit();
function draw() {
  if (!bounds.w) {
    return;
  }
  const { ratio, x, y, w, h } = bounds;
  if (drawGL) {
    drawGL(camera, game, atlas, can, effects, reduced.matches, w / scale, h / scale);
  } else {
    ctx.setTransform(ratio * scale, 0, 0, ratio * scale, ratio * x, ratio * y);
    render(ctx, camera, game, atlas, can, effects, reduced.matches, w / scale, h / scale);
  }
  const hit = canReaction(game, reduced.matches);
  const fort = project(
    camera,
    GOAL.x + hit.sideways,
    GOAL.y + hit.back,
    CAN_BASE.hudClearance + hit.lifted
  );
  const zoom = drawGL ? framing(w / scale, h / scale) : 1;
  ui.health.style.left = Math.round(w / 2 + (fort.x - VIEW.width / 2) * scale * zoom) + "px";
  ui.health.style.top =
    Math.max(34, Math.round(h / 2 + (fort.y - VIEW.height / 2) * scale * zoom) - 9) + "px";
  dirty = false;
}
function setText(node, t) {
  if (node.textContent !== String(t)) {
    node.textContent = t;
  }
}
function updateSound() {
  ui.sound.setAttribute("aria-pressed", String(audible));
  ui.sound.setAttribute("aria-label", audible ? "音をオフにする" : "音をオンにする");
}
ui.sound.addEventListener("click", () => {
  audible = !audible;
  save("sound", audible ? "yes" : "no");
  updateSound();
  audio.setEnabled(audible);
});
updateSound();

function eventLoop() {
  for (const e of game.events.splice(0)) {
    const sound = eventSound(e);
    if (sound) {
      audio.play(sound);
    }
    switch (e.type) {
      case "hit": {
        if (!reduced.matches) {
          ui.score.animate(
            [{ transform: "scale(1)" }, { transform: "scale(1.13)" }, { transform: "scale(1)" }],
            { duration: 180, easing: "ease-out" }
          );
        }
        const particles = Array.from({ length: 7 }, (_, i) => ({
          vx: e.push.x * (53 + i * 13) + Math.cos(i * 2.4) * 88,
          vy: e.push.y * (53 + i * 13) + Math.sin(i * 2.4) * 100,
          size: (i % 3) + 1,
        }));
        effects.push({ ...e, t: game.time, particles });
        announcement = e.score + "段";
        break;
      }
      case "pickup":
        announcement = ITEMS.find((z) => z.key === e.key).label;
        break;
      case "attack":
        if (!reduced.matches) {
          ui.health.animate(
            [
              { transform: "translate(-50%,-100%) scale(1.3)" },
              { transform: "translate(-50%,-100%)" },
            ],
            { duration: 210 }
          );
        }
        announcement = "基地の耐久力は残り" + e.hp;
        break;
      case "lost":
        keys.clear();
        clearPointer();
        stop(game);
        announcement = "缶詰を持っていかれた。" + game.score + "段";
        break;
    }
  }
  effects = effects.filter((e) => game.time - e.t < (drawGL ? impactDuration : 0.48));
}
function readout() {
  if (ui.cabinet.dataset.phase !== game.mode) {
    ui.cabinet.dataset.phase = game.mode;
    ui.pause.disabled = game.mode !== "playing";
  }
  setText(ui.score, game.score);
  if (ui.health.getAttribute("aria-valuenow") !== String(game.hp)) {
    ui.health.setAttribute("aria-valuenow", String(game.hp));
    Array.from(ui.health.children).forEach((el, i) => el.classList.toggle("empty", i >= game.hp));
  }
  if (announcement) {
    setText(ui.status, announcement);
    announcement = "";
  }
  if (game.mode === "lost" && game.time - game.lostAt > 0.52 && ui.overlay.hidden) {
    setText(ui.final, game.score);
    ui.result.hidden = false;
    ui.share.href = globalThis.AkashicCompletion.appendVerifiedPostToIntent(globalThis.AkashicCompletion.createShareIntent(
      "『俺の缶詰だ』で、ダルマを" + game.score + "段ぶっ飛ばした！",
      PUBLIC_GAME_URL,
      "",
      false
    ), PUBLIC_GAME_URL);
    ui.share.hidden = false;
    setText(ui.action, "もう一回");
    ui.overlay.hidden = false;
    ui.action.focus({ preventScroll: true });
  }
}
function clearPointer(e) {
  if (pointer === null || (e && e.pointerId !== pointer.id)) {
    return;
  }
  const id = pointer.id;
  pointer = null;
  canvas.classList.remove("grabbing");
  if (canvas.hasPointerCapture(id)) {
    canvas.releasePointerCapture(id);
  }
  stop(game);
}
function togglePlay() {
  audio.unlock();
  const resume = game.mode === "paused";
  if (resume) {
    game.mode = "playing";
  } else {
    game = newGame("playing", roster);
    roster = (roster + 1) % DOG_PAGE_COUNT;
    save("roster", String(roster));
    camera = cameraTarget(game.p);
    effects = [];
    syncAtlas();
  }
  keys.clear();
  clearPointer();
  announcement = resume ? "再開" : "スタート";
  ui.overlay.hidden = true;
  ui.result.hidden = true;
  ui.share.hidden = true;
  ui.share.removeAttribute("href");
  canvas.focus({ preventScroll: true });
  readout();
  draw();
}
installPlayfieldTouchGuard(canvas, () => game.mode === "playing");
ui.action.addEventListener("click", togglePlay);
ui.pause.addEventListener("click", () => {
  if (game.mode === "playing") {
    pause();
    ui.action.focus({ preventScroll: true });
  }
});
window.addEventListener(
  "pointerdown",
  (e) => {
    if (pointer?.type === "touch" && e.pointerType === "touch" && e.pointerId !== pointer.id) {
      clearPointer();
    }
  },
  true
);
canvas.addEventListener("pointerdown", (e) => {
  if (game.mode !== "playing" || pointer !== null || !e.isPrimary || e.button !== 0) {
    return;
  }
  e.preventDefault();
  canvas.focus({ preventScroll: true });
  canvas.setPointerCapture(e.pointerId);
  pointer = {
    id: e.pointerId,
    type: e.pointerType,
    x: e.clientX,
    y: e.clientY,
    wx: game.p.x,
    wy: game.p.y,
    gain:
      scale *
      screenGain(camera, game.p) *
      (drawGL ? framing(bounds.w / scale, bounds.h / scale) : 1),
  };
  canvas.classList.add("grabbing");
});
canvas.addEventListener("pointermove", (e) => {
  if (pointer === null || pointer.id !== e.pointerId || game.mode !== "playing") {
    return;
  }
  e.preventDefault();
  const m = screenMovement(
    (e.clientX - pointer.x) / pointer.gain,
    (e.clientY - pointer.y) / pointer.gain
  );
  move(game, pointer.wx + m.x, pointer.wy + m.y);
});
for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
  canvas.addEventListener(type, clearPointer);
}
canvas.addEventListener("contextmenu", (e) => e.preventDefault());
const dirs = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  a: [-1, 0],
  d: [1, 0],
  w: [0, -1],
  s: [0, 1],
};
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && game.mode === "playing") {
    e.preventDefault();
    pause();
    ui.action.focus({ preventScroll: true });
    return;
  }
  if (document.activeElement !== canvas || game.mode !== "playing" || !dirs[e.key]) {
    return;
  }
  e.preventDefault();
  keys.add(e.key);
});
window.addEventListener("keyup", (e) => {
  if (keys.delete(e.key) && !keys.size && pointer === null) {
    stop(game);
  }
});
window.addEventListener("blur", () => {
  keys.clear();
  clearPointer();
  stop(game);
});
function pause() {
  game.mode = "paused";
  keys.clear();
  clearPointer();
  stop(game);
  setText(ui.action, "続ける");
  ui.overlay.hidden = false;
  readout();
  dirty = true;
}
document.addEventListener("visibilitychange", () => {
  last = 0;
  if (document.hidden && game.mode === "playing") {
    pause();
  }
});
function frame(now) {
  const dt = last ? Math.min(0.032, (now - last) / 1000) : 0;
  last = now;
  if (keys.size && pointer === null && game.mode === "playing") {
    let x = 0,
      y = 0;
    for (const k of keys) {
      x += dirs[k][0];
      y += dirs[k][1];
    }
    const m = screenMovement(x, y),
      d = Math.hypot(m.x, m.y) || 1;
    move(game, game.p.x + (m.x / d) * 95, game.p.y + (m.y / d) * 95);
  }
  if (dt > 0) {
    const n = Math.ceil(dt / 0.00835);
    for (let i = 0; i < n; i++) {
      update(game, dt / n);
    }
  }
  if (game.mode === "playing") {
    advanceCamera(camera, cameraTarget(game.p), dt);
  }
  if (now >= nextAtlasSync) {
    syncAtlas();
    nextAtlasSync = now + 120;
  }
  eventLoop();
  readout();
  if (
    dirty ||
    game.mode === "playing" ||
    (game.mode === "intro" && !reduced.matches) ||
    (game.mode === "lost" && game.time - game.lostAt < 0.55)
  ) {
    draw();
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
