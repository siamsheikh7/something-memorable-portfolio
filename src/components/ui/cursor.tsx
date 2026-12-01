"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";

/**
 * Custom cursor: a dot that tracks 1:1 and a lagging ring. Elements
 * opt into contextual states with data-cursor (expand) and
 * data-cursor-label (text inside the ring). Fine pointers only;
 * reduced-motion users keep the native cursor.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const html = document.documentElement;
    html.dataset.cursor = "on";

    let px = window.innerWidth / 2;
    let py = window.innerHeight / 2;
    let rx = px;
    let ry = py;
    let raf = 0;

    const loop = () => {
      rx += (px - rx) * 0.16;
      ry += (py - ry) * 0.16;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      setVisible(true);
    };
    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest?.("[data-cursor]") as HTMLElement | null;
      setActive(Boolean(el));
      setLabel(el?.dataset.cursorLabel ?? "");
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      delete html.dataset.cursor;
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden [@media(pointer:fine)]:block"
    >
      <div
        ref={ringRef}
        className={cn(
          "fixed left-0 top-0 flex items-center justify-center rounded-full border mix-blend-difference transition-[width,height,background-color,border-color,opacity] duration-300 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)]",
          label
            ? "h-20 w-20 border-transparent bg-white text-ink"
            : active
              ? "h-12 w-12 border-white/70"
              : "h-8 w-8 border-white/50",
          visible ? "opacity-100" : "opacity-0"
        )}
      >
        {label ? (
          <span className="px-2 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
            {label}
          </span>
        ) : null}
      </div>
      <div
        ref={dotRef}
        className={cn(
          "fixed left-0 top-0 size-1.5 rounded-full bg-white transition-opacity duration-200",
          label || !visible ? "opacity-0" : "opacity-100"
        )}
      />
    </div>
  );
}
