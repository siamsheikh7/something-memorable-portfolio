"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Magnetic } from "@/components/ui/magnetic";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { SITE } from "@/lib/site";

const FOOTER_LINKS = [
  { label: "Work", hash: "#work" },
  { label: "Skills", hash: "#skills" },
  { label: "About", hash: "#about" },
  { label: "Experience", hash: "#experience" },
  { label: "Contact", hash: "#contact" },
];

export function SiteFooter() {
  const { scrollToHash, scrollToTop } = useSmoothScroll();
  const [year, setYear] = useState("");

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  return (
    <footer className="relative border-t border-white/5 bg-abyss text-zinc-100">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <p className="font-serif text-4xl italic text-zinc-200 lg:text-5xl">
            Thanks for scrolling.
          </p>
          <Magnetic>
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              data-cursor
              className="flex size-14 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-colors hover:border-electric hover:text-white"
            >
              <ArrowUp className="size-5" />
            </button>
          </Magnetic>
        </div>

        <div className="mt-14 grid gap-10 border-t border-white/5 pt-10 sm:grid-cols-3">
          <div>
            <p className="kicker mb-4 text-zinc-500">Sitemap</p>
            <ul className="space-y-2">
              {FOOTER_LINKS.map((l) => (
                <li key={l.hash}>
                  <Link
                    href={`/${l.hash}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToHash(l.hash);
                    }}
                    className="link-line text-sm text-zinc-400 hover:text-zinc-100"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="kicker mb-4 text-zinc-500">Elsewhere</p>
            <a
              href={SITE.github.url}
              target="_blank"
              rel="noreferrer"
              className="link-line inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100"
            >
              <SiGithub className="size-4" /> github.com/{SITE.github.user}
            </a>
            {SITE.email ? (
              <p className="mt-2 text-sm text-zinc-400">{SITE.email}</p>
            ) : null}
          </div>
          <div>
            <p className="kicker mb-4 text-zinc-500">Built with</p>
            <p className="text-sm leading-relaxed text-zinc-400">
              Next.js · Three.js · GSAP
              <br />
              Tailwind CSS · Lenis · Motion
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-6">
          <p className="font-mono text-[11px] text-zinc-500">
            © {year} {SITE.name} — designed & built from scratch.
          </p>
          <p className="font-mono text-[11px] text-zinc-500">
            Cinematic portfolio, no templates.
          </p>
        </div>
      </div>
    </footer>
  );
}
