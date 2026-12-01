import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const PRINCIPLES = [
  {
    index: "01",
    title: "Craft over templates",
    text: "Every layout, animation and interaction here was built from scratch. Reused solutions are fine — default looks are not.",
  },
  {
    index: "02",
    title: "Typed and honest",
    text: "Strict TypeScript, validated boundaries, and a portfolio that only claims what its repositories can prove.",
  },
  {
    index: "03",
    title: "Motion with intent",
    text: "Animation should explain hierarchy, guide attention and reward curiosity — never decorate for its own sake.",
  },
];

/** Editorial, asymmetric about section — personal, confident, no template. */
export function AboutSection() {
  return (
    <section
      id="about"
      className="relative text-ink"
      aria-label="About Siam Sheikh"
    >
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
        <Reveal>
          <SectionHeading
            index="03"
            label="About"
            title="The person behind the pixels"
            tone="light"
          />
        </Reveal>

        <div className="grid gap-14 lg:grid-cols-12">
          {/* sticky editorial column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="font-serif text-3xl italic leading-snug text-ink/85 lg:text-4xl">
                  “I treat every build like a product of my own — because
                  anything with my name on it is.”
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-10 border-l-2 border-ink/15 pl-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/50">
                    Currently
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">
                    Building full-stack web experiences — e-commerce systems,
                    AI tooling and edge-deployed platforms — while going deeper
                    on creative development: 3D interfaces, motion systems and
                    interaction design.
                  </p>
                  <Link
                    href="/#experience"
                    className="link-line mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink"
                  >
                    See the journey <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          {/* prose column */}
          <div className="space-y-10 lg:col-span-7">
            <Reveal>
              <p className="text-lg leading-relaxed text-ink/75 lg:text-xl">
                I&apos;m {SITE.name}, a web developer and software engineer. I
                build across the whole stack — Next.js front ends, Node
                services, edge APIs — but what drives me is the point where
                engineering meets feeling: interfaces that respond, scenes
                that breathe, products that feel designed rather than
                assembled.
              </p>
            </Reveal>

            <Reveal>
              <p className="leading-relaxed text-ink/70">
                My approach to problems is boring on purpose: write the brief,
                reduce the scope, then execute in typed, component-driven
                slices until the thing works end to end. The interesting part
                starts afterwards — refining motion, rhythm and detail until
                the difference is felt, not just seen. The projects in this
                portfolio — a premium storefront, an AI marketplace, an
                edge-deployed news platform — were all built that way: real
                repositories, real commits, real constraints.
              </p>
            </Reveal>

            <div className="space-y-6">
              {PRINCIPLES.map((p, i) => (
                <Reveal key={p.index} delay={0.05 * i}>
                  <div className="grid grid-cols-[auto_1fr] gap-6 border-t border-ink/10 pt-6">
                    <span className="font-mono text-sm text-ink/40">
                      {p.index}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold uppercase tracking-wide">
                        {p.title}
                      </h3>
                      <p className="mt-2 leading-relaxed text-ink/70">
                        {p.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
