/**
 * One set of motion curves for the whole site.
 * GSAP registers these as named eases (see lib/animations/gsap.ts);
 * Motion and CSS use the same values as cubic-bezier arrays / strings.
 */
export const CURVES = {
  outExpo: [0.16, 1, 0.3, 1] as [number, number, number, number],
  outQuart: [0.25, 1, 0.5, 1] as [number, number, number, number],
  inOutQuint: [0.83, 0, 0.17, 1] as [number, number, number, number],
};

export const EASE_CSS = {
  outExpo: "cubic-bezier(0.16, 1, 0.3, 1)",
  outQuart: "cubic-bezier(0.25, 1, 0.5, 1)",
  inOutQuint: "cubic-bezier(0.83, 0, 0.17, 1)",
} as const;
