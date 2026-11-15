/**
 * GapHero — the Practice page.
 *
 * Practice owns the gap. The thesis used to sit on About, which is the least
 * visited page on the site, while five other pages repeated a slogan about one
 * backlog. This puts the argument where somebody evaluating the firm will
 * actually meet it.
 *
 * The four rows are the second thesis paragraph, split into the four
 * competitor types it names. Four rows, because the geometry is built on four.
 */
import React from 'react';
import { thesis } from '../../data/varahiVision';
import VortexFigure from './geometry/VortexFigure';
import OrbField from './OrbField';
import '../../styles/page-hero.css';

const CLAIM = ['Four disciplines', 'have to meet.', 'They rarely do.'];

/**
 * From thesis[1] — kept as structured rows rather than one paragraph so each
 * competitor type can be read, and hovered, on its own.
 */
/**
 * This used to name four competitor categories and dismiss each one. Partners
 * are the majority of the work, so the site was insulting its own channel.
 *
 * The structural argument survives without the insult: these are four
 * disciplines that have to meet, and the seam between them is the problem —
 * which is a statement about org charts, not about anyone's competence.
 */
const FOUR = [
  { who: 'The platform team', miss: 'owns the estate, and stops at the integration boundary.' },
  { who: 'The strategy work', miss: 'ends at the recommendation, before anything has to run.' },
  { who: 'The AI team', miss: 'builds beside the estate rather than inside it.' },
  { who: 'The experience team', miss: 'designs the journey, not the system that has to carry it.' },
];

const GapHero: React.FC = () => (
  <section className="vn-ph vn-hero-bleed" aria-label="Why Varahi exists">
    <OrbField variant="practice" />
    <VortexFigure />

    <div className="vn-ph__stage">
      <p className="vn-ph__eyebrow">The practice</p>

      <h1 className="vn-ph__claim">
        {CLAIM.map((line, i) => (
          <span className="vn-ph__line" key={line}>
            <span style={{ '--wait': `${0.1 + i * 0.09}s` } as React.CSSProperties}>{line}</span>
          </span>
        ))}
      </h1>

      <p className="vn-ph__beat">We work in the seams.</p>

      <p className="vn-ph__support">
        {thesis[0]} The gap is not a shortage of skill in any one of them &mdash; it is that almost
        nobody is accountable for what happens between them.
      </p>

      <div className="vn-ph__four">
        {FOUR.map((row) => (
          <div className="vn-ph__row" key={row.who}>
            <span className="vn-ph__who">{row.who}</span>
            <span className="vn-ph__miss">{row.miss}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default GapHero;
