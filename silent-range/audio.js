import { wallBeats } from "./rules.js";

// Current release uses original synthesized sounds; no samples are shipped.
// Only create the Web Audio graph after a player turns sound on.
export function effects() {
  let enabled = false,
    context,
    bus;
  const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
  function enable(value) {
    if (!AC) {
      return false;
    }
    try {
      context ??= new AC();
      if (!bus) {
        bus = context.createGain();
        bus.connect(context.destination);
      }
      if (context.state !== "running") {
        context.resume().catch(() => {});
      }
      enabled = value;
      bus.gain.value = value ? 0.63 : 0;
      return enabled;
    } catch {
      return false;
    }
  }
  function toBus(node, pan) {
    if (context.createStereoPanner) {
      const dir = context.createStereoPanner();
      dir.pan.value = pan;
      node.connect(dir).connect(bus);
    } else {
      node.connect(bus);
    }
  }
  function tone(
    f,
    amp,
    len,
    wait = 0,
    pan = 0,
    slide = 1,
    type = "sine",
    base = context?.currentTime
  ) {
    if (!enabled || !context) {
      return;
    }
    const when = base + wait;
    const osc = context.createOscillator(),
      env = context.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f, when);
    osc.frequency.exponentialRampToValueAtTime(f * slide, when + len);
    env.gain.setValueAtTime(0, when);
    env.gain.linearRampToValueAtTime(amp, when + 0.003);
    env.gain.exponentialRampToValueAtTime(0.00001, when + len);
    osc.connect(env);
    toBus(env, pan);
    osc.start(when);
    osc.stop(when + len + 0.02);
  }
  function bell(pan = 0, strength = 1) {
    if (!enabled || !context) {
      return;
    }
    const at = context.currentTime;
    // Close ringing modes. Cascades attenuate later notes and space onsets; the short envelopes limit overlap.
    for (const [pitch, level, tail] of [
      [2078, 0.68, 0.49],
      [2134, 0.29, 0.255],
      [3440, 0.22, 0.159],
      [5120, 0.16, 0.079],
      [6840, 0.09, 0.046],
    ]) {
      tone(pitch, level * (strength === 1 ? 1.27 : strength), tail, 0, pan, 1, "sine", at);
    }
  }
  function kick(at, level, pan, tune) {
    const body = context.createOscillator(),
      env = context.createGain();
    body.type = "sine";
    body.frequency.setValueAtTime(188 * tune, at);
    body.frequency.exponentialRampToValueAtTime(66 * tune, at + 0.025);
    body.frequency.exponentialRampToValueAtTime(52 * tune, at + 0.134);
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(0.68 * level, at + 0.0016);
    env.gain.exponentialRampToValueAtTime(0.26 * level, at + 0.039);
    env.gain.exponentialRampToValueAtTime(0.00001, at + 0.134);
    body.connect(env);
    toBus(env, pan);
    body.start(at);
    body.stop(at + 0.139);
    // The short midrange tap gives the kick a clear edge on small speakers.
    tone(640 * tune, 0.24 * level, 0.051, 0, pan, 0.35, "triangle", at);
    tone(1580 * tune, 0.16 * level, 0.028, 0, pan, 0.42, "triangle", at);
  }
  function knock(rooms) {
    if (!enabled || !context) {
      return;
    }
    const start = context.currentTime;
    for (const room of rooms) {
      const pan = ((room % 3) - 1) * 0.91,
        row = Math.floor(room / 3);
      const level = room === 5 ? 1 : [1, 3, 7].includes(room) ? 0.88 : 0.49;
      const tune = [1.08, 1, 0.93][row];
      for (const [beat, ms] of wallBeats(room).entries()) {
        kick(
          start + ms * 0.001,
          level * (beat === 0 ? 1 : 0.76),
          pan,
          tune * (beat === 0 ? 1 : 0.97)
        );
      }
    }
  }
  return {
    enable,
    knock,
    bell,
    stop: () => {
      if (!bus) {
        return;
      }
      bus.disconnect();
      bus = context.createGain();
      bus.gain.value = enabled ? 0.63 : 0;
      bus.connect(context.destination);
    },
    preview: () => tone(610, 0.08, 0.07, 0, 0, 0.6, "triangle"),
    open: () => {
      tone(750, 0.12, 0.047, 0, 0, 0.45, "triangle");
      tone(176, 0.17, 0.102, 0.015, 0, 0.64);
    },
  };
}
