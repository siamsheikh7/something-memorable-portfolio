import { Hero } from "@/components/hero/hero";
import { SkillsSection } from "@/components/skills/skills-section";
import { ProjectsSection } from "@/components/projects/projects-section";
import { AboutSection } from "@/components/about/about-section";
import { ExperienceSection } from "@/components/experience/experience-section";
import { GitHubSection } from "@/components/github/github-section";
import { ContactSection } from "@/components/contact/contact-section";
import { SITE } from "@/lib/site";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: SITE.name,
            jobTitle: SITE.role,
            description: SITE.description,
            url: SITE.url,
            sameAs: [SITE.github.url],
          }),
        }}
      />
      <Hero />
      <SkillsSection />
      <ProjectsSection />
      <AboutSection />
      <ExperienceSection />
      <GitHubSection />
      <ContactSection />
    </>
  );
}
