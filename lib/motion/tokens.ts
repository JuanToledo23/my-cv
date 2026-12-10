/**
 * Motion tokens: the single source for every duration, ease, stagger and travel
 * distance. Ported from the motion catalog; every motion component imports from here.
 * The CSS easings below are repeated by hand in app/globals.css (link underlines).
 */

/** Durations in seconds. */
export const duration = {
  fast: 0.3,
  base: 0.6,
  slow: 1.0,
  cinematic: 1.4,
} as const;

/** GSAP ease names. */
export const ease = {
  /** Default entrance. */
  enter: "expo.out",
  /** Softer entrance for small elements and text. */
  enterSoft: "power3.out",
  /** Exits. */
  exit: "power2.in",
  /** Scrubbed timelines: the scroll position is the easing. */
  scrub: "none",
} as const;

/**
 * CSS equivalents of the GSAP eases above, for CSS transitions.
 * GSAP power3 is a quartic curve and power2 is cubic.
 */
export const cssEase = {
  enter: "cubic-bezier(0.16, 1, 0.3, 1)",
  enterSoft: "cubic-bezier(0.25, 1, 0.5, 1)",
  exit: "cubic-bezier(0.32, 0, 0.67, 0)",
  scrub: "linear",
} as const;

/** ScrollTrigger `scrub` smoothing in seconds (allowed range 0.6 to 1). */
export const scrub = {
  tight: 0.6,
  base: 0.8,
  loose: 1,
} as const;

/** Stagger between items in seconds (allowed range 0.06 to 0.08). */
export const stagger = {
  tight: 0.06,
  base: 0.07,
  loose: 0.08,
} as const;

/** Entrance travel distance in px (allowed range 24 to 48). */
export const travel = {
  short: 24,
  base: 36,
  long: 48,
} as const;

/** The only properties the site animates. Layout properties are never animated. */
export const animatedProperties = ["transform", "opacity"] as const;

/**
 * Breakpoints shared with Tailwind: `desktop` is md (lighter motion below it), `pin` is
 * lg, the width from which the How I work steps pin.
 */
export const breakpoint = {
  desktop: 768,
  pin: 1024,
} as const;

/** Media queries used by `gsap.matchMedia`. */
export const media = {
  phone: `(max-width: ${breakpoint.desktop - 0.02}px)`,
  desktop: `(min-width: ${breakpoint.desktop}px)`,
  pin: `(min-width: ${breakpoint.pin}px)`,
  reduce: "(prefers-reduced-motion: reduce)",
  noReduce: "(prefers-reduced-motion: no-preference)",
  /** Devices whose primary input cannot hover (phones, most tablets). */
  touch: "(hover: none), (pointer: coarse)",
} as const;

/** Depth travel for screenshots against their text, as a share of their height. */
export const depth = {
  phone: 0.06,
  desktop: 0.08,
} as const;

/** Lenis smoothing. `lerp` replaces `duration` in Lenis when set. */
export const lenis = {
  lerp: 0.1,
  wheelMultiplier: 1,
} as const;

