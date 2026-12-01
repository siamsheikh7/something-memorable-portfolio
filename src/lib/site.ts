/**
 * Single source of truth for personal identity on the site.
 * Only verified facts live here — everything renders from real data.
 */
export const SITE = {
  name: "Siam Sheikh",
  shortName: "Siam",
  initials: "SS",
  role: "Creative Developer & Software Engineer",
  tagline:
    "Building digital experiences that combine technology, creativity, and meaningful interactions.",
  description:
    "Portfolio of Siam Sheikh — creative developer and software engineer building cinematic, interactive web experiences with Next.js, Three.js and GSAP.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Set your real address here; the contact section hides the email row while this is empty.
  // (git config shows siamsheikh2m02@gmail.col — likely a typo for .com, so left unset on purpose)
  email: "",
  github: { user: "siamsheikh7", url: "https://github.com/siamsheikh7" },
  availability: { open: true, label: "Available for new projects" },
  // Drop your edited portrait at public/images/portrait.jpg — the hero picks it up automatically.
  portrait: { src: "/images/portrait.jpg", alt: "Portrait of Siam Sheikh" },
} as const;
