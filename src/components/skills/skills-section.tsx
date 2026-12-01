"use client";

import { useCallback } from "react";
import { SKILLS, SKILL_CATEGORIES } from "@/data/skills";
import type { Skill } from "@/types/skill";
import { TECH_ICONS } from "@/lib/icons";
import { useSceneRef } from "@/hooks/use-scene";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Raw lighting treatment: a tungsten spotlight tracks the cursor across
 * a graphite room; the hovered technology illuminates, tilts its glyph
 * and reveals a factual note. No progress bars, no invented percentages.
 */
export function SkillsSection() {
  const root = useSceneRef<HTMLElement>("skills");

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--sx", `${e.clientX - r.left}px`);
    el.style.setProperty("--sy", `${e.clientY - r.top}px`);
  }, []);

  return (
    <section
      id="skills"
      ref={root}
      onPointerMove={onPointerMove}
      className="relative text-zinc-100"
      aria-label="Skills and technologies"
    >
      {/* spotlight that follows the cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(560px circle at var(--sx, 50%) var(--sy, 28%), rgba(240,217,168,0.10), transparent 65%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
        <SectionHeading
          index="01"
          label="Stack"
          title="Illuminated capabilities"
          sub="A raw spotlight on the technologies I actually build with."
          tone="dark"
        />

        <div className="space-y-16 lg:space-y-20">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="grid gap-6 lg:grid-cols-[240px_1fr] lg:gap-12"
            >
              <div className="lg:sticky lg:top-28 lg:self-start">
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-zinc-100">
                  {cat.label}
                </h3>
                <p className="mt-2 text-sm text-fog">{cat.blurb}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {SKILLS.filter((s) => s.category === cat.id).map((skill) => (
                  <TechCard key={skill.name} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechCard({ skill }: { skill: Skill }) {
  // Static record lookup — the icon component is a stable module-level
  // reference, never created during render.
  const Icon = TECH_ICONS[skill.icon];

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div
      onPointerMove={onMove}
      data-cursor
      className="group relative overflow-hidden rounded-xl border border-white/8 bg-graphite-2/80 p-5 transition-colors duration-300 hover:border-electric/50"
    >
      {/* sheen under the cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(150px circle at var(--mx, 50%) var(--my, 50%), rgba(77,125,255,0.16), transparent 70%)",
        }}
      />
      <div className="relative">
        {Icon ? (
          <Icon className="size-7 text-zinc-300 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-110 group-hover:text-white" />
        ) : (
          <span className="block size-7" />
        )}
        <h4 className="mt-4 font-semibold text-zinc-100">{skill.name}</h4>
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:grid-rows-[1fr]">
          <p className="overflow-hidden text-[13px] leading-relaxed text-fog">
            <span className="block pt-2">{skill.note}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
