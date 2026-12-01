"use client";

import Image from "next/image";
import { useState } from "react";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils/cn";

/**
 * The portrait slot. Renders the real photograph from
 * /public/images/portrait.jpg when present; if the file is missing it
 * falls back to a typographic monogram card — the owner's face is
 * never replaced with a generated one.
 */
export function HeroPortrait({ className }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn("hero-portrait relative", className)}>
      <div className="hero-portrait-inner relative aspect-4/5 w-full overflow-hidden rounded-2xl border border-white/10 bg-linear-to-br from-violet/30 via-void to-electric/25 shadow-[0_40px_120px_-30px_rgba(124,92,255,0.45)]">
        {!failed ? (
          <Image
            src={SITE.portrait.src}
            alt={SITE.portrait.alt}
            fill
            priority
            sizes="(max-width: 1024px) 80vw, 420px"
            className="object-cover"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="hero-portrait-fallback flex h-full w-full flex-col items-center justify-center gap-4 bg-linear-to-br from-violet/40 via-void to-electric/30">
            <span className="font-serif text-8xl italic text-zinc-100/90">
              {SITE.initials}
            </span>
            <span className="kicker text-fog">Add /public/images/portrait.jpg</span>
          </div>
        )}
        {/* atmospheric duotone — blends the photo into the scene without hiding it */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-violet/35 via-transparent to-electric/20 mix-blend-overlay"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-void/70 to-transparent"
        />
      </div>
      {/* technical corner ticks */}
      <span
        aria-hidden="true"
        className="absolute -left-3 -top-3 h-6 w-6 border-l border-t border-electric/70"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-3 -right-3 h-6 w-6 border-b border-r border-electric/70"
      />
    </div>
  );
}
