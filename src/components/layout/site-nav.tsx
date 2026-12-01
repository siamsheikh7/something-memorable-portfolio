"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Command, Menu, X } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { useEffect, useState } from "react";
import { useUI } from "@/lib/state/ui";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils/cn";
import { CURVES } from "@/lib/animations/easings";

const LINKS = [
  { label: "Work", hash: "#work", scene: "work" },
  { label: "Skills", hash: "#skills", scene: "skills" },
  { label: "About", hash: "#about", scene: "about" },
  { label: "Experience", hash: "#experience", scene: "experience" },
  { label: "Contact", hash: "#contact", scene: "contact" },
] as const;

/** Sections that sit on the paper palette flip the nav to ink tones. */
function isLight(scene: string) {
  return scene === "work" || scene === "about";
}

export function SiteNav() {
  const scene = useUI((s) => s.scene);
  const setPaletteOpen = useUI((s) => s.setPaletteOpen);
  const { scrollToHash, scrollToTop } = useSmoothScroll();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const light = isLight(scene);

  const go = (hash: string) => (e: React.MouseEvent) => {
    setOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      scrollToHash(hash);
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-colors duration-500",
          scrolled && !open
            ? light
              ? "border-b border-ink/10 bg-paper/80"
              : "border-b border-white/5 bg-void/70"
            : "border-b border-transparent",
          light && !open ? "text-ink" : "text-zinc-100"
        )}
      >
        <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 lg:h-[72px] lg:px-10">
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                scrollToTop();
              }
            }}
            className="font-display text-lg font-extrabold tracking-tight"
          >
            Siam<span className="text-electric">.</span>Sheikh
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {LINKS.map((link) => (
              <Link
                key={link.hash}
                href={`/${link.hash}`}
                onClick={go(link.hash)}
                className={cn(
                  "link-line font-mono text-[11px] uppercase tracking-[0.22em] transition-colors",
                  scene === link.scene && pathname === "/"
                    ? "text-electric"
                    : "opacity-70 hover:opacity-100"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span
              className={cn(
                "hidden items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] md:flex",
                light
                  ? "border-ink/15 text-ink/70"
                  : "border-white/10 text-zinc-400"
              )}
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              {SITE.availability.label}
            </span>

            <button
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className={cn(
                "hidden items-center gap-2 rounded-md border px-2.5 py-1.5 font-mono text-[11px] transition-colors lg:flex",
                light
                  ? "border-ink/15 text-ink/60 hover:text-ink"
                  : "border-white/10 text-zinc-400 hover:text-white"
              )}
            >
              <Command className="size-3.5" />
              <span>K</span>
            </button>

            <a
              href={SITE.github.url}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className={cn(
                "hidden size-9 items-center justify-center rounded-full border transition-colors sm:flex",
                light
                  ? "border-ink/15 text-ink/70 hover:text-ink"
                  : "border-white/10 text-zinc-300 hover:text-white"
              )}
            >
              <SiGithub className="size-4" />
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex size-9 items-center justify-center rounded-full border border-white/10 lg:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex flex-col justify-center bg-void/98 px-8 lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {LINKS.map((link, i) => (
                <motion.div
                  key={link.hash}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.7, ease: CURVES.outExpo }}
                >
                  <Link
                    href={`/${link.hash}`}
                    onClick={go(link.hash)}
                    className="flex items-baseline gap-4 py-3"
                  >
                    <span className="font-mono text-xs text-electric">
                      0{i + 1}
                    </span>
                    <span className="font-display text-4xl font-extrabold uppercase tracking-tight text-zinc-100">
                      {link.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="mt-12 flex items-center gap-4"
            >
              <a
                href={SITE.github.url}
                target="_blank"
                rel="noreferrer"
                className="flex size-11 items-center justify-center rounded-full border border-white/10 text-zinc-300"
                aria-label="GitHub profile"
              >
                <SiGithub className="size-4.5" />
              </a>
              <span className="kicker text-fog">{SITE.availability.label}</span>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
