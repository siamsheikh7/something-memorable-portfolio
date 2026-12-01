/**
 * Shared pointer state for every per-frame consumer (background canvas,
 * 3D sculpture). <PointerTracker/> writes targets; readers lerp toward
 * them inside their own rAF loops. Normalized to [-1, 1], origin center.
 */
export const pointer = {
  x: 0,
  y: 0,
  tx: 0,
  ty: 0,
  active: false,
};

export function trackPointer(clientX: number, clientY: number) {
  pointer.tx = (clientX / window.innerWidth) * 2 - 1;
  pointer.ty = -((clientY / window.innerHeight) * 2 - 1);
  pointer.active = true;
}
