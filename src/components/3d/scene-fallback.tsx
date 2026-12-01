/**
 * Static/animated CSS atmosphere shown when WebGL is unavailable or the
 * visitor prefers reduced motion. Part of the 3D folder because it is
 * the 3D layer's fallback, but it renders no JS animation loops.
 */
export function SceneFallback() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div className="fallback-blob absolute left-1/2 top-1/2 h-[64vmin] w-[64vmin] -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}
