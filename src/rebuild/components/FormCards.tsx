/**
 * FormCards — the FORM method as four drawn cards.
 *
 * Each card carries a single-weight line drawing of what that step actually
 * does: Frame reads the estate, Orchestrate joins SAP, AI and CX, Realize moves
 * work from backlog to live, Maintain keeps the pulse going after go-live.
 *
 * Motion is "just enough": when the section comes on screen the lines draw
 * themselves once, then each drawing loops one small movement. Loops run only
 * while the section is visible. Under reduced motion the drawings are still.
 *
 * Maintain is the only card with warm light in it — it is the step the
 * headline is about.
 */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { methodSteps } from '../../data/varahiVision';
import '../../styles/form-cards.css';

/* A path that draws itself on. `d` = stagger index. */
const P: React.FC<React.SVGProps<SVGPathElement> & { i?: number }> = ({ i = 0, className, style, ...rest }) => (
  <path
    pathLength={1}
    className={`vn-fc__ln${className ? ` ${className}` : ''}`}
    style={{ ...style, '--i': i } as React.CSSProperties}
    {...rest}
  />
);

const FrameArt = () => (
  <svg viewBox="30 10 370 180" aria-hidden="true">
    {/* the estate, as a document of record */}
    <P i={0} d="M140 26h150a8 8 0 0 1 8 8v132a8 8 0 0 1-8 8H140a8 8 0 0 1-8-8V34a8 8 0 0 1 8-8z" className="is-card" />
    <P i={1} d="M152 50h70" />
    <P i={2} d="M152 70h126" />
    <P i={3} d="M152 88h104" />
    <P i={4} d="M152 106h118" className="vn-fc__find" />
    <P i={5} d="M152 124h84" />
    <P i={6} d="M152 142h110" />
    {/* the lens that reads it */}
    <g className="vn-fc__lens">
      <P i={7} d="M268 92a26 26 0 1 1-52 0a26 26 0 1 1 52 0z" className="is-glass" />
      <P i={8} d="M261 111l22 22" />
    </g>
  </svg>
);

const ORCH_A = 'M118 62C170 62 190 140 215 146';
const ORCH_B = 'M312 62C260 62 240 140 215 146';
const ORCH_C = 'M140 50h150';

const OrchestrateArt = () => (
  <svg viewBox="30 10 370 180" aria-hidden="true">
    <P i={3} d={ORCH_C} className="is-wire" />
    <P i={4} d={ORCH_A} className="is-wire" />
    <P i={5} d={ORCH_B} className="is-wire" />
    {[
      { x: 70, y: 34, t: 'SAP' },
      { x: 314, y: 34, t: 'AI' },
      { x: 192, y: 134, t: 'CX' },
    ].map((n, k) => (
      <g key={n.t}>
        <P i={k} d={`M${n.x + 8} ${n.y}h30a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8h-30a8 8 0 0 1-8-8v-16a8 8 0 0 1 8-8z`} className="is-card" />
        <text x={n.x + 23} y={n.y + 21} className="vn-fc__tag">{n.t}</text>
      </g>
    ))}
    <circle r="3.5" className="vn-fc__pulse" style={{ offsetPath: `path('${ORCH_C}')` } as React.CSSProperties} />
    <circle r="3.5" className="vn-fc__pulse is-late" style={{ offsetPath: `path('${ORCH_A}')` } as React.CSSProperties} />
    <circle r="3.5" className="vn-fc__pulse is-later" style={{ offsetPath: `path('${ORCH_B}')` } as React.CSSProperties} />
  </svg>
);

const RealizeArt = () => (
  <svg viewBox="30 10 370 180" aria-hidden="true">
    <P i={0} d="M96 30h108a8 8 0 0 1 8 8v126a8 8 0 0 1-8 8H96a8 8 0 0 1-8-8V38a8 8 0 0 1 8-8z" className="is-card" />
    <P i={1} d="M226 30h108a8 8 0 0 1 8 8v126a8 8 0 0 1-8 8H226a8 8 0 0 1-8-8V38a8 8 0 0 1 8-8z" className="is-card" />
    <text x="98" y="50" className="vn-fc__tag is-left">BACKLOG</text>
    <text x="228" y="50" className="vn-fc__tag is-left">LIVE</text>
    <P i={2} d="M102 112h80" className="is-chip" />
    <P i={3} d="M102 136h64" className="is-chip" />
    <P i={4} d="M232 88h70" className="is-chip" />
    <P i={5} d="M232 112h88" className="is-chip" />
    {/* the one that ships, on a loop */}
    <g className="vn-fc__ship">
      <P i={6} d="M102 88h76" className="is-chip is-hot" />
    </g>
    <P i={7} d="M318 140l8 8 16-18" className="vn-fc__tick" />
  </svg>
);

const BEAT = 'M40 172h70l10-14 12 26 10-12h60l10-14 12 26 10-12h146';

const MaintainArt = () => (
  <svg viewBox="30 10 370 180" aria-hidden="true">
    {/* the sun that does not set */}
    <P i={0} d="M175 150a40 40 0 0 1 80 0" className="is-sun" />
    <P i={1} d="M215 92v-12M172 108l-8-8M258 108l8-8" className="is-sun is-rays" />
    <P i={2} d="M40 150h350" className="is-horizon" />
    {/* the platform's pulse, still running long after go-live */}
    <P i={3} d={BEAT} className="is-track" />
    <P i={3} d={BEAT} className="vn-fc__beat" />
  </svg>
);

const ART = [FrameArt, OrchestrateArt, RealizeArt, MaintainArt];

const FormCards: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setLive(e.isIntersecting);
        if (e.isIntersecting) setOn(true);
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="vn-section vn-fc"
      data-on={on ? '' : undefined}
      data-live={live ? '' : undefined}
      aria-labelledby="vn-fc-title"
    >
      <div className="vn-container">
        <div className="vn-fc__head">
          <p className="vn-eyebrow">How we stay</p>
          <h2 id="vn-fc-title">
            Four steps. <span>The fourth is the one nobody sells you.</span>
          </h2>
        </div>

        <div className="vn-fc__grid">
          {methodSteps.map((step, i) => {
            const Art = ART[i];
            const hold = i === methodSteps.length - 1;
            return (
              <Link
                to="/approach"
                className={`vn-fc__card${hold ? ' is-hold' : ''}`}
                key={step.letter}
              >
                <div className="vn-fc__art">
                  <Art />
                </div>
                <div className="vn-fc__foot">
                  <p className="vn-fc__meta">
                    <span>{step.letter}</span>
                    {step.meta}
                  </p>
                  <h3>
                    {step.label}
                    <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
                  </h3>
                  <p className="vn-fc__text">{step.gets}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FormCards;
