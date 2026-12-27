import { createElement, useEffect, useRef, useState, useSyncExternalStore } from "react";
import clipTimes from "./clipTimes.js";

const preference = typeof window !== "undefined" && window.matchMedia
  ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
function subscribe(listener) {
  preference?.addEventListener?.("change", listener);
  return () => preference?.removeEventListener?.("change", listener);
}
const reduced = () => Boolean(preference?.matches);
const server = () => true;

// Change playKey only for a new event. Use a stable clip name without .webp.
export default function ViceMotion({ clip, playKey = 0, base = "/motion", ...props }) {
  const still = useSyncExternalStore(subscribe, reduced, server);
  if (!clip) return null;
  const src = base.replace(/\/$/, "") + "/" + clip + ".webp";
  return createElement(Playback, {
    ...props, key: JSON.stringify([src, playKey, still]), src, still,
    duration: clipTimes[clip] || 0
  });
}

function Playback({ src, still, duration, overlay = false, fallback = "", alt = "",
                    style, onDone, className, width, height }) {
  const [url, setUrl] = useState(duration ? "" : src);
  const [failed, setFailed] = useState(false);
  const [started, setStarted] = useState(false);
  const done = useRef(onDone);
  useEffect(() => { done.current = onDone; }, [onDone]);

  // A new object URL replays a one-off WebP even if its bytes are cached.
  useEffect(() => {
    if (still || !duration) return;
    const controller = new AbortController();
    let objectURL;
    fetch(src, { signal: controller.signal, cache: "force-cache" })
      .then(response => {
        if (!response.ok) throw new Error("Missing motion file");
        return response.blob();
      })
      .then(blob => {
        if (controller.signal.aborted) return;
        objectURL = URL.createObjectURL(blob);
        setUrl(objectURL);
      })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => {
      controller.abort();
      if (objectURL) URL.revokeObjectURL(objectURL);
    };
  }, [src, duration, still]);

  // The timer is for visual cleanup only. Never award points in onDone.
  useEffect(() => {
    if (!duration || (!started && !still && !failed)) return;
    const timer = setTimeout(() => done.current?.(), still || failed ? 0 : duration);
    return () => clearTimeout(timer);
  }, [duration, started, still, failed]);

  const animated = Boolean(!still && !failed && url);
  const image = animated ? url : fallback;
  if (!image) return null;
  const position = overlay
    ? { position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }
    : {};
  return createElement("img", {
    src: image, className, alt: overlay ? "" : alt, width, height, draggable: false,
    style: { display: "block", objectFit: "contain", ...position, ...style },
    onLoad: animated && duration ? () => setStarted(true) : undefined,
    onError: animated ? () => setFailed(true) : undefined
  });
}
