"use client";

import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | null = null;

function subscribe(listener: () => void) {
  listeners.add(listener);
  timer ??= setInterval(() => listeners.forEach((l) => l()), 15_000);
  return () => {
    listeners.delete(listener);
    if (!listeners.size && timer) {
      clearInterval(timer);
      timer = null;
    }
  };
}

/** Current time rounded to the minute, so the snapshot stays stable. */
const getSnapshot = () => Math.floor(Date.now() / 60_000) * 60_000;

/**
 * The current minute as a timestamp, or null during server rendering.
 * Lets clock-dependent UI (today, the now line) render without hydration
 * mismatches.
 */
export function useNow(): number | null {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}
