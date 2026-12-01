/**
 * Shared refs written by ScrollTrigger callbacks and read inside the
 * R3F render loop (avoids re-rendering React on every scroll frame).
 */
export const heroScroll = { current: 0 };
