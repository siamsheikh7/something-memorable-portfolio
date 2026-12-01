"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = (onStoreChange: () => void) => () => {};

/** False during SSR/hydration, true afterwards — gates browser-only UI. */
export function useMounted() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}
