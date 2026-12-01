import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <p className="kicker text-electric">404 — lost in the void</p>
      <h1 className="mt-6 font-serif text-6xl italic text-zinc-100 lg:text-8xl">
        This page drifted away.
      </h1>
      <p className="mt-6 max-w-md leading-relaxed text-zinc-400">
        The link you followed doesn&apos;t exist — or never did. The
        portfolio itself is still right here.
      </p>
      <Link
        href="/"
        data-cursor
        className="mt-10 rounded-full bg-electric px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-violet"
      >
        Back to the hero
      </Link>
    </section>
  );
}
