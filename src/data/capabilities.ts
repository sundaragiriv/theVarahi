/**
 * The three practices, and the areas inside them.
 *
 * WHY THIS EXISTS. The nav used to promote Service and Commerce — two
 * offerings — above everything else, which made a practice that covers
 * S/4HANA, CX, Commerce, BTP, Joule and agentic AI look like it did two
 * things. The capability layer existed (/sap, /ai, /cx) but was buried, and
 * those three labels were too abstract to be worth promoting anyway: "SAP"
 * is not a capability, "SAP S/4HANA implementation and migration" is.
 *
 * The shape deliberately mirrors src/data/products.ts, because that page is
 * the one on this site that reads clearly. It answers the four questions a
 * buyer actually has — what is it, who is it for, what does it run on, how
 * does it start — and refuses to be abstract.
 *
 * ── HONESTY RULE, same as products.ts ──
 * Every `fact` below is sourced from something real in this repo: the pillar
 * definitions in varahiVision.ts, the published terms on the commerce rescue
 * page, or a product that actually exists in products.ts. Nothing here states
 * a duration or a price, because those are commercial commitments only the
 * owner can make. `ownerTodo` marks each area that is waiting on one. Do not
 * fill them in by inference — an invented duration on a page whose whole
 * argument is "we commit to dates" is the worst possible failure.
 */

export type PracticeKey = 'sap-practice' | 'sap-ai' | 'agentic-ai';

export type CapabilityArea = {
  id: string;
  name: string;
  /** one plain-language line — what this actually is */
  line: string;
  /** who it is for. Specific enough to disqualify someone. */
  who: string;
  detail: string;
  facts: { label: string; value: string }[];
  /** a real product in products.ts that is the way into this area */
  startsWith?: string;
  /** an internal route, when the area already has a page */
  path?: string;
  /** commercial detail the owner still has to supply */
  ownerTodo?: string;
};

export type Practice = {
  key: PracticeKey;
  label: string;
  path: string;
  kicker: string;
  /** the H1. A sentence a person would say out loud. */
  headline: string;
  lede: string;
  areas: CapabilityArea[];
};

export const practiceOrder: PracticeKey[] = ['sap-practice', 'sap-ai', 'agentic-ai'];

export const practices: Record<PracticeKey, Practice> = {
  // ══════════════════════════════════════════════════════ SAP PRACTICE
  'sap-practice': {
    key: 'sap-practice',
    label: 'SAP Practice',
    path: '/sap-practice',
    kicker: 'The estate',
    headline: 'The SAP work, named properly.',
    lede:
      'Four areas, not one word. Most firms list "SAP" and leave you to guess which parts they have actually shipped. These are the parts we have shipped, what each one is for, and how an engagement in it starts.',
    areas: [
      {
        id: 's4hana',
        name: 'S/4HANA — implementation & migration',
        line: 'Moving a service business onto S/4HANA without stalling the business while it moves.',
        who: 'Running ECC with a service or installed-base operation, facing the 2027 maintenance deadline.',
        detail:
          'Clean architecture and ruthless integration discipline, with a handover you actually own. The custom code question gets answered first, because on a modified core it is the thing that decides the date.',
        facts: [
          { label: 'Covers', value: 'S/4HANA Service & CS · Core migration · Clean core' },
          { label: 'Starts with', value: 'Clean Core Readiness Review' },
        ],
        startsWith: 'clean-core-review',
        ownerTodo: 'Typical duration band, and what is explicitly out of scope.',
      },
      {
        id: 'cx',
        name: 'SAP CX — Service Cloud, FSM & CPQ',
        line: 'The service layer: what the technician, the agent and the customer actually see.',
        who: 'Field service, installed base, entitlements and contracts — where the ERP alone was never going to be enough.',
        detail:
          'Service journeys designed before the system is configured. Service Cloud V2, Field Service Management and CPQ, built against the estate rather than bolted onto it.',
        facts: [
          { label: 'Covers', value: 'Service Cloud V2 · FSM · CPQ · Case-to-resolution' },
          { label: 'Starts with', value: 'Service Estate Assessment' },
        ],
        startsWith: 'service-estate-assessment',
        ownerTodo: 'Typical duration band, and what is explicitly out of scope.',
      },
      {
        id: 'commerce',
        name: 'SAP Commerce — upgrade & CCv2',
        line: 'SAP Commerce Cloud technical upgrade in six months, or we finish at our cost.',
        who: 'On 2205 or older, or still building against JDK 17.',
        detail:
          'The one area where the commitment is already written down: fixed scope, a clock that starts at scope freeze, a price agreed before the work begins, and a named remedy. The published exclusions are the reason the date is real.',
        facts: [
          { label: 'Covers', value: 'CCv2 upgrade · Version currency · JDK migration' },
          { label: 'Commitment', value: 'Six months from scope freeze, or we finish at our cost' },
          { label: 'Starts with', value: 'Commerce Upgrade Readiness' },
        ],
        startsWith: 'commerce-readiness',
        path: '/sap-commerce-upgrade',
      },
      {
        id: 'btp',
        name: 'SAP BTP — integration & extensions',
        line: 'Where everything that should not live in the core goes instead.',
        who: 'Anyone who has been told to keep a clean core and now has to put the extensions somewhere.',
        detail:
          'Integration topology, CPI, side-by-side extensions and the governance that keeps them from becoming the next generation of custom code. This is the layer that makes the other three durable.',
        facts: [
          { label: 'Covers', value: 'BTP · CPI · Integration topology · Side-by-side extensions' },
          { label: 'Starts with', value: 'Clean Core Readiness Review' },
        ],
        startsWith: 'clean-core-review',
        ownerTodo: 'Typical duration band, and what is explicitly out of scope.',
      },
    ],
  },

  // ══════════════════════════════════════════════════════ SAP AI & JOULE
  'sap-ai': {
    key: 'sap-ai',
    label: 'SAP AI & Joule',
    path: '/sap-ai',
    kicker: "SAP's own AI",
    headline: 'AI that runs inside the estate, not beside it.',
    lede:
      'SAP-native AI: Joule, embedded intelligence in S/4HANA and CX, and the governance that lets any of it reach a production user. Most pilots stall because the core underneath them was never clean. That gets fixed first.',
    areas: [
      {
        id: 'joule',
        name: 'Joule — design & deployment',
        line: 'Joule configured against your processes rather than demonstrated against SAP’s.',
        who: 'Licensed for Joule, or evaluating it, and wanting to know what it does on your data.',
        detail:
          'Scoping which processes Joule should actually touch, what it is authorised to do, and where a human stays in the loop. The honest version of this work usually shortens the list.',
        facts: [
          { label: 'Covers', value: 'Joule · Joule Studio · Process scoping · Authorisation boundary' },
        ],
        ownerTodo: 'Typical duration band, prerequisites, and what is explicitly out of scope.',
      },
      {
        id: 'embedded',
        name: 'Embedded AI in S/4HANA & CX',
        line: 'AI where it pays back — dispatch, triage, predictive service and parts.',
        who: 'Service operations with enough volume that a percentage point of first-time-fix is real money.',
        detail:
          'Not generic chatbots. Dispatcher and technician copilots, service triage, predictive service and parts — workloads that run on real master data and change a number somebody already reports on.',
        facts: [
          { label: 'Covers', value: 'Dispatch · Triage · Copilots · Predictive service & parts' },
          { label: 'Starts with', value: 'Service Estate Assessment' },
        ],
        startsWith: 'service-estate-assessment',
        ownerTodo: 'Typical duration band, and what is explicitly out of scope.',
      },
      {
        id: 'rag',
        name: 'Knowledge & RAG on the SAP estate',
        line: 'Answers drawn from your own documentation, contracts and service history.',
        who: 'Teams whose answers exist but are spread across systems nobody searches together.',
        detail:
          'Retrieval built against the estate, with the authorisation boundary respected — so what a user can ask is bounded by what that user was already allowed to see.',
        facts: [
          { label: 'Covers', value: 'Retrieval · Grounding · Authorisation-aware search' },
        ],
        ownerTodo: 'Typical duration band, and what is explicitly out of scope.',
      },
      {
        id: 'governance',
        name: 'AI governance & evaluation on BTP',
        line: 'The evaluation harness and guardrails that let an AI workload go to production.',
        who: 'Anyone with a pilot that works in a demo and cannot get past risk or audit.',
        detail:
          'Human-in-the-loop design, guardrail models, and an evaluation harness that produces evidence rather than a demo. This is usually the missing piece, not the model.',
        facts: [
          { label: 'Covers', value: 'Guardrails · Human-in-the-loop · Evaluation harness' },
        ],
        ownerTodo: 'Typical duration band, and what is explicitly out of scope.',
      },
    ],
  },

  // ══════════════════════════════════════════════════════ AGENTIC AI
  'agentic-ai': {
    key: 'agentic-ai',
    label: 'Agentic AI',
    path: '/agentic-ai',
    kicker: 'Beyond the estate',
    headline: 'Agents that do the work, not demonstrate it.',
    lede:
      'Where the work is not SAP-native: strategy, agent design, and the evaluation that decides whether an agent is trusted with a real transaction. We will tell you when an agent is the wrong answer — that is most of the value of this conversation.',
    areas: [
      {
        id: 'strategy',
        name: 'AI strategy & use-case qualification',
        line: 'Deciding which of the twenty candidate use cases are actually worth building.',
        who: 'Leadership with a mandate to "do something with AI" and no way to rank the options.',
        detail:
          'A use-case map scored against data readiness, authorisation boundary and the number it would move. The output is usually a short list and several explicit noes.',
        facts: [
          { label: 'Covers', value: 'Use-case map · Data readiness · Value ranking' },
        ],
        ownerTodo: 'Typical duration band, and what is explicitly out of scope.',
      },
      {
        id: 'workflows',
        name: 'Agentic workflows & orchestration',
        line: 'Multi-step agents that complete a process instead of answering a question.',
        who: 'Processes with a clear completion state and a cost per manual touch.',
        detail:
          'Orchestration across the systems the process actually crosses, with the authorisation boundary enforced at each step rather than assumed at the start.',
        facts: [
          { label: 'Covers', value: 'Orchestration · Tool use · State & completion' },
        ],
        ownerTodo: 'Typical duration band, and what is explicitly out of scope.',
      },
      {
        id: 'evaluation',
        name: 'Agent evaluation & guardrails',
        line: 'How you find out an agent is wrong before a customer does.',
        who: 'Anyone about to let an agent touch a transaction a customer can see.',
        detail:
          'Evaluation sets built from your own history, failure-mode analysis, and the approval points where a human stays responsible. An agent without this is a prototype regardless of how well it demos.',
        facts: [
          { label: 'Covers', value: 'Evaluation sets · Failure modes · Approval points' },
        ],
        ownerTodo: 'Typical duration band, and what is explicitly out of scope.',
      },
      {
        id: 'service-agents',
        name: 'Service agents on BTP',
        line: 'Software we are building — entitlement, warranty and installed-base integrity.',
        who: 'Service operations where entitlement and installed-base data drift apart over time.',
        detail:
          'Actual products rather than an engagement. Both are in development and the Products page says so — nothing here claims to be shipping when it is not.',
        facts: [
          { label: 'Status', value: 'In development — see Products for the honest status' },
          { label: 'Covers', value: 'Entitlement & Warranty Agent · Installed Base Integrity Agent' },
        ],
        startsWith: 'entitlement-agent',
      },
    ],
  },
};
