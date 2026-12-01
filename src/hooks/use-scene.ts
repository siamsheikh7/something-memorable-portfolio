"use client";

import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { useUI, type SceneName } from "@/lib/state/ui";

/**
 * Attach the returned ref to a section root. While the section crosses
 * the viewport's middle band it becomes the active scene, which drives
 * the background atmosphere and the nav tone. (Writes go to the zustand
 * store, not React state — no cascading renders.)
 */
export function useSceneRef<T extends HTMLElement>(scene: SceneName) {
  const { ref, inView } = useInView<T>({
    rootMargin: "-45% 0px -45% 0px",
    threshold: 0,
  });

  useEffect(() => {
    if (inView) useUI.getState().setScene(scene);
  }, [inView, scene]);

  return ref;
}
