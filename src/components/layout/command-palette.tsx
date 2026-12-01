"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { PUBLISHED_PROJECTS } from "@/data/projects";
import { useUI } from "@/lib/state/ui";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils/cn";
import { CURVES } from "@/lib/animations/easings";

interface PaletteItem {
  id: string;
  label: string;
  hint: string;
  keywords: string;
  run: () => void | Promise<void>;
}

const SECTION_ITEMS = [
  { hash: "#work", label: "Work", hint: "Section" },
  { hash: "#skills", label: "Skills", hint: "Section" },
  { hash: "#about", label: "About", hint: "Section" },
  { hash: "#experience", label: "Experience", hint: "Section" },
  { hash: "#github", label: "GitHub", hint: "Section" },
  { hash: "#contact", label: "Contact", hint: "Section" },
];

export function CommandPalette() {
  const open = useUI((s) => s.paletteOpen);
  const setOpen = useUI((s) => s.setPaletteOpen);
  const router = useRouter();
  const { scrollToHash } = useSmoothScroll();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const list: PaletteItem[] = SECTION_ITEMS.map((s) => ({
      id: s.hash,
      label: s.label,
      hint: s.hint,
      keywords: s.label.toLowerCase(),
      run: () => scrollToHash(s.hash),
    }));
    for (const p of PUBLISHED_PROJECTS) {
      list.push({
        id: p.slug,
        label: p.title,
        hint: "Case study",
        keywords: `${p.title} ${p.category} project`.toLowerCase(),
        run: () => router.push(`/projects/${p.slug}`),
      });
    }
    list.push({
      id: "github-profile",
      label: "Open GitHub profile",
      hint: "github.com/siamsheikh7",
      keywords: "github profile repositories open source",
      run: () => {
        window.open(SITE.github.url, "_blank", "noreferrer");
      },
    });
    if (SITE.email) {
      list.push({
        id: "copy-email",
        label: `Copy email — ${SITE.email}`,
        hint: "Clipboard",
        keywords: "email copy contact mail address",
        run: async () => {
          await navigator.clipboard.writeText(SITE.email);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        },
      });
    }
    return list;
  }, [router, scrollToHash]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.keywords.includes(q)
    );
  }, [items, query]);

  // Global shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!useUI.getState().paletteOpen);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  // Reset on open
  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  const runItem = (item: PaletteItem) => {
    setOpen(false);
    void item.run();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && filtered[active]) {
      e.preventDefault();
      runItem(filtered[active]);
    }
  };

  // Keep the active row in view
  useEffect(() => {
    const list = listRef.current;
    const row = list?.children[active] as HTMLElement | undefined;
    row?.scrollIntoView({ block: "nearest" });
  }, [active]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[95] bg-black/60"
          onClick={() => setOpen(false)}
          onKeyDown={onKeyDown}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.35, ease: CURVES.outExpo }}
            className="mx-auto mt-[12vh] w-[min(92vw,580px)] overflow-hidden rounded-xl border border-zinc-800 bg-[#0b0c11] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-zinc-800/80 px-4">
              <Search className="size-4 text-zinc-500" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, project or action…"
                className="h-13 w-full bg-transparent text-sm text-zinc-100 outline-none placeholder:text-zinc-600"
                aria-label="Search commands"
              />
              <kbd className="rounded border border-zinc-700 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
                ESC
              </kbd>
            </div>

            <div ref={listRef} className="max-h-80 overflow-y-auto p-1.5">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-zinc-500">
                  No matches for “{query}”
                </p>
              ) : (
                filtered.map((item, i) => (
                  <button
                    key={item.id}
                    onClick={() => runItem(item)}
                    onMouseEnter={() => setActive(i)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                      i === active
                        ? "bg-electric/15 text-white"
                        : "text-zinc-400"
                    )}
                  >
                    <span className="flex items-center gap-1 truncate">
                      {item.id === "copy-email" && copied ? (
                        <Check className="size-3.5 shrink-0 text-emerald-400" />
                      ) : (
                        <ArrowUpRight className="size-3.5 shrink-0 text-zinc-600" />
                      )}
                      {item.label}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-zinc-600">
                      {item.hint}
                    </span>
                  </button>
                ))
              )}
            </div>

            <div className="flex items-center gap-4 border-t border-zinc-800/80 px-4 py-2 font-mono text-[10px] text-zinc-600">
              <span>↑↓ navigate</span>
              <span>↵ select</span>
              <span className="ml-auto flex items-center gap-1">
                <Copy className="size-3" /> Ctrl+K to toggle
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
