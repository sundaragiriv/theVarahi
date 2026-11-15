/**
 * SmoothScroll — Lenis on the window, nothing else.
 *
 * It scrolls the real document, so position: sticky, anchors and
 * IntersectionObserver all keep working. It does not start at all when the
 * visitor has asked for reduced motion, or on touch devices, where native
 * momentum is already right and a JS layer only adds latency.
 */
import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { prefersReducedMotion, setLenis } from '../lib/motion';

const SmoothScroll: React.FC = () => {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    setLenis(lenis);

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
};

export default SmoothScroll;
