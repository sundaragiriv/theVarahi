/**
 * SERVICE — the flagship category page.
 *
 * Every serious engagement in the record is service: Sciens, Zoox, Yaskawa,
 * Carestream, Carlisle, Honeywell, PerkinElmer, Oki. The site never said the
 * word. This page makes service the category and everything else a view of it.
 *
 * The depth device here is the boundary map. The single most common confusion
 * in SAP service is which product does what — S/4 Service, Service Cloud, FSM,
 * EAM and Asset Manager overlap enough that most buyers cannot draw the line,
 * and most vendors will not draw it for them because the ambiguity sells
 * licences. Drawing it clearly is the fastest possible proof of expertise.
 */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Seo from '../../components/Seo';
import DetailSheet from '../../rebuild/components/DetailSheet';
import { caseStudies } from '../../data/content.generated';
import '../../styles/service-page.css';

/** Which product owns which job. The line most buyers cannot draw. */
const BOUNDARY = [
  {
    product: 'S/4HANA Service',
    owns: 'The commercial spine',
    detail:
      'Service contracts, entitlements, service orders and confirmations, in-house repair, warranty, and the billing that comes off all of it. If money moves, it moves here.',
    watch: 'The successor to ECC Customer Service. CS is not the strategic path forward.',
  },
  {
    product: 'SAP EAM / PM',
    owns: 'The asset itself',
    detail:
      'Functional locations, equipment master, maintenance plans, preventive schedules. Your own assets and the plant they sit in.',
    watch: 'Where installed base gets confused with equipment master. They are not the same object.',
  },
  {
    product: 'SAP FSM',
    owns: 'The technician and the visit',
    detail:
      'Scheduling and dispatch, skills and certification matching, mobile execution with genuine offline, SmartForms, time and material capture at the point of work.',
    watch: 'FSM is where adoption is won or lost. If technicians will not use it, nothing upstream matters.',
  },
  {
    product: 'SAP Asset Manager',
    owns: 'Mobile maintenance',
    detail:
      'The mobile face of EAM for your own maintenance workforce — work orders, notifications, inspections on the asset.',
    watch: 'Frequently confused with FSM. Different workforce, different job, different answer.',
  },
  {
    product: 'Service Cloud V2',
    owns: 'The customer-facing front door',
    detail:
      'Omnichannel case and ticket management, SLA tracking, the interaction before it becomes a dispatch or a service order.',
    watch: 'Not a replacement for S/4 Service. It is the channel, not the ledger.',
  },
  {
    product: 'BTP · Integration Suite',
    owns: 'Everything between them',
    detail:
      'The iFlows, events and extensions holding the five above together. Master data, installed base and entitlement synchronised without touching the core.',
    watch: 'This is where the seams appear, and where most programmes quietly fail.',
  },
];

/** The decisions that actually set the cost of a service estate. */
const DECISIONS = [
  {
    q: 'Are you moving off ECC Customer Service?',
    a: 'CS is not the forward path. S/4HANA Service Management is, and the move is a re-architecture rather than a technical migration — the object model, the pricing and the billing all change shape.',
  },
  {
    q: 'Is your installed base trustworthy?',
    a: 'Orphaned serials, missing contract links and duplicate assets are the silent cause of failed service transformations. Everything downstream — entitlement, dispatch, billing — inherits whatever is wrong here.',
  },
  {
    q: 'Do you know warranty from billable at the point of dispatch?',
    a: 'If that call is made after the visit, the margin is already gone. Entitlement checking before dispatch is the single highest-return decision in most service estates.',
  },
  {
    q: 'Can the technician work with no signal?',
    a: 'Basements, plant rooms, shielded test bays, remote sites. Offline is not a feature checkbox; it decides whether the field workforce adopts the system at all.',
  },
  {
    q: 'Does finance recognise what the field records?',
    a: 'Resource-related billing works when time, parts and travel land in a shape finance already agrees with. When they do not, every month closes with a reconciliation argument.',
  },
];

const ServicePage: React.FC = () => {
  const [openMap, setOpenMap] = useState(false);
  const serviceWork = caseStudies.filter((entry) =>
    ['zoox-autonomous-fleet-service', 'yaskawa-robotics-service-transformation', 'carestream-capital-equipment-service'].includes(entry.slug)
  );

  return (
    <>
      <Seo
        title="SAP Service Architecture — S/4HANA Service, FSM, EAM & Service Cloud"
        description="Service architecture on SAP: S/4HANA Service Management, Field Service Management, EAM and Service Cloud under one architect. 12+ S/4 Service and FSM builds across autonomous fleets, robotics, HVAC and medical capital equipment."
        path="/service"
      />

      <section className="vn-svc__hero">
        <div className="vn-container">
          <p className="vn-svc__kicker">The practice</p>
          <h1 className="vn-svc__h1">Service is the hard part. We architect all of it.</h1>
          <p className="vn-svc__lede">
            S/4HANA Service, Field Service Management, EAM and Service Cloud under one architect —
            not four specialists and an integration problem. It is the module every programme
            underestimates at scoping and nobody wants to own at go-live.
          </p>

          <div className="vn-svc__stats">
            <span><b>12+</b>S/4 Service &amp; FSM builds</span>
            <span><b>2004</b>SAP service work since</span>
            <span><b>One</b>Architect across all four</span>
          </div>

          <div className="vn-svc__acts">
            <Link className="vn-svc__cta" to="/engage">
              <span>Start with an assessment</span>
              <ArrowRight size={17} strokeWidth={2} />
            </Link>
            <button className="vn-svc__quiet" type="button" onClick={() => setOpenMap(true)}>
              Which product owns what
              <ArrowUpRight size={16} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </section>

      {/* ---------- the depth device: the boundary map ---------- */}
      <section className="vn-section">
        <div className="vn-container">
          <p className="vn-eyebrow">The line nobody draws for you</p>
          <h2 className="vn-svc__h2">
            Five SAP products claim service. Here is what each one actually owns.
          </h2>
          <p className="vn-svc__note">
            This is the most expensive confusion in SAP service, and it is rarely cleared up in a
            sales cycle — the ambiguity sells licences. Getting the boundary wrong means paying twice
            for one capability and still having a gap.
          </p>

          <div className="vn-svc__map">
            {BOUNDARY.map((row) => (
              <article className="vn-svc__row" key={row.product}>
                <div className="vn-svc__rowHead">
                  <b>{row.product}</b>
                  <span>{row.owns}</span>
                </div>
                <p className="vn-svc__rowDetail">{row.detail}</p>
                <p className="vn-svc__rowWatch">{row.watch}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- decisions ---------- */}
      <section className="vn-section vn-section--paper">
        <div className="vn-container">
          <p className="vn-eyebrow">What sets the cost</p>
          <h2 className="vn-svc__h2">Five decisions that determine what your service estate costs to run.</h2>

          <ol className="vn-svc__dec">
            {DECISIONS.map((d) => (
              <li key={d.q}>
                <h3>{d.q}</h3>
                <p>{d.a}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- proof ---------- */}
      {serviceWork.length > 0 && (
        <section className="vn-section">
          <div className="vn-container">
            <p className="vn-eyebrow">Where we have done this</p>
            <div className="vn-tiles">
              {serviceWork.map((entry) => (
                <Link className="vn-tile" to={`/our-thinking/work/${entry.slug}`} key={entry.slug}>
                  <p className="vn-tile__top">
                    <span>{entry.year}</span>
                    <span>{entry.industry}</span>
                  </p>
                  <p className="vn-tile__client">{entry.client}</p>
                  <h3>{entry.title}</h3>
                  {entry.metrics[0] && (
                    <p className="vn-tile__fig">
                      <strong>{entry.metrics[0].value}</strong>
                      <small>{entry.metrics[0].label}</small>
                    </p>
                  )}
                </Link>
              ))}
            </div>
            <p className="vn-svc__note" style={{ marginTop: '1.4rem' }}>
              Plus HVAC and building systems, commercial roofing, rail and infrastructure, and
              regulated medical capital equipment. The pattern repeats: complex assets, service
              contracts, technicians who need the right answer on the first visit, and a finance team
              that needs all of it to reconcile.
            </p>
          </div>
        </section>
      )}

      {/* ---------- the three views ---------- */}
      <section className="vn-section vn-section--paper">
        <div className="vn-container">
          <p className="vn-eyebrow">Three views of one problem</p>
          <h2 className="vn-svc__h2">Not three practices. Three ways of looking at service.</h2>
          <nav className="vn-svc__views" aria-label="The three layers">
            <Link className="vn-svc__view" to="/sap">
              <b>SAP</b>
              <span>The estate service runs on</span>
              <ArrowRight size={17} strokeWidth={1.8} />
            </Link>
            <Link className="vn-svc__view" to="/cx">
              <b>CX</b>
              <span>What the customer and the technician experience</span>
              <ArrowRight size={17} strokeWidth={1.8} />
            </Link>
            <Link className="vn-svc__view" to="/ai">
              <b>AI</b>
              <span>What turns service from reactive to predictive</span>
              <ArrowRight size={17} strokeWidth={1.8} />
            </Link>
          </nav>
        </div>
      </section>

      <section className="vn-section vn-final-cta">
        <div className="vn-container vn-final-cta__row">
          <div>
            <p className="vn-eyebrow">Next</p>
            <h2>Two weeks, fixed fee, and you leave with a decision map.</h2>
          </div>
          <Link className="vn-svc__cta" to="/engage">
            <span>Book an assessment</span>
            <ArrowRight size={17} strokeWidth={2} />
          </Link>
        </div>
      </section>

      <DetailSheet
        open={openMap}
        onClose={() => setOpenMap(false)}
        kicker="Boundary map"
        title="Which SAP product owns which part of service."
      >
        <div className="vn-svc__sheet">
          {BOUNDARY.map((row) => (
            <div key={row.product}>
              <b>{row.product}</b>
              <span>{row.owns}</span>
              <p>{row.detail}</p>
            </div>
          ))}
        </div>
        <p className="vn-svc__note" style={{ marginTop: '1.3rem' }}>
          If a vendor cannot draw this line for you in one meeting, they are going to sell you two of
          them for the same job.
        </p>
      </DetailSheet>
    </>
  );
};

export default ServicePage;
