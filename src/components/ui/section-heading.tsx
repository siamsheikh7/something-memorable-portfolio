import { cn } from "@/lib/utils/cn";

export function SectionHeading({
  index,
  label,
  title,
  sub,
  tone = "dark",
}: {
  index: string;
  label: string;
  title: string;
  sub?: string;
  /** dark = dark background (light text), light = paper background (ink text) */
  tone?: "dark" | "light";
}) {
  return (
    <div className="mb-14 lg:mb-20">
      <p
        className={cn(
          "kicker mb-5",
          tone === "light" ? "text-ink/50" : "text-electric"
        )}
      >
        {index} · {label}
      </p>
      <h2
        className={cn(
          "max-w-3xl font-display text-4xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl",
          tone === "light" ? "text-ink" : "text-zinc-50"
        )}
      >
        {title}
      </h2>
      {sub ? (
        <p
          className={cn(
            "mt-4 max-w-2xl font-serif text-xl italic lg:text-2xl",
            tone === "light" ? "text-ink/60" : "text-zinc-400"
          )}
        >
          {sub}
        </p>
      ) : null}
    </div>
  );
}
