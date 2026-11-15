/**
 * RecordScroll — the delivery record as one pinned scene.
 *
 * Desktop: the picture holds still on the left while the engagements pass on
 * the right; whichever engagement is crossing the middle of the viewport owns
 * the picture. Mobile: no pinning, each engagement carries its own picture.
 *
 * Driven by IntersectionObserver, not a scroll handler — nothing runs per
 * frame, and it behaves the same with or without smooth scroll.
 */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import PatternArt from '../../components/PatternArt';
import { caseStudies } from '../../data/content.generated';
import { record } from '../../data/record';
import RevealLines from './RevealLines';

const entries = record
  .map((r) => ({ ...r, study: caseStudies.find((c) => c.slug === r.slug) }))
  .filter((r): r is typeof r & { study: NonNullable<typeof r.study> } => Boolean(r.study));

const RecordScroll: React.FC = () => {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (items) => {
        items.forEach((item) => {
          if (item.isIntersecting) setActive(Number((item.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="vn-section vn-record" aria-labelledby="vn-record-title">
      <div className="vn-container">
        <div className="vn-record__intro">
          <p className="vn-eyebrow" id="vn-record-title">
            The record &middot; six estates
          </p>
          <RevealLines
            lines={['Someone had your problem.', 'Here is what moved', 'when we fixed it.']}
          />
        </div>

        <div className="vn-record__grid">
          <div className="vn-record__stage" aria-hidden="true">
            <AnimatePresence initial={false}>
              <motion.div
                key={entries[active]?.slug}
                className="vn-record__art"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {entries[active] && (
                  <PatternArt variant={entries[active].art.variant} seed={entries[active].art.seed} cell={13} />
                )}
              </motion.div>
            </AnimatePresence>
            <div className="vn-record__stage-veil" />
            <p className="vn-record__counter">
              <span>{String(active + 1).padStart(2, '0')}</span>
              <span>/ {String(entries.length).padStart(2, '0')}</span>
            </p>
          </div>

          <ol className="vn-record__steps">
            {entries.map((e, i) => (
              <li
                key={e.slug}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                data-i={i}
                className={`vn-record__step${i === active ? ' is-active' : ''}`}
              >
                <div className="vn-record__inline-art" aria-hidden="true">
                  <PatternArt variant={e.art.variant} seed={e.art.seed} cell={10} interactive={false} />
                </div>
                <p className="vn-record__meta">
                  <span>{e.study.year}</span>
                  <span>{e.study.industry}</span>
                </p>
                <h3 className="vn-record__client">{e.study.client}</h3>
                <p className="vn-record__move">{e.move}</p>
                <dl className="vn-record__figs">
                  {e.study.metrics.slice(0, e.figures).map((m) => (
                    // A figure reads at headline size; a phrase does not.
                    <div key={m.label} className={m.value.length > 7 ? 'is-phrase' : undefined}>
                      <dt>{m.label}</dt>
                      <dd>{m.value}</dd>
                    </div>
                  ))}
                </dl>
                <Link className="vn-record__link" to={`/our-thinking/work/${e.slug}`}>
                  How it was built
                  <ArrowRight size={15} strokeWidth={1.9} />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default RecordScroll;
