"use client";

import { useEffect } from "react";
import { useUI, type SceneName } from "@/lib/state/ui";

/** Sets the active scene on pages without tracked sections (case studies). */
export function SceneInit({ scene }: { scene: SceneName }) {
  useEffect(() => {
    useUI.getState().setScene(scene);
  }, [scene]);
  return null;
}
