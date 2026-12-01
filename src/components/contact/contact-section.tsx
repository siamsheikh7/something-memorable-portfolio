import { SiGithub } from "react-icons/si";
import { SITE } from "@/lib/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "./contact-form";

const OPEN_TO = [
  "Freelance & client work",
  "Product collaborations",
  "Full-time engineering roles",
  "Creative-development experiments",
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative text-zinc-100"
      aria-label="Contact"
    >
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
        <Reveal>
          <SectionHeading
            index="06"
            label="Contact"
            title="Let's build something memorable"
            sub="Tell me what you're making — I'll tell you how I'd make it exceptional."
            tone="dark"
          />
        </Reveal>

        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="space-y-10">
            <Reveal>
              <p className="font-serif text-2xl italic leading-snug text-zinc-300 lg:text-3xl">
                “The best projects start with a conversation, not a
                specification.”
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div>
                <p className="kicker mb-4 text-zinc-500">Availability</p>
                <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-200">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                  </span>
                  {SITE.availability.label}
                </span>
              </div>
            </Reveal>

            {SITE.email ? (
              <Reveal delay={0.12}>
                <div>
                  <p className="kicker mb-4 text-zinc-500">Direct email</p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="link-line font-mono text-lg text-zinc-100"
                  >
                    {SITE.email}
                  </a>
                </div>
              </Reveal>
            ) : null}

            <Reveal delay={0.16}>
              <div>
                <p className="kicker mb-4 text-zinc-500">Open to</p>
                <ul className="space-y-2.5">
                  {OPEN_TO.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm text-zinc-300"
                    >
                      <span className="size-1 rounded-full bg-electric" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <a
                href={SITE.github.url}
                target="_blank"
                rel="noreferrer"
                className="link-line inline-flex items-center gap-2 text-sm text-zinc-300"
              >
                <SiGithub className="size-4" /> github.com/{SITE.github.user}
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
