export function ScrollCue() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
    >
      <span className="kicker text-[10px] text-fog">Scroll</span>
      <span className="relative block h-12 w-px overflow-hidden bg-white/10">
        <span className="scroll-cue-line absolute inset-x-0 h-1/2 bg-linear-to-b from-transparent via-electric to-transparent" />
      </span>
    </div>
  );
}
