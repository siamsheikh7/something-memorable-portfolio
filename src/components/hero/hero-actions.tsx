"use client";

import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Magnetic } from "@/components/ui/magnetic";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { SITE } from "@/lib/site";

export function HeroActions() {
  const { scrollToHash } = useSmoothScroll();

  return (
    <div className="hero-fade mt-10 flex flex-wrap items-center gap-4">
      <Magnetic>
        <button
          onClick={() => scrollToHash("#work")}
          data-cursor
          className="group inline-flex items-center gap-2 rounded-full bg-electric px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-violet"
        >
          Explore My Work
          <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
        </button>
      </Magnetic>
      <Magnetic>
        <button
          onClick={() => scrollToHash("#contact")}
          data-cursor
          className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-7 py-3.5 text-sm font-semibold text-zinc-100 transition-colors duration-300 hover:border-electric hover:text-white"
        >
          Let&apos;s Collaborate
          <ArrowUpRight className="size-4" />
        </button>
      </Magnetic>
      <div className="ml-1 flex items-center gap-2">
        <a
          href={SITE.github.url}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub profile"
          data-cursor
          className="flex size-11 items-center justify-center rounded-full border border-zinc-800 text-zinc-300 transition-colors duration-300 hover:border-electric hover:text-white"
        >
          <SiGithub className="size-4.5" />
        </a>
        {SITE.email ? (
          <a
            href={`mailto:${SITE.email}`}
            aria-label="Send an email"
            data-cursor
            className="flex size-11 items-center justify-center rounded-full border border-zinc-800 text-zinc-300 transition-colors duration-300 hover:border-electric hover:text-white"
          >
            <Mail className="size-4.5" />
          </a>
        ) : null}
      </div>
    </div>
  );
}
