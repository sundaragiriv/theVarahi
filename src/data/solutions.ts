/**
 * Solutions — the site read from the buyer's side of the table.
 *
 * Practices answer "what do you do". This answers "I have this problem — do
 * you solve it?", which is the question a buyer actually arrives with.
 *
 * ── HONESTY RULE ──
 * Nothing here is a new claim. Every problem routes to an area that already
 * exists in capabilities.ts, a product that exists in products.ts, and — where
 * there is one — a figure that already exists in a case study. The figure is
 * looked up by slug and label at render time and never typed here, so this
 * file cannot drift from the record. A problem with no measured figure shows
 * its published commitment or nothing; it does not get an invented number.
 */
import type { PracticeKey } from './capabilities';
import type { PatternVariant } from '../components/PatternArt';

export type Problem = {
  id: string;
  /** what the buyer would say, in their words */
  said: string;
  /** short form for menus */
  short: string;
  /** what is actually going on underneath */
  under: string;
  /** what we do about it — one sentence */
  answer: string;
  practice: PracticeKey;
  areaId: string;
  /** a product id in products.ts — the way in */
  startsWith?: string;
  /** a measured figure from a case study: slug + metric label */
  proof?: { slug: string; label: string };
  /** a published read on it, when there is no engagement figure */
  read?: string;
  art: { variant: PatternVariant; seed: number };
};

export const problems: Problem[] = [
  {
    id: 'ecc-deadline',
    said: 'Our ECC deadline is closer than our plan.',
    short: 'The ECC clock is running',
    under:
      'The date is decided by the custom code in the core, and nobody has counted it yet.',
    answer:
      'Count the custom code first, then move the service business onto S/4HANA without stalling it.',
    practice: 'sap-practice',
    areaId: 's4hana',
    startsWith: 'clean-core-review',
    proof: { slug: 'yaskawa-robotics-service-transformation', label: 'Legacy custom code eliminated' },
    art: { variant: 'grid', seed: 11 },
  },
  {
    id: 'first-fix',
    said: 'Technicians arrive without what they need.',
    short: 'Too many return visits',
    under:
      'Dispatch, parts and asset history live in different systems and meet only in the technician’s head.',
    answer:
      'Design the service journey first, then build Service Cloud and FSM against the estate.',
    practice: 'sap-practice',
    areaId: 'cx',
    startsWith: 'service-estate-assessment',
    proof: { slug: 'argano-cx-s4-integration', label: 'First-time-fix rate' },
    art: { variant: 'scatter', seed: 12 },
  },
  {
    id: 'quote-slow',
    said: 'Quotes take too long to become orders.',
    short: 'Quotes that stall',
    under:
      'Pricing, contracts and the order live in separate places, and someone re-keys the gap.',
    answer: 'Put CPQ, the contract and the S/4 order on one path, priced by the contract itself.',
    practice: 'sap-practice',
    areaId: 'cx',
    startsWith: 'cx-integration-blueprint',
    proof: { slug: 'argano-cx-s4-integration', label: 'Quote-to-order cycle time' },
    art: { variant: 'bars', seed: 13 },
  },
  {
    id: 'commerce-version',
    said: 'Our Commerce Cloud is on 2205 and still on JDK 17.',
    short: 'Commerce Cloud out of support',
    under:
      'Upgrades get scoped as re-platforms, which is how a technical upgrade becomes eighteen months.',
    answer: 'A fixed-scope technical upgrade, with the storefront decision scoped separately.',
    practice: 'sap-practice',
    areaId: 'commerce',
    startsWith: 'commerce-readiness',
    art: { variant: 'flow', seed: 14 },
  },
  {
    id: 'core-fragile',
    said: 'Every change to the core breaks something else.',
    short: 'A core nobody wants to touch',
    under: 'Extensions that should live beside the core were built inside it.',
    answer: 'Move what does not belong in the core onto BTP, with the integration topology drawn first.',
    practice: 'sap-practice',
    areaId: 'btp',
    startsWith: 'clean-core-review',
    proof: { slug: 'zoox-autonomous-fleet-service', label: 'Core modifications' },
    art: { variant: 'grid', seed: 15 },
  },
  {
    id: 'pilot-stalled',
    said: 'Our AI pilot works in the demo and stalls at audit.',
    short: 'An AI pilot stuck at audit',
    under: 'The missing piece is rarely the model. It is the evaluation and the authorisation boundary.',
    answer: 'Build the guardrails, the human approval points and an evaluation harness that produces evidence.',
    practice: 'sap-ai',
    areaId: 'governance',
    read: 'agentic-ai-handoff-problem',
    art: { variant: 'rings', seed: 16 },
  },
  {
    id: 'ai-mandate',
    said: 'We have been told to “do something with AI”.',
    short: 'An AI mandate with no shortlist',
    under: 'Twenty candidate use cases, and no way to rank them against each other.',
    answer: 'Score each one against data readiness and the number it would move. Expect several explicit noes.',
    practice: 'agentic-ai',
    areaId: 'strategy',
    art: { variant: 'flow', seed: 17 },
  },
  {
    id: 'installed-base',
    said: 'Our installed base no longer matches reality.',
    short: 'Installed base and entitlements drifting',
    under: 'Entitlement, warranty and asset records drift apart a little every day.',
    answer: 'Own the asset value stream from install to decommission, then put agents on the drift.',
    practice: 'agentic-ai',
    areaId: 'service-agents',
    startsWith: 'install-to-decommission',
    proof: { slug: 'zoox-autonomous-fleet-service', label: 'Value stream owned' },
    art: { variant: 'scatter', seed: 18 },
  },
];

export type Role = { id: string; role: string; line: string; problems: string[] };

/** Who tends to bring which problem. Routing, not a claim. */
export const roles: Role[] = [
  {
    id: 'cio',
    role: 'CIO & enterprise architecture',
    line: 'The deadline, the custom code and the core you are told to keep clean.',
    problems: ['ecc-deadline', 'core-fragile', 'commerce-version'],
  },
  {
    id: 'service',
    role: 'Service & field operations',
    line: 'First-time fix, dispatch, entitlements, and an installed base you can trust.',
    problems: ['first-fix', 'installed-base'],
  },
  {
    id: 'commercial',
    role: 'Sales, pricing & commerce',
    line: 'Quote-to-order, contract pricing, and a storefront that stays in support.',
    problems: ['quote-slow', 'commerce-version'],
  },
  {
    id: 'ai',
    role: 'AI & transformation leads',
    line: 'Which use cases to build, and how one gets past risk and audit.',
    problems: ['ai-mandate', 'pilot-stalled'],
  },
];

/** Industries we have actually delivered in — each points at its case study. */
export const industries = [
  { label: 'Autonomous fleets', slug: 'zoox-autonomous-fleet-service', art: { variant: 'scatter' as PatternVariant, seed: 21 } },
  { label: 'Industrial robotics', slug: 'yaskawa-robotics-service-transformation', art: { variant: 'grid' as PatternVariant, seed: 22 } },
  { label: 'Forest products', slug: 'weyerhaeuser-service-transformation', art: { variant: 'bars' as PatternVariant, seed: 23 } },
  { label: 'Rail & building products', slug: 'carlisle-lbfoster-sales-service-cpq', art: { variant: 'rings' as PatternVariant, seed: 24 } },
  { label: 'Medical capital equipment', slug: 'carestream-capital-equipment-service', art: { variant: 'horizon' as PatternVariant, seed: 25 } },
];

export const practiceArt: Record<PracticeKey, { variant: PatternVariant; seed: number }> = {
  'sap-practice': { variant: 'grid', seed: 31 },
  'sap-ai': { variant: 'rings', seed: 32 },
  'agentic-ai': { variant: 'flow', seed: 33 },
};
