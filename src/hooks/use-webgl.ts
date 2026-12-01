"use client";

import { useSyncExternalStore } from "react";

let cached: boolean | null = null;

function checkWebGL(): boolean {
  if (cached === null) {
    try {
      const canvas = document.createElement("canvas");
      cached = Boolean(
        canvas.getContext("webgl2") ?? canvas.getContext("webgl")
      );
    } catch {
      cached = false;
    }
  }
  return cached;
}

const noopSubscribe = (onStoreChange: () => void) => () => {};

/**
 * WebGL support. false during SSR/hydration, the real value after —
 * callers render their fallback first, then upgrade.
 */
export function useWebGLAvailable() {
  return useSyncExternalStore(
    noopSubscribe,
    checkWebGL,
    () => false
  );
}
