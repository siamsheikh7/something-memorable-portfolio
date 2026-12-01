import type { Project } from "@/types/project";
import { cn } from "@/lib/utils/cn";

/**
 * Designed editorial cover art — an original typographic composition
 * per project. These are covers, not fake screenshots; real captures
 * can be added to a project's data later without changing this system.
 */
export function ProjectPreviewArt({
  project,
  className,
  large = false,
}: {
  project: Project;
  className?: string;
  large?: boolean;
}) {
  const { palette } = project;

  return (
    <div
      aria-hidden="true"
      className={cn("relative overflow-hidden rounded-2xl", className)}
      style={{
        background: `linear-gradient(135deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      {/* ghost numeral */}
      <span
        className="absolute -right-4 -top-8 font-display font-black leading-none lg:text-[15rem]"
        style={{
          color: palette.accent,
          opacity: 0.12,
          fontSize: large ? "16rem" : "11rem",
        }}
      >
        {project.index}
      </span>
      {/* hairline grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.25) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      {/* monogram + category */}
      <div
        className={cn(
          "absolute bottom-6 left-6 flex flex-col",
          large && "bottom-10 left-10"
        )}
      >
        <span
          className="font-serif italic leading-none"
          style={{
            color: palette.ink,
            fontSize: large ? "7rem" : "5rem",
          }}
        >
          {project.monogram}
        </span>
        <span
          className="mt-3 font-mono text-[11px] uppercase tracking-[0.3em]"
          style={{ color: palette.accent }}
        >
          {project.category}
        </span>
      </div>
      {/* accent bar + vignette */}
      <span
        className="absolute left-0 top-0 h-1 w-24"
        style={{ background: palette.accent }}
      />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/35 to-transparent" />
    </div>
  );
}
