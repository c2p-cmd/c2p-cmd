import { useSyncExternalStore } from "react";

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Follows the system "reduce motion" setting, including live changes. */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, () => matchMedia(REDUCED).matches);
}

/** Low memory or few cores: animate nothing rather than animate badly. */
export function isWeakDevice() {
  // deviceMemory is Chromium-only; where it is missing we only know the cores.
  const memory = (navigator as Navigator & { deviceMemory?: number })
    .deviceMemory;
  const cores = navigator.hardwareConcurrency;
  return (
    (memory !== undefined && memory <= 2) || (cores !== undefined && cores <= 2)
  );
}

export function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}
