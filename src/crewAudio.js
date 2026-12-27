// Optional Web Audio adapter. Call unlock() from an existing click or tap.
// Quiet by default. The host app owns its preferences and all game state.
import { soundMap } from "./soundMap.js";

export function createCrewAudio({ base = "/sfx", volume = 0.7, voices = false } = {}) {
  let ctx, main, enabled = false, retired = false;
  const decoded = new Map(), active = new Map(), pending = new Map(), recent = new Map();
  const clamp = x => Number.isFinite(x) ? Math.max(0, Math.min(1, x)) : 0;
  const owns = k => Object.prototype.hasOwnProperty.call(soundMap, k);
  const endpoint = key => base.replace(/\/$/, "") + "/" + key + ".mp3";
  const visible = () => typeof document === "undefined" || !document.hidden;

  async function unlock() {
    try {
      if (retired || !visible() || !enabled) return false;
      if (!ctx) {
        const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
        if (!Audio) return false;
        ctx = new Audio();
        main = ctx.createGain();
        main.gain.value = clamp(volume);
        main.connect(ctx.destination);
      }
      if (ctx.state === "suspended" || ctx.state === "interrupted") await ctx.resume();
      return enabled && ctx.state === "running" && !retired;
    } catch { return false; }
  }

  function stop(channel) {
    pending.delete(channel);
    const node = active.get(channel);
    active.delete(channel);
    if (!node) return;
    try {
      const t = ctx.currentTime;
      node.gain.gain.cancelScheduledValues(t);
      node.gain.gain.setTargetAtTime(0, t, 0.004);
      node.player.stop(t + 0.021);
    } catch { /* Already stopped. */ }
  }
  function stopAll() {
    pending.clear();
    for (const channel of active.keys()) stop(channel);
    recent.clear();
  }
  function setEnabled(on) {
    enabled = Boolean(on) && !retired;
    if (!enabled) {
      if (main) main.gain.value = 0;
      stopAll();
      return Promise.resolve(false);
    }
    if (main) main.gain.value = clamp(volume);
    return unlock();
  }
  function setVoices(on) {
    voices = Boolean(on);
    if (!voices) stop("voice");
  }
  function setVolume(value) {
    volume = clamp(value);
    if (main && enabled) main.gain.value = volume;
  }
  function load(key) {
    if (!decoded.has(key)) {
      const ready = fetch(endpoint(key)).then(r => {
        if (!r.ok) throw Error("Missing clip");
        return r.arrayBuffer();
      }).then(bytes => ctx.decodeAudioData(bytes)).catch(() => {
        decoded.delete(key);
        return null;
      });
      decoded.set(key, ready);
    }
    return decoded.get(key);
  }
  async function warm(keys) {
    if (!await unlock()) return false;
    const ids = [...new Set(keys)].filter(k => owns(k) && (voices || !k.startsWith("fixer/")));
    return (await Promise.all(ids.map(load))).every(Boolean);
  }
  async function play(key, { level = 1, delay = 0 } = {}) {
    if (!enabled || retired || !owns(key) || !visible()) return false;
    const [channel, ms] = soundMap[key];
    if (channel === "voice" && !voices) return false;
    const now = performance.now();
    if (now - (recent.get(key) ?? -Infinity) < ms) return false;
    recent.set(key, now);
    const ticket = {};
    pending.set(channel, ticket);
    try {
      if (!await unlock()) return false;
      const buffer = await load(key);
      if (!buffer || pending.get(channel) !== ticket || !enabled || retired || !visible()) return false;
      if (performance.now() - now > 900) return false; // Avoid a late hit after slow loading.
      stop(channel);
      const player = ctx.createBufferSource(), gain = ctx.createGain();
      player.buffer = buffer;
      gain.gain.value = clamp(level);
      player.connect(gain);
      gain.connect(main);
      player.onended = () => {
        if (active.get(channel)?.player === player) active.delete(channel);
        player.disconnect();
        gain.disconnect();
      };
      player.start(ctx.currentTime + Math.max(0, delay - (performance.now()-now))/1000);
      active.set(channel, { player, gain });
      return true;
    } catch { return false; }
    finally { if (pending.get(channel) === ticket) pending.delete(channel); }
  }
  const hidden = () => { if (!visible()) stopAll(); };
  if (typeof document !== "undefined") document.addEventListener("visibilitychange", hidden);
  function dispose() {
    retired = true;
    setEnabled(false);
    decoded.clear();
    if (typeof document !== "undefined") document.removeEventListener("visibilitychange", hidden);
    if (ctx) ctx.close().catch(() => {});
  }
  return { unlock, setEnabled, setVolume, setVoices, warm, play, stop, stopAll, dispose };
}
