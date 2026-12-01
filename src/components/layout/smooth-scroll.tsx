"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import {
  createContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { gsap, ScrollTrigger } from "@/lib/animations/gsap";

export const SmoothScrollContext = createContext<Lenis | null>(null);

const PENDING_KEY = "pending-scroll";
const NAV_OFFSET = -84;

/**
 * One Lenis instance for the whole app, driven by GSAP's ticker (the
 * recipe from the lenis docs) so ScrollTrigger and smooth scrolling
 * share a single frame loop.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const timeoutRef = useRef<number>(0);

  useEffect(() => {
    const instance = new Lenis({
      lerp: 0.11,
      anchors: true,
      autoRaf: false,
    });

    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // Handing the instance to consumers via context is a one-shot external
    // system initialization — exactly what this state exists for.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLenis(instance);

    // Anchor navigations from other pages: scroll once the page has settled
    let pending: string | null = null;
    try {
      pending = sessionStorage.getItem(PENDING_KEY);
      sessionStorage.removeItem(PENDING_KEY);
    } catch {
      // storage unavailable
    }
    if (pending) {
      timeoutRef.current = window.setTimeout(() => {
        instance.scrollTo(pending as string, { offset: NAV_OFFSET });
      }, 400);
    }

    return () => {
      window.clearTimeout(timeoutRef.current);
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <SmoothScrollContext.Provider value={lenis}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
