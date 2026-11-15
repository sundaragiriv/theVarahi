/**
 * PRACTICE — one of the three capability practices.
 *
 * Deliberately built on the Products page's structure and its CSS, because
 * that is the page on this site that reads clearly: every item says what it
 * is, who it is for, what it covers and how it starts, and nothing is
 * abstract. Reusing `vn-pp__*` rather than inventing a second card style is
 * the point — the two page types should feel like the same company wrote them.
 *
 * Areas that are still waiting on a commercial decision carry an owner TODO in
 * capabilities.ts. They render nothing here: an empty space is honest, an
 * invented duration is not.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../../components/Seo';
import PatternArt from '../../components/PatternArt';
import { practiceArt } from '../../data/solutions';
import { practices, practiceOrder, type PracticeKey } from '../../data/capabilities';
import { products } from '../../data/products';
import '../../styles/products-page.css';

const PracticePage: React.FC<{ practiceKey: PracticeKey }> = ({ practiceKey }) => {
  const practice = practices[practiceKey];
  const others = practiceOrder.filter((k) => k !== practiceKey).map((k) => practices[k]);

  return (
    <>
      <Seo
        title={practice.label}
        description={practice.lede.slice(0, 180)}
        path={practice.path}
      />

      <section className="vn-pp__hero vn-pp__hero--art">
        <div className="vn-pp__hero-art" aria-hidden="true">
          <PatternArt
            key={practiceKey}
            variant={practiceArt[practiceKey].variant}
            seed={practiceArt[practiceKey].seed}
            cell={13}
            speed={0.8}
          />
        </div>
        <div className="vn-container">
          <p className="vn-pp__kicker">{practice.kicker}</p>
          <h1 className="vn-pp__h1">{practice.headline}</h1>
          <p className="vn-pp__lede">{practice.lede}</p>

          <nav className="vn-pp__jump" aria-label="Jump to an area">
            {practice.areas.map((area) => (
              <a className="vn-pp__jumpLink" href={`#${area.id}`} key={area.id}>
                {area.name.split('—')[0].trim()}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="vn-section vn-pp__tier">
        <div className="vn-container">
          <div className="vn-pp__grid vn-pp__grid--areas">
            {practice.areas.map((area) => {
              const entry = area.startsWith
                ? products.find((p) => p.id === area.startsWith)
                : undefined;

              const body = (
                <>
                  <h3>{area.name}</h3>
                  <p className="vn-pp__line">{area.line}</p>

                  <p className="vn-pp__who">
                    <span>For</span>
                    {area.who}
                  </p>

                  <p className="vn-pp__detail">{area.detail}</p>

                  <div className="vn-pp__facts">
                    {area.facts.map((f) => (
                      <span key={f.label}>
                        <small>{f.label}</small>
                        <b>{f.value}</b>
                      </span>
                    ))}
                  </div>

                  {entry && (
                    <p className="vn-pp__who">
                      <span>Way in</span>
                      {entry.name}
                    </p>
                  )}

                  {area.path && (
                    <span className="vn-pp__more">
                      Read the detail
                      <ArrowRight size={16} strokeWidth={1.9} />
                    </span>
                  )}
                </>
              );

              return area.path ? (
                <Link className="vn-pp__card vn-pp__card--link" to={area.path} id={area.id} key={area.id}>
                  {body}
                </Link>
              ) : (
                <article className="vn-pp__card" id={area.id} key={area.id}>
                  {body}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* The other two practices. A buyer who landed on the wrong one should be
          able to leave in a single click rather than go back to the nav. */}
      <section className="vn-section vn-section--paper">
        <div className="vn-container vn-pp__method">
          <div>
            <p className="vn-eyebrow">The other two</p>
            <h2>One practice rarely arrives on its own.</h2>
            <p>
              {others.map((o) => o.label).join(' and ')} sit alongside this one. Most engagements
              touch more than a single practice, and they run on one backlog rather than as separate
              programmes.
            </p>
          </div>
          <div className="vn-pp__jump">
            {others.map((o) => (
              <Link className="vn-pp__jumpLink" to={o.path} key={o.key}>
                {o.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="vn-section vn-final-cta">
        <div className="vn-container vn-final-cta__row">
          <div>
            <p className="vn-eyebrow">Next</p>
            <h2>Packaged versions of this work have dates and prices.</h2>
          </div>
          <Link className="vn-pp__cta" to="/products">
            <span>See the products</span>
            <ArrowRight size={17} strokeWidth={2} />
          </Link>
        </div>
      </section>
    </>
  );
};

export default PracticePage;
