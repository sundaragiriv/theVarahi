/**
 * The record, told as mechanism.
 *
 * This is what stands where a testimonial wall would be. A quote says someone
 * was pleased; this says what was changed, how, and what it measured. Every
 * figure comes from the case study itself (via `caseStudies`), never typed
 * here — so the number on the homepage and the number on the case study page
 * cannot drift apart.
 *
 * `move` is the one decision that produced the result, written from the case
 * study's "What was built" section. The art is generative pattern work, not a
 * picture of the client's site, and carries no client marks.
 */
import type { PatternVariant } from '../components/PatternArt';

export type RecordEntry = {
  slug: string;
  /** How many of the case study's metrics to show, from the top. */
  figures: number;
  move: string;
  /** generative pattern — see components/PatternArt */
  art: { variant: PatternVariant; seed: number };
};

export const record: RecordEntry[] = [
  {
    slug: 'argano-cx-s4-integration',
    figures: 3,
    move:
      'One BTP integration hub between the CX clouds and S/4HANA. Business partners, contracts and installed base stay in sync in real time, so the quote, the service order and the technician all work from the same record.',
    art: { variant: 'flow', seed: 2 },
  },
  {
    slug: 'yaskawa-robotics-service-transformation',
    figures: 2,
    move:
      'Fit-to-Standard instead of rebuild. Intricate robotics service workflows were mapped onto native Service Cloud V2 and FSM, which retired the custom code and put every division on one model.',
    art: { variant: 'grid', seed: 3 },
  },
  {
    slug: 'zoox-autonomous-fleet-service',
    figures: 3,
    move:
      'Vehicle-telemetry logic kept out of the S/4HANA core. Extensions live on BTP, the telemetry estate connects through CPI, and fault codes route straight to the technician cleared to fix them.',
    art: { variant: 'scatter', seed: 4 },
  },
  {
    slug: 'weyerhaeuser-service-transformation',
    figures: 3,
    move:
      'Available-to-promise re-engineered into the customer layer, so what sales and service promise lines up with what the mills are actually producing.',
    art: { variant: 'bars', seed: 5 },
  },
  {
    slug: 'carlisle-lbfoster-sales-service-cpq',
    figures: 2,
    move:
      'Contract pricing pulled from S/4HANA and ECC straight into field service, so the margin on a repair calculates itself. No spreadsheet in the middle, no leakage.',
    art: { variant: 'rings', seed: 6 },
  },
  {
    slug: 'carestream-capital-equipment-service',
    figures: 2,
    move:
      'One global service core for imaging and dental capital equipment, with offline field service built for regulated clinical sites where the network is not there.',
    art: { variant: 'horizon', seed: 8 },
  },
];

/**
 * The levers in the impact model. Each one is a result measured on a named
 * engagement above, nothing else. `rate` is the measured change.
 */
export const levers = {
  processing: { rate: 0.4, source: 'argano-cx-s4-integration', label: 'Service-order processing −40%' },
  firstFix: { rate: 0.28, source: 'argano-cx-s4-integration', label: 'First-time-fix rate +28%' },
  quote: { rate: 0.35, source: 'argano-cx-s4-integration', label: 'Quote-to-order cycle −35%' },
} as const;
