(function(){
// Shared by classic games and bundled clients. Store flags only, never answers.
const akashicCompletionValid = (id, revision) =>
  typeof id === "string" &&
  /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) &&
  (revision === undefined || (typeof revision === "string" && /^[a-z0-9-]{1,48}$/.test(revision)));
const akashicCompletionSuffix = (id, revision) =>
  id + (revision === undefined ? "" : ":" + revision);
const akashicCompletionRead = (key) => {
  try {
    return globalThis.localStorage.getItem(key);
  } catch {
    return null;
  }
};
const akashicCompletionWrite = (key, value) => {
  try {
    globalThis.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
};
// Keep the published adapter API compatible while retiring hint classification.
// Legacy attempt/no-hint records are neither read nor written.
const akashicCompletionReadNoHintCleared = () => false;
const akashicCompletionCreateCompletionAttempt = (id, revision) => {
  const enabled = akashicCompletionValid(id, revision);
  let completed = false;
  return {
    restored: false,
    hint() {},
    complete() {
      if (enabled && !completed) {
        completed = true;
        akashicCompletionWrite("akashic.clear.v1:" + akashicCompletionSuffix(id, revision), "1");
      }
      return false;
    },
    reset() {
      completed = false;
    },
    noHints: false,
  };
};
const akashicProgressKey = (id) =>
  akashicCompletionValid(id) ? "akashic:progress:" + id + ":v1" : "";
const akashicProgressRead = (id, validate) => {
  const key = akashicProgressKey(id);
  if (!key) {
    return null;
  }
  const raw = akashicCompletionRead(key);
  if (raw === null || raw.length > 32768) {
    return null;
  }
  try {
    const envelope = JSON.parse(raw);
    if (
      !envelope ||
      envelope.version !== 1 ||
      !envelope.data ||
      typeof envelope.data !== "object" ||
      Array.isArray(envelope.data)
    ) {
      return null;
    }
    return typeof validate !== "function" || validate(envelope.data) ? envelope.data : null;
  } catch {
    return null;
  }
};
const akashicProgressWrite = (id, value) => {
  const key = akashicProgressKey(id);
  if (!key || !value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }
  try {
    const raw = JSON.stringify({ version: 1, data: value });
    return raw.length <= 32768 && akashicCompletionWrite(key, raw);
  } catch {
    return false;
  }
};
const akashicProgressRemove = (id) => {
  const key = akashicProgressKey(id);
  if (!key) {
    return false;
  }
  try {
    globalThis.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
};
globalThis.AkashicProgress = {
  readProgress: akashicProgressRead,
  writeProgress: akashicProgressWrite,
  removeProgress: akashicProgressRemove,
};
const akashicCompletionFormatShareText = (text, publicUrl, hashtags = "") =>
  [text, publicUrl, hashtags].filter(Boolean).join("\n");
// Public projection only: game URLs and verified official X posts, never draft IDs.
const akashicCompletionSharePosts = /* BEGIN VERIFIED X POSTS */ {
  "https://games.escape-safari.com/beyond-the-fold/":
    "https://x.com/nazotoki_cafe/status/2127713998447710523",
  "https://games.escape-safari.com/connected-frames/":
    "https://x.com/nazotoki_cafe/status/2125499736979554699",
  "https://games.escape-safari.com/counter-rush/":
    "https://x.com/nazotoki_cafe/status/2127341882934178102",
  "https://games.escape-safari.com/games/nazo-20261104-open-interval/":
    "https://x.com/nazotoki_cafe/status/2125137348518420569",
  "https://games.escape-safari.com/kobako/":
    "https://x.com/nazotoki_cafe/status/2117889641483489451",
  "https://games.escape-safari.com/last-bridge/":
    "https://x.com/nazotoki_cafe/status/2118251997342437577",
  "https://games.escape-safari.com/letter-delivery/":
    "https://x.com/nazotoki_cafe/status/2125862123356172293",
  "https://games.escape-safari.com/live-mixer/":
    "https://x.com/nazotoki_cafe/status/2129153848975720935",
  "https://games.escape-safari.com/long-way/":
    "https://x.com/nazotoki_cafe/status/2121513467517759511",
  "https://games.escape-safari.com/mada-noremasu/":
    "https://x.com/nazotoki_cafe/status/2128791471084257376",
  "https://games.escape-safari.com/missing-second/":
    "https://x.com/nazotoki_cafe/status/2126979495437680755",
  "https://games.escape-safari.com/moving-editor/":
    "https://x.com/nazotoki_cafe/status/2124412569364611292",
  "https://games.escape-safari.com/mukaiau/":
    "https://x.com/nazotoki_cafe/status/2124050183252234308",
  "https://games.escape-safari.com/night-post/":
    "https://x.com/nazotoki_cafe/status/2126617118246612997",
  "https://games.escape-safari.com/nine-minutes/":
    "https://x.com/nazotoki_cafe/status/2121875855404351883",
  "https://games.escape-safari.com/one-heavy/":
    "https://x.com/nazotoki_cafe/status/2120449994834797044",
  "https://games.escape-safari.com/press-all-buttons/":
    "https://x.com/nazotoki_cafe/status/2123325411086213575",
  "https://games.escape-safari.com/symbol-rule/":
    "https://x.com/nazotoki_cafe/status/2119701536263807206",
  "https://games.escape-safari.com/three-cuts/":
    "https://x.com/nazotoki_cafe/status/2120788699990597901",
  "https://games.escape-safari.com/three-forward-two-back/":
    "https://x.com/nazotoki_cafe/status/2122238275972952462",
  "https://games.escape-safari.com/three-pictures/":
    "https://x.com/nazotoki_cafe/status/2118614376290930847",
  "https://games.escape-safari.com/turtle-soup/play/empty-music-room/":
    "https://x.com/nazotoki_cafe/status/2120063925060510010",
  "https://games.escape-safari.com/turtle-soup/play/missing-portrait/":
    "https://x.com/nazotoki_cafe/status/2121151085696160185",
  "https://games.escape-safari.com/turtle-soup/play/nazo-20261101-bedtime-story/":
    "https://x.com/nazotoki_cafe/status/2118976777016180885",
  "https://games.escape-safari.com/turtle-soup/play/nazo-20261103-doorway-load/":
    "https://x.com/nazotoki_cafe/status/2122600635204022348",
  "https://games.escape-safari.com/turtle-soup/play/nazo-20261104-no-sale/":
    "https://x.com/nazotoki_cafe/status/2123687796586226142",
  "https://games.escape-safari.com/two-exits/":
    "https://x.com/nazotoki_cafe/status/2119339142056415708",
  "https://games.escape-safari.com/voice-return-desk/":
    "https://x.com/nazotoki_cafe/status/2128066651933594064",
  "https://games.escape-safari.com/waterway-inspection/":
    "https://x.com/nazotoki_cafe/status/2122963020561474044",
  "https://games.escape-safari.com/weekday-alley/":
    "https://x.com/nazotoki_cafe/status/2126254710395117592",
  "https://games.escape-safari.com/weight-of-wind/":
    "https://x.com/nazotoki_cafe/status/2128429041732694191",
}; /* END VERIFIED X POSTS */
const akashicCompletionShareUrl = (publicUrl) => {
  if (typeof publicUrl !== "string") {
    return publicUrl;
  }
  const canonical = publicUrl
    .replace(/[?#].*$/, "")
    .replace(/\/index\.html$/, "/")
    .replace(/\/?$/, "/");
  return Object.hasOwn(akashicCompletionSharePosts, canonical)
    ? akashicCompletionSharePosts[canonical]
    : publicUrl;
};
const akashicCompletionAppendVerifiedPostToIntent = (intent, publicUrl) => {
  const postUrl = akashicCompletionShareUrl(publicUrl);
  if (postUrl === publicUrl) {
    return intent;
  }
  let url;
  try {
    url = new URL(intent);
  } catch {
    return intent;
  }
  if (!["twitter.com", "x.com"].includes(url.hostname) || url.pathname !== "/intent/tweet") {
    return intent;
  }
  const text = url.searchParams.get("text");
  if (!text?.trim() || text.includes(postUrl)) {
    return intent;
  }
  url.searchParams.set("text", text.replace(/[\r\n]+$/, "") + "\n\n" + postUrl);
  return url.toString();
};
globalThis.AkashicCompletion = {
  createCompletionAttempt: akashicCompletionCreateCompletionAttempt,
  readNoHintCleared: akashicCompletionReadNoHintCleared,
  formatShareText: akashicCompletionFormatShareText,
  shareUrl: akashicCompletionShareUrl,
  appendVerifiedPostToIntent: akashicCompletionAppendVerifiedPostToIntent,
  createShareIntent(text, publicUrl, hashtags = "#Web謎", includeVerifiedPost = true) {
    const postUrl = includeVerifiedPost ? akashicCompletionShareUrl(publicUrl) : publicUrl;
    return (
      "https://twitter.com/intent/tweet?" +
      new URLSearchParams({
        text: [text, publicUrl, postUrl !== publicUrl ? postUrl : "", hashtags]
          .filter(Boolean)
          .join("\n\n"),
      })
    );
  },
};

})();
function canvasSurface(canvas, onResize) {
  const ctx = canvas.getContext("2d");
  let width = 0,
    height = 0;
  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  new ResizeObserver(() => {
    resize();
    onResize?.();
  }).observe(canvas);
  resize();
  return {
    ctx,
    get width() {
      return width;
    },
    get height() {
      return height;
    },
  };
}

function picture(data) {
  const sprite = new Image();
  sprite.src = data;
  return sprite;
}

function drawSprite(ctx, image, region, x, y, width, height, rotation = 0, mirror = false) {
  if (!image.complete || !image.naturalWidth) {
    return;
  }
  ctx.save();
  ctx.translate(x, y);
  if (rotation) {
    ctx.rotate(rotation);
  }
  if (mirror) {
    ctx.scale(-1, 1);
  }
  ctx.drawImage(image, ...region, -width / 2, -height / 2, width, height);
  ctx.restore();
}

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const cap = (n, min, max) => Math.min(max, Math.max(min, n));
const padTime = (n) => "00:" + String(Math.max(0, Math.ceil(n))).padStart(2, "0");

const BEAT_SECONDS = 60 / 136;
const VERSE_BEATS = 16;
const SONG_BEATS = 72;
const SONG_SECONDS = SONG_BEATS * BEAT_SECONDS;
const TRACK_NAMES = ["ギター", "ベース", "ドラム"];
const STEM_FILES = [
  "redline-guitar.mp3",
  "redline-bass.mp3?v=05f14b1e1509",
  "redline-drums.mp3",
];
const TAU = Math.PI * 2;

const forms = [
  [40, 0],
  [40, 0],
  [43, 1],
  [45, 2],
  [40, 0],
  [43, 0],
  [45, 1],
  [38, 1],
  [40, 2],
  [43, 1],
  [45, 2],
  [38, 0],
  [43, 1],
  [40, 0],
  [45, 2],
  [43, 0],
  [38, 1],
  [40, 0],
];
const frequency = (midi) => 440 * 2 ** ((midi - 69) / 12);

function makeSong(audio, setlist) {
  const sr = 32000;
  const stems = TRACK_NAMES.map(() =>
    audio.createBuffer(1, Math.ceil((SONG_SECONDS + 0.18) * sr), sr)
  );
  const [guitar, bass, drums] = stems.map((stem) => stem.getChannelData(0));
  let noiseState = 193433;
  function noise() {
    noiseState ^= noiseState << 13;
    noiseState ^= noiseState >>> 17;
    noiseState ^= noiseState << 5;
    return (noiseState >>> 0) / 2147483648 - 1;
  }
  function mix(channel, beat, seconds, voice) {
    const start = Math.round(beat * BEAT_SECONDS * sr);
    const length = Math.min(channel.length - start, Math.floor(seconds * sr));
    for (let i = 0; i < length; i++) {
      channel[start + i] += voice(i / sr, seconds, i);
    }
  }

  function string(midi, at, beats, volume, { palm = false, low = false, sustain = false } = {}) {
    const hz = frequency(midi);
    const period = sr / hz;
    const span = Math.floor(period),
      fract = period - span;
    const line = new Float32Array(span + 1);
    let shape = 0;
    for (let i = 0; i < line.length; i++) {
      shape = 0.68 * shape + 0.32 * noise();
      line[i] =
        shape * 0.42 +
        0.46 * Math.sin((i / period) * TAU) +
        0.2 * Math.sin((i / period) * TAU * 2.03);
    }
    const damp = low ? 0.9985 : palm ? 0.972 : sustain ? 0.9974 : 0.9934;
    let cursor = 0,
      prev = 0,
      body = 0,
      ampColor = 0,
      baseline = 0;
    mix(low ? bass : guitar, at, beats * BEAT_SECONDS, (t, len) => {
      const next = (cursor + 1) % line.length;
      const v = line[cursor] * (1 - fract) + line[next] * fract;
      line[cursor] = damp * (v * 0.68 + prev * 0.32);
      cursor = next;
      prev = v;
      const pick = 0.24 * noise() * Math.exp(-t * (palm ? 190 : 260));
      body += (v + pick - body) * (low ? 0.22 : 0.49);
      baseline += (body - baseline) * (low ? 0.0045 : 0.032);
      const driven = Math.tanh((body - baseline) * (low ? 2.0 : palm ? 7.4 : 10.1));
      ampColor += (driven - ampColor) * (low ? 0.23 : 0.33);
      const release = Math.min(1, Math.max(0, (len - t) / (palm ? 0.02 : 0.076)));
      const dynamics =
        Math.exp(-t * (palm ? 8.1 : low ? 1.6 : 1.65)) * (0.78 + 0.22 * Math.exp(-t * 48));
      return ampColor * volume * Math.min(1, t / 0.004) * release * dynamics;
    });
  }
  function chord(root, at, beats, volume, palm = false) {
    for (const [i, interval] of (palm ? [0, 7] : [0, 7, 12]).entries()) {
      string(
        root + interval,
        at + i * 0.019,
        beats,
        volume * (i === 0 ? 1 : i === 1 ? 0.73 : 0.51),
        { palm }
      );
    }
    if (!palm) {
      string(root + 7, at + 0.031, beats, 0.37 * volume, { sustain: true });
    }
  }

  function kick(at, strength = 1) {
    mix(drums, at, 0.272, (t) => {
      const punch = Math.sin(TAU * (48 * t + 1.36 * (1 - Math.exp(-t * 48)))) * Math.exp(-t * 15);
      return (
        (0.65 * punch + 0.24 * noise() * Math.exp(-t * 158)) * Math.min(1, t / 0.002) * strength
      );
    });
  }
  function snare(at, strength = 1) {
    let band = 0;
    mix(drums, at, 0.237, (t) => {
      const white = noise();
      band += 0.14 * (white - band);
      const wires = (white - band) * 0.49 * Math.exp(-t * 23);
      const shell =
        (0.29 * Math.sin(TAU * 182 * t) + 0.19 * Math.sin(TAU * 327 * t)) * Math.exp(-t * 35);
      return (wires + shell) * Math.min(1, t / 0.0025) * strength;
    });
  }
  function cymbal(at, long, strength) {
    let wash = 0,
      edge = 0;
    mix(drums, at, long ? 0.88 : 0.115, (t) => {
      const white = noise();
      wash += 0.34 * (white - wash);
      edge += 0.77 * (white - edge);
      const metal =
        0.19 * Math.sin(TAU * 5711 * t) +
        0.13 * Math.sin(TAU * 7357 * t) +
        0.11 * Math.sin(TAU * 5089 * t);
      return (
        ((edge - wash) * 0.49 + metal) *
        Math.exp(-t * (long ? 6.5 : 48)) *
        Math.min(1, t / 0.0028) *
        strength
      );
    });
  }
  function tom(at, hz) {
    mix(
      drums,
      at,
      0.24,
      (t) =>
        (0.48 * Math.sin(TAU * (hz * t + 0.38 * (1 - Math.exp(-t * 49)))) + 0.13 * noise()) *
        Math.exp(-t * 19) *
        Math.min(1, t / 0.003)
    );
  }

  for (const [bar, [root, part]] of forms.entries()) {
    const at = bar * 4,
      chorus = at >= VERSE_BEATS;
    const feature = at % CUE_BEATS >= 4 ? setlist[cueForBeat(at)].focus : part;
    if (at === SONG_BEATS - 4) {
      chord(root, at, 3.5, 0.38);
      string(root - 12, at, 3.6, 0.38, { low: true, sustain: true });
      kick(at, 1);
      cymbal(at, true, 0.66);
      break;
    }
    const muted = [
      [0, 0, 0.47],
      [0.5, 0, 0.37],
      [1.1, 0, 0.29],
      [1.72, 3, 0.63],
      [2.49, 0, 0.29],
      [3.0, 5, 0.42],
      [3.53, 3, 0.4],
    ];
    const open = [
      [0, 0, 1.35],
      [1.51, 0, 0.42],
      [2.0, 7, 0.76],
      [3.0, 0, 0.48],
      [3.51, 2, 0.37],
    ];
    for (const [index, [beat, degree, len]] of (chorus ? open : muted).entries()) {
      const room = feature === 0 ? 1 : feature === 1 ? 0.59 : 0.73;
      if ((feature === 2 && beat >= 2.5) || (feature === 1 && index % 3 === 1)) {
        continue;
      }
      chord(
        root + degree,
        at + beat,
        len,
        0.23 * room * (index === 0 ? 1.16 : 0.92),
        !chorus && index !== 3 && index !== 0
      );
    }
    if (chorus && feature === 0) {
      const hook =
        bar % 2
          ? [
              [0.22, 12],
              [0.77, 10],
              [1.5, 7],
              [2.51, 10],
              [3.04, 7],
            ]
          : [
              [0.12, 0],
              [0.54, 3],
              [1.01, 7],
              [1.61, 10],
              [2.55, 7],
              [3.12, 3],
            ];
      for (const [i, [beat, degree]] of hook.entries()) {
        string(root + 24 + degree, at + beat, i === 3 ? 0.82 : 0.44, 0.16, { sustain: true });
      }
    }

    for (let step = 0; step < 8; step++) {
      const solo = feature === 1;
      const notes = solo ? [0, 0, 12, 10, 7, 3, 5, 7] : [0, 0, 0, 0, 7, 0, 0, 3];
      const accent = step % 2 ? 0.77 : 1;
      string(root - 12 + notes[step], at + step * 0.5, 0.46, (solo ? 0.35 : 0.26) * accent, {
        low: true,
      });
    }

    for (const offset of chorus ? [0, 0.76, 1.5, 2, 2.76, 3.5] : [0, 1.5, 2, 2.76]) {
      kick(at + offset, offset === 0 ? 1 : 0.8);
    }
    snare(at + 1, 0.88);
    if (feature !== 2) {
      snare(at + 3, 1);
    }
    for (let step = 0; step < 8; step++) {
      cymbal(at + step * 0.5, false, step % 2 ? (chorus ? 0.26 : 0.16) : 0.29);
    }
    if (chorus && (bar % 2 === 0 || feature === 2)) {
      cymbal(at, true, bar === 4 ? 0.69 : 0.51);
    }
    if (feature === 2) {
      snare(at + 2.5, 0.84);
      tom(at + 2.77, 148);
      tom(at + 3.08, 117);
      tom(at + 3.3, 94);
      snare(at + 3.64, 1);
      kick(at + 3.79, 0.88);
    }
  }

  const peaks = [0.68, 0.6, 0.81];
  [guitar, bass, drums].forEach((samples, index) => {
    let peak = 0;
    for (let i = 0; i < samples.length; i++) {
      peak = Math.max(peak, Math.abs(samples[i]));
    }
    const normalize = peaks[index] / Math.max(peak, 0.001);
    for (let i = 0; i < samples.length; i++) {
      samples[i] *= normalize;
    }
  });
  return stems;
}

function makeAudience(audio) {
  const beats = 8;
  const rate = 24000;
  const buffer = audio.createBuffer(1, Math.round(BEAT_SECONDS * beats * rate), rate);
  const samples = buffer.getChannelData(0);
  let grain = 0;
  for (let i = 0; i < samples.length; i++) {
    const noise = Math.random() * 2 - 1;
    const beat = i / (rate * BEAT_SECONDS);
    grain = 0.8 * grain + 0.2 * noise;
    const swell = 0.56 + 0.23 * Math.sin((TAU * beat) / beats) + 0.1 * Math.sin((TAU * beat) / 2);
    const clap = ((beat % 2) + 1) % 2;
    samples[i] = grain * swell * 0.44 + noise * Math.exp(-clap * 25) * 0.085;
  }
  return buffer;
}

let sound;
let soundOutput;
let recordedStems;
let audienceBuffer;
let booBuffer;
let roomBuffer;
let audioRun;

function makeRoom(audio) {
  const sr = audio.sampleRate;
  const room = audio.createBuffer(2, Math.round(0.17 * sr), sr);
  for (const index of [0, 1]) {
    const samples = room.getChannelData(index);
    for (let i = Math.round(0.012 * sr); i < samples.length; i++) {
      const t = i / sr;
      samples[i] = (Math.random() * 2 - 1) * Math.exp(-t * 31) * 0.28;
    }
    [0.017, 0.026, 0.039, 0.063, 0.087].forEach((t, i) => {
      samples[Math.round((t + index * 0.0032) * sr)] += (i % 2 ? -0.56 : 1) * 0.62 ** i;
    });
  }
  return room;
}

const MASTER_VOLUME = 0.78;

function setPlaybackSession(enabled) {
  try {
    const session = navigator.audioSession;
    if (session) {
      session.type = enabled ? "playback" : "auto";
    }
  } catch {
    // Audio still works on browsers that do not accept a session override.
  }
}

async function loadRecordedStems() {
  const signal = AbortSignal.timeout?.(10000);
  return Promise.all(STEM_FILES.map(async (file) => {
    const response = await fetch("./assets/" + file, { signal });
    if (!response.ok) {
      throw Error("Could not load Live Mixer stem");
    }
    const buffer = await sound.decodeAudioData(await response.arrayBuffer());
    if (buffer.duration < SONG_SECONDS) {
      throw Error("Live Mixer stem ends before the show");
    }
    return buffer;
  }));
}

async function startMusic(levels, curves, setlist, leadIn = 0) {
  setPlaybackSession(soundEnabled);
  if (!sound) {
    sound = new (window.AudioContext || window.webkitAudioContext)();
    soundOutput = sound.createGain();
    soundOutput.gain.value = soundEnabled ? MASTER_VOLUME : 0;
    soundOutput.connect(sound.destination);
  }
  await sound.resume();
  if (sound.state !== "running") {
    throw Error("Audio is suspended");
  }
  let buffers;
  try {
    recordedStems ??= await loadRecordedStems();
    buffers = recordedStems;
  } catch {
    buffers = makeSong(sound, setlist);
  }
  const compressor = sound.createDynamicsCompressor();
  const master = sound.createGain();
  compressor.threshold.value = -8;
  compressor.ratio.value = 3;
  compressor.connect(master).connect(soundOutput);
  const mixBus = sound.createGain();
  const clean = sound.createGain();
  const compressed = sound.createGain();
  const saturator = sound.createWaveShaper();
  saturator.curve = Float32Array.from(
    { length: 2049 },
    (_, i) => Math.tanh((i / 1024 - 1) * 3.2) * 0.63
  );
  saturator.oversample = "2x";
  compressed.gain.value = 0;
  mixBus.connect(clean).connect(compressor);
  mixBus.connect(saturator).connect(compressed).connect(compressor);
  const room = sound.createConvolver();
  const roomSend = sound.createGain();
  roomBuffer ||= makeRoom(sound);
  room.buffer = roomBuffer;
  roomSend.gain.value = 0.15;
  roomSend.connect(room).connect(compressor);

  const when = sound.currentTime + Math.max(0.115, leadIn);
  const tracks = buffers.map((buffer, i) => {
    const source = sound.createBufferSource();
    const gain = sound.createGain();
    const drift = sound.createGain();
    const analyser = sound.createAnalyser();
    const pan = sound.createStereoPanner();
    pan.pan.value = [-0.33, 0.28, 0][i];
    analyser.fftSize = 1024;
    source.buffer = buffer;
    gain.gain.value = levels[i];
    drift.gain.setValueAtTime(1, when);
    for (const [offset, factor] of curves[i].slice(1)) {
      drift.gain.linearRampToValueAtTime(factor, when + offset);
    }
    source.connect(drift).connect(gain).connect(analyser).connect(pan);
    pan.connect(mixBus);
    pan.connect(roomSend);
    source.start(when);
    return { source, gain, analyser, pan, samples: new Float32Array(analyser.fftSize) };
  });

  audienceBuffer ||= makeAudience(sound);
  const crowd = sound.createBufferSource();
  const crowdFilter = sound.createBiquadFilter();
  const crowdGain = sound.createGain();
  crowd.buffer = audienceBuffer;
  crowd.loop = true;
  crowdFilter.type = "bandpass";
  crowdFilter.frequency.value = 1120;
  crowdFilter.Q.value = 0.48;
  crowdGain.gain.value = 0.038;
  crowd.connect(crowdFilter).connect(crowdGain).connect(compressor);
  crowd.start(when);

  audioRun = {
    tracks,
    compressor,
    master,
    crowd,
    crowdFilter,
    crowdGain,
    room,
    roomSend,
    mixBus,
    clean,
    compressed,
    saturator,
  };
  return when;
}

function levelTracks(levels) {
  if (!audioRun) {
    return;
  }
  const now = sound.currentTime;
  for (const [index, gain] of levels.entries()) {
    audioRun.tracks[index].gain.gain.setTargetAtTime(gain, now, 0.026);
  }
}

function colorAudience(reacting) {
  if (!audioRun) {
    return;
  }
  const desired = 0.02 + (reacting / CROWD_SIZE) ** 1.55 * 0.56;
  if (desired === audioRun.ambience) {
    return;
  }
  audioRun.ambience = desired;
  const now = sound.currentTime;
  audioRun.crowdGain.gain.setTargetAtTime(desired, now, 0.09);
  audioRun.crowdFilter.frequency.setTargetAtTime(780 + reacting * 17, now, 0.065);
}

function drivePA(overload) {
  if (!audioRun || Math.abs((audioRun.overload ?? 0) - overload) < 0.005) {
    return;
  }
  audioRun.overload = overload;
  const now = sound.currentTime;
  audioRun.clean.gain.setTargetAtTime(1 - overload * 0.58, now, 0.04);
  audioRun.compressed.gain.setTargetAtTime(overload * 0.65, now, 0.04);
}

function mixAccent(kind) {
  if (!audioRun) {
    return;
  }
  const snap = kind === "snap";
  const recovery = kind === "recover";
  const length = snap ? 0.078 : recovery ? 0.52 : 0.32;
  const now = sound.currentTime;
  if (recovery && audioRun.booGain) {
    audioRun.booGain.gain.setTargetAtTime(0, now, 0.025);
  }
  const source = sound.createBufferSource();
  const filter = sound.createBiquadFilter();
  const level = sound.createGain();
  source.buffer = audienceBuffer;
  filter.type = "bandpass";
  filter.frequency.value = snap ? 2450 : 1320;
  filter.Q.value = snap ? 1.3 : 0.58;
  if (recovery) {
    filter.frequency.exponentialRampToValueAtTime(2320, now + 0.3);
  }
  level.gain.setValueAtTime(0, now);
  level.gain.linearRampToValueAtTime(snap ? 0.24 : recovery ? 0.91 : 0.68, now + 0.009);
  level.gain.exponentialRampToValueAtTime(0.001, now + length);
  source.connect(filter).connect(level).connect(audioRun.compressor);
  source.addEventListener(
    "ended",
    () => {
      filter.disconnect();
      level.disconnect();
    },
    { once: true }
  );
  source.start(now, snap ? 0.09 : 0, length);
}

function booAudience() {
  if (!audioRun) {
    return;
  }
  if (!booBuffer) {
    const rate = 16000;
    booBuffer = sound.createBuffer(1, Math.round(rate * 0.66), rate);
    const samples = booBuffer.getChannelData(0);
    for (let index = 0; index < samples.length; index++) {
      const time = index / rate;
      const envelope = Math.min(1, time * 20, (0.66 - time) * 5);
      let voices = 0;
      for (const [pitch, delay] of [
        [142, 0],
        [114, 0.047],
        [186, 0.089],
      ]) {
        const elapsed = time - delay;
        if (elapsed < 0) {
          continue;
        }
        const phase = TAU * pitch * elapsed * (1 - 0.17 * elapsed);
        voices +=
          (Math.sin(phase) + 0.4 * Math.sin(phase * 2) + 0.23 * Math.sin(phase * 3)) *
          Math.min(1, elapsed * 33);
      }
      samples[index] = envelope * (voices * 0.094 + (Math.random() - 0.5) * 0.065);
    }
  }
  const source = sound.createBufferSource();
  const space = sound.createBiquadFilter();
  const gain = sound.createGain();
  const session = audioRun;
  session.booGain = gain;
  space.type = "lowpass";
  space.frequency.value = 850;
  source.buffer = booBuffer;
  source.connect(space).connect(gain).connect(session.compressor);
  source.addEventListener(
    "ended",
    () => {
      space.disconnect();
      gain.disconnect();
      if (session.booGain === gain) {
        session.booGain = null;
      }
    },
    { once: true }
  );
  source.start();
}

function readOutput() {
  if (!audioRun) {
    return [];
  }
  return audioRun.tracks.map(({ analyser, samples }) => {
    analyser.getFloatTimeDomainData(samples);
    let sum = 0,
      peak = 0;
    for (const value of samples) {
      sum += value * value;
      peak = Math.max(peak, Math.abs(value));
    }
    const rms = Math.sqrt(sum / samples.length);
    const visual = Math.max(
      0,
      Math.min(1, (20 * Math.log10(Math.max(0.001, peak * 0.58 + rms * 0.75)) + 37) / 34)
    );
    return { visual, rms, peak, samples };
  });
}

function endMusic() {
  if (!audioRun) {
    return;
  }
  const {
    tracks,
    compressor,
    master,
    crowd,
    crowdFilter,
    crowdGain,
    room,
    roomSend,
    mixBus,
    clean,
    compressed,
    saturator,
  } = audioRun;
  master.gain.setTargetAtTime(0, sound.currentTime, 0.035);
  for (const { source } of tracks) {
    source.stop(sound.currentTime + 0.14);
  }
  crowd.stop(sound.currentTime + 0.14);
  setTimeout(() => {
    crowdFilter.disconnect();
    crowdGain.disconnect();
    for (const { pan } of tracks) {
      pan.disconnect();
    }
    roomSend.disconnect();
    room.disconnect();
    for (const node of [mixBus, clean, compressed, saturator]) {
      node.disconnect();
    }
    compressor.disconnect();
    master.disconnect();
    if (!audioRun && !starting) {
      setPlaybackSession(false);
    }
  }, 210);
  audioRun = undefined;
}

const CROWD_ROW = 12;
const CROWD_SIZE = 3 * CROWD_ROW;
const NOMINAL_GAIN = [0.69, 0.68, 0.66];
const FADER_STEPS = [-20, -12, -6, 0, 4, 8, 12];
const NEUTRAL = FADER_STEPS.indexOf(0);
const MAX_FADER = FADER_STEPS.length - 1;
const PA_LIMIT = 2.35;
const PRESSURE_WEIGHTS = [0.37, 0.31, 0.32];

const CUE_BEATS = 12;
const PREP_BEATS = 5;
const TICK_BEATS = 0.5;
const VOTE_PATTERNS = ["mMmMM", "MmMMmM", "MMmM", "mMMMmM", "mMMMM", "mMMmMM"];
const ACT_COUNT = VOTE_PATTERNS.length;
const FAN_SEATS = [1, 2, 3, 5, 6, 7];

function drawLineup(options, count, previous, random) {
  let bag = [];
  return Array.from({ length: count }, () => {
    if (!bag.length) {
      bag = [...options];
    }
    const available = bag.filter((item) => item !== previous);
    const choices = available.length ? available : bag;
    const next = choices[Math.floor(random() * choices.length)];
    bag.splice(bag.indexOf(next), 1);
    previous = next;
    return next;
  });
}

function makeSetlist(random = Math.random) {
  const instruments = [0, 1, 2];
  const lineup = drawLineup(instruments, ACT_COUNT, null, random);
  const cameras = [
    "front",
    ...drawLineup(["front", "wing", "floor"], ACT_COUNT - 1, "front", random),
  ];
  return VOTE_PATTERNS.map((pattern, index) => {
    const focus = lineup[index];
    const rivals = instruments.filter((part) => part !== focus);
    const rival = rivals[Math.floor(random() * rivals.length)];
    const ballots = [...pattern].map((group, position) => {
      const minority = group === "m";
      const id = FAN_SEATS[(position + index) % FAN_SEATS.length];
      return {
        id,
        number: String(id + 1).padStart(2, "0"),
        minority,
        part: minority ? rival : focus,
      };
    });
    return {
      focus,
      rival,
      ballots,
      minorityCount: ballots.filter((ballot) => ballot.minority).length,
      camera: cameras[index],
    };
  });
}

const faderDb = (position) => FADER_STEPS[position];
const faderRatio = (position) => 10 ** (faderDb(position) / 20);
const cueForBeat = (beat) => Math.min(ACT_COUNT - 1, Math.floor(beat / CUE_BEATS));

function showPlan(setlist) {
  const curves = TRACK_NAMES.map(() => [[0, 1]]);
  for (const [index, { focus }] of setlist.entries()) {
    const start = index * CUE_BEATS + PREP_BEATS;
    curves[focus].push(
      [(start - 0.15) * BEAT_SECONDS, 1],
      [(start + 0.3) * BEAT_SECONDS, 1.1],
      [(start + 5.8) * BEAT_SECONDS, 1.1],
      [(start + 6.9) * BEAT_SECONDS, 1]
    );
  }
  return curves;
}

function factorAt(points, time) {
  for (let i = 1; i < points.length; i++) {
    const [to, end] = points[i];
    if (time > to) {
      continue;
    }
    const [from, start] = points[i - 1];
    return start + (end - start) * cap((time - from) / (to - from), 0, 1);
  }
  return points.at(-1)[1];
}

function cueAt(time, setlist) {
  const beat = time / BEAT_SECONDS;
  const index = cueForBeat(beat);
  const offset = beat - index * CUE_BEATS;
  const preparing = offset < PREP_BEATS;
  const remaining = Math.max(0, (preparing ? PREP_BEATS : CUE_BEATS) - offset);
  return { ...setlist[index], index, preparing, remaining, offset };
}

function listenToMix(curves, positions, time, focus) {
  const parts = positions.map(
    (position, index) => faderRatio(position) * factorAt(curves[index], time)
  );
  const load = parts.reduce((sum, level, index) => sum + level * PRESSURE_WEIGHTS[index], 0);
  const overload = cap((load - PA_LIMIT) / 0.53, 0, 1);
  const lead = parts[focus];
  const rival = Math.max(...parts.filter((_, index) => index !== focus));
  const dominance = lead / rival;
  const peak = parts.indexOf(Math.max(...parts));
  let grade = 0,
    concern = "",
    adjust = null;
  if (overload > 0) {
    concern = "PAが割れてる！";
    adjust = parts.findIndex((level, index) => index !== focus && level === rival);
  } else if (peak !== focus && rival >= 1.23) {
    concern = TRACK_NAMES[peak] + "が出すぎ！";
    adjust = peak;
  } else if (lead < 1.36 || dominance < 1.61) {
    concern = "もっと" + TRACK_NAMES[focus] + "！";
    adjust = focus;
  } else {
    grade = lead >= 3.2 && dominance >= 2.3 ? 2 : 1;
  }
  return { load, overload, grade, concern, adjust };
}

function listenToVotes(curves, positions, time, { focus, rival, minorityCount }) {
  const main = listenToMix(curves, positions, time, focus);
  if (main.grade) {
    return { ...main, played: focus, minority: false };
  }
  if (!main.overload && listenToMix(curves, positions, time, rival).grade) {
    return { ...main, played: rival, minority: true, minorityCount, concern: "", adjust: null };
  }
  return { ...main, played: null, minority: false };
}

function makeRoomResponse() {
  return {
    crowd: 28n,
    peak: 28n,
    streak: 0,
    maxStreak: 0,
    misses: 0,
    cue: -1,
    tick: 0,
    heat: 0.32,
    time: 0,
    minorityRewarded: false,
  };
}

function judgeAudience(room, mix, tickBeat, index) {
  if (room.cue !== index) {
    room.cue = index;
    room.misses = 0;
    room.minorityRewarded = false;
  }
  const cueBeat = tickBeat - index * CUE_BEATS;
  if (cueBeat <= PREP_BEATS) {
    return;
  }
  if (mix.grade) {
    room.misses = 0;
    room.streak++;
    room.maxStreak = Math.max(room.maxStreak, room.streak);
    const streak = BigInt(room.streak);
    const momentum = BigInt(Math.max(0, room.streak - 9));
    const gain =
      4n + (streak * streak) / 3n + (room.crowd * momentum) / BigInt(mix.grade === 2 ? 48 : 102);
    const added = mix.grade === 2 ? gain : (gain * 2n) / 3n;
    room.crowd += added;
    if (room.crowd > room.peak) {
      room.peak = room.crowd;
    }
    return "up";
  }
  if (mix.minority) {
    room.streak = 0;
    room.misses = 0;
    if (room.minorityRewarded) {
      return;
    }
    room.minorityRewarded = true;
    room.crowd += BigInt(mix.minorityCount);
    if (room.crowd > room.peak) {
      room.peak = room.crowd;
    }
    return "minority";
  }
  if (++room.misses <= 2) {
    return "warn";
  }
  room.streak = 0;
  const left = (room.crowd * 83n) / 100n;
  room.crowd = left > 0n ? left : 0n;
  return room.misses === 3 || room.misses % 6 === 0 ? "boo" : "down";
}

function advanceRoom(room, time, mixAtTick) {
  const limit = Math.min(time / BEAT_SECONDS, SONG_BEATS - 0.001);
  let change;
  while ((room.tick + 1) * TICK_BEATS <= limit + 1e-7) {
    const beat = ++room.tick * TICK_BEATS;
    const index = cueForBeat(beat);
    const result = judgeAudience(room, mixAtTick(beat * BEAT_SECONDS, index), beat, index);
    if (result && (result === "boo" || change !== "boo")) {
      change = result;
    }
  }
  return change;
}

function crowdReacting(room, time, grade, preparing, minority) {
  const elapsed = time - room.time;
  room.time = time;
  const target = preparing
    ? 0.26 + room.heat * 0.65
    : grade === 2
      ? 1
      : grade === 1
        ? 0.73
        : minority
          ? 0.29
          : room.misses > 2
            ? 0.06
            : 0.46;
  room.heat = target + (room.heat - target) * Math.exp(-elapsed * (target > room.heat ? 5 : 2.8));
  return Math.round(room.heat * CROWD_SIZE);
}

function countPeople(value, showMan = false) {
  if (value < (showMan ? 10_000n : 1_000_000n)) {
    return value.toLocaleString("ja-JP");
  }
  const units = ["", "万", "億", "兆", "京", "垓", "秭", "穣"];
  const digits = value.toString();
  const group = Math.floor((digits.length - 1) / 4);
  const whole = group >= units.length ? 1 : digits.length - group * 4;
  const precision = Math.min(2, 4 - whole);
  const fraction = digits.slice(whole, whole + precision).replace(/0+$/, "");
  const integer = BigInt(digits.slice(0, whole)).toLocaleString("ja-JP");
  const coefficient = fraction ? integer + "." + fraction : integer;
  if (group >= units.length) {
    return coefficient + "e+" + (digits.length - 1);
  }
  return coefficient + units[group];
}

const PROPS = picture("./assets/party-props.webp");
const PROP_REGIONS = [
  [38, 30, 252, 280],
  [332, 42, 278, 260],
  [634, 30, 311, 272],
  [47, 329, 229, 308],
  [282, 358, 356, 230],
  [646, 328, 274, 307],
  [20, 637, 301, 308],
  [337, 633, 268, 304],
];

const STORY_ART = picture("./assets/story-art.webp");
const NONSENSE_ART = picture("./assets/nonsense-art.webp");
const VENUE_RUSH = picture("./assets/venue-rush.webp");
const VENUE_PIECES = ["cup", "door"];
const NONSENSE_TILES = {
  dog: 1,
  slipper: 3,
  plunger: 4,
  sock: 7,
  plant: 8,
  "desk-fan": 9,
  laundry: 10,
  "watering-can": 11,
  mop: 13,
  crab: 14,
};
const NONSENSE_PIECES = Object.keys(NONSENSE_TILES);
const AISLE_TOSSES = ["cup", "jacket", "jacket", "cup"];
const BAR_TOSSES = ["slipper", "jacket", "dog", "cup", "sock", "chair", "duck", "phone"];
const STORY_PIECES = [
  "window",
  "train",
  "earth",
  "plane",
  null,
  null,
  null,
  null,
  "ufo",
  "alien",
  "saturn",
  "moon",
  "guitar",
  "amp",
  "pick",
  "jacket",
];
const ORIGINAL_PIECES = ["cone", "duck", "phone", "pin", "croc", "chair", "chicken", "disco"];
const FLYING_GUESTS = new Set(["fan", "alien", "guitar-alien"]);
const REVIVAL_AUDIENCE = 10_000_000_000n;
const RETURNED_AUDIENCE = 100_000_000_000n;
const REVIVAL_BEAT = 0.72;
const ALIEN_AUDIENCE = 10_000_000_000_000_000n;
const MOON_AUDIENCE = 300_000_000_000n;
const SATURN_AUDIENCE = 10_000_000_000_000n;
const UFO_AUDIENCE = 100_000_000_000_000n;
const MAX_FLIGHTS = 13;
const GLASS_RELEASE = 0.16;
const GLASS_IMPACT = 0.49;
const GLASS_DROP = 0.73;
const VENUE_PHASES = [
  [0n, "room", 0],
  [100n, "aisle", 2],
  [1_000n, "bar", 3],
  [10_000n, "street", 4],
  [1_000_000n, "outside", 5],
  [REVIVAL_AUDIENCE, "returning", 6],
  [MOON_AUDIENCE, "orbit", 7],
  [ALIEN_AUDIENCE, "aliens", 8],
];

function storyGuest(people, id) {
  if (people >= MOON_AUDIENCE && (id % 9 === 0 || (people >= ALIEN_AUDIENCE && id % 5 === 0))) {
    return "alien";
  }
  return null;
}

function ambientPartyPiece(seed, level, people, phase) {
  if (phase === 1) {
    return AISLE_TOSSES[seed % AISLE_TOSSES.length];
  }
  if (phase === 2) {
    return BAR_TOSSES[seed % BAR_TOSSES.length];
  }
  if (people >= ALIEN_AUDIENCE && seed % 7 === 2) {
    return seed % 2 ? "alien" : "guitar-alien";
  }
  if (people >= MOON_AUDIENCE && seed % 7 === 3) {
    return "alien";
  }
  if (level >= 0.64 && seed % 4 === 0) {
    return storyGuest(people, seed) || "fan";
  }
  if (seed % 5 === 1) {
    return ORIGINAL_PIECES[seed % ORIGINAL_PIECES.length];
  }
  return NONSENSE_PIECES[(seed + Math.floor(seed / 4) * 3) % NONSENSE_PIECES.length];
}

function addPartyFlight(energy, at, seed, level, piece, emphasis = false) {
  const passenger = FLYING_GUESTS.has(piece) || piece === "dog";
  const wantsGlass = !passenger && (emphasis || seed % 3 === 1);
  const thrower = wantsGlass
    ? glassThrowers
        .map((_, index) => glassThrowers[(seed + index) % glassThrowers.length])
        .find(
          (id) =>
            !energy.flights.some(
              (flight) => flight.thrower === id && at < flight.at + flight.duration * 0.33
            )
        )
    : undefined;
  const splat = thrower !== undefined;
  const duration = (splat ? 1.98 : passenger ? 1.38 : 0.99) + (seed % 5) * 0.105;
  energy.flights.push({
    at,
    duration,
    seed,
    level,
    piece,
    splat,
    thrower,
    origin: null,
    seen: false,
  });
}

function launchStoryBurst(energy, time, pieces) {
  const room = MAX_FLIGHTS - pieces.length;
  if (energy.flights.length > room) {
    energy.flights = energy.flights.slice(-room);
  }
  for (const [index, piece] of pieces.entries()) {
    const seed = energy.storySerial++;
    addPartyFlight(
      energy,
      time + index * 0.11,
      seed,
      Math.max(0.75, energy.level),
      piece,
      index === 0
    );
  }
}

function drawPartyPiece(
  ctx,
  piece,
  x,
  y,
  size,
  rotation = 0,
  mirror = false,
  stretch = 1,
  squash = 1
) {
  const original = ORIGINAL_PIECES.indexOf(piece);
  let asset = PROPS;
  let region = PROP_REGIONS[original];
  if (piece === "fan") {
    asset = ASSETS;
    region = POSES.up[Number(mirror) * 2 + (rotation < 0 ? 1 : 0)];
  } else if (original < 0) {
    const venue = VENUE_PIECES.indexOf(piece);
    const nonsense = NONSENSE_TILES[piece] ?? -1;
    const index = venue >= 0 ? venue : nonsense >= 0 ? nonsense : STORY_PIECES.indexOf(piece);
    asset = venue >= 0 ? VENUE_RUSH : nonsense >= 0 ? NONSENSE_ART : STORY_ART;
    if (index < 0 || !asset.naturalWidth) {
      return;
    }
    const width = asset.naturalWidth / 4;
    const height = asset.naturalHeight / (venue >= 0 ? 2 : 4);
    region = [(index % 4) * width, Math.floor(index / 4) * height, width, height];
  }
  const scale = size / Math.max(region[2], region[3]);
  drawSprite(
    ctx,
    asset,
    region,
    x,
    y,
    region[2] * scale * stretch,
    region[3] * scale * squash,
    rotation,
    mirror
  );
}

function paintAlienLanding(ctx, w, h, age, view, reduced) {
  if (age < 0 || age >= 2.9) {
    return;
  }
  const side = view === "wing" ? -1 : 1;
  const land = reduced ? 1 : cap(age / 0.73, 0, 1);
  const approach = (1 - land) ** 2;
  const x = w * (0.5 + side * (0.22 + 0.32 * approach));
  const floor = stageFloor(w, h) + h * 0.055;
  const y = floor - h * (0.17 + 0.2 * approach);
  ctx.save();
  const fade = cap((2.9 - age) / 0.55, 0, 1);
  const beamOpacity = (reduced ? 1 : cap((age - 0.46) / 0.26, 0, 1)) * fade;
  if (beamOpacity > 0) {
    const light = ctx.createLinearGradient(x, y, x, floor);
    light.addColorStop(0, "#82f6ff");
    light.addColorStop(1, "#9cecff16");
    ctx.globalAlpha = beamOpacity * 0.53;
    ctx.fillStyle = light;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.027, y);
    ctx.lineTo(x + w * 0.027, y);
    ctx.lineTo(x + w * 0.117, floor);
    ctx.lineTo(x - w * 0.117, floor);
    ctx.closePath();
    ctx.fill();
  }
  for (let index = 2; index >= 0; index--) {
    const step = reduced ? 0.5 + index * 0.15 : (age - 0.68 - index * 0.24) / 1.21;
    if (step < 0 || step > 1) {
      continue;
    }
    const exit = cap((step - 0.5) * 2, 0, 1);
    ctx.globalAlpha = reduced ? fade : Math.min(1, step * 12, (1 - step) * 11) * fade;
    drawPartyPiece(
      ctx,
      "alien",
      x - side * w * (exit * 0.25 + (index - 1) * 0.05),
      y + (floor - y) * cap(step * 2, 0, 1) + h * 0.1 * exit,
      w * (0.09 + 0.09 * step),
      side * 0.24 * (1 - step),
      side > 0
    );
  }
  ctx.globalAlpha = fade;
  drawPartyPiece(ctx, "ufo", x, y, w * (0.27 - 0.095 * approach), side * 0.32 * approach);
  ctx.restore();
}

function paintReturningCrowd(ctx, w, h, age, view, reduced) {
  if (age < 0 || age >= 3.2) {
    return;
  }
  const side = view === "wing" ? -1 : 1;
  const x = w * (0.5 + side * 0.28);
  const y = stageFloor(w, h) + h * 0.008;
  ctx.save();
  if (age < REVIVAL_BEAT) {
    const wave = reduced ? 0.55 : age / REVIVAL_BEAT;
    ctx.globalAlpha = Math.sin(wave * Math.PI) * 0.74;
    ctx.strokeStyle = "#ffca8a";
    ctx.shadowColor = "#ff6700";
    ctx.shadowBlur = 17;
    ctx.lineWidth = 2;
    for (let ring = 0; ring < 3; ring++) {
      const reach = 0.07 + wave * 0.4 + ring * 0.052;
      ctx.beginPath();
      ctx.ellipse(
        x - side * w * wave * 0.15,
        y + h * 0.075,
        w * reach,
        h * (0.014 + reach * 0.18),
        0,
        0,
        Math.PI * 2
      );
      ctx.stroke();
    }
    ctx.restore();
    return;
  }
  const fade = cap((3.2 - age) / 0.52, 0, 1);
  ctx.globalAlpha = fade;
  drawPartyPiece(ctx, "door", x, y, w * 0.28, 0, side < 0);
  for (let index = 8; index >= 0; index--) {
    const step = reduced ? 0.27 + index * 0.065 : (age - REVIVAL_BEAT - index * 0.115) / 1.27;
    if (step < 0 || step >= 1) {
      continue;
    }
    const lane = (index % 3) - 1;
    const height = w * (0.12 + 0.3 * step);
    const pose = POSES[index % 2 ? "down" : "up"][index % 4];
    const bounce = reduced ? 0 : Math.abs(Math.sin(step * 24 + index)) * h * 0.018;
    ctx.globalAlpha = fade * Math.min(1, step * 8, (1 - step) * 8);
    drawSprite(
      ctx,
      ASSETS,
      pose,
      x - side * w * (step * 0.27 + lane * 0.057),
      y + h * (0.032 + step * 0.15) - bounce,
      height * 0.75,
      height,
      -side * 0.16 * (1 - step),
      side < 0
    );
  }
  ctx.restore();
}

function paintStoryScenery(ctx, w, h, time, people, reduced) {
  if (people < MOON_AUDIENCE) {
    return;
  }
  const wave = reduced ? 0 : Math.sin(time * 0.74);
  const planet = people >= SATURN_AUDIENCE ? "saturn" : "moon";
  ctx.save();
  ctx.globalAlpha = 0.72;
  if (people >= SATURN_AUDIENCE) {
    drawPartyPiece(ctx, "moon", w * 0.25, h * 0.32, w * 0.13, -wave * 0.12);
  }
  const orbitX = w * (0.77 + wave * 0.025);
  const orbitY = h * 0.29;
  drawPartyPiece(ctx, planet, orbitX, orbitY, w * 0.29, wave * 0.08);
  for (let index = 0; index < 3; index++) {
    const beat = reduced ? 0 : time * 4 + index * 1.2;
    const hop = Math.abs(Math.sin(beat)) * w * 0.023;
    const ring = people >= SATURN_AUDIENCE;
    const x = ring ? Math.cos(beat * 0.4 + index * 2) * w * 0.14 : (index - 1) * w * 0.062;
    const y = ring ? Math.sin(beat * 0.4 + index * 2) * w * 0.042 : -w * 0.095;
    drawPartyPiece(
      ctx,
      "fan",
      orbitX + x,
      orbitY + y - hop,
      w * 0.071,
      ring ? -0.35 : 0.13,
      index === 1
    );
  }
  if (people >= UFO_AUDIENCE) {
    drawPartyPiece(ctx, "ufo", w * (0.24 + wave * 0.09), h * 0.392, w * 0.18, -wave * 0.16);
  }
  ctx.restore();
}

function paintAirToss(ctx, w, h, flight, progress) {
  const { seed, level, piece } = flight;
  const direction = seed % 2 === 0 ? 1 : -1;
  const fan = FLYING_GUESTS.has(piece);
  const dog = piece === "dog";
  const bend = Math.sin(progress * Math.PI);
  const spread = (seed % 5) * 0.032;
  const x = w * (0.5 + direction * ((progress - 0.5) * 1.37 + bend * spread));
  const y = h * (0.57 + (seed % 3) * 0.085 - bend * ((fan ? 0.3 : 0.2) + spread + level * 0.08));
  const size =
    Math.min(w, h * 1.35) *
    (fan || dog ? 0.24 + level * 0.13 : 0.1 + level * 0.095) *
    (0.52 + bend * 0.64);
  const angle =
    direction *
    (dog
      ? 0.18 * Math.sin(progress * 2 * Math.PI)
      : fan
        ? 1.42 + progress * 1.6
        : progress * 3.4 - 0.8);

  ctx.save();
  ctx.globalAlpha = Math.min(1, progress * 8, (1 - progress) * 7);
  if (level >= 0.72) {
    ctx.shadowColor = "#ffbd3768";
    ctx.shadowBlur = fan ? 7 : 11;
  }
  if (piece === "guitar-alien") {
    drawPartyPiece(ctx, "alien", x, y, size, angle * 0.36, direction < 0);
    drawPartyPiece(
      ctx,
      "guitar",
      x + direction * size * 0.24,
      y + size * 0.02,
      size * 0.8,
      angle + 0.24,
      direction < 0
    );
  } else {
    drawPartyPiece(ctx, piece, x, y, size, angle, direction < 0);
  }
  ctx.restore();
}

function paintSplatFlash(ctx, x, y, size, strike, seed) {
  if (strike <= 0) {
    return;
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(seed * 0.57);
  ctx.globalAlpha = strike * 0.8;
  ctx.strokeStyle = "#ffefb7";
  ctx.lineWidth = Math.max(1.5, size * 0.018);
  ctx.beginPath();
  for (let ray = 0; ray < 9; ray++) {
    const angle = (ray * 2 * Math.PI) / 9;
    const inner = size * (0.44 + (ray % 3) * 0.035);
    const outer = inner + size * (0.1 + (ray % 4) * 0.032);
    ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
    ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
  }
  ctx.stroke();
  ctx.restore();
}

function paintGlassToss(ctx, w, h, glassHeight, flight, progress) {
  const { seed, level, piece, origin } = flight;
  if (!origin) {
    return;
  }
  const side = seed % 2 === 0 ? 1 : -1;
  const throwPhase = cap((progress - GLASS_RELEASE) / (GLASS_IMPACT - GLASS_RELEASE), 0, 1);
  const hold = cap((progress - GLASS_IMPACT) / (GLASS_DROP - GLASS_IMPACT), 0, 1);
  const fall = cap((progress - GLASS_DROP) / (1 - GLASS_DROP), 0, 1);
  const lensSize = Math.min(w, h * 1.2) * (0.16 + level * 0.2);
  const handSize = Math.min(lensSize * 0.4, h * 0.076);
  const startX = origin.x * w;
  const startY = origin.y * h - handSize * 0.29;
  const landingX = w * (0.5 + side * (0.16 + (seed % 3) * 0.035));
  const landingY = glassHeight * 0.78;
  const reach = throwPhase * (0.57 + 0.43 * throwPhase);
  const arc = Math.sin(reach * Math.PI);
  const x = startX + (landingX - startX) * reach - side * w * 0.07 * fall;
  const y =
    startY + (landingY - startY) * reach - glassHeight * 0.2 * arc + h * 0.53 * fall ** 1.55;
  const size = handSize + (lensSize - handSize) * reach;
  const strike = progress >= GLASS_IMPACT ? 1 - cap((progress - GLASS_IMPACT) / 0.095, 0, 1) : 0;
  const kick = hold > 0 ? Math.sin(hold * Math.PI) * 0.04 : 0;
  const angle = side * (-0.2 + Math.sin(reach * Math.PI) * 1.13 + fall * 1.8);

  ctx.save();
  if (throwPhase > 0 && throwPhase < 1) {
    ctx.globalAlpha = 0.72 * arc;
    ctx.strokeStyle = "#fff3c0";
    ctx.lineWidth = 1.5 + reach * 2.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    const tail = Math.max(0, reach - 0.12);
    ctx.lineTo(
      startX + (landingX - startX) * tail,
      startY + (landingY - startY) * tail - glassHeight * 0.2 * Math.sin(tail * Math.PI)
    );
    ctx.stroke();
  }
  ctx.globalAlpha = Math.min(1, progress * 24, (1 - progress) * 14);
  paintSplatFlash(ctx, x, y, size, strike, seed);
  ctx.shadowColor = "#180911d9";
  ctx.shadowBlur = throwPhase === 1 ? 16 : 5;
  drawPartyPiece(
    ctx,
    piece,
    x,
    y,
    size,
    angle + kick,
    side < 0,
    1 + strike * 0.35 + hold * 0.08,
    1 - strike * 0.34
  );
  ctx.restore();
}

function paintFlights(ctx, w, h, glassHeight, time, flights) {
  for (const flight of flights) {
    const progress = (time - flight.at) / flight.duration;
    if (!flight.splat && progress >= 0 && progress < 1) {
      paintAirToss(ctx, w, h, flight, progress);
    }
  }
  for (const flight of flights) {
    const progress = (time - flight.at) / flight.duration;
    if (flight.splat && progress >= 0 && progress < 1) {
      paintGlassToss(ctx, w, h, glassHeight, flight, progress);
    }
  }
}

function paintBottles(ctx, w, h, time, event) {
  if (!event || reducedMotion.matches) {
    return;
  }
  const age = time - event.at;
  for (let index = 0; index < 5; index++) {
    const progress = (age - index * 0.063) / (0.71 + index * 0.05);
    if (progress < 0 || progress >= 1) {
      continue;
    }
    const lane = (event.pattern + index * 2) % 5;
    const from = (lane - 2) * 0.23;
    const to = (lane - 2) * -0.19;
    const size = w * (0.023 + 0.005 * index) * (1.4 - progress * 0.68);
    const x = w * (0.5 + from + (to - from) * progress);
    const y =
      h * (1.05 - 0.6 * progress - (0.36 + (index % 3) * 0.083) * Math.sin(progress * Math.PI));
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(from + progress * (lane % 2 ? 6 : -7));
    ctx.scale(size, size);
    ctx.globalAlpha = Math.min(1, (1 - progress) * 6);
    ctx.fillStyle = index % 2 ? "#799db4" : "#899765";
    ctx.strokeStyle = "#262020";
    ctx.lineWidth = 0.093;
    ctx.beginPath();
    ctx.moveTo(-0.15, -1.2);
    ctx.lineTo(0.15, -1.2);
    ctx.lineTo(0.17, -0.74);
    ctx.lineTo(0.38, -0.46);
    ctx.lineTo(0.39, 0.9);
    ctx.quadraticCurveTo(0, 1.05, -0.39, 0.9);
    ctx.lineTo(-0.38, -0.46);
    ctx.lineTo(-0.17, -0.74);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#e7ddd0";
    ctx.fillRect(-0.36, -0.2, 0.72, 0.4);
    ctx.fillStyle = "#b0483d";
    ctx.fillRect(-0.17, -1.23, 0.34, 0.15);
    ctx.restore();
  }
}

const STAGE_PHOTO = picture("./assets/stage.webp");
const VENUE_ANGLES = picture("./assets/venue-angles.webp");
const VENUE_VIEWS = {
  front: { center: 0.5, span: 1, firstRow: 0.61, lastRow: 1.31, scale: 1 },
  wing: {
    center: 0.23,
    span: 0.69,
    foregroundDrift: 0.19,
    firstRow: 0.61,
    lastRow: 1.28,
    scale: 0.8,
    column: 0,
    anchor: 0.04,
    stageEdge: 0.51,
  },
  floor: {
    center: 0.51,
    span: 1.07,
    firstRow: 0.64,
    lastRow: 1.34,
    scale: 1.04,
    column: 1,
    anchor: 0.51,
    stageEdge: 0.47,
  },
};

function paintVenueAngle(ctx, w, h, view, beat, lead, power, reduced) {
  if (!VENUE_ANGLES.complete || !VENUE_ANGLES.naturalWidth) {
    return 0;
  }
  const halfWidth = VENUE_ANGLES.naturalWidth / 2;
  const tileWidth = halfWidth - 4;
  const tileHeight = VENUE_ANGLES.naturalHeight - 4;
  const scale = Math.max(w / tileWidth, h / tileHeight);
  const width = tileWidth * scale,
    height = tileHeight * scale;
  const x = (w - width) * view.anchor,
    y = stageFloor(w, h) - height * view.stageEdge;
  ctx.drawImage(
    VENUE_ANGLES,
    view.column * halfWidth + 2,
    2,
    tileWidth,
    tileHeight,
    x,
    y,
    width,
    height
  );
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const pan = reduced ? 0 : Math.sin(beat * 0.67) * w * 0.14;
  const launch = view.column === 0 ? 0.59 : 0.29;
  beam(
    ctx,
    w * launch,
    h * 0.095,
    w * (launch + 0.22) + pan,
    w * 0.13,
    h * 0.59,
    washes[lead],
    0.11 + power * 0.18
  );
  beam(
    ctx,
    w * 0.9,
    h * 0.13,
    w * 0.49 - pan,
    w * 0.096,
    h * 0.57,
    washes[(lead + 1) % 3],
    0.06 + power * 0.11
  );
  ctx.restore();
  return y + height * view.stageEdge;
}
const BAND = [
  {
    x: 93,
    y: 105,
    base: [18, 10],
    edge: [
      [39, 200],
      [48, 178],
      [65, 144],
      [66, 129],
      [57, 105],
      [56, 91],
      [65, 73],
      [78, 66],
      [75, 57],
      [78, 47],
      [87, 41],
      [98, 41],
      [107, 49],
      [108, 69],
      [118, 78],
      [122, 97],
      [146, 87],
      [160, 87],
      [162, 94],
      [157, 99],
      [137, 107],
      [124, 121],
      [124, 144],
      [133, 171],
      [141, 200],
      [122, 201],
      [110, 170],
      [99, 145],
      [79, 178],
      [59, 200],
    ],
  },
  {
    x: 319,
    y: 103,
    base: [400, 9],
    edge: [
      [279, 196],
      [289, 165],
      [299, 130],
      [293, 115],
      [285, 101],
      [287, 86],
      [297, 74],
      [308, 70],
      [309, 58],
      [316, 50],
      [328, 50],
      [334, 58],
      [331, 76],
      [340, 88],
      [342, 99],
      [357, 90],
      [372, 78],
      [385, 75],
      [389, 82],
      [375, 90],
      [349, 108],
      [336, 115],
      [341, 129],
      [351, 142],
      [366, 171],
      [369, 188],
      [351, 191],
      [337, 167],
      [325, 143],
      [316, 151],
      [308, 171],
      [299, 194],
    ],
  },
  {
    x: 214,
    y: 95,
    base: [140, 13],
    edge: [
      [184, 138],
      [185, 117],
      [197, 109],
      [197, 93],
      [188, 85],
      [183, 81],
      [187, 71],
      [197, 63],
      [208, 47],
      [211, 46],
      [203, 69],
      [197, 77],
      [211, 82],
      [210, 70],
      [212, 64],
      [222, 61],
      [230, 67],
      [229, 77],
      [224, 80],
      [232, 86],
      [236, 101],
      [242, 112],
      [236, 123],
      [223, 130],
      [203, 137],
    ],
  },
];
const washes = ["#ff367f", "#26d6ff", "#ffe489"];

function beam(ctx, x, y, end, width, height, tint, opacity) {
  ctx.globalAlpha = opacity;
  const cone = ctx.createLinearGradient(x, y, end, height);
  cone.addColorStop(0, tint);
  cone.addColorStop(1, tint + "00");
  ctx.fillStyle = cone;
  ctx.beginPath();
  ctx.moveTo(x - 1, y);
  ctx.lineTo(x + 1, y);
  ctx.lineTo(end + width, height);
  ctx.lineTo(end - width, height);
  ctx.closePath();
  ctx.fill();
}

function stageFloor(w, h) {
  return h * cap(0.44 + (w / h - 0.53) * 0.26, 0.44, 0.61);
}

function bandPhotoTop(w, h) {
  return stageFloor(w, h) - (203 * w) / 420;
}

function frameSinger(ctx, w, h, close) {
  const zoom = 1 + 8.6 * close;
  const singerX = (w * 94) / 420;
  const singerY = bandPhotoTop(w, h) + (55 * w) / 420;
  ctx.translate(
    (w * 0.49 - singerX) * close + singerX * (1 - zoom),
    (h * 0.42 - singerY) * close + singerY * (1 - zoom)
  );
  ctx.scale(zoom, zoom);
}

function paintBand(ctx, w, h, t, levels, heat, cueAccent, focus, reduced) {
  if (!STAGE_PHOTO.complete || !STAGE_PHOTO.naturalWidth) {
    return;
  }
  const scale = w / 420;
  const top = bandPhotoTop(w, h);
  const photoHeight = (w * STAGE_PHOTO.naturalHeight) / STAGE_PHOTO.naturalWidth;
  ctx.drawImage(STAGE_PHOTO, 0, top, w, photoHeight);
  const rim = ctx.createLinearGradient(0, top, 0, top + w * 0.084);
  rim.addColorStop(0, "#100c17");
  rim.addColorStop(1, "#100c1700");
  ctx.fillStyle = rim;
  ctx.fillRect(0, top, w, w * 0.084);
  if (!levels.length) {
    return;
  }
  const beat = Math.max(0, t) / BEAT_SECONDS;
  const beatAccent = Math.exp(-7 * (beat % 1));
  const phraseLift = 0.47 + cueAccent * 0.43;
  const moving = reduced ? 0 : 1;
  const bandFloor = stageFloor(w, h);
  ctx.save();
  ctx.translate(0, top);
  ctx.scale(scale, scale);
  for (const [i, { x, y, edge }] of BAND.entries()) {
    const intensity = levels[i]?.visual ?? 0;
    const kick = Math.max(0, Math.min(1, (intensity - 0.19) * 1.66));
    const emphasis = (i === focus ? 1 : 0.25) * moving * phraseLift;
    const shake = emphasis * (0.55 + kick * 2.8 + beatAccent * 0.85);
    if (shake < 0.12) {
      continue;
    }
    const dx = Math.sin(t * (i === 2 ? 85 : 64) + i * 2) * shake;
    const dy = Math.sin(t * 88 + i) * shake * 0.54;
    const roll = Math.sin(t * 43 + i * 0.8) * shake * 0.005;
    ctx.save();
    ctx.beginPath();
    edge.forEach(([px, py], a) => (a === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.closePath();
    ctx.clip();
    ctx.translate(x + dx, y + dy);
    ctx.rotate(roll);
    ctx.translate(-x, -y);
    ctx.drawImage(
      STAGE_PHOTO,
      0,
      0,
      420,
      (420 * STAGE_PHOTO.naturalHeight) / STAGE_PHOTO.naturalWidth
    );
    ctx.restore();
  }
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (const [
    i,
    {
      x,
      base: [lx, ly],
    },
  ] of BAND.entries()) {
    const accent = i === focus ? 1 : 0.32;
    const heading = x + Math.sin(beat * (i === 1 ? 0.62 : 0.89) + i * 2) * 78 * moving;
    const intensity = levels[i]?.visual ?? 0;
    beam(
      ctx,
      lx * scale,
      ly * scale + top,
      heading * scale,
      (17 + heat * 35 + accent * 19) * scale,
      Math.min(h * 0.9, bandFloor + h * 0.15),
      washes[i],
      (0.25 + intensity * 0.4) * accent * phraseLift
    );
    if (cueAccent > 0.5 && heat > 0.42 && i === focus) {
      beam(
        ctx,
        (420 - lx) * scale,
        (14 + (i % 2) * 8) * scale + top,
        heading * scale,
        (26 + heat * 17) * scale,
        bandFloor + h * 0.12,
        washes[(i + 1) % 3],
        0.25 + heat * 0.16
      );
    }
    if (i !== focus) {
      continue;
    }
    const hot = ctx.createRadialGradient(
      x * scale,
      bandFloor * 0.75,
      4,
      x * scale,
      bandFloor * 0.75,
      w * 0.34
    );
    const lightHex = Math.round(48 + cueAccent * 52 + intensity * 24);
    hot.addColorStop(0, washes[i] + lightHex.toString(16).padStart(2, "0"));
    hot.addColorStop(1, washes[i] + "00");
    ctx.globalAlpha = 0.4 + intensity * 0.4;
    ctx.fillStyle = hot;
    ctx.fillRect(0, top, w, photoHeight);
  }
  ctx.restore();
}

const CROWD_TINTS = ["#ff6dc0", "#58ebff", "#ffd17b"];
const ARENA_GATES = [10000n, 100000000n, 10000000000000n];
const FINALE_STREAK = 68;

function audiencePose(beat, part, depth, x) {
  if (part === 0) {
    const hit = Math.max(0, Math.sin(Math.PI * ((beat - depth * 0.23 - x * 0.13 + 1) % 1))) ** 3;
    return { rise: 0.1 * hit, slide: 0.012 * hit, tilt: -0.21 * hit };
  }
  if (part === 1) {
    const sway = Math.sin(beat * Math.PI + x * 5 - depth * 0.57);
    return { rise: 0.026 * Math.abs(sway), slide: 0.05 * sway, tilt: 0.3 * sway };
  }
  const radius = Math.abs(x - 0.5) * 1.6 + (2 - depth) * 0.17;
  const hit = Math.max(0, 1 - 4 * Math.abs((beat % 1) - radius));
  return { rise: 0.15 * hit, slide: (x - 0.5) * 0.055 * hit, tilt: (x - 0.5) * 0.33 * hit };
}

function paintFloorAir(ctx, w, h, beat, vanishing, part, power, sway) {
  const progress = beat % 1;
  const tint = CROWD_TINTS[part];
  const origin = w * vanishing;
  ctx.save();
  const depth = progress ** 1.65;
  const distance = w * (0.13 + depth * 0.64);
  const y = h * (0.54 + depth * 0.4);
  ctx.strokeStyle = tint;
  ctx.fillStyle = tint;
  ctx.lineWidth = Math.max(1, w * (0.003 + depth * 0.009));
  ctx.globalAlpha = (0.28 + power * 0.56) * Math.sin(Math.PI * progress);
  ctx.shadowColor = tint;
  ctx.shadowBlur = 12;
  if (part === 0) {
    ctx.beginPath();
    ctx.moveTo(origin - distance, y + h * 0.033);
    ctx.quadraticCurveTo(origin, y - h * 0.105 * (depth + 0.2), origin + distance, y + h * 0.033);
    ctx.stroke();
  } else if (part === 1) {
    for (let side = -1; side <= 1; side += 2) {
      ctx.beginPath();
      ctx.moveTo(origin + side * w * 0.062, h * 0.54);
      ctx.quadraticCurveTo(
        origin + side * w * (0.12 + sway * 4),
        h * 0.72,
        origin + side * w * (0.42 + sway * 9),
        h * 1.06
      );
      ctx.stroke();
    }
  } else {
    ctx.beginPath();
    ctx.ellipse(origin, y, distance, h * (0.013 + 0.15 * depth), 0, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();
}

function paintTerraces(ctx, w, h, beat, tier, part, reduced) {
  if (tier === 0) {
    return;
  }
  ctx.save();
  const tint = CROWD_TINTS[part];
  const sway = reduced ? 0 : beat;
  for (let side = 0; side < 2; side++) {
    ctx.save();
    if (side) {
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
    }
    for (let level = 0; level < tier; level++) {
      const x = w * (0.24 - level * 0.075);
      const y = h * (0.79 - level * 0.143);
      const floor = h * (0.97 - level * 0.131);
      ctx.fillStyle = "#171427e6";
      ctx.beginPath();
      ctx.moveTo(0, y - h * 0.026);
      ctx.lineTo(x, y + h * 0.03);
      ctx.lineTo(x, floor);
      ctx.lineTo(0, floor);
      ctx.closePath();
      ctx.fill();
      for (let index = 0; index < 12 - level * 2; index++) {
        const fraction = (index + 0.4) / (12 - level * 2);
        const risen = Math.max(0, Math.sin(sway * Math.PI - fraction * 3 + level));
        const px = fraction * x;
        const py = y + h * (fraction * 0.087 - 0.038 - risen * 0.023);
        ctx.fillStyle = index % 4 === 0 ? tint : "#815590";
        ctx.beginPath();
        ctx.ellipse(px, py, w * 0.008, h * 0.014, 0, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = index % 3 === 0 ? tint : "#493660";
        ctx.lineWidth = Math.max(1, w * 0.006);
        ctx.beginPath();
        ctx.moveTo(px - w * 0.01, py + h * 0.028);
        ctx.lineTo(px, py + h * 0.008);
        ctx.lineTo(px + w * 0.011, py - h * 0.009);
        ctx.stroke();
      }
      ctx.lineWidth = Math.max(2, w * 0.007);
      ctx.strokeStyle = tint;
      ctx.beginPath();
      ctx.moveTo(0, y + h * 0.02);
      ctx.lineTo(x, y + h * 0.093);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

function paintEncore(ctx, w, h, age, reduced) {
  const lift = reduced ? 1 : cap(age / 0.42, 0, 1);
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const light = ctx.createRadialGradient(w * 0.5, h * 0.34, 0, w * 0.5, h * 0.34, w * 0.68);
  light.addColorStop(0, "#ffd18e76");
  light.addColorStop(1, "#ffd18e00");
  const pulse = reduced ? 1 : 0.84 + Math.sin(age * TAU) * 0.16;
  ctx.globalAlpha = lift * pulse * 0.66;
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

function paintVoterBadge(ctx, x, y, ballot, responded, width) {
  const size = Math.max(14, Math.min(23, width * 0.044));
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = responded ? 1 : 0.89;
  ctx.fillStyle = "#160e18";
  ctx.strokeStyle = CROWD_TINTS[ballot.part];
  ctx.lineWidth = responded ? 2.5 : 1.25;
  ctx.beginPath();
  ctx.roundRect(-size * 0.61, -size * 0.95, size * 1.22, size * 0.93, 4);
  ctx.fill();
  ctx.stroke();
  ctx.font = "900 " + size * 0.61 + "px system-ui,sans-serif";
  ctx.fillStyle = responded ? "#fff19a" : "#fff7ee";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(ballot.number, 0, -size * 0.48);
  ctx.restore();
}

const ASSETS = picture("./assets/live-sprites.webp");
const crowdFrames = (row) =>
  Array.from({ length: 4 }, (_, column) => [column * 336, row * 448, 336, 448]);
const POSES = { down: crowdFrames(0), up: crowdFrames(1) };
const TOSS_HANDS = {
  down: [
    [245, 101],
    [232, 84],
    [235, 127],
    [217, 106],
  ],
  up: [
    [244, 23],
    [223, 25],
    [247, 28],
    [209, 25],
  ],
};
const screen = document.querySelector(".screen");
const surface = canvasSurface(document.querySelector("#crowd"), paintReady);
const flightSurface = canvasSurface(document.querySelector("#flights"));
const faders = [...document.querySelectorAll(".fader")];
const rails = [...document.querySelectorAll(".fader-rail")];
const knobs = [...document.querySelectorAll(".fader-knob")];
const panels = [...document.querySelectorAll(".channel")];
const meters = [...document.querySelectorAll(".audiolevel")];
const cueTime = document.querySelector("#cue-time");
const beatLamps = [...document.querySelectorAll(".beat-lamps i")];
const listening = document.querySelector("#listen");
const commentFeed = document.querySelector(".comment-feed");
const output = document.querySelector(".output");
const outputState = document.querySelector("#output-state");
const fans = document.querySelector("#fans");
const fanNumber = document.querySelector("#fan-number");
const fanUnit = document.querySelector("#fan-unit");
const sceneCount = document.querySelector("#scene-count");
const sections = [...document.querySelectorAll(".show-sections i")];
const gainLabel = document.querySelector("#score-gain");
const mixHint = document.querySelector("#mix-hint");
const streakDisplay = document.querySelector("#streak");
const fanbox = document.querySelector(".fanbox");
const milestone = document.querySelector(".milestone");
const milestoneNumber = milestone.querySelector("strong");
const stage = document.querySelector(".stage");
const airMeter = document.querySelector(".voltage-rail");
const voltageMeter = document.querySelector(".voltage");
const voltageValue = document.querySelector("#voltage-value");
const clock = document.querySelector("#phase strong");
const interlude = document.querySelector("#interlude");
const audioGuide = document.querySelector("#audio-guide");
const brief = document.querySelector("#brief");
const gameTitle = document.querySelector("#game-title");
const result = document.querySelector("#result");
const shareResult = document.querySelector("#share-result");
const resultTotal = document.querySelector("#result-total");
const resultDigits = document.querySelector("#result-digits");
const resultUnit = document.querySelector("#result-unit");
const resultHeadline = document.querySelector("#result-headline");
const resultAftermath = document.querySelector("#result-aftermath");
const resultPeak = document.querySelector("#result-peak");
const bestLabel = document.querySelector("#best-fans");
const playButton = document.querySelector("#play");
const muteButton = document.querySelector("#mute");
const bestKey = "akashic-live-spotlight-audience-v1";
const soundKey = "akashic-live-mixer-sound-v1";

const rowWidth = CROWD_SIZE / 4;
const figures = Array.from({ length: CROWD_SIZE }, (_, index) => {
  const row = Math.floor(index / rowWidth);
  const column = index % rowWidth;
  const phase = ((index * 17) % 31) / 31;
  return {
    id: index,
    depth: row / 3,
    x: (column + 0.5 + (row % 2 ? 0.22 : -0.22) + (phase - 0.5) * 0.39) / rowWidth,
    rank: row * rowWidth + Math.abs(column - 4) * 2 - Number(column > 4),
    phase,
    mirror: index % 3 === 0,
    cast: (column + row * 3) % 4,
  };
}).toSorted((a, b) => b.depth - a.depth);
const peakCrowd = figures.length;
const glassThrowers = figures
  .filter(
    ({ id, depth, x }) => depth === 1 && x >= 0.3 && x <= 0.89 && !storyGuest(ALIEN_AUDIENCE, id)
  )
  .map(({ id }) => id);
const SCORE_GATES = [
  [100n, "100人"],
  [500n, "500人"],
  [1000n, "1,000人"],
  [10000n, "1万人"],
  [100000n, "10万人"],
  [1000000n, "100万人"],
  [100000000n, "1億人"],
  [1000000000000n, "1兆人"],
  [10000000000000000n, "1京人"],
  [1000000000000000000n, "100京人"],
];
const RESULT_LINES = [
  [0n, "アンプを切った。|まだ客席で声がする。"],
  [12n, "ステージの前に|踏ん張る客がいる。"],
  [30n, "前列だけが|帰る気ゼロ。"],
  [60n, "フロアの半分が|拳を上げた。"],
  [100n, "ライブハウスの|壁が鳴った。"],
  [250n, "入口からステージまで|通路が埋まった。", null, ["cup"]],
  [500n, "バーカウンターまで|客があふれた。", null, ["jacket"]],
  [1000n, "バーカウンターが|モッシュに呑まれた。", null, ["slipper", "fan"]],
  [2500n, "裏口まで|アンコールが響いた。", null, ["phone", "dog"]],
  [5000n, "隣の箱が|こっちに合流した。", null, ["amp", "fan"]],
  [10000n, "この街の騒音記録を|ぶち抜いた。", null, ["amp", "cone"]],
  [25000n, "交差点が|全部フロアになった。", null, ["cone", "disco"]],
  [100000n, "会場の外で|通りが揺れた。", null, ["fan", "cone"]],
  [300000n, "街じゅうの窓が|同じ拍で震えた。", null, ["window", "window"]],
  [1000000n, "街が丸ごと|空になった。", null, ["train", "fan"]],
  [2500000n, "アンコールに|県境が揺れた。", null, ["train", "phone"]],
  [10000000n, "終電が全部|会場行きになった。", null, ["train", "train"]],
  [30000000n, "地平線まで|拳が上がった。", null, ["fan", "fan", "fan"]],
  [75000000n, "日本列島の半分が|モッシュに入った。", null, ["train", "plane", "fan"]],
  [125000000n, "日本人全員が|見に来た。", null, ["train", "fan", "fan"]],
  [250000000n, "海の向こうから|客が押し寄せた。", null, ["plane", "fan"]],
  [500000000n, "南アメリカ大陸が|空になった。", null, ["earth", "plane", "fan"]],
  [
    1000000000n,
    "10億人が|一斉に飛んだ。",
    "反対側の大陸でも、同じ拍で地面が鳴った。",
    ["fan", "fan", "fan", "earth"],
  ],
  [2500000000n, "世界中の空港が|会場行きで埋まった。", null, ["plane", "plane", "fan"]],
  [5000000000n, "アジアじゅうが|押し寄せた。", null, ["earth", "fan", "fan"]],
  [
    8000000000n,
    "地球じゅうが|ひとつのフロアになった。",
    "客席の足音で、ステージの下まで震えた。",
    ["earth", "amp", "fan"],
  ],
  [
    REVIVAL_AUDIENCE,
    "低音で死んだ人たちが|蘇り始めた。",
    "地面の下まで届いた低音で目を覚まし、その足で入口へ駆けつけた。",
    ["amp", "fan"],
  ],
  [
    20000000000n,
    "昔の客が|最前列に帰ってきた。",
    "低音で蘇った連中が、色あせたツアーＴのまま最前を取った。",
    ["fan", "jacket"],
  ],
  [
    50000000000n,
    "蘇った人で|通りが埋まった。",
    "受付がついに、30年前の半券でも入れてくれるようになった。",
    ["train", "fan", "jacket"],
  ],
  [
    RETURNED_AUDIENCE,
    "死んだ人間が全員蘇って|ライブハウスに殺到した。",
    "入口では、最初のツアーの半券を持った客まで歓声を上げていた。",
    ["earth", "fan", "fan"],
  ],
  [
    MOON_AUDIENCE,
    "月に|臨時の客席を作った。",
    "地球で入りきらなくなって月に音を送ったら、別の星からも客が来た。",
    ["moon", "fan"],
  ],
  [
    1000000000000n,
    "太陽系の軌道が|ズレた。",
    "地球に入りきらなかった客が、月や木星の衛星で床を踏み抜いた。",
    ["moon", "saturn", "fan"],
  ],
  [
    SATURN_AUDIENCE,
    "土星の輪まで|客が並んだ。",
    "アンコール待ちの列が、土星をもう一周した。",
    ["saturn", "fan", "alien"],
  ],
  [
    UFO_AUDIENCE,
    "太陽系の外まで|低音が漏れた。",
    "新しく着いた宇宙船が、会場脇に大型アンプを積み始めた。",
    ["ufo", "amp", "alien"],
  ],
  [
    1000000000000000n,
    "天の川の腕が|全部上がった。",
    "銀河の端から端まで、全員が同じ拍で飛んだ。",
    ["ufo", "fan", "fan", "alien"],
  ],
  [
    ALIEN_AUDIENCE,
    "全銀河から|宇宙人が来た。",
    "駐車場からはみ出た宇宙船が、月の裏までびっしり並んだ。",
    ["ufo", "alien", "alien"],
  ],
  [
    100000000000000000n,
    "銀河の外で|物販に列ができた。",
    "地球の楽器屋が総出で、エレキギターを宇宙港に運んだ。",
    ["ufo", "guitar", "guitar-alien", "alien"],
  ],
  [
    1000000000000000000n,
    "宇宙の端まで|モッシュが起きた。",
    "全銀河から来た宇宙人が、帰りに地球のエレキギターを一本残らず買い上げた。",
    ["guitar", "guitar-alien", "guitar-alien", "ufo"],
  ],
  [
    2000000000000000000n,
    "宇宙の端から|アンコールが返ってきた。",
    "全銀河から来た宇宙人が、帰りに地球のエレキギターを一本残らず買い上げた。最後に残ったのは、踏み割れたピックだけ。",
    ["pick", "guitar-alien", "guitar", "ufo"],
  ],
];
const OPENING_SECONDS = 1.15;
const RESULT_LOOKS = { "": "venue", 万: "city", 億: "planet", 兆: "orbit" };
const REQUEST_LINES = [
  "もっと前に！",
  "を上げて！",
  "が聞きたい",
  "を聴かせて",
  "を主役に！",
  "もう少し！",
];
const PART_CHANTS = [
  ["リフ最高！", "ギター来た！", "今のギターえぐい"],
  ["ベース腹に来た！", "床が鳴ってる！", "そのベースもっと！"],
  ["ドラムやばい！", "全員跳べ！", "今の一発好き！"],
];
const FLIGHT_REMARKS = {
  cup: [
    "ドリンク代600円払った。",
    "飛距離で元取ろうとすんな。",
    "ドリンク券でカメラも洗えるんだ。",
  ],
  jacket: [
    "上着、預けたいんすけど。",
    "クロークまで空輸すんな。",
    "その上着、俺の顔で預かってます。",
  ],
  dog: ["犬、浮き輪で一周しました。", "二周目から対バン扱いです。"],
  slipper: ["片方のスリッパ飛んだよ。", "片足分だけクローク代まけて。"],
  plunger: [
    "トイレの吸盤、知りませんか。",
    "今、俺の頭上でトイレが直った。",
    "見つけた。カメラに吸い付いてる。",
  ],
  sock: ["靴下、片方落とした人いますか。", "投げた本人、足で返事すんな。"],
  plant: ["あれ開店祝いの鉢植えだぞ。", "オーナーより客席回ってる。"],
  "desk-fan": ["扇風機投げた人、戻して。", "最前しか涼しくないのは不公平だろ。"],
  laundry: ["上着、預けたいんすけど。", "ここクローク。洗濯はしてない。"],
  "watering-can": ["じょうろが最前に入りました。", "さっきの鉢植えと連れです。"],
  mop: ["清掃入ります。足元すみません。", "足元より先にモップが天井いった。"],
  crab: ["カニが横から割り込んだ。", "あいつだけ柵に対して正面だ。"],
  duck: ["アヒルの方、再入場ですか。", "手の甲なくてスタンプ押せない。"],
  chair: ["関係者席、一脚飛んでった。", "本人より先に最前取ったぞ。"],
  phone: ["はい、ただいまモッシュ中です。", "保留音、今やってる曲じゃん。"],
  cone: ["三角コーンより先には入れません。", "コーン、柵越えて最前行きました。"],
  pin: ["ボウリングのピン一本飛んだ。", "あと九本来るまで大丈夫です。"],
  chicken: ["今の叫び声、ボーカル？", "黄色い鳥。握ると鳴るやつ。"],
  disco: ["照明、もうちょい客席に当てて。", "ミラーボールごと行きました。"],
  croc: ["ワニを膨らませた方いますか。", "肺活量あるならアンコール頼む。"],
  fan: ["トイレ行きたい人、通して。", "運ぶな。そっちステージ。"],
  plane: ["機内で流れてる曲、ここのだ。", "イヤホン外しても聴こえる。"],
  alien: ["最前、触角で場所取るのやめて。", "あの人の連れ、まだ大気圏だぞ。"],
  "guitar-alien": ["あの宇宙人、ギター試奏中です。", "試奏って離陸してもいいんだ。"],
  ufo: ["機材車以外、裏に停めないで。", "あのUFO、ハザード出してます。"],
  guitar: ["ギター発送できますか。", "宛先は月までで合ってます？"],
};
const ENTRANCE_REMARKS = {
  5: ["returning", ["再入場ですか？ スタンプ見せて。", "1998年の半券でもいいですか？"]],
  7: [
    "alien",
    ["我々は宇宙人だ。取り置き４名。", "「我々」で三組入ってます。", "火星の「我々」です。"],
  ],
};
const VENUE_REMARKS = [
  [
    "再入場は手の甲のスタンプで。",
    "取り置きの方、受付でお名前を。",
    "ここ、低音でドリンクの氷が鳴る。",
  ],
  [
    "バーカンに一歩だけ行かせて。",
    "連れ、今ので前後が逆になった。",
    "最前の人、柵と仲良くなった？",
  ],
  [
    "ドリンク券だけ先にバーカン着いた。",
    "足はここ。靴は下手にいます。",
    "荷物預けた。次は俺を運んで。",
  ],
  [
    "外の列、曲ごとに半歩進んでる。",
    "隣の店、うちの開演時間聞かれてる。",
    "最後尾の札、駅員が持ってるよ。",
  ],
  [
    "最後尾、県境越えました。",
    "住民票はそのままで入れますか。",
    "チケット取ったら終電が逆方向になった。",
  ],
  [
    "平成の整理番号、いま呼ばれた。",
    "そのツアーＴ、俺が生まれる前のだ。",
    "お連れの方も蘇るまでお待ちください。",
  ],
  [
    "月面席からアンコールです。",
    "向こう、まだ一曲目が届いたとこだ。",
    "地球に一回降りると再入場ですか。",
  ],
  [
    "UFOの方、駐車券は物販で押します。",
    "火星在庫ゼロ。次のギターは地球便です。",
    "スタンプ、触角にも押しますか。",
  ],
];

let run,
  raf = 0,
  starting = false,
  soundEnabled = loadSoundPreference(),
  scorePulse,
  gainPulse,
  milestonePulse;
let faderDrag = null;
const positions = TRACK_NAMES.map(() => NEUTRAL);
const channelGains = () =>
  positions.map((position, index) => NOMINAL_GAIN[index] * faderRatio(position));
let personalBest = loadBest();

function loadSoundPreference() {
  try {
    return localStorage.getItem(soundKey) === "on";
  } catch {
    return false;
  }
}

function setLabel(element, text) {
  if (element.textContent !== text) {
    element.textContent = text;
  }
}

function loadBest() {
  try {
    const raw = localStorage.getItem(bestKey) ?? "";
    return /^[1-9]\d*$/.test(raw) ? BigInt(raw) : 0n;
  } catch {
    return 0n;
  }
}

function displayBest(newRecord = false) {
  bestLabel.hidden = personalBest === 0n;
  bestLabel.toggleAttribute("data-record", newRecord);
  setLabel(
    bestLabel,
    (newRecord ? "自己ベスト更新　" : "自己ベスト　") + countPeople(personalBest) + "人"
  );
}

function lockDesk(locked) {
  for (const fader of faders) {
    fader.setAttribute("aria-disabled", String(locked));
  }
}

function elapsedTime() {
  return cap(sound.currentTime - run.start, 0, SONG_SECONDS);
}

function displayFader(index) {
  const fader = faders[index];
  const value = faderDb(positions[index]);
  fader.style.setProperty("--puzzle-fader", String(positions[index] / MAX_FADER));
  fader.setAttribute("aria-valuenow", String(positions[index]));
  fader.setAttribute("aria-valuetext", (value > 0 ? "+" : "") + value + " dB");
}

function setPosition(index, next) {
  if (screen.dataset.state !== "playing" || positions[index] === next) {
    return;
  }
  const time = elapsedTime();
  update(time);
  positions[index] = next;
  displayFader(index);
  levelTracks(channelGains());
  update(time, true);
}

function reportShowEvent(type, step) {
  document.dispatchEvent(new CustomEvent("live-mixer-progress", { detail: { type, step } }));
}

function updateShowProgress(cue) {
  if (stage.dataset.section !== String(cue.index + 1)) {
    stage.dataset.section = String(cue.index + 1);
    reportShowEvent("progress", cue.index + 1);
    stage.dataset.view = cue.camera;
    setLabel(sceneCount, cue.index + 1 + " / " + sections.length);
    for (const [index, section] of sections.entries()) {
      section.dataset.step = index < cue.index ? "done" : index === cue.index ? "now" : "next";
    }
  }
  sections[cue.index].style.setProperty("--puzzle-scene-progress", String(cap(cue.offset / CUE_BEATS, 0, 1)));
}

function paintCrowd(time, reacting = 0, lead = 0, opening = 0) {
  const { ctx, width: w, height: h } = surface;
  const foreground = flightSurface.ctx;
  const reduced = reducedMotion.matches;
  const motion = reduced ? 0 : 1;
  const beat = time / BEAT_SECONDS;
  const power = reacting / peakCrowd;
  const feedback = run?.feedback;
  const part = feedback?.part ?? 0;
  const hitTime = feedback?.impact;
  const pulse = hitTime == null ? 0 : cap(1 - (time - hitTime) / 0.4, 0, 1);
  if (w <= 0 || h <= 0) {
    return;
  }
  ctx.clearRect(0, 0, w, h);
  const flying = reduced ? [] : (run?.energy.flights ?? []);
  foreground.clearRect(0, 0, w, h);
  ctx.save();
  if (opening > 0) {
    frameSinger(ctx, w, h, opening);
  }

  const camera = run?.setlist[cueForBeat(beat)].camera ?? "front";
  const view = VENUE_VIEWS[camera];
  const aim = [-0.21, 0.2, 0][lead];
  const drive = (feedback?.live ? 0.026 * power : 0) + 0.101 * pulse ** 2;
  const front = camera === "front" || !VENUE_ANGLES.naturalWidth;
  const focus = front ? motion * drive : 0;
  const sway = feedback?.live ? Math.sin(beat * Math.PI) * 0.018 * power * motion : 0;
  let stageEdge = 0;
  if (front) {
    ctx.save();
    ctx.translate(w * (0.5 - aim * focus + sway * 0.34), h * (0.31 - focus * 0.19));
    ctx.scale(1 + focus, 1 + focus);
    ctx.translate(-w * 0.5, -h * 0.31);
    paintBand(
      ctx,
      w,
      h,
      time,
      run?.levels ?? [],
      power,
      0.16 + power * 0.64 + (feedback?.armed ? 0.22 : 0.08 * pulse),
      lead,
      reduced
    );
    ctx.restore();
  } else {
    stageEdge = paintVenueAngle(ctx, w, h, view, beat, lead, power, reduced);
  }

  const fogTop = stageFloor(w, h);
  const fog = ctx.createLinearGradient(0, fogTop, 0, h);
  fog.addColorStop(0, "#170c1600");
  fog.addColorStop(0.44, "#170d26b0");
  fog.addColorStop(1, "#090812");
  ctx.fillStyle = fog;
  ctx.fillRect(0, fogTop, w, h - fogTop);
  if (front) {
    paintTerraces(ctx, w, h, beat, feedback?.tier ?? 0, part, reduced);
  }
  const storyPeople = run ? visibleAudience(run.room.crowd, run.energy.chapter) : 0n;
  if (run) {
    paintStoryScenery(ctx, w, h, time, storyPeople, reduced);
  }

  const layout = front ? VENUE_VIEWS.front : view;
  const vanishing = layout.center - aim * focus;
  const firstRow = cap(stageEdge / h + 0.065, layout.firstRow, layout.lastRow - 0.12);
  const crowdDepth = layout.lastRow - firstRow;
  if (feedback?.live && !reduced) {
    paintFloorAir(ctx, w, h, beat, vanishing, part, power, sway);
  }
  const currentVotes = run?.vote;
  const minorityScene = Boolean(feedback?.minority);
  const responseAge = currentVotes?.reaction ? time - currentVotes.reaction.at : 4;
  const smallJump = cap(responseAge / 0.56, 0, 1);
  const flashes = responseAge < 0.7;
  const crowdOpacity = 1 - cap(opening / 0.13, 0, 1);
  const guestsArrived = run?.energy.landingAt == null || time - run.energy.landingAt >= 0.73;
  const throwers = new Map();
  for (const flight of flying) {
    const progress = (time - flight.at) / flight.duration;
    if (flight.splat && progress >= 0 && progress < 1 && (progress < 0.33 || !flight.origin)) {
      throwers.set(flight.thrower, { flight, progress });
    }
  }
  for (const person of crowdOpacity > 0 ? figures : []) {
    const { id, depth, x, rank, phase, mirror, cast } = person;
    const near = 1 - depth;
    const active = rank < reacting;
    const size = (0.175 + 0.37 * near ** 1.67) * layout.scale;
    const delay = depth * 0.15 + x * 0.022;
    const strike =
      hitTime == null ? 0 : Math.max(0, 1 - Math.abs(time - hitTime - delay) / 0.18) * motion;
    const { rise, slide, tilt } = audiencePose(beat, part, depth * 3, x);
    const dancing = !minorityScene && active && reacting >= CROWD_ROW * 1.5;
    const participant = currentVotes?.shown.get(id);
    const responded = flashes && Boolean(currentVotes.reaction.ids.has(id));
    const bob = dancing ? (0.24 + near * 0.76) * motion : 0;
    const tossing = throwers.get(id);
    const raised = tossing
      ? tossing.progress >= GLASS_RELEASE * 0.55
      : responded ||
        (!minorityScene &&
          active &&
          ((dancing && rise > 0.034) ||
            Math.sin(beat * Math.PI + phase * 3) > 0.39 ||
            strike > 0.26));
    const stance = raised ? "up" : "down";
    const pose = POSES[stance][cast];
    const height =
      h * size * (0.92 + phase * 0.2) * (1 + focus * near * 0.7) * (raised ? 1.105 : 1);
    const width = (height * pose[2]) / pose[3];
    const base = h * (firstRow + near ** 1.32 * crowdDepth + (phase - 0.5) * 0.045);
    const rowCenter = vanishing + (layout.foregroundDrift ?? 0) * near ** 1.45;
    const px =
      w *
      (rowCenter +
        layout.span *
          ((x - 0.5) * (1 + near * 0.21 + focus * 1.1) + slide * bob + sway * (1 + near * 1.9)));
    const actualStrike = minorityScene ? 0 : strike;
    const hop = responded ? Math.sin(smallJump * Math.PI) * 0.1 * motion : 0;
    const windup = tossing ? Math.sin(Math.PI * cap(tossing.progress / GLASS_RELEASE, 0, 1)) : 0;
    const follow = tossing ? Math.max(0, 1 - Math.abs(tossing.progress - GLASS_RELEASE) / 0.1) : 0;
    const py =
      base -
      height * 0.48 -
      h * ((rise * bob + actualStrike * 0.043) * (near + 0.37) + hop) * layout.scale +
      height * (windup * 0.11 - follow * 0.09);
    ctx.save();
    ctx.globalAlpha = crowdOpacity * Math.min(1, 0.78 + near * 0.22 + (active ? 0.08 : 0));
    if ((dancing && raised) || responded) {
      ctx.shadowColor = CROWD_TINTS[responded ? participant.part : part];
      ctx.shadowBlur = responded ? 11 : Math.min(4, 1 + near * 2 + strike * 2);
    }
    const angle =
      (phase - 0.5) * 0.16 +
      tilt * bob -
      actualStrike * 0.18 +
      (mirror ? -1 : 1) * (follow * 0.24 - windup * 0.23);
    if (tossing && (tossing.progress < GLASS_RELEASE || !tossing.flight.origin)) {
      const [handX, handY] = TOSS_HANDS[stance][cast];
      const dx = (handX / pose[2] - 0.5) * width * (mirror ? -1 : 1);
      const dy = (handY / pose[3] - 0.5) * height;
      const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
      tossing.flight.origin = {
        x: (px + dx * cos - dy * sin) / w,
        y: (py + dx * sin + dy * cos) / h,
      };
    }
    const guest = guestsArrived && !FAN_SEATS.includes(id) ? storyGuest(storyPeople, id) : null;
    if (guest) {
      drawPartyPiece(ctx, guest, px, py, height * 0.87, angle, mirror);
    } else {
      drawSprite(ctx, ASSETS, pose, px, py, width, height, angle, mirror);
    }
    ctx.restore();
    if (participant && (currentVotes.preparing || responded)) {
      paintVoterBadge(ctx, cap(px, 14, w - 14), py - height * 0.48, participant, responded, w);
    }
  }
  if (run?.energy.returnAt != null) {
    paintReturningCrowd(ctx, w, h, time - run.energy.returnAt, camera, reduced);
  }
  if (run?.energy.landingAt != null) {
    paintAlienLanding(ctx, w, h, time - run.energy.landingAt, camera, reduced);
  }
  if (run?.finale != null) {
    paintEncore(ctx, w, h, time - run.finale, reduced);
  }
  paintBottles(ctx, w, h, time, run?.boo);
  ctx.restore();
  if (flying.length) {
    paintFlights(foreground, w, h, mixer.offsetTop, time, flying);
  }
}

function paintReady() {
  if (!run && screen.dataset.state === "ready") {
    paintCrowd(0, 0, 0, reducedMotion.matches ? 0 : 1);
  }
}

function updateMeters(time) {
  const { meterMemory, meterLevels } = run;
  const elapsed = Math.max(0, time - run.meterTime);
  run.meterTime = time;
  for (const [index, shown] of meterLevels.entries()) {
    const measured = run.levels[index]?.visual ?? 0;
    const response = measured > shown ? 12 : 4;
    meterLevels[index] = measured + (shown - measured) * Math.exp(-elapsed * response);
  }
  if (!meterMemory.length || time - meterMemory.at(-1).time >= 0.033) {
    meterMemory.push({ time, levels: [...meterLevels] });
  }
  while (meterMemory.length > 1 && meterMemory[1].time <= time - 0.85) {
    meterMemory.shift();
  }
  const past = meterMemory[0];
  for (const [index, meter] of meters.entries()) {
    meter.style.setProperty("--puzzle-level", meterLevels[index].toFixed(3));
    meter.style.setProperty("--puzzle-history", Math.min(0.98, past.levels[index]).toFixed(3));
    meter.toggleAttribute("data-history", time >= 0.85);
  }
}

function showComment(
  message,
  key,
  time,
  kind,
  ballot = null,
  incident = null,
  priorityStory = false
) {
  const { comments, energy } = run;
  if ((key && comments.spoken.has(key)) || time >= SONG_SECONDS - 0.2) {
    return;
  }
  const crowd = kind === "crowd" || kind === "story";
  const request = ballot != null;
  const quiet = reducedMotion.matches;
  const hot = energy.level >= 0.8;
  const height = commentFeed.clientHeight;
  const lineHeight = parseFloat(getComputedStyle(commentFeed).lineHeight);
  const laneCount = cap(Math.floor((height - 2) / lineHeight), 7, 10);
  const spacing = Math.min(27, Math.floor((height - 2) / laneCount));
  const children = [...commentFeed.children];
  const occupied = new Set(children.map((child) => Number(child.dataset.lane)));
  if (kind === "issue" && time - comments.lastAt < 0.85) {
    return;
  }
  let lane = 0;
  if (crowd || request) {
    const slots = Array.from({ length: laneCount - 1 }, (_, index) => index + 1);
    if (request && slots.length > 3) {
      const from = (ballot.id * 3) % slots.length;
      slots.push(...slots.splice(0, from));
    }
    lane = slots.find((index) => !occupied.has(index));
    if (lane === undefined && (request || priorityStory)) {
      const decoration = children.find(
        (child) => child.dataset.kind === "crowd" || (request && child.dataset.kind === "story")
      );
      if (decoration) {
        lane = Number(decoration.dataset.lane);
        decoration.remove();
      }
    }
    if (lane === undefined && priorityStory && !occupied.has(0)) {
      lane = 0;
    }
    if (lane === undefined) {
      return;
    }
    if (crowd && quiet && children.some((child) => child.dataset.kind === "crowd")) {
      return;
    }
  } else {
    children.find((child) => child.dataset.lane === "0")?.remove();
  }

  const comment = document.createElement("span");
  comment.className = "comment";
  comment.dataset.kind = kind;
  comment.dataset.lane = lane;
  if (incident) {
    comment.dataset.incident = incident;
  }
  comment.style.setProperty("--puzzle-lane", lane * spacing + 1 + "px");
  comment.toggleAttribute("data-hot", crowd && hot);
  const report = Boolean(incident) || kind === "story";
  const duration = request
    ? kind === "reply"
      ? 1810
      : 4050
    : quiet
      ? 1320
      : report
        ? hot
          ? 2350
          : 2720
        : crowd
          ? hot
            ? 2130
            : 2560
          : 2880;
  comment.dataset.expires = time + duration / 1000;
  if (ballot) {
    const badge = document.createElement("b");
    badge.textContent = ballot.number;
    comment.classList.add("vote");
    comment.dataset.voter = String(ballot.id);
    comment.dataset.part = String(ballot.part);
    comment.append(badge, message);
  } else {
    comment.textContent = message;
    comment.setAttribute("aria-hidden", "true");
  }
  commentFeed.append(comment);

  const width = commentFeed.clientWidth;
  let size = comment.offsetWidth;
  if (report && size > width - 16) {
    const fontSize = parseFloat(getComputedStyle(comment).fontSize);
    comment.style.setProperty("--puzzle-comment-size", Math.max(11, (fontSize * (width - 16)) / size) + "px");
    comment.setAttribute("data-fit", "");
    size = comment.offsetWidth;
  }
  const end = "translateX(" + (-size - 5) + "px)";
  const stationary = "translateX(" + Math.max(3, (width - size) / 2) + "px)";
  const readable = "translateX(" + Math.max(7, width - size - 6) + "px)";
  const readableExit = "translateX(" + Math.min(5, width - size - 4) + "px)";
  const frames = quiet
    ? [
        { transform: stationary, opacity: 0 },
        { opacity: 1, offset: 0.13 },
        { opacity: 1, offset: 0.84 },
        { transform: stationary, opacity: 0 },
      ]
    : request || report
      ? [
          { transform: "translateX(" + width + "px)", opacity: 0 },
          { transform: readable, opacity: 1, offset: 0.06 },
          { transform: readableExit, opacity: 1, offset: 0.8 },
          { transform: end, opacity: 0 },
        ]
      : [
          { transform: "translateX(" + width * (crowd ? 0.9 : 0.8) + "px)", opacity: 0 },
          { opacity: 1, offset: 0.13 },
          { opacity: 1, offset: 0.84 },
          { transform: end, opacity: 0 },
        ];
  const animation = comment.animate(frames, { duration, easing: "linear" });
  animation.onfinish = () => comment.remove();
  if (key) {
    comments.spoken.add(key);
  }
  if (!crowd && !request) {
    comments.lastAt = time;
  }
  return comment;
}

function updateEnergy(time, cue, mix, change) {
  const { energy, room } = run;
  const elapsed = Math.max(0, time - energy.at);
  const momentum = cap(room.streak / 35, 0, 1);
  const previous = energy.level;
  const target = cue.preparing
    ? Math.min(energy.level, 0.19 + 0.72 * momentum)
    : mix.grade === 2
      ? 0.48 + 0.52 * momentum
      : mix.grade === 1
        ? 0.37 + 0.56 * momentum
        : mix.minority
          ? Math.min(0.35, energy.level)
          : room.misses > 2
            ? 0.06
            : Math.min(0.39, energy.level);
  const speed = target > energy.level ? 4.0 : cue.preparing ? 1.15 : room.misses > 2 ? 5.5 : 1.5;
  energy.level = target + (energy.level - target) * Math.exp(-elapsed * speed);
  if (change === "minority") {
    const answered = cue.minorityCount;
    energy.level = cap(Math.max(previous, energy.level) + 0.024 + answered * 0.015, 0, 1);
  }
  energy.at = time;
  const level = energy.level;
  const tier = level >= 0.8 ? 3 : level >= 0.55 ? 2 : level >= 0.32 ? 1 : 0;
  stage.dataset.voltage = String(tier);
  airMeter.style.setProperty("--puzzle-charge", level.toFixed(3));
  const percent = String(Math.round(level * 100));
  setLabel(voltageValue, percent + "%");
  if (voltageMeter.getAttribute("aria-valuenow") !== percent) {
    voltageMeter.setAttribute("aria-valuenow", percent);
  }

  energy.flights = energy.flights.filter((flight) => time - flight.at < flight.duration);
  if (change === "boo") {
    for (const message of commentFeed.querySelectorAll('[data-kind="crowd"]')) {
      message.remove();
    }
  }
  const chapter = energy.chapter;
  const limit = VENUE_PHASES[chapter][2];
  if (
    !mix.minority &&
    !reducedMotion.matches &&
    level >= 0.4 &&
    time >= energy.propAt &&
    energy.flights.length < limit
  ) {
    const count = chapter >= 5 && level >= 0.91 ? Math.min(2, limit - energy.flights.length) : 1;
    const people = visibleAudience(room.crowd, chapter);
    for (let index = 0; index < count; index++) {
      const seed = energy.throws++;
      addPartyFlight(
        energy,
        time + index * 0.08,
        seed,
        level,
        ambientPartyPiece(seed, level, people, chapter)
      );
    }
    energy.propAt =
      time +
      (chapter === 1
        ? 1.45
        : chapter === 2
          ? 1.08
          : chapter >= 5 && level >= 0.86
            ? 0.38
            : level >= 0.6
              ? 0.72
              : 1.24);
  }
}

function postCrowdLine(energy, time, text, interval, incident = null, reply = false) {
  const node = showComment(text, null, time, "crowd", null, incident);
  energy.commentAt = time + (node ? interval : 0.12);
  if (!node) {
    return false;
  }
  energy.comments++;
  node.toggleAttribute("data-reply", reply);
  return true;
}

function recordVisibleThrows(energy, time) {
  energy.sightings = energy.sightings.filter(({ expires }) => time < expires);
  if (reducedMotion.matches) {
    return;
  }
  for (const flight of energy.flights) {
    const { at, duration, splat, piece, seen } = flight;
    const remarks = FLIGHT_REMARKS[piece];
    if (
      seen ||
      !remarks ||
      time < at + duration * (splat ? GLASS_IMPACT - 0.18 : 0.24) ||
      time >= at + duration
    ) {
      continue;
    }
    flight.seen = true;
    const joke = splat && remarks.length === 3 ? piece + "-splat" : piece;
    if (
      !energy.heardThrows.has(joke) &&
      !energy.sightings.some((sighting) => sighting.joke === joke)
    ) {
      energy.sightings.push({
        piece,
        splat,
        joke,
        dropAt: at + duration * (splat ? GLASS_IMPACT + 0.04 : 0.64),
        expires: time + 2.6,
      });
    }
  }
  energy.sightings = energy.sightings.slice(-5);
}

function updateCrowdChat(time, cue) {
  const { energy } = run;
  recordVisibleThrows(energy, time);
  if (run.feedback.minority || time < energy.commentAt) {
    return;
  }
  const level = energy.level;
  const chapter = energy.chapter;
  const entrance = ENTRANCE_REMARKS[chapter];
  const quiet = reducedMotion.matches;
  const tempo = quiet
    ? 1.34
    : chapter >= 5
      ? 0.34
      : chapter >= 3
        ? 0.43
        : level >= 0.62
          ? 0.58
          : 0.78;
  const replyBeat = Math.max(0.54, tempo);

  if (energy.reply && energy.reply.expires <= time) {
    energy.reply = null;
  }
  const reply = energy.reply;
  if (reply) {
    if (time < reply.at) {
      return;
    }
    const [line, ...rest] = reply.lines;
    if (postCrowdLine(energy, time, line, tempo, reply.incident, true)) {
      energy.reply = rest.length ? { ...reply, lines: rest, at: time + replyBeat } : null;
    }
    return;
  }

  if (entrance && chapter > energy.chatChapter) {
    if (energy.returnAt != null && time - energy.returnAt < REVIVAL_BEAT + 0.24) {
      return;
    }
    const [incident, [callout, ...lines]] = entrance;
    if (postCrowdLine(energy, time, callout, tempo, incident)) {
      energy.chatChapter = chapter;
      energy.reply = { lines, incident, at: time + replyBeat, expires: time + 3.4 };
    }
    return;
  }

  const sighting = energy.sightings[0];
  if (sighting) {
    const { piece, splat, joke, dropAt } = sighting;
    const [callout, inAir, onScreen = inAir] = FLIGHT_REMARKS[piece];
    const retort = splat ? onScreen : inAir;
    if (postCrowdLine(energy, time, callout, tempo, piece)) {
      energy.sightings.shift();
      energy.heardThrows.add(joke);
      energy.reply = {
        lines: [retort],
        incident: piece,
        at: Math.max(time + replyBeat, dropAt),
        expires: time + 2.45,
      };
    }
    return;
  }
  if (level < 0.32) {
    return;
  }
  const imminent = energy.flights.some(({ at, duration, splat, piece, seen }) => {
    const reactionAt = at + duration * (splat ? GLASS_IMPACT - 0.18 : 0.24);
    return !seen && FLIGHT_REMARKS[piece] && reactionAt > time && reactionAt - time < 0.3;
  });
  if (imminent) {
    return;
  }
  const lines = energy.comments % 5 === 4 ? PART_CHANTS[cue.focus] : VENUE_REMARKS[chapter];
  postCrowdLine(energy, time, lines[energy.comments % lines.length], tempo);
}

function visibleAudience(people, chapter) {
  const minimum = VENUE_PHASES[chapter][0];
  if (people < minimum) {
    return minimum;
  }
  const next = VENUE_PHASES[chapter + 1]?.[0];
  return next != null && people >= next ? next - 1n : people;
}

function replaceStoryCaption(line, time) {
  commentFeed.querySelector('.comment[data-kind="story"]')?.remove();
  return showComment(line, null, time, "story", null, null, true);
}

function updateVenueStory(time) {
  const { room, energy, score } = run;
  const audience = room.peak > room.crowd ? room.peak : room.crowd;
  if (
    energy.chapter === 5 &&
    energy.returnAt != null &&
    stage.dataset.story === "rumble" &&
    time >= energy.returnAt + REVIVAL_BEAT
  ) {
    if (
      replaceStoryCaption("死んだ人たちが蘇って、入口に押し寄せてきた。", time) ||
      time >= score.storyAt
    ) {
      stage.dataset.story = "returning";
    }
    return;
  }
  if (
    energy.chapter === 5 &&
    audience >= RETURNED_AUDIENCE &&
    score.storyGate < RETURNED_AUDIENCE &&
    time >= score.storyAt
  ) {
    const entry = RESULT_LINES.find(([threshold]) => threshold === RETURNED_AUDIENCE);
    if (replaceStoryCaption(entry[1].replace("|", "、"), time) || time >= score.storyAt + 0.5) {
      score.storyGate = RETURNED_AUDIENCE;
      score.storyAt = time + 1.45;
      energy.chapterAt = time + 1.45;
      stage.dataset.story = "all-returned";
    }
    return;
  }
  const next = VENUE_PHASES[energy.chapter + 1];
  if (next && audience >= next[0] && time >= energy.chapterAt) {
    energy.chapter++;
    energy.chapterAt = time + (energy.chapter === 5 ? 2.05 : 1.14);
    stage.dataset.venue = next[1];
    if (energy.chapter === 5 || energy.chapter === 7) {
      energy.reply = null;
      energy.sightings = [];
      energy.commentAt = time;
    }
    if (energy.chapter === 5) {
      energy.returnAt = time;
      score.storyGate = REVIVAL_AUDIENCE;
      score.storyAt = time + 2.05;
      stage.dataset.story = "rumble";
      replaceStoryCaption("地面の下まで低音が響いた。", time);
      return;
    }
    if (energy.chapter === 6) {
      energy.landingAt = time;
      score.storyGate = MOON_AUDIENCE;
      score.storyAt = time + 1.2;
      stage.dataset.story = "moon";
      const entry = RESULT_LINES.find(([threshold]) => threshold === MOON_AUDIENCE);
      replaceStoryCaption(entry[1].replace("|", ""), time);
      return;
    }
  }
  if (time < score.storyAt) {
    return;
  }
  const visible = visibleAudience(audience, energy.chapter);
  const [gate, line, , pieces] = RESULT_LINES.findLast(([threshold]) => visible >= threshold);
  if (!pieces || gate <= score.storyGate) {
    return;
  }
  score.storyGate = gate;
  score.storyAt = time + (energy.chapter < 3 ? 1.48 : 1.18);
  stage.dataset.story = pieces[0];
  if (!reducedMotion.matches) {
    launchStoryBurst(energy, time, pieces);
  }
  if (!commentFeed.querySelector('.comment[data-kind="story"]')) {
    showComment(line.replace("|", ""), null, time, "story");
  }
}

function announceMilestone(rank, time) {
  const score = run.score;
  score.peakMagnitude = rank;
  const duration = rank >= 7 ? 1320 : 1050;
  score.milestoneUntil = time + duration / 1000;
  milestone.hidden = false;
  milestone.dataset.look = rank >= 9 ? "final" : rank >= 7 ? "epic" : "gold";
  setLabel(milestoneNumber, SCORE_GATES[rank - 1][1]);
  milestonePulse?.cancel();
  if (reducedMotion.matches) {
    return;
  }
  milestonePulse = milestone.animate(
    [
      { transform: "translate(-50%,-50%) scale(.68)", opacity: 0 },
      { transform: "translate(-50%,-50%) scale(1.06)", opacity: 1, offset: 0.13 },
      { transform: "translate(-50%,-50%) scale(1)", opacity: 1, offset: 0.77 },
      { transform: "translate(-50%,-57%) scale(1.02)", opacity: 0 },
    ],
    { duration, easing: "ease-out" }
  );
}

function updateVotes(time, cue, change) {
  const vote = run.vote;
  const { ballots } = cue;
  if (vote.index !== cue.index) {
    vote.index = cue.index;
    vote.shown.clear();
    vote.reaction = null;
    for (const message of commentFeed.querySelectorAll(".vote")) {
      message.remove();
    }
  }
  vote.preparing = cue.preparing;
  const reveal = Math.min(ballots.length, 1 + Math.floor(Math.max(0, cue.offset) / 0.73));
  for (let index = vote.shown.size; index < reveal; index++) {
    const ballot = ballots[index];
    const message = showComment(
      TRACK_NAMES[ballot.part] + REQUEST_LINES[index],
      null,
      time,
      "vote",
      ballot
    );
    if (!message) {
      break;
    }
    vote.shown.set(ballot.id, ballot);
  }
  if (change === "minority") {
    const responses = ballots.filter((ballot) => ballot.minority);
    vote.reaction = { at: time, ids: new Set(responses.map((ballot) => ballot.id)) };
    run.boo = null;
    mixAccent("snap");
    for (const ballot of responses) {
      const existing = commentFeed.querySelector('.vote[data-voter="' + ballot.id + '"]');
      const message = existing ?? showComment("届いた！", null, time, "reply", ballot);
      message?.setAttribute("data-answered", "");
    }
  }
}

function updateComments(time, cue, mix, change) {
  if (cue.preparing) {
    return;
  }
  if (change === "minority") {
    for (const comment of commentFeed.querySelectorAll('[data-kind="issue"],[data-kind="boo"]')) {
      comment.remove();
    }
    showComment(
      run.vote.reaction.ids.size + "人「届いた！」",
      cue.index + ":minority",
      time,
      "good"
    );
  } else if (change === "up") {
    for (const comment of commentFeed.querySelectorAll('[data-kind="issue"],[data-kind="boo"]')) {
      comment.remove();
    }
    showComment(TRACK_NAMES[cue.focus] + "来た！", cue.index + ":up", time, "good");
  } else if (change === "boo") {
    for (const comment of commentFeed.querySelectorAll('[data-kind="good"],[data-kind="issue"]')) {
      comment.remove();
    }
    showComment("ブー！　" + mix.concern, cue.index + ":boo:" + run.room.misses, time, "boo");
  } else if (change === "warn" || change === "down") {
    showComment(mix.concern, cue.index + ":" + mix.concern, time, "issue");
  }
}

function updateScore(room, change, time) {
  const beat = Math.floor(time / BEAT_SECONDS + 1e-6);
  const score = run.score;
  if (!milestone.hidden && time >= score.milestoneUntil) {
    milestone.hidden = true;
  }
  if (room.crowd !== score.shown) {
    const magnitude = SCORE_GATES.filter(([threshold]) => room.crowd >= threshold).length;
    fanbox.dataset.magnitude = String(magnitude);
    fanbox.dataset.look =
      magnitude >= 9 ? "final" : magnitude >= 7 ? "epic" : magnitude >= 2 ? "gold" : "base";
    if (magnitude > score.peakMagnitude) {
      announceMilestone(magnitude, time);
    }
    if (change && score.shown != null) {
      score.gain += room.crowd - score.shown;
    }
    score.shown = room.crowd;
    const count =
      room.crowd < 10_000_000n ? room.crowd.toLocaleString("ja-JP") : countPeople(room.crowd);
    const [, number, unit] = count.match(/^([\d.,e+]+)(.*)$/);
    setLabel(fanNumber, number);
    setLabel(fanUnit, unit + "人");
    const inkWidth =
      (number.match(/\d/g)?.length ?? 0) * 0.51 +
      (number.match(/[.,]/g)?.length ?? 0) * 0.24 +
      (number.match(/[e+]/g)?.length ?? 0) * 0.47 +
      (unit.length + 1) * 0.46;
    fans.style.setProperty("--puzzle-score-size", Math.min(20, 72 / inkWidth).toFixed(2) + "cqw");
    fans.title = room.crowd.toLocaleString("ja-JP") + "人";
    if (change) {
      fanbox.dataset.trend = change === "up" || change === "minority" ? "up" : "down";
      if (!reducedMotion.matches) {
        scorePulse?.cancel();
        const scale =
          change === "up" ? 1.08 + run.energy.level * 0.052 : change === "minority" ? 1.045 : 0.95;
        scorePulse = fans.animate(
          [
            {
              transform: "scale(" + scale + "," + (1 + (scale - 1) * 1.42) + ")",
              filter: "brightness(" + (change === "up" ? 1.45 : 1) + ")",
            },
            { transform: "scale(1)", filter: "none" },
          ],
          { duration: 205, easing: "cubic-bezier(.18,.8,.25,1)" }
        );
      }
    }
  }
  setLabel(streakDisplay, "連続 " + (room.streak * TICK_BEATS * BEAT_SECONDS).toFixed(1) + "秒");
  if (beat === score.beat && change !== "minority") {
    return;
  }
  score.beat = beat;
  const gain = score.gain;
  score.gain = 0n;
  gainPulse?.cancel();
  if (gain === 0n) {
    setLabel(gainLabel, "");
    return;
  }
  gainLabel.dataset.trend = gain > 0n ? "up" : "down";
  setLabel(gainLabel, (gain > 0n ? "+" : "−") + countPeople(gain > 0n ? gain : -gain));
  if (!reducedMotion.matches) {
    gainPulse = gainLabel.animate(
      [
        { opacity: 1, transform: "translateY(3px) scale(1.13)" },
        { opacity: 1, transform: "translateY(0) scale(1)" },
      ],
      { duration: 340 }
    );
  }
}

function updatePerformance(time, cue, mix, change, fromInput) {
  const feedback = run.feedback;
  const newCue = feedback.cue !== cue.index;
  const wasLive = !newCue && feedback.live;
  const grade = newCue ? 0 : feedback.grade;
  const live = !cue.preparing && mix.grade > 0;
  feedback.minority = !cue.preparing && mix.minority;
  if (newCue) {
    feedback.cue = cue.index;
    feedback.warning = false;
  }
  if (cue.preparing && fromInput && mix.grade > grade) {
    mixAccent("snap");
  }
  if (live && !wasLive) {
    feedback.part = cue.focus;
    feedback.impact = time;
    if (time - feedback.celebratedAt >= BEAT_SECONDS * 0.79) {
      mixAccent(feedback.warning ? "recover" : "hit");
      feedback.celebratedAt = time;
    }
    if (feedback.warning) {
      run.boo = null;
      feedback.recoveries++;
      for (const comment of commentFeed.querySelectorAll('[data-kind="issue"],[data-kind="boo"]')) {
        comment.remove();
      }
      showComment("戻った！", cue.index + ":recover:" + feedback.recoveries, time, "good");
    }
  }
  feedback.live = live;
  feedback.grade = mix.grade;
  feedback.armed = cue.preparing && (mix.grade > 0 || mix.minority);
  if (live) {
    feedback.warning = false;
  }
  if (change === "warn" || change === "boo" || change === "down") {
    feedback.warning = true;
  }

  feedback.tier = ARENA_GATES.filter((gate) => run.room.crowd >= gate).length;
  if (
    live &&
    cue.index === ACT_COUNT - 1 &&
    run.room.streak >= FINALE_STREAK &&
    run.finale == null
  ) {
    run.finale = time;
    showComment("フロアが全部跳んだ！", "finale", time, "good");
  }
  stage.toggleAttribute("data-finale", run.finale != null);
}

function updateFailure(time, cue, change) {
  if (change !== "boo") {
    return;
  }
  run.boo = { at: time, pattern: cue.index + run.room.misses };
  booAudience();
}

function update(time, fromInput = false) {
  const cue = cueAt(time, run.setlist);
  const mix = listenToVotes(run.curves, positions, time, cue);
  const change = advanceRoom(run.room, time, (tick, index) =>
    listenToVotes(run.curves, positions, tick, run.setlist[index])
  );
  const reacting = crowdReacting(run.room, time, mix.grade, cue.preparing, mix.minority);
  updatePerformance(time, cue, mix, change, fromInput);
  updateEnergy(time, cue, mix, change);
  updateFailure(time, cue, change);
  run.levels = readOutput();
  updateMeters(time);
  setLabel(clock, padTime(SONG_SECONDS - time));
  updateScore(run.room, change, time);
  updateVenueStory(time);
  updateShowProgress(cue);
  const state = mix.overload > 0 ? "over" : mix.load > PA_LIMIT * 0.88 ? "near" : "clear";
  output.dataset.state = state;
  output.style.setProperty("--puzzle-output", String(cap((mix.load / PA_LIMIT) * 0.86, 0, 1)));
  setLabel(outputState, state === "over" ? "飽和" : state === "near" ? "上限近い" : "余裕あり");
  stage.dataset.cue = cue.preparing ? "prep" : "live";
  stage.dataset.hit = cue.preparing
    ? "ready"
    : mix.grade === 2
      ? "strong"
      : mix.grade === 1
        ? "good"
        : run.room.misses > 2
          ? "bad"
          : "ready";
  const seconds = Math.max(0.1, cue.remaining * BEAT_SECONDS).toFixed(1);
  setLabel(cueTime, (cue.preparing ? "準備 " : "見せ場 ") + seconds + "秒");
  const duration = cue.preparing ? PREP_BEATS : CUE_BEATS - PREP_BEATS;
  for (const [index, lamp] of beatLamps.entries()) {
    lamp.toggleAttribute(
      "data-lit",
      index < Math.ceil((cue.remaining / duration) * beatLamps.length)
    );
  }
  for (const [index, panel] of panels.entries()) {
    panel.dataset.focus = String(!cue.preparing && mix.played === index);
    panel.toggleAttribute("data-armed", mix.played === index && run.feedback.armed);
    panel.toggleAttribute("data-warning", !cue.preparing && mix.adjust === index);
  }
  for (const comment of Array.from(commentFeed.children)) {
    if (time >= Number(comment.dataset.expires)) {
      comment.remove();
    }
  }
  updateVotes(time, cue, change);
  const answered = run.vote.reaction?.ids.size;
  const response = answered ? answered + "人に届いた" : "";
  setLabel(
    mixHint,
    cue.preparing ? (run.feedback.armed ? "準備OK" : "") : mix.minority ? response : mix.concern
  );
  mixHint.dataset.state = run.feedback.armed || mix.minority ? "ready" : "warn";
  setLabel(
    listening,
    cue.preparing
      ? "客席の声から音を選ぶ。"
      : mix.minority
        ? response
        : mix.concern || TRACK_NAMES[cue.focus] + "が響いてる！"
  );
  updateComments(time, cue, mix, change);
  updateCrowdChat(time, cue);
  colorAudience(reacting);
  drivePA(mix.overload);
  paintCrowd(time, reacting, mix.played ?? run.feedback.part);
}

function frame() {
  if (!run) {
    return;
  }
  if (screen.dataset.state === "opening") {
    const untilMusic = run.start - sound.currentTime;
    if (untilMusic > 0) {
      const opening = reducedMotion.matches
        ? 0
        : cap(untilMusic / (OPENING_SECONDS - 0.13), 0, 1) ** 2;
      paintCrowd(0, 0, 0, opening);
      raf = requestAnimationFrame(frame);
      return;
    }
    screen.dataset.state = "playing";
    lockDesk(false);
  }
  const time = elapsedTime();
  update(time);
  if (time >= SONG_SECONDS) {
    finish();
    return;
  }
  raf = requestAnimationFrame(frame);
}

function presentResult(people, peak) {
  const [, digits, unit] = countPeople(people, true).match(/^([\d.,e+]+)(.*)$/);
  const scale = digits.includes("e+") ? "cosmic" : (RESULT_LOOKS[unit] ?? "cosmic");
  interlude.dataset.resultLook = scale;
  resultTotal.dataset.density = digits.length > 7 ? "tight" : digits.length > 5 ? "wide" : "normal";
  resultTotal.title = people.toLocaleString("ja-JP") + "人";
  setLabel(resultDigits, digits);
  setLabel(resultUnit, unit + "人");
  const [, line, aftermath] = RESULT_LINES.findLast(([minimum]) => people >= minimum);
  const phrases = line.split("|").map((text) => {
    const phrase = document.createElement("span");
    phrase.textContent = text;
    return phrase;
  });
  resultHeadline.replaceChildren(phrases[0], document.createElement("wbr"), phrases[1]);
  resultAftermath.hidden = !aftermath;
  setLabel(resultAftermath, aftermath ?? "");
  resultPeak.hidden = peak <= people;
  if (!resultPeak.hidden) {
    setLabel(resultPeak, "公演中の最高 " + countPeople(peak, true) + "人");
  }
  const publicUrl = "https://games.escape-safari.com/live-mixer/";
  const shareUrl = globalThis.AkashicCompletion?.createShareIntent(
    [
      "「サビまでに音を合わせろ」で " + countPeople(people, true) + "人の客席を沸かせた！",
      line.replace("|", ""),
      aftermath,
    ].filter(Boolean).join("\n"),
    publicUrl,
    "",
    false
  );
  if (shareUrl) {
    shareResult.href = globalThis.AkashicCompletion.appendVerifiedPostToIntent(shareUrl, publicUrl);
  }
  shareResult.hidden = !shareUrl;
  result.hidden = false;
  interlude.setAttribute("aria-labelledby", "result-title");
  gameTitle.hidden = true;
  audioGuide.hidden = true;
  brief.hidden = true;
}

function hideResult(message) {
  shareResult.hidden = true;
  result.hidden = true;
  resultPeak.hidden = true;
  interlude.setAttribute("aria-labelledby", "game-title");
  gameTitle.hidden = false;
  audioGuide.hidden = false;
  brief.hidden = false;
  setLabel(brief, message);
}

function finish(interrupted = false) {
  cancelAnimationFrame(raf);
  flightSurface.ctx.clearRect(0, 0, flightSurface.width, flightSurface.height);
  releaseDrags();
  lockDesk(true);
  endMusic();
  commentFeed.replaceChildren();
  const { crowd: people, peak } = run.room;
  scorePulse?.cancel();
  gainPulse?.cancel();
  milestonePulse?.cancel();
  milestone.hidden = true;
  run = undefined;
  screen.dataset.state = interrupted ? "ready" : "finished";
  if (interrupted) {
    hideResult("もう一度開演すると、曲の最初から演奏します。");
    requestAnimationFrame(paintReady);
  } else {
    presentResult(people, peak);
    reportShowEvent("clear");
  }
  const newRecord = !interrupted && people > personalBest;
  if (newRecord) {
    personalBest = people;
    try {
      localStorage.setItem(bestKey, String(people));
    } catch {}
  }
  displayBest(newRecord);
  interlude.hidden = false;
  setLabel(playButton, "もう一度");
  setLabel(listening, "客席へ送る音");
  setLabel(outputState, "―");
}

async function play() {
  if (starting || run) {
    return;
  }
  starting = true;
  playButton.disabled = true;
  const playLabel = playButton.textContent;
  if (!recordedStems) {
    setLabel(playButton, "音源を読み込み中…");
  }
  try {
    positions.fill(NEUTRAL);
    positions.forEach((_, index) => displayFader(index));
    const setlist = makeSetlist();
    const curves = showPlan(setlist);
    const opening = reducedMotion.matches ? 0 : OPENING_SECONDS;
    const start = await startMusic(channelGains(), curves, setlist, opening);
    if (document.hidden) {
      endMusic();
      return;
    }
    run = {
      start,
      curves,
      setlist,
      room: makeRoomResponse(),
      levels: [],
      meterTime: 0,
      meterLevels: [0, 0, 0],
      meterMemory: [],
      score: {
        shown: null,
        gain: 0n,
        beat: 0,
        peakMagnitude: 0,
        milestoneUntil: 0,
        storyGate: 0n,
        storyAt: 0,
      },
      boo: null,
      finale: null,
      vote: { index: -1, preparing: true, shown: new Map(), reaction: null },
      energy: {
        at: 0,
        level: 0.14,
        propAt: 0,
        commentAt: 0,
        throws: 0,
        comments: 0,
        storySerial: 0,
        chatChapter: -1,
        chapter: 0,
        chapterAt: 0,
        returnAt: null,
        landingAt: null,
        reply: null,
        sightings: [],
        heardThrows: new Set(),
        flights: [],
      },
      feedback: {
        cue: -1,
        live: false,
        minority: false,
        grade: 0,
        part: 0,
        armed: false,
        warning: false,
        tier: 0,
        impact: null,
        celebratedAt: -Infinity,
        recoveries: 0,
      },
      comments: { spoken: new Set(), lastAt: -Infinity },
    };
    delete fanbox.dataset.trend;
    setLabel(gainLabel, "");
    setLabel(mixHint, "");
    stage.removeAttribute("data-finale");
    delete stage.dataset.story;
    delete stage.dataset.section;
    stage.dataset.venue = "room";
    interlude.hidden = true;
    if (screen.dataset.state === "finished") {
      reportShowEvent("reset");
    }
    reportShowEvent("start");
    screen.dataset.state = "opening";
    raf = requestAnimationFrame(frame);
  } catch {
    endMusic();
    setPlaybackSession(false);
    screen.dataset.state = "ready";
    hideResult("音を開始できませんでした。もう一度押してください。");
    requestAnimationFrame(paintReady);
  } finally {
    starting = false;
    playButton.disabled = false;
    setLabel(playButton, playLabel);
  }
}

function releaseDrags() {
  if (!faderDrag) {
    return;
  }
  const { index, id } = faderDrag;
  faderDrag = null;
  document.documentElement.removeAttribute("data-fader-gesture");
  const fader = faders[index];
  delete fader.dataset.dragging;
  displayFader(index);
  if (fader.hasPointerCapture(id)) {
    fader.releasePointerCapture(id);
  }
}

function seekFader(clientY) {
  const { index, anchorY, anchorRatio, travel } = faderDrag;
  if (travel <= 0) {
    return;
  }
  const ratio = cap(anchorRatio - (clientY - anchorY) / travel, 0, 1);
  setPosition(index, Math.round(ratio * MAX_FADER));
  faders[index].style.setProperty("--puzzle-fader", String(ratio));
}

for (const [index, fader] of faders.entries()) {
  fader.addEventListener("pointerdown", (event) => {
    if (screen.dataset.state !== "playing" || !event.isPrimary || event.button !== 0 || faderDrag) {
      return;
    }
    const knob = knobs[index].getBoundingClientRect();
    const rail = rails[index];
    const grabbed =
      event.clientX >= knob.left &&
      event.clientX <= knob.right &&
      event.clientY >= knob.top &&
      event.clientY <= knob.bottom;
    if (event.pointerType !== "touch") {
      event.preventDefault();
    }
    faderDrag = {
      index,
      id: event.pointerId,
      type: event.pointerType,
      anchorY: grabbed ? event.clientY : rail.getBoundingClientRect().top + rail.clientTop,
      anchorRatio: grabbed ? positions[index] / MAX_FADER : 1,
      travel: rail.clientHeight,
    };
    fader.dataset.dragging = "";
    if (event.pointerType === "touch") {
      document.documentElement.setAttribute("data-fader-gesture", "");
    }
    fader.focus({ preventScroll: true });
    fader.setPointerCapture(event.pointerId);
    if (!grabbed) {
      seekFader(event.clientY);
    }
  });
  fader.addEventListener("pointermove", (event) => {
    if (faderDrag?.id !== event.pointerId) {
      return;
    }
    if (event.pointerType === "mouse" && event.buttons === 0) {
      releaseDrags();
      return;
    }
    seekFader(event.clientY);
  });
  fader.addEventListener("pointerup", (event) => {
    if (faderDrag?.id !== event.pointerId) {
      return;
    }
    seekFader(event.clientY);
    releaseDrags();
  });
  for (const type of ["pointercancel", "lostpointercapture"]) {
    fader.addEventListener(type, (event) => {
      if (faderDrag?.id === event.pointerId) {
        releaseDrags();
      }
    });
  }
  fader.addEventListener("keydown", (event) => {
    if (screen.dataset.state !== "playing") {
      return;
    }
    const up = Math.min(MAX_FADER, positions[index] + 1),
      down = Math.max(0, positions[index] - 1);
    const value = {
      ArrowUp: up,
      ArrowRight: up,
      ArrowDown: down,
      ArrowLeft: down,
      Home: 0,
      End: MAX_FADER,
    }[event.key];
    if (value === undefined) {
      return;
    }
    event.preventDefault();
    releaseDrags();
    setPosition(index, value);
  });
}
document.querySelector(".channels").addEventListener("contextmenu", (event) => {
  if (event.pointerType === "touch" || faderDrag?.type === "touch") {
    event.preventDefault();
  }
});
const mixer = document.querySelector(".mixer");
mixer.addEventListener(
  "touchmove",
  (event) => {
    if (faderDrag?.type !== "touch") {
      return;
    }
    if (event.touches.length !== 1) {
      releaseDrags();
      return;
    }
    if (event.cancelable) {
      event.preventDefault();
    }
  },
  { capture: true, passive: false }
);
mixer.addEventListener("touchcancel", () => {
  if (faderDrag?.type === "touch") {
    releaseDrags();
  }
});
window.addEventListener(
  "touchstart",
  (event) => {
    if (faderDrag?.type === "touch" && event.touches.length > 1) {
      releaseDrags();
    }
  },
  { capture: true, passive: true }
);
window.addEventListener(
  "pointerdown",
  (event) => {
    if (faderDrag && faderDrag.id !== event.pointerId) {
      releaseDrags();
    }
  },
  true
);
for (const event of ["blur", "resize", "pagehide"]) {
  window.addEventListener(event, releaseDrags);
}
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    releaseDrags();
  }
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden && run) {
    finish(true);
  }
});
muteButton.setAttribute("aria-pressed", String(soundEnabled));
muteButton.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  muteButton.setAttribute("aria-pressed", String(soundEnabled));
  if (audioRun || starting) {
    setPlaybackSession(soundEnabled);
  }
  if (soundOutput) {
    soundOutput.gain.setValueAtTime(soundEnabled ? MASTER_VOLUME : 0, sound.currentTime);
  }
  try {
    localStorage.setItem(soundKey, soundEnabled ? "on" : "off");
  } catch {
    // The current setting remains usable without storage.
  }
});
playButton.addEventListener("click", play);
for (const art of [STAGE_PHOTO, ASSETS]) {
  art.addEventListener("load", paintReady);
}
reducedMotion.addEventListener("change", () => requestAnimationFrame(paintReady));
requestAnimationFrame(paintReady);
displayBest();

const stageHud = document.querySelector(".stagetop");
new ResizeObserver(() => {
  stage.style.setProperty("--puzzle-hud-bottom", stageHud.offsetTop + stageHud.offsetHeight + 3 + "px");
}).observe(stageHud);
