"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Maximize2,
  Monitor,
  RotateCw,
  Smartphone,
  Tablet,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

type Viewport = "desktop" | "tablet" | "mobile";

const WIDTHS: Record<Viewport, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "390px",
};

const VIEWPORT_OPTIONS: { id: Viewport; label: string; Icon: typeof Monitor }[] =
  [
    { id: "desktop", label: "Desktop", Icon: Monitor },
    { id: "tablet", label: "Tablet", Icon: Tablet },
    { id: "mobile", label: "Mobile", Icon: Smartphone },
  ];

/**
 * Embedded live deployment preview: viewport switching, reload,
 * fullscreen and an honest fallback when the target site refuses
 * to be framed (checked server-side via response headers).
 */
export function LivePreview({ url, title }: { url: string; title: string }) {
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [reloadKey, setReloadKey] = useState(0);
  const [frameState, setFrameState] = useState<"checking" | "ok" | "blocked">(
    "checking"
  );
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    setFrameState("checking");
    fetch(`/api/frame-check?url=${encodeURIComponent(url)}`)
      .then((r) => r.json())
      .then((data: { embeddable?: boolean | "unknown" }) => {
        if (!cancelled) {
          setFrameState(data.embeddable === false ? "blocked" : "ok");
        }
      })
      .catch(() => {
        // Unknown — let the iframe try anyway
        if (!cancelled) setFrameState("ok");
      });
    return () => {
      cancelled = true;
    };
  }, [url]);

  const fullscreen = async () => {
    try {
      await wrapRef.current?.requestFullscreen();
    } catch {
      // fullscreen unsupported or denied — no-op
    }
  };

  return (
    <div
      ref={wrapRef}
      className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-xl"
    >
      <div className="flex flex-wrap items-center gap-2 bg-ink px-4 py-2.5 text-zinc-100">
        <div className="flex items-center gap-1">
          {VIEWPORT_OPTIONS.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setViewport(id)}
              aria-pressed={viewport === id}
              aria-label={`${label} preview`}
              title={label}
              className={cn(
                "flex size-8 items-center justify-center rounded-md transition-colors",
                viewport === id
                  ? "bg-white/15 text-white"
                  : "text-zinc-400 hover:text-white"
              )}
            >
              <Icon className="size-4" />
            </button>
          ))}
        </div>

        <span className="ml-2 hidden min-w-0 flex-1 truncate font-mono text-xs text-zinc-400 sm:block">
          {url}
        </span>

        <div className="ml-auto flex items-center gap-1">
          <button
            onClick={() => setReloadKey((k) => k + 1)}
            aria-label="Refresh preview"
            title="Refresh"
            className="flex size-8 items-center justify-center rounded-md text-zinc-400 transition-colors hover:text-white"
          >
            <RotateCw className="size-4" />
          </button>
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label="Open original website"
            title="Open original"
            className="flex size-8 items-center justify-center rounded-md text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowUpRight className="size-4" />
          </a>
          <button
            onClick={fullscreen}
            aria-label="Fullscreen preview"
            title="Fullscreen"
            className="flex size-8 items-center justify-center rounded-md text-zinc-400 transition-colors hover:text-white"
          >
            <Maximize2 className="size-4" />
          </button>
        </div>
      </div>

      <div className="bg-zinc-100 p-4 lg:p-6">
        {frameState === "blocked" ? (
          <div className="flex h-[420px] flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-ink/25 text-center">
            <p className="max-w-sm text-sm leading-relaxed text-ink/60">
              {title} doesn&apos;t allow being embedded (X-Frame-Options /
              CSP). Explore it directly instead:
            </p>
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              data-cursor
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-electric hover:text-white"
            >
              Open Live Website
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        ) : (
          <div
            className="mx-auto transition-[width] duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)]"
            style={{ width: WIDTHS[viewport] }}
          >
            {frameState === "checking" ? (
              <div className="h-[540px] animate-pulse rounded-lg bg-zinc-200" />
            ) : (
              <iframe
                key={reloadKey}
                src={url}
                title={`${title} — live preview`}
                loading="lazy"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                className="h-[540px] w-full rounded-lg border border-ink/10 bg-white"
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
