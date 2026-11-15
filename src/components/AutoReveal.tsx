/**
 * AutoReveal — gives every page scroll-in motion without per-page code.
 *
 * It watches <main> for pages being mounted (route transitions swap the child),
 * collects the blocks of every section, marks them data-rv, and lets an
 * IntersectionObserver flip them to "in". Marking happens in a
 * MutationObserver callback — before the browser paints the new page — so
 * nothing flashes visible and then hides.
 *
 * When a block contains a grid or list that is also matched, the items move
 * instead of the block, staggered 70ms apart.
 *
 * Opt out with data-no-reveal on any ancestor. Sticky layouts opt out by
 * default, because their geometry should not shift on the way in.
 */
import { useLayoutEffect } from 'react';

const BLOCKS = [
  'section .vn-container > *',
  'section [class*="grid"] > *',
  'section ol > li',
  'section ul[class*="list"] > li',
].join(',');

const SKIP =
  '[data-no-reveal], .vn-hero-bleed, .vn-record__grid, .vn-impact__grid, .vn-reveal, .vn-marquee, .vn-mega, h1';

function prepare(root: Element, io: IntersectionObserver) {
  // Pending blocks ("") are picked up again on purpose: if an earlier observer
  // was torn down (StrictMode runs effects twice), they must be re-observed or
  // they stay hidden for good. Only blocks already "in" are left alone.
  const found = Array.from(root.querySelectorAll<HTMLElement>(BLOCKS)).filter(
    (el) => !el.closest(SKIP) && el.getAttribute('data-rv') !== 'in',
  );
  const set = new Set<Element>(found);

  // an element that contains other matched elements yields to them
  const outer = new Set<Element>();
  found.forEach((el) => {
    let p = el.parentElement;
    while (p && p !== root) {
      if (set.has(p)) outer.add(p);
      p = p.parentElement;
    }
  });

  const order = new Map<Element, number>();
  found.forEach((el) => {
    // a block whose children already carry the motion never moves itself
    if (outer.has(el) || el.querySelector('[data-rv]')) return;
    const parent = el.parentElement!;
    const i = order.get(parent) ?? 0;
    order.set(parent, i + 1);
    el.style.setProperty('--rv-d', `${Math.min(i, 6) * 70}ms`);
    el.setAttribute('data-rv', '');
    io.observe(el);
  });
}

const AutoReveal: React.FC = () => {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const main = document.querySelector('main');
    if (!main) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute('data-rv', 'in');
          io.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );

    prepare(main, io);

    const mo = new MutationObserver((records) => {
      records.forEach((r) =>
        r.addedNodes.forEach((n) => {
          if (n instanceof Element) prepare(n.parentElement ?? n, io);
        }),
      );
    });
    mo.observe(main, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  return null;
};

export default AutoReveal;
