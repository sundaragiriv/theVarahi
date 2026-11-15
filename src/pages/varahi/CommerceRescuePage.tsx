/**
 * COMMERCE RESCUE — the SAP Commerce Cloud upgrade programme.
 *
 * This page is not a service description. It exists because a dated support
 * cliff has already passed and a population of enterprises is stranded behind
 * it right now. So it opens on the dates, lets the reader locate themselves,
 * then goes deeper into the actual work than a marketing page normally would —
 * because the buyer here is technical, is already angry, and can tell within
 * two paragraphs whether the author has done this.
 *
 * Every deadline stated is SAP's own support policy. Nothing is invented, and
 * where a number depends on the estate it says so rather than guessing.
 */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Seo from '../../components/Seo';
import DetailSheet from '../../rebuild/components/DetailSheet';
import '../../styles/rescue-page.css';

/** Where the reader might be. Self-identification beats persuasion. */
const WHERE_YOU_ARE = [
  {
    state: 'You are on 2205 or older',
    what: 'Official support ended in July 2026. You are on extended support at higher cost and slower resolution, or on nothing at all.',
    grade: 'out',
  },
  {
    state: 'Your builds still target JDK 17',
    what: 'From 31 August 2026 SAP accepts new builds on JDK 21 only. Your existing deployment keeps running. Your ability to ship a change does not.',
    grade: 'out',
  },
  {
    state: 'You are still on-premise',
    what: 'Two moves stacked on one another — the platform move to CCv2 and the version move. They can be sequenced. They should not be attempted as one.',
    grade: 'hard',
  },
  {
    state: 'You are current, with a heavy custom estate',
    what: 'Continuous innovation means the upgrade is now a rhythm, not an event. The question is whether your extensions can survive it without a programme each time.',
    grade: 'ok',
  },
];

/** The honest breakdown of where eighteen months actually goes. */
const WHERE_TIME_GOES = [
  {
    phase: 'Discovery and dependency mapping',
    normal: '6–10 weeks',
    ours: '2 weeks',
    why: 'Most of this is inventory: which extensions exist, what they touch, which APIs they call, what is dead. That is analysis of a codebase against a known target — the single most compressible activity in the whole programme.',
    ai: true,
  },
  {
    phase: 'Deprecated and removed API replacement',
    normal: '10–16 weeks',
    ours: '3–5 weeks',
    why: 'Mechanical, high-volume, well-specified: find every call to something that no longer exists and replace it with the supported equivalent. Tedious for a team of people. Fast under supervision.',
    ai: true,
  },
  {
    phase: 'JDK and framework currency',
    normal: '4–8 weeks',
    ours: '2–3 weeks',
    why: 'JDK 21 plus the Spring and library versions that come with it. Bounded and well-documented, but it surfaces every place your custom code relied on behaviour that was never contractual.',
    ai: true,
  },
  {
    phase: 'Custom extension refactoring',
    normal: '12–20 weeks',
    ours: '6–10 weeks',
    why: 'The part that needs judgement. Some extensions get refactored, some get retired, and deciding which is which is architecture, not automation. This is where an experienced architect earns the timeline.',
    ai: false,
  },
  {
    phase: 'Storefront decision and work',
    normal: '8 weeks – 6 months',
    ours: 'Out of scope',
    why: 'Accelerator to Composable Storefront is a re-platform, not an upgrade. It is a real decision and often the right one — but if it is inside the same programme, no six-month guarantee is honest. We scope it separately.',
    ai: false,
  },
  {
    phase: 'Search, data and integration currency',
    normal: '6–10 weeks',
    ours: '3–4 weeks',
    why: 'Solr version and full reindex, type-system and ImpEx changes, OCC exposure, and every downstream integration that was quietly depending on a payload shape.',
    ai: true,
  },
  {
    phase: 'Test, hardening, cutover',
    normal: '8–12 weeks',
    ours: '6–8 weeks',
    why: 'Barely compressible and we do not pretend otherwise. Regression breadth is the safety margin on a programme like this, and it is the last place to look for time.',
    ai: false,
  },
];

/** In and out, stated before anyone asks. Scope discipline is what makes the date real. */
const SCOPE_IN = [
  'Version currency to a supported release',
  'JDK 21 and framework alignment',
  'Deprecated and removed API replacement',
  'Custom extension refactor or retirement',
  'Build manifest and pipeline currency',
  'Solr upgrade and reindex',
  'Type system and ImpEx remediation',
  'Backoffice and Cockpit customisations',
  'OCC / API surface currency',
  'Regression, performance and cutover',
];

const SCOPE_OUT = [
  'Accelerator → Composable Storefront replatform',
  'New commerce functionality or features',
  'Business process redesign',
  'On-premise → CCv2 platform move (sequenced separately)',
  'ERP or CX integration redesign',
  'Catalogue, pricing or data model redesign',
];

const CommerceRescuePage: React.FC = () => {
  const [openScope, setOpenScope] = useState(false);

  return (
    <>
      <Seo
        title="SAP Commerce Cloud Upgrade — CCv2, JDK 21 & 2205 End of Support"
        description="SAP Commerce Cloud 2205 lost support in July 2026 and new builds require JDK 21. Commerce Rescue is a scoped, fixed-price technical upgrade delivered in six months against a 12–18 month industry norm."
        path="/sap-commerce-upgrade"
      />

      {/* ---------- the dates, first, because they are the whole reason ---------- */}
      <section className="vn-rsc__hero">
        <div className="vn-container">
          <p className="vn-rsc__kicker">Commerce Rescue · SAP Commerce Cloud</p>
          <h1 className="vn-rsc__h1">
            Support ended in July. New builds stop at JDK&nbsp;21. The usual fix takes eighteen months.
          </h1>
          <p className="vn-rsc__lede">
            We do the technical upgrade in six, fixed price, or we finish at our cost. Not a
            re-platform and not a redesign — version currency, done properly, by people who have
            taken some of the most heavily customised Commerce estates in the world through it.
          </p>

          <div className="vn-rsc__dates">
            <div className="vn-rsc__date vn-rsc__date--past">
              <span>End of July 2026</span>
              <b>2205 support ended</b>
              <small>Extended support only — higher cost, slower resolution</small>
            </div>
            <div className="vn-rsc__date vn-rsc__date--now">
              <span>31 August 2026</span>
              <b>JDK 21 required for new builds</b>
              <small>Running deployments continue. Shipping a change does not.</small>
            </div>
            <div className="vn-rsc__date">
              <span>Industry benchmark</span>
              <b>12–18 months</b>
              <small>Complex B2B CCv2 migration, typical</small>
            </div>
          </div>

          <div className="vn-rsc__acts">
            <Link className="vn-rsc__cta" to="/engage">
              <span>Get a scoped date</span>
              <ArrowRight size={17} strokeWidth={2} />
            </Link>
            <button className="vn-rsc__quiet" type="button" onClick={() => setOpenScope(true)}>
              See exactly what is in and out
              <ArrowUpRight size={16} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </section>

      {/* ---------- let them locate themselves ---------- */}
      <section className="vn-section">
        <div className="vn-container">
          <p className="vn-eyebrow">Find yourself on this list</p>
          <h2 className="vn-rsc__h2">Not everyone reading this has the same problem.</h2>

          <div className="vn-rsc__states">
            {WHERE_YOU_ARE.map((row) => (
              <article className={`vn-rsc__state vn-rsc__state--${row.grade}`} key={row.state}>
                <h3>{row.state}</h3>
                <p>{row.what}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- the depth section ---------- */}
      <section className="vn-section vn-section--paper">
        <div className="vn-container">
          <p className="vn-eyebrow">The honest arithmetic</p>
          <h2 className="vn-rsc__h2">
            Why it takes eighteen months, and which of those months are actually compressible.
          </h2>
          <p className="vn-rsc__note">
            A guarantee is only credible if you can show your working. Rows marked{' '}
            <span className="vn-rsc__aiTag">AI-accelerated</span> are where machine assistance under
            architect supervision genuinely changes the arithmetic. The rest is judgement and testing,
            and we do not claim to have compressed those.
          </p>

          <div className="vn-rsc__table" role="table">
            <div className="vn-rsc__tr vn-rsc__tr--head" role="row">
              <span role="columnheader">Phase</span>
              <span role="columnheader">Typical</span>
              <span role="columnheader">Ours</span>
            </div>
            {WHERE_TIME_GOES.map((row) => (
              <div className="vn-rsc__tr" role="row" key={row.phase}>
                <div className="vn-rsc__phase">
                  <b>
                    {row.phase}
                    {row.ai && <span className="vn-rsc__aiTag">AI-accelerated</span>}
                  </b>
                  <p>{row.why}</p>
                </div>
                <span className="vn-rsc__num vn-rsc__num--was">{row.normal}</span>
                <span className="vn-rsc__num vn-rsc__num--is">{row.ours}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- the guarantee, with its conditions visible ---------- */}
      <section className="vn-section">
        <div className="vn-container vn-rsc__gtee">
          <div>
            <p className="vn-eyebrow">The guarantee</p>
            <h2 className="vn-rsc__h2">Six months, or we finish at our cost.</h2>
            <p>
              Stated with its conditions attached, because a guarantee with hidden conditions is a
              sales tactic and one with visible conditions is a contract.
            </p>
          </div>
          <ol className="vn-rsc__terms">
            <li>
              <b>The clock starts at scope freeze.</b>
              <span>
                Technical upgrade only. If process change, new features or a storefront replatform
                enter the scope, the work converts to time and materials and the date is renegotiated
                openly rather than quietly missed.
              </span>
            </li>
            <li>
              <b>Your obligations are named and dated.</b>
              <span>
                Environment access, decision turnaround, and test resource, agreed up front. Most
                missed dates on programmes like this are not the vendor&rsquo;s, and the contract
                should say so in both directions.
              </span>
            </li>
            <li>
              <b>The remedy is bounded and real.</b>
              <span>
                If we overrun our own scope we complete it at our cost, capped at a defined number of
                weeks. We will not promise money back on a fixed-price migration — nobody who has
                delivered one would.
              </span>
            </li>
          </ol>
        </div>
      </section>

      {/* ---------- who does it ---------- */}
      <section className="vn-section vn-section--paper">
        <div className="vn-container vn-rsc__who">
          <div>
            <p className="vn-eyebrow">Who delivers it</p>
            <h2 className="vn-rsc__h2">Varahi delivers. Not a named individual you never see again.</h2>
            <p>
              A dedicated Varahi delivery team, not a staffing pool assembled per project. Deep
              Commerce platform engineers who have taken heavily customised estates through upgrades
              before, working to an architecture set by the principal who scopes your engagement — the
              same model that applies to everything else we do.
            </p>
            <p>
              The commerce record behind it runs from enterprise-scale Commerce and Hybris
              architecture at <b>Apple</b>, multi-region rollouts for <b>Costco</b>, B2B and B2C
              platforms at <b>Pearson</b>, <b>Idaho Power</b> and <b>H.B. Fuller</b>, and running the
              SAP Commerce and CX practice at TA&nbsp;Digital.
            </p>
          </div>
          <div className="vn-rsc__whoStats">
            <span><b>2004</b>SAP commerce and CX work since</span>
            <span><b>6 months</b>Scoped technical upgrade</span>
            <span><b>Fixed</b>Price, agreed before we start</span>
          </div>
        </div>
      </section>

      {/* ---------- when not to call us ---------- */}
      <section className="vn-section">
        <div className="vn-container">
          <p className="vn-eyebrow">Before you call</p>
          <h2 className="vn-rsc__h2">Three situations where we are the wrong answer.</h2>
          <div className="vn-rsc__not">
            <article>
              <b>You want a new storefront</b>
              <p>
                Composable Storefront is a re-platform with a design and content workstream attached.
                It is often the right move — but it is a different programme, and anyone quoting it
                inside a six-month upgrade is selling you a date they cannot keep.
              </p>
            </article>
            <article>
              <b>You are replacing Commerce entirely</b>
              <p>
                If the decision is to leave SAP Commerce, you need a selection and migration partner,
                not an upgrade team. We will tell you that on the first call rather than the third.
              </p>
            </article>
            <article>
              <b>Your problem is really the ERP</b>
              <p>
                If the pain is order flow, pricing or availability rather than the platform version,
                the upgrade will not fix it. That is a different conversation and one we would rather
                have honestly.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="vn-section vn-final-cta">
        <div className="vn-container vn-final-cta__row">
          <div>
            <p className="vn-eyebrow">Next</p>
            <h2>Send us your manifest and extension list. We will come back with a date.</h2>
          </div>
          <Link className="vn-rsc__cta" to="/engage">
            <span>Start there</span>
            <ArrowRight size={17} strokeWidth={2} />
          </Link>
        </div>
      </section>

      <DetailSheet
        open={openScope}
        onClose={() => setOpenScope(false)}
        kicker="Scope"
        title="What is in, and what is deliberately not."
      >
        <div className="vn-rsc__scope">
          <div>
            <p className="vn-rsc__scopeLabel vn-rsc__scopeLabel--in">In scope</p>
            <ul>
              {SCOPE_IN.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="vn-rsc__scopeLabel vn-rsc__scopeLabel--out">Out of scope</p>
            <ul>
              {SCOPE_OUT.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="vn-rsc__scopeNote">
          The right-hand column is why the left-hand column can carry a date. Everything excluded here
          is real work we do — it is simply scoped, priced and run as its own engagement rather than
          smuggled into a guarantee.
        </p>
      </DetailSheet>
    </>
  );
};

export default CommerceRescuePage;
