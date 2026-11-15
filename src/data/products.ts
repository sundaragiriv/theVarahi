/**
 * The product portfolio.
 *
 * Four tiers, deliberately, because they are not the same kind of thing and
 * pretending otherwise is how a portfolio becomes a services list with prices
 * bolted on:
 *
 *   programme    fixed scope, fixed date, fixed price. Packaged delivery.
 *   assessment   two weeks or less. The way in, and the way we qualify out.
 *   accelerator  reusable IP that already exists because the work produced it.
 *   agent        actual software. Not built yet, and the status says so.
 *
 * `status` is load-bearing and must stay honest. "Available" means we can start
 * next month. "In development" means exactly that. Nothing here claims to be
 * shipping when it is not.
 */

export type ProductTier = 'programme' | 'assessment' | 'accelerator' | 'agent';
export type ProductStatus = 'available' | 'building' | 'planned';

export type Product = {
  id: string;
  tier: ProductTier;
  status: ProductStatus;
  name: string;
  line: string;
  who: string;
  detail: string;
  facts: { label: string; value: string }[];
  /** internal route, when the product has a page of its own */
  path?: string;
  /** flags the one with a live deadline behind it */
  urgent?: boolean;
};

export const tierMeta: Record<ProductTier, { label: string; blurb: string }> = {
  programme: {
    label: 'Programmes',
    blurb: 'Fixed scope, fixed date, fixed price. What the scope excludes is why the date is real.',
  },
  assessment: {
    label: 'Assessments',
    blurb: 'Two weeks or less. How engagements start, and how we tell you early when we are the wrong answer.',
  },
  accelerator: {
    label: 'Accelerators',
    blurb: 'Reusable architecture that exists because real programmes produced it. This is what makes the dates possible.',
  },
  agent: {
    label: 'Agents',
    blurb: 'Software, on SAP BTP and Joule Studio. Being built now — the status on each is honest.',
  },
};

export const statusMeta: Record<ProductStatus, string> = {
  available: 'Available now',
  building: 'In development',
  planned: 'Planned',
};

export const products: Product[] = [
  // ---------------------------------------------------------------- programmes
  {
    id: 'commerce-rescue',
    tier: 'programme',
    status: 'available',
    urgent: true,
    name: 'Commerce Rescue',
    line: 'SAP Commerce Cloud technical upgrade in six months, or we finish at our cost.',
    who: 'On 2205 or older, or still building against JDK 17.',
    detail:
      'Version currency, JDK 21, deprecated API replacement, extension refactor, build pipeline, Solr and reindex. Not a re-platform — the storefront decision is scoped separately, which is precisely what makes six months honest against a twelve-to-eighteen month norm.',
    facts: [
      { label: 'Duration', value: '6 months' },
      { label: 'Versus norm', value: '12–18 months' },
      { label: 'Model', value: 'Fixed price' },
    ],
    path: '/sap-commerce-upgrade',
  },
  {
    id: 'service-estate-migration',
    tier: 'programme',
    status: 'available',
    name: 'Service Estate Migration',
    line: 'ECC Customer Service or CRM 7.0 onto S/4HANA Service Management, FSM and Service Cloud.',
    who: 'Running service on CS or CRM, with 2027 in view.',
    detail:
      'A re-architecture rather than a technical migration: the object model, entitlement, pricing and billing all change shape. Fit-gap and blueprint first, priced separately, so the build is scoped against evidence rather than an assumption.',
    facts: [
      { label: 'Phase 1', value: 'Fit-gap, 4 weeks' },
      { label: 'Path', value: 'RISE · selective or greenfield' },
      { label: 'Record', value: '12+ builds' },
    ],
    path: '/service',
  },
  {
    id: 'service-cloud-v2',
    tier: 'programme',
    status: 'available',
    name: 'Service Cloud V2 Landing',
    line: 'Service Cloud V1 (C4C) onto Service Cloud V2, wired properly to S/4HANA and FSM.',
    who: 'On C4C or V1, with a V2 move that keeps stalling on integration.',
    detail:
      'The V2 move fails on the seams rather than the configuration — case-to-order, entitlement lookup, installed base sync and the dispatch handoff to FSM. We architect those first and let the configuration follow.',
    facts: [
      { label: 'Duration', value: '3–5 months' },
      { label: 'Depends on', value: 'Estate shape' },
      { label: 'Includes', value: 'CPI integration' },
    ],
  },
  {
    id: 'grow-greenfield',
    tier: 'programme',
    status: 'available',
    name: 'Greenfield Service on GROW',
    line: 'Service on SAP public cloud for organisations new to SAP.',
    who: 'New to SAP, or deliberately walking away from a customised estate.',
    detail:
      'GROW is SAP’s path for customers new to SAP — public, multi-tenant, clean core, mandatory twice-yearly releases. Worth being precise: an existing ECC customer moving to public cloud is a re-implementation, not a migration, because the customisation cannot come along.',
    facts: [
      { label: 'Fits', value: 'New to SAP' },
      { label: 'Core', value: 'Clean, enforced' },
      { label: 'Cadence', value: 'Twice-yearly, mandatory' },
    ],
  },

  // --------------------------------------------------------------- assessments
  {
    id: 'service-estate-assessment',
    tier: 'assessment',
    status: 'available',
    name: 'Service Estate Assessment',
    line: 'Two weeks, fixed fee. You leave with a decision map, whether or not you hire us.',
    who: 'Anyone about to spend seven figures on a service programme.',
    detail:
      'Clean-core score, integration topology map, installed-base integrity read, and a ranked list of the decisions that will set your cost for the next three years. It is the first two weeks of Frame, from our own method, sold on its own.',
    facts: [
      { label: 'Duration', value: '2 weeks' },
      { label: 'Output', value: 'Decision map' },
      { label: 'Fee', value: 'Fixed, small' },
    ],
  },
  {
    id: 'commerce-readiness',
    tier: 'assessment',
    status: 'available',
    urgent: true,
    name: 'Commerce Upgrade Readiness',
    line: 'One week. Your manifest and extension list in, a date and a price out.',
    who: 'Anyone who needs to know what the upgrade actually costs before committing.',
    detail:
      'Dependency map, deprecated API inventory, extension triage into refactor / retire / rewrite, and the honest count of how much of it is compressible. This is how Commerce Rescue gets a date it can guarantee.',
    facts: [
      { label: 'Duration', value: '1 week' },
      { label: 'Needs', value: 'Manifest + extensions' },
      { label: 'Output', value: 'Date and price' },
    ],
    path: '/sap-commerce-upgrade',
  },
  {
    id: 'clean-core-review',
    tier: 'assessment',
    status: 'available',
    name: 'Clean Core Readiness Review',
    line: 'What your custom estate will cost you at every future upgrade — and at every AI feature.',
    who: 'Facing 2027, or already on S/4 and finding upgrades painful.',
    detail:
      'Custom sprawl is not an architectural purity argument, it is an economics one. We inventory the modifications, classify them against clean-core patterns, and price the drag they add to each upgrade cycle and each AI workload.',
    facts: [
      { label: 'Duration', value: '2 weeks' },
      { label: 'Output', value: 'Drift inventory' },
      { label: 'Answers', value: 'Clean or extended core' },
    ],
  },

  // -------------------------------------------------------------- accelerators
  {
    id: 'install-to-decommission',
    tier: 'accelerator',
    status: 'available',
    name: 'Install-to-Decommission',
    line: 'The asset lifecycle value stream, from deployment through engineering teardown.',
    who: 'High-value assets where uptime is the business.',
    detail:
      'Built for an autonomous robotaxi fleet and generalised since. Serialised installed base, service history, contract entitlement and end-of-life, with telemetry pushed into the enterprise layer through side-by-side extensions rather than into the core.',
    facts: [
      { label: 'Origin', value: 'Zoox (Amazon)' },
      { label: 'Core impact', value: '0 modifications' },
      { label: 'Integrations', value: '35+ telemetry systems' },
    ],
  },
  {
    id: 'request-to-service',
    tier: 'accelerator',
    status: 'available',
    name: 'Request-to-Service',
    line: 'The industrial aftermarket lifecycle across BTP, CPI, S/4 Service and FSM.',
    who: 'Manufacturers with a large global installed base and warranty exposure.',
    detail:
      'Multi-tier warranty claims, heavy component service orders, resource scheduling across divisions, and resource-related billing reconciled with S/4 Finance. Mapped to native capability rather than custom code.',
    facts: [
      { label: 'Origin', value: 'Yaskawa' },
      { label: 'Result', value: '40%+ legacy code cut' },
      { label: 'Covers', value: 'RRB · T&E · returns' },
    ],
  },
  {
    id: 'cx-integration-blueprint',
    tier: 'accelerator',
    status: 'available',
    name: 'CX Integration Blueprint',
    line: 'The governed BTP and CPI hub between the CX clouds and S/4HANA.',
    who: 'Anyone re-platforming CX without wanting to rebuild the integration debt.',
    detail:
      'Master-data replication, transactional synchronisation and event-driven APIs, with iFlows for business partners, service contracts and installed-base objects. It became the standard for subsequent V2 deployments on the practice it was built in.',
    facts: [
      { label: 'Proven at', value: '500k+ records' },
      { label: 'Layer', value: 'BTP · CPI' },
      { label: 'Status', value: 'Reused since' },
    ],
  },

  // --------------------------------------------------------------------- agents
  {
    id: 'entitlement-agent',
    tier: 'agent',
    status: 'building',
    name: 'Entitlement & Warranty Agent',
    line: 'Warranty, contract-covered or billable — decided before the technician is dispatched.',
    who: 'Service organisations losing margin to misclassified work.',
    detail:
      'Reads service contract, warranty, installed base and entitlement, and returns the call with its reasoning at the point of dispatch. If that decision is made after the visit, the margin has already gone. Built on BTP with Joule Studio.',
    facts: [
      { label: 'Runs on', value: 'BTP · Joule' },
      { label: 'Access', value: 'Read-mostly' },
      { label: 'Measured in', value: 'Recovered margin' },
    ],
  },
  {
    id: 'installed-base-agent',
    tier: 'agent',
    status: 'building',
    name: 'Installed Base Integrity Agent',
    line: 'Finds the equipment-master errors that quietly break everything downstream.',
    who: 'Anyone whose installed base has grown for a decade without an audit.',
    detail:
      'Orphaned serials, missing contract links, duplicate assets, entitlement gaps — inventoried, ranked by downstream cost, with remediation proposed. Bad installed-base data is the silent cause of failed service transformations and almost nobody sells a fix.',
    facts: [
      { label: 'Runs on', value: 'BTP · Joule' },
      { label: 'Output', value: 'Ranked remediation' },
      { label: 'Feeds', value: 'Estate Assessment' },
    ],
  },
];

export const productTierOrder: ProductTier[] = ['programme', 'assessment', 'accelerator', 'agent'];
