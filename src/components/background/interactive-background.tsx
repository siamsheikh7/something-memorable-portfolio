"use client";

import { useEffect, useRef } from "react";
import { useUI, type SceneName } from "@/lib/state/ui";
import { pointer } from "@/lib/state/pointer";

type RGB = readonly [number, number, number];

interface SceneTheme {
  base: RGB;
  /** Three drifting light fields: rgb + opacity */
  fields: readonly (readonly [number, number, number, number])[];
  dark: boolean;
}

/**
 * Each page zone owns its atmosphere: violet/electric for the hero,
 * tungsten spotlights for skills, warm paper tones for the editorial
 * sections, steel for GitHub, deep violet for contact. Colors lerp in
 * time (not space) so scrolling feels like one continuous atmosphere.
 */
const SCENES: Record<SceneName, SceneTheme> = {
  hero: {
    base: [5, 6, 11],
    fields: [
      [124, 92, 255, 0.4],
      [47, 107, 255, 0.38],
      [53, 208, 255, 0.2],
    ],
    dark: true,
  },
  skills: {
    base: [11, 12, 16],
    fields: [
      [240, 217, 168, 0.15],
      [77, 125, 255, 0.13],
      [124, 92, 255, 0.08],
    ],
    dark: true,
  },
  work: {
    base: [236, 233, 226],
    fields: [
      [124, 92, 255, 0.09],
      [216, 178, 110, 0.14],
      [77, 125, 255, 0.09],
    ],
    dark: false,
  },
  about: {
    base: [228, 224, 215],
    fields: [
      [216, 178, 110, 0.16],
      [150, 160, 180, 0.12],
      [124, 92, 255, 0.07],
    ],
    dark: false,
  },
  experience: {
    base: [14, 15, 19],
    fields: [
      [77, 125, 255, 0.2],
      [124, 92, 255, 0.15],
      [240, 217, 168, 0.05],
    ],
    dark: true,
  },
  github: {
    base: [20, 23, 29],
    fields: [
      [127, 160, 208, 0.18],
      [124, 92, 255, 0.12],
      [201, 207, 219, 0.08],
    ],
    dark: true,
  },
  contact: {
    base: [7, 6, 13],
    fields: [
      [124, 92, 255, 0.38],
      [77, 125, 255, 0.28],
      [53, 208, 255, 0.13],
    ],
    dark: true,
  },
};

const FIELD_COUNT = 3;
const PARTICLE_COUNT = 42;

function clone(theme: SceneTheme) {
  return {
    base: [...theme.base] as number[],
    fields: theme.fields.map((f) => [...f] as number[]),
    dark: theme.dark,
  };
}

export function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scene = useUI((s) => s.scene);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let running = true;
    let t = Math.random() * 1000;
    let last = performance.now();
    let px = 0;
    let py = 0;

    const current = clone(SCENES[scene]);
    const target = () => SCENES[scene];

    // Deterministic particle seeds so layout is stable between frames
    const seeds = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      x: ((i * 137.508) % 100) / 100,
      y: ((i * 61.803) % 100) / 100,
      depth: 0.35 + ((i * 29) % 65) / 100,
      speed: 0.008 + ((i * 17) % 20) / 1600,
    }));

    const lerpRGB = (a: number[], b: readonly number[], k: number) => {
      for (let i = 0; i < 3; i++) a[i] += (b[i] - a[i]) * k;
    };

    const draw = (dt: number) => {
      const theme = target();
      const k = 1 - Math.exp(-2.4 * (dt || 0.016));
      lerpRGB(current.base, theme.base, k);
      for (let i = 0; i < FIELD_COUNT; i++) {
        lerpRGB(current.fields[i], theme.fields[i], k);
        current.fields[i][3] += (theme.fields[i][3] - current.fields[i][3]) * k;
      }
      current.dark = theme.dark;

      px += (pointer.x - px) * (1 - Math.exp(-3 * (dt || 0.016)));
      py += (pointer.y - py) * (1 - Math.exp(-3 * (dt || 0.016)));

      // base wash
      const [r, g, b] = current.base;
      ctx.fillStyle = `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
      ctx.fillRect(0, 0, w, h);

      if (!reduced) t += dt;

      // drifting light fields with pointer parallax
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < FIELD_COUNT; i++) {
        const [fr, fg, fb, alpha] = current.fields[i];
        const driftX = reduced ? 0 : Math.sin(t * (0.11 + i * 0.05) + i * 2.1);
        const driftY = reduced ? 0 : Math.cos(t * (0.09 + i * 0.04) + i * 1.7);
        const parX = reduced ? 0 : px * (10 + i * 6);
        const parY = reduced ? 0 : py * (8 + i * 5);
        const cx = w * (0.5 + 0.32 * driftX) + parX;
        const cy = h * (0.48 + 0.3 * driftY) - parY;
        const radius =
          Math.min(w, h) * (0.62 + (reduced ? 0 : 0.06 * Math.sin(t * 0.3 + i)));

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(
          0,
          `rgba(${Math.round(fr)}, ${Math.round(fg)}, ${Math.round(fb)}, ${alpha})`
        );
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // slow drifting particles
      const dotColor = current.dark ? "255,255,255" : "19,19,24";
      for (const p of seeds) {
        const y = reduced ? p.y : (p.y - t * p.speed) % 1;
        const yy = ((y % 1) + 1) % 1;
        const x = p.x + (reduced ? 0 : px * 0.02 * p.depth);
        const size = 1 + p.depth * 1.6;
        ctx.fillStyle = `rgba(${dotColor}, ${0.05 + p.depth * 0.16})`;
        ctx.beginPath();
        ctx.arc(x * w, yy * h, size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(0);
    };

    const loop = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(dt);
      raf = requestAnimationFrame(loop);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!reduced) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    if (!reduced) raf = requestAnimationFrame(loop);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
    // scene is read through the closure — restart on unmount only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 h-full w-full"
    />
  );
}
