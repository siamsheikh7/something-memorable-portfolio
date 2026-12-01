"use client";

import { useEffect } from "react";
import { trackPointer } from "@/lib/state/pointer";

/** Writes normalized pointer targets shared by the canvas and 3D scene. */
export function PointerTracker() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => trackPointer(e.clientX, e.clientY);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}
