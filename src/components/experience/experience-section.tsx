"use client";

import { useRef } from "react";
import { MILESTONES, WORKFLOW } from "@/data/experience";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { useSceneRef } from "@/hooks/use-scene";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

/**
 * Journey timeline (dates derived from real commit history) with a
 * scroll-drawn line, followed by the four-step working process.
 */
export function ExperienceSection() {
  const root = useSceneRef<HTMLElement>("experience");
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: root.current,
            start: "top 55%",
            end: "bottom 65%",
            scrub: true,
          },
        }
      );
    },
    { scope: root }
  );

  return (
    <section
      id="experience"
      ref={root}
      className="relative text-zinc-100"
      aria-label="Experience and workflow"
    >
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
        <SectionHeading
          index="04"
          label="Experience & workflow"
          title="The road so far"
          sub="Milestones pulled straight from my commit history — no invented employers, no filler."
          tone="dark"
        />

        <div className="relative mx-auto max-w-3xl">
          {/* spine */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/10" />
          <div
            ref={lineRef}
            className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-linear-to-b from-electric via-violet to-electric"
          />

          <ol className="space-y-12">
            {MILESTONES.map((m, i) => (
              <li key={m.title} className="relative pl-10">
                <span className="absolute left-0 top-1.5 size-[15px] rounded-full border-2 border-electric bg-graphite" />
                <Reveal delay={0.03 * i}>
                  <p className="kicker text-electric">{m.period}</p>
                  <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-wide text-zinc-100 lg:text-2xl">
                    {m.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-zinc-400">
                    {m.description}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {m.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {/* working process */}
        <div className="mt-24 lg:mt-32">
          <Reveal>
            <h3 className="mb-10 font-display text-2xl font-extrabold uppercase tracking-tight text-zinc-50 lg:text-3xl">
              How I work
            </h3>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW.map((step, i) => (
              <Reveal key={step.index} delay={0.06 * i}>
                <div className="h-full rounded-xl border border-white/8 bg-graphite-2/70 p-6">
                  <p className="font-mono text-sm text-electric">
                    {step.index}
                  </p>
                  <h4 className="mt-3 font-display text-lg font-bold uppercase tracking-wide">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
