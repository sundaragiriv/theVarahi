/**
 * AxisHero — the Home page.
 *
 * The homepage owns exactly one thing: the promise. It does not preview the
 * method, the record or the practice — it links to them. That is what stops
 * this page being a smaller copy of every other page on the site.
 *
 * The claim is Territory D. Behind it is nothing but the palette's own idea:
 * a night sky with one light sitting low on the horizon, rising once on load.
 * Everything else was cut so the sentence has the screen to itself.
 *
 * The hero is exactly one screen tall. Its first action scrolls to the FORM
 * cards directly below it, so the method is told once, not twice.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import '../../styles/hero-axis.css';

/**
 * Two lines, broken where the sentence breaks. Each word arrives on its own,
 * out of soft focus, like a title card. The two phrases that carry the claim
 * are lit in turmeric — the warm light is the point of the line.
 */
type Word = { w: string; lit?: boolean };
const CLAIM: Word[][] = [
  [{ w: 'Most' }, { w: 'transformations', lit: true }, { w: 'stall', lit: true }],
  [{ w: 'the' }, { w: 'day' }, { w: 'the' }, { w: 'consultants', lit: true }, { w: 'leave.', lit: true }],
];

const WORD_STEP = 0.11; // seconds between words
const WORD_START = 0.35;
const WORDS = CLAIM.flat().length;
/** the answer lands one held beat after the last word settles */
const BEAT_AT = WORD_START + WORDS * WORD_STEP + 0.75;
const wait = (s: number) => ({ '--wait': `${s}s` }) as React.CSSProperties;

const AxisHero: React.FC = () => {
  return (
    <section className="vn-axh vn-hero-bleed" aria-label="Transformations that outlive the engagement">
      <div className="vn-axh__sky" aria-hidden="true">
        <span className="vn-axh__sun" />
        <span className="vn-axh__horizon" />
      </div>

      <div className="vn-axh__stage">
        <p className="vn-axh__eyebrow">SAP · SAP AI &amp; Joule · Agentic AI</p>

        <h1 className="vn-axh__claim" aria-label="Most transformations stall the day the consultants leave.">
          {CLAIM.map((line, li) => (
            <React.Fragment key={li}>
              {/* the space lets the lines flow as one sentence on phones */}
              {li > 0 && ' '}
              <span className="vn-axh__line" aria-hidden="true">
                {line.map((word, wi) => {
                  const n = CLAIM.slice(0, li).flat().length + wi;
                  return (
                    <React.Fragment key={wi}>
                      {wi > 0 && ' '}
                      <span
                        className={`vn-axh__w${word.lit ? ' is-lit' : ''}`}
                        style={wait(WORD_START + n * WORD_STEP)}
                      >
                        {word.w}
                      </span>
                    </React.Fragment>
                  );
                })}
              </span>
            </React.Fragment>
          ))}
        </h1>

        <p className="vn-axh__beat" style={wait(BEAT_AT)}>Ours don&rsquo;t.</p>

        <p className="vn-axh__support" style={wait(BEAT_AT + 0.35)}>
          We stay until the platform is genuinely yours.
        </p>

        <div className="vn-axh__acts" style={wait(BEAT_AT + 0.6)}>
          <button className="vn-axh__cta" type="button" onClick={() =>
              document.getElementById('vn-fc-title')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }>
            <span>How we stay</span>
            <ArrowRight size={17} strokeWidth={2} />
          </button>
          <Link className="vn-axh__quiet" to="/engage">
            Start a conversation
            <ArrowUpRight size={16} strokeWidth={1.8} />
          </Link>
        </div>
      </div>

    </section>
  );
};

export default AxisHero;
