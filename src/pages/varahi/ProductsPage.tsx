/**
 * PRODUCTS — the portfolio.
 *
 * Replaces Approach in the nav. The method still exists and still matters, but
 * "here is our methodology" is a page every consultancy has and nobody reads;
 * "here is what you can buy, what it costs and when it lands" is a page almost
 * none of them will write, because it forces a commitment.
 *
 * Four tiers, and the status on every item is honest — three of the twelve are
 * still being built and say so. A portfolio that claims everything is shipping
 * is the fastest way to lose the first serious buyer.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../../components/Seo';
import HeroArt from '../../components/HeroArt';
import {
  productTierOrder,
  products,
  statusMeta,
  tierMeta,
} from '../../data/products';
import '../../styles/products-page.css';

const ProductsPage: React.FC = () => (
  <>
    <Seo
      title="Products — SAP Service &amp; Commerce Programmes, Assessments and Agents"
      description="Fixed-scope SAP programmes with dates and prices: Commerce Cloud upgrade in six months, service estate migration to S/4HANA, two-week assessments, reusable accelerators, and service agents on SAP BTP."
      path="/products"
    />

    <section className="vn-pp__hero">
      <HeroArt variant="bars" seed={54} />
      <div className="vn-container">
        <p className="vn-pp__kicker">The portfolio</p>
        <h1 className="vn-pp__h1">Things you can buy, with a date on them.</h1>
        <p className="vn-pp__lede">
          Most consulting is sold by the day against a scope nobody can see the end of. These are
          packaged: what is in, what is deliberately out, how long, and how it is priced. The
          exclusions are published, because on anything with a date the exclusions are the reason
          the date is real.
        </p>

        <nav className="vn-pp__jump" aria-label="Jump to a tier">
          {productTierOrder.map((tier) => (
            <a className="vn-pp__jumpLink" href={`#${tier}`} key={tier}>
              {tierMeta[tier].label}
              <span>{products.filter((p) => p.tier === tier).length}</span>
            </a>
          ))}
        </nav>
      </div>
    </section>

    {productTierOrder.map((tier) => {
      const inTier = products.filter((p) => p.tier === tier);
      return (
        <section className="vn-section vn-pp__tier" id={tier} key={tier}>
          <div className="vn-container">
            <div className="vn-pp__tierHead">
              <h2>{tierMeta[tier].label}</h2>
              <p>{tierMeta[tier].blurb}</p>
            </div>

            <div className="vn-pp__grid">
              {inTier.map((p) => {
                const body = (
                  <>
                    <div className="vn-pp__top">
                      <span className={`vn-pp__status vn-pp__status--${p.status}`}>
                        {statusMeta[p.status]}
                      </span>
                      {p.urgent && <span className="vn-pp__urgent">Deadline live</span>}
                    </div>

                    <h3>{p.name}</h3>
                    <p className="vn-pp__line">{p.line}</p>

                    <p className="vn-pp__who">
                      <span>For</span>
                      {p.who}
                    </p>

                    <p className="vn-pp__detail">{p.detail}</p>

                    <div className="vn-pp__facts">
                      {p.facts.map((f) => (
                        <span key={f.label}>
                          <small>{f.label}</small>
                          <b>{f.value}</b>
                        </span>
                      ))}
                    </div>

                    {p.path && (
                      <span className="vn-pp__more">
                        Read the detail
                        <ArrowRight size={16} strokeWidth={1.9} />
                      </span>
                    )}
                  </>
                );

                return p.path ? (
                  <Link className="vn-pp__card vn-pp__card--link" to={p.path} key={p.id}>
                    {body}
                  </Link>
                ) : (
                  <article className="vn-pp__card" key={p.id}>
                    {body}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      );
    })}

    {/* the method, which used to be its own nav item, now sits where it earns
        its place: as the reason the dates above are credible */}
    <section className="vn-section vn-section--paper">
      <div className="vn-container vn-pp__method">
        <div>
          <p className="vn-eyebrow">Why the dates hold</p>
          <h2>A guaranteed date is a delivery model, not a sales line.</h2>
          <p>
            Every programme above carries a date because of how the work is run: senior delivery with
            no pyramid, production from day one, and a scope freeze that converts honestly to time and
            materials the moment it moves — rather than a date quietly missed.
          </p>
        </div>
        <Link className="vn-pp__cta" to="/approach">
          <span>How we deliver</span>
          <ArrowRight size={17} strokeWidth={2} />
        </Link>
      </div>
    </section>

    <section className="vn-section vn-final-cta">
      <div className="vn-container vn-final-cta__row">
        <div>
          <p className="vn-eyebrow">Next</p>
          <h2>Not sure which one? Start with a two-week assessment.</h2>
        </div>
        <Link className="vn-pp__cta" to="/engage">
          <span>Talk to us</span>
          <ArrowRight size={17} strokeWidth={2} />
        </Link>
      </div>
    </section>
  </>
);

export default ProductsPage;
