"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { heroScroll } from "@/lib/state/scroll";
import { useMounted } from "@/hooks/use-mounted";
import { useWebGLAvailable } from "@/hooks/use-webgl";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { HeroPortrait } from "./hero-portrait";
import { HeroActions } from "./hero-actions";
import { ScrollCue } from "./scroll-cue";
import { SceneFallback } from "@/components/3d/scene-fallback";
import { SITE } from "@/lib/site";

// WebGL never touches the server — the docs require ssr:false inside a
// client component, which this one is.
const HeroScene = dynamic(
  () => import("@/components/3d/hero-scene").then((m) => m.HeroScene),
  { ssr: false }
);

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const mounted = useMounted();
  const webgl = useWebGLAvailable();
  const reducedMotion = usePrefersReducedMotion();
  const show3D = mounted && webgl === true && !reducedMotion;

  useGSAP(
    () => {
      // 1) atmosphere  2) sculpture layer  3) portrait mask
      // 4) staggered name  5) copy & CTAs
      const tl = gsap.timeline({ defaults: { ease: "out-expo" } });
      tl.from(".hero-glow", { opacity: 0, duration: 1.6, stagger: 0.18 })
        .from(".hero-canvas", { opacity: 0, scale: 1.05, duration: 1.8 }, 0.1)
        .from(
          ".hero-portrait",
          { clipPath: "inset(14% 12% 86% 12%)", opacity: 0, duration: 1.4 },
          0.4
        )
        .from(
          ".hero-portrait img, .hero-portrait-fallback",
          { scale: 1.25, duration: 1.8 },
          0.4
        )
        .from(
          ".hero-line-inner",
          { yPercent: 112, duration: 1.2, stagger: 0.09 },
          0.6
        )
        .from(
          ".hero-fade",
          { y: 26, opacity: 0, duration: 1, stagger: 0.08 },
          0.95
        );

      // Scroll-linked: parallax the portrait, fade the copy, feed the 3D scene
      const scrub = {
        trigger: root.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      } as const;
      gsap.to(".hero-portrait-inner", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: { ...scrub },
      });
      gsap.to(".hero-copy", {
        yPercent: -16,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: { ...scrub },
      });
      ScrollTrigger.create({
        ...scrub,
        onUpdate: (self) => {
          heroScroll.current = self.progress;
        },
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="relative flex min-h-svh flex-col overflow-hidden bg-void"
      aria-label="Introduction"
    >
      {/* atmospheric lighting */}
      <div
        aria-hidden="true"
        className="hero-glow absolute -left-40 top-1/4 size-[70vmin] rounded-full bg-violet/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="hero-glow absolute -right-32 bottom-0 size-[60vmin] rounded-full bg-electric/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="hero-glow absolute left-1/2 top-0 h-px w-[80vw] -translate-x-1/2 bg-linear-to-r from-transparent via-electric/60 to-transparent"
      />

      {/* 3D liquid sculpture (or its graceful fallback) */}
      <div className="hero-canvas absolute inset-0">
        {show3D ? <HeroScene /> : <SceneFallback />}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pb-24 pt-28 lg:px-10 lg:pb-20">
        <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="order-2 mx-auto w-full max-w-sm lg:order-1 lg:mx-0 lg:max-w-none lg:justify-self-end">
            <HeroPortrait className="lg:ml-auto" />
          </div>

          <div className="hero-copy order-1 lg:order-2">
            <p className="hero-fade kicker mb-6 flex items-center gap-3 text-fog">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              {SITE.availability.label}
            </p>
            <h1 className="font-display text-[clamp(3.4rem,10vw,8.5rem)] font-black uppercase leading-[0.92] tracking-tight text-zinc-50">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block">Siam</span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span className="hero-line-inner block">
                  Sheikh<span className="text-electric">.</span>
                </span>
              </span>
            </h1>
            <p className="hero-fade mt-6 font-serif text-2xl italic text-zinc-300 lg:text-3xl">
              {SITE.role}
            </p>
            <p className="hero-fade mt-4 max-w-xl text-base leading-relaxed text-fog lg:text-lg">
              {SITE.tagline}
            </p>
            <HeroActions />
          </div>
        </div>
      </div>

      <ScrollCue />
    </section>
  );
}
