/**
 * MegaMenu — the panels that open under the header.
 *
 * Not a list of links. Each panel answers the question a buyer has when they
 * point at that word:
 *   Solutions   "do you solve my problem?" — problems in their words, with a
 *               live preview of the answer as you move down the list.
 *   Practices   "what do you actually do?" — three practices, each with its
 *               areas named.
 *   Products    "what can I buy, and when?" — the four tiers, and the one
 *               with a deadline behind it.
 *   Workbench   "have you done it before?" — named engagements, each with
 *               its first measured figure.
 *
 * Every figure is read from the record, never typed here.
 */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import PatternArt from '../../components/PatternArt';
import { practices, practiceOrder } from '../../data/capabilities';
import { products, tierMeta, type ProductTier } from '../../data/products';
import { caseStudies, insights } from '../../data/content.generated';
import { industries, practiceArt, problems, roles } from '../../data/solutions';
import { record } from '../../data/record';

import type { MegaKey } from './megaKeys';

type PanelProps = { onNavigate: () => void };

const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------- Solutions */
const SolutionsPanel: React.FC<PanelProps> = ({ onNavigate }) => {
  const [focus, setFocus] = useState(problems[0].id);
  const p = problems.find((x) => x.id === focus) ?? problems[0];

  return (
    <div className="vn-mega__grid vn-mega__grid--solutions">
      <Link className="vn-mega__feature" to={`/solutions#${p.id}`} onClick={onNavigate}>
        <div className="vn-mega__feature-art">
          <AnimatePresence initial={false}>
            <motion.div
              key={p.id}
              className="vn-mega__feature-layer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <PatternArt variant={p.art.variant} seed={p.art.seed} cell={9} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="vn-mega__feature-copy">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: EASE }}
            >
              <p className="vn-mega__said">“{p.said}”</p>
              <p className="vn-mega__answer">{p.answer}</p>
            </motion.div>
          </AnimatePresence>
          <span className="vn-mega__go">
            See the answer <ArrowRight size={14} strokeWidth={1.9} />
          </span>
        </div>
      </Link>

      <div className="vn-mega__col">
        <p className="vn-mega__label">If this sounds familiar</p>
        <ul className="vn-mega__problems">
          {problems.map((x) => (
            <li key={x.id}>
              <Link
                to={`/solutions#${x.id}`}
                onClick={onNavigate}
                onMouseEnter={() => setFocus(x.id)}
                onFocus={() => setFocus(x.id)}
                className={x.id === focus ? 'is-lit' : undefined}
              >
                <span>{x.short}</span>
                <ArrowRight size={14} strokeWidth={1.9} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="vn-mega__col">
        <p className="vn-mega__label">By role</p>
        <ul className="vn-mega__links">
          {roles.map((r) => (
            <li key={r.id}>
              <Link to={`/solutions#role-${r.id}`} onClick={onNavigate}>
                {r.role}
              </Link>
            </li>
          ))}
        </ul>
        <p className="vn-mega__label">Where we have delivered</p>
        <ul className="vn-mega__links">
          {industries.map((i) => (
            <li key={i.slug}>
              <Link to={`/our-thinking/work/${i.slug}`} onClick={onNavigate}>
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link className="vn-mega__all" to="/solutions" onClick={onNavigate}>
          All solutions <ArrowRight size={14} strokeWidth={1.9} />
        </Link>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------- Practices */
const PracticesPanel: React.FC<PanelProps> = ({ onNavigate }) => (
  <div className="vn-mega__practices">
    <div className="vn-mega__grid vn-mega__grid--three">
      {practiceOrder.map((key) => {
        const pr = practices[key];
        return (
          <div className="vn-mega__practice" key={key}>
            <Link className="vn-mega__practice-head" to={pr.path} onClick={onNavigate}>
              <div className="vn-mega__practice-art">
                <PatternArt variant={practiceArt[key].variant} seed={practiceArt[key].seed} cell={8} />
              </div>
              <p className="vn-mega__label">{pr.kicker}</p>
              <p className="vn-mega__title">
                {pr.label}
                <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
              </p>
            </Link>
            <ul className="vn-mega__links">
              {pr.areas.map((a) => (
                <li key={a.id}>
                  <Link to={`${pr.path}#${a.id}`} onClick={onNavigate}>
                    {a.name.split('—')[0].trim()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
    <div className="vn-mega__foot">
      <Link to="/practice" onClick={onNavigate}>Why we exist</Link>
      <Link to="/approach" onClick={onNavigate}>How we deliver</Link>
      <Link to="/sap-commerce-upgrade" onClick={onNavigate} className="vn-mega__flag">
        Commerce Cloud upgrade — six months, or we finish at our cost
      </Link>
    </div>
  </div>
);

/* -------------------------------------------------------------- Products */
const tiers: ProductTier[] = ['programme', 'assessment', 'accelerator', 'agent'];

const ProductsPanel: React.FC<PanelProps> = ({ onNavigate }) => {
  const lead = products.find((x) => x.urgent) ?? products[0];
  return (
    <div className="vn-mega__grid vn-mega__grid--products">
      <Link className="vn-mega__feature" to={lead.path ?? '/products'} onClick={onNavigate}>
        <div className="vn-mega__feature-art">
          <PatternArt variant="bars" seed={41} cell={9} />
        </div>
        <div className="vn-mega__feature-copy">
          <p className="vn-mega__label">Has a deadline behind it</p>
          <p className="vn-mega__said">{lead.name}</p>
          <p className="vn-mega__answer">{lead.line}</p>
          <span className="vn-mega__go">
            The terms <ArrowRight size={14} strokeWidth={1.9} />
          </span>
        </div>
      </Link>
      <div className="vn-mega__tiers">
        {tiers.map((t) => (
          <Link className="vn-mega__tier" to={`/products#${t}`} onClick={onNavigate} key={t}>
            <p className="vn-mega__title">
              {tierMeta[t].label}
              <span className="vn-mega__count">{products.filter((x) => x.tier === t).length}</span>
            </p>
            <p className="vn-mega__blurb">{tierMeta[t].blurb}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------- Workbench */
const WorkbenchPanel: React.FC<PanelProps> = ({ onNavigate }) => {
  const work = record
    .map((r) => caseStudies.find((c) => c.slug === r.slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  return (
    <div className="vn-mega__grid vn-mega__grid--work">
      <div className="vn-mega__col">
        <p className="vn-mega__label">Engagements · the first figure from each</p>
        <ul className="vn-mega__cases">
          {work.map((c) => (
            <li key={c.slug}>
              <Link to={`/our-thinking/work/${c.slug}`} onClick={onNavigate}>
                <b>{c.metrics[0]?.value}</b>
                <span>
                  <em>{c.client.split('(')[0].trim()}</em>
                  {c.metrics[0]?.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="vn-mega__col">
        <p className="vn-mega__label">Arguments</p>
        <ul className="vn-mega__links vn-mega__links--long">
          {insights.slice(0, 4).map((i) => (
            <li key={i.slug}>
              <Link to={`/our-thinking/insights/${i.slug}`} onClick={onNavigate}>
                {i.title.split(':')[0]}
              </Link>
            </li>
          ))}
        </ul>
        <Link className="vn-mega__all" to="/our-thinking" onClick={onNavigate}>
          The whole workbench <ArrowRight size={14} strokeWidth={1.9} />
        </Link>
      </div>
    </div>
  );
};

const panels: Record<MegaKey, React.FC<PanelProps>> = {
  solutions: SolutionsPanel,
  practices: PracticesPanel,
  products: ProductsPanel,
  workbench: WorkbenchPanel,
};

type Props = {
  open: MegaKey | null;
  /** -1 / 1: which way the pointer travelled, so the content slides with it */
  direction: number;
  onNavigate: () => void;
  onEnter: () => void;
  onLeave: () => void;
};

const MegaMenu: React.FC<Props> = ({ open, direction, onNavigate, onEnter, onLeave }) => {
  const Panel = open ? panels[open] : null;
  return (
    <AnimatePresence>
      {open && Panel && (
        <motion.div
          className="vn-mega"
          id="vn-mega"
          initial={{ opacity: 0, y: -10, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.99 }}
          transition={{ duration: 0.32, ease: EASE }}
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
        >
          <motion.div className="vn-mega__panel" layout transition={{ duration: 0.38, ease: EASE }}>
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              <motion.div
                key={open}
                custom={direction}
                initial={{ opacity: 0, x: direction * 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -28 }}
                transition={{ duration: 0.34, ease: EASE }}
              >
                <Panel onNavigate={onNavigate} />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MegaMenu;
