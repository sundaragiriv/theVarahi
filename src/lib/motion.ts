/**
 * Motion scale — one curve, three durations (DESIGN-WORKFLOW step 7).
 *
 * Everything that moves on the site should take its timing from here, so the
 * page reads as one hand rather than five libraries.
 */
import Lenis from 'lenis';

export const EASE = [0.22, 1, 0.36, 1] as const;

export const DUR = {
  quick: 0.28,
  base: 0.6,
  slow: 1.1,
} as const;

/** The single smooth-scroll instance, when one is running. */
let lenis: Lenis | null = null;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

export const getLenis = () => lenis;

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
