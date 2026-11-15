/**
 * SOLUTIONS — the site read from the buyer's side.
 *
 * The flow is the argument: the problem in your words → what is underneath
 * it → what we do → where it starts → what it moved last time. Every link in
 * that chain resolves to something that already exists: an area in
 * capabilities.ts, a product in products.ts, a figure in a case study. If a
 * link is missing, the chain is shorter — it is never filled with a guess.
 */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Seo from '../../components/Seo';
import PatternArt from '../../components/PatternArt';
import RevealLines from '../../rebuild/components/RevealLines';
import { practices } from '../../data/capabilities';
import { products } from '../../data/products';
import { caseStudies, insights } from '../../data/content.generated';
import { industries, problems, roles, type Problem } from '../../data/solutions';
import '../../styles/solutions-page.css';

const resolve = (p: Problem) => {
  const practice = practices[p.practice];
  const area = practice.areas.find((a) => a.id === p.areaId);
  const product = p.startsWith ? products.find((x) => x.id === p.startsWith) : undefined;
  const study = p.proof ? caseStudies.find((c) => c.slug === p.proof!.slug) : undefined;
  const metric = study?.metrics.find((m) => m.label === p.proof!.label);
  const commitment = area?.facts.find((f) => f.label === 'Commitment');
  const read = p.read ? insights.find((i) => i.slug === p.read) : undefined;
  return { practice, area, product, study, metric, commitment, read };
};

const ProblemBlock: React.FC<{ p: Problem; i: number }> = ({ p, i }) => {
  const { practice, area, product, study, metric, commitment, read } = resolve(p);

  return (
    <article className="vn-sol__problem" id={p.id} data-i={i}>
      <div className="vn-sol__frame vn-art-frame">
        <PatternArt variant={p.art.variant} seed={p.art.seed} cell={12} />
        <p className="vn-sol__num">{String(i + 1).padStart(2, '0')}</p>
        <h2 className="vn-sol__said">“{p.said}”</h2>
      </div>

      <ol className="vn-sol__chain">
        <li>
          <span className="vn-sol__step">Underneath</span>
          <p>{p.under}</p>
        </li>
        <li>
          <span className="vn-sol__step">What we do</span>
          <p>{p.answer}</p>
          {area && (
            <Link className="vn-sol__area" to={`${practice.path}#${area.id}`}>
              {practice.label} · {area.name.split('—')[0].trim()}
              <ArrowUpRight size={14} strokeWidth={1.8} />
            </Link>
          )}
        </li>
        {product && (
          <li>
            <span className="vn-sol__step">Where it starts</span>
            <p>
              <b>{product.name}</b> — {product.line}
            </p>
          </li>
        )}
      </ol>

      {(metric || commitment || read) && (
        <div className="vn-sol__proof">
          {metric && study ? (
            <Link to={`/our-thinking/work/${study.slug}`}>
              <b className={metric.value.length > 7 ? 'is-phrase' : undefined}>{metric.value}</b>
              <span>
                {metric.label} — measured on {study.client.split('(')[0].trim()}
                <ArrowRight size={14} strokeWidth={1.9} />
              </span>
            </Link>
          ) : commitment ? (
            <Link to={area?.path ?? practice.path}>
              <b className="is-phrase">{commitment.value}</b>
              <span>
                The published commitment, with its exclusions
                <ArrowRight size={14} strokeWidth={1.9} />
              </span>
            </Link>
          ) : read ? (
            <Link to={`/our-thinking/insights/${read.slug}`}>
              <b className="is-phrase">{read.title.split(':')[0]}</b>
              <span>
                Our argument on it, in full
                <ArrowRight size={14} strokeWidth={1.9} />
              </span>
            </Link>
          ) : null}
        </div>
      )}
    </article>
  );
};

const SolutionsPage: React.FC = () => {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const blocks = listRef.current?.querySelectorAll<HTMLElement>('.vn-sol__problem');
    if (!blocks) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    blocks.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Seo
        title="Solutions — SAP, AI and service problems we solve"
        description="Start from the problem: an ECC deadline, low first-time fix, slow quotes, an out-of-support Commerce Cloud, a stalled AI pilot. What is underneath each, what we do, and what it moved last time."
        path="/solutions"
      />

      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section className="vn-sol__hero vn-hero-bleed">
        <div className="vn-sol__hero-art" aria-hidden="true">
          <PatternArt variant="horizon" seed={35} cell={14} speed={0.8} />
        </div>
        <div className="vn-container vn-sol__hero-inner">
          <p className="vn-eyebrow">Solutions</p>
          <h1>
            <span>Tell us what&rsquo;s breaking.</span>
            <em>We&rsquo;ll show you what fixed it.</em>
          </h1>
          <p className="vn-sol__lede">
            Start from the problem, not from our org chart. Each one below runs the same way: what is
            underneath it, what we do about it, where the work starts, and what it moved the last time.
          </p>

          <div className="vn-sol__picker" role="group" aria-label="Jump to a problem">
            <span className="vn-sol__picker-label">Right now,</span>
            {problems.map((p) => (
              <a key={p.id} href={`#${p.id}`} className="vn-sol__chip">
                {p.short}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── BY PROBLEM ─────────────────────────────────────────────────── */}
      <section className="vn-section vn-sol__list" aria-label="Problems we solve">
        <div className="vn-container vn-sol__layout" data-no-reveal>
          <nav className="vn-sol__index" aria-label="Problems">
            <p className="vn-eyebrow">If this sounds familiar</p>
            <ol>
              {problems.map((p, i) => (
                <li key={p.id} className={i === active ? 'is-active' : undefined}>
                  <a href={`#${p.id}`}>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {p.short}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="vn-sol__problems" ref={listRef}>
            {problems.map((p, i) => (
              <ProblemBlock p={p} i={i} key={p.id} />
            ))}
          </div>
        </div>
      </section>

      {/* ── BY ROLE ────────────────────────────────────────────────────── */}
      <section className="vn-section vn-section--paper vn-sol__roles" aria-labelledby="vn-sol-roles">
        <div className="vn-container">
          <p className="vn-eyebrow" id="vn-sol-roles">
            By the seat you sit in
          </p>
          <RevealLines lines={['The same estate,', 'four different problems.']} />
          <div className="vn-sol__role-grid">
            {roles.map((r) => (
              <article className="vn-sol__role" id={`role-${r.id}`} key={r.id}>
                <h3>{r.role}</h3>
                <p>{r.line}</p>
                <ul>
                  {r.problems.map((id) => {
                    const p = problems.find((x) => x.id === id)!;
                    return (
                      <li key={id}>
                        <a href={`#${id}`}>
                          {p.short}
                          <ArrowRight size={13} strokeWidth={1.9} />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── BY INDUSTRY ────────────────────────────────────────────────── */}
      <section className="vn-section vn-sol__inds" aria-labelledby="vn-sol-inds">
        <div className="vn-container">
          <p className="vn-eyebrow" id="vn-sol-inds">
            Where we have delivered
          </p>
          <RevealLines lines={['Five industries.', 'Every one has a name on it.']} />
          <div className="vn-sol__ind-row" data-no-reveal>
            {industries.map((ind) => {
              const s = caseStudies.find((c) => c.slug === ind.slug);
              if (!s) return null;
              const m = s.metrics[0];
              return (
                <Link className="vn-sol__ind" to={`/our-thinking/work/${s.slug}`} key={ind.slug}>
                  <PatternArt variant={ind.art.variant} seed={ind.art.seed} cell={10} />
                  <div className="vn-sol__ind-copy">
                    <p className="vn-sol__ind-label">{ind.label}</p>
                    <p className="vn-sol__ind-client">{s.client.split('(')[0].trim()}</p>
                    {m && (
                      <p className="vn-sol__ind-fig">
                        <b>{m.value}</b> {m.label}
                      </p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CLOSE ──────────────────────────────────────────────────────── */}
      <section className="vn-section vn-sol__close">
        <div className="vn-sol__close-art" aria-hidden="true">
          <PatternArt variant="rings" seed={9} cell={14} speed={0.7} />
        </div>
        <div className="vn-container vn-sol__close-inner">
          <p className="vn-eyebrow">Not on the list?</p>
          <h2>Most of what we are brought isn&rsquo;t. Describe yours.</h2>
          <p>
            One conversation with the architect who would run the work. If we are the wrong answer, you
            will hear that in the first call.
          </p>
          <Link className="vn-button vn-button--primary" to="/engage">
            <span>Describe the problem</span>
            <ArrowRight size={17} strokeWidth={1.8} />
          </Link>
        </div>
      </section>
    </>
  );
};

export default SolutionsPage;
