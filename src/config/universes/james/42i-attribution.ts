import { dateToNanoseconds } from '../../../utils/temporal-conversion';
import {
  KeyframeType,
  TimePrecision,
  Universe,
  UniverseType,
} from '../../../core/types';
import { UniverseBuilder } from '../../../core/universe-builder';
import { isValidUniverseId } from '../../../core/universe-ids';

/**
 * The 42i cost-attribution argument, published as keyframes.
 *
 * This is the public cut of the attribution record. The private form lives in the
 * vault (`personal/research/42i-85984c52-attribution.md`) and in the three
 * `internal_analysis_only` universes (`42i-disclosure`, `42i-ledger`,
 * `42i-notation`); this universe carries only the argument's shape — the keyframes —
 * scrubbed of the identifiers, dollar figures, and incident specifics those records
 * hold.
 *
 * The argument, in one line: a metered token cost has a real component (the work
 * that survives) and a reactive component (the loop and the keep-warm tail that do
 * no net work), and the reactive component is token-denominated, not
 * call-denominated — so three independent testimonies (call count, edit churn, cost
 * floor) disagree about the same bill, and no single number owns the truth. The
 * cost-accounting spec already answers this: book time is the should-cost, and
 * fault attribution assigns each reactive mechanism to a payer.
 *
 * Scrubbing: this is the scrubbed derivative, following the `home_energy_monitoring`
 * precedent. Personal information is removed as the usage terms are applied — the
 * argument is published, the session and its cost are not. What was removed is
 * deliberately not enumerated here: enumerating it would be the disclosure the
 * scrub exists to prevent. The removal is recorded on the universe itself in
 * `metadata.scrubbing` and is anchored in the universe's sole `realityAnchor`.
 *
 * Reality relation: `documentary` at degree 0.0 — a record of real events, told
 * without the private detail. Not `internal_analysis_only`: this is the public cut.
 */

/** The universe id. `technology:` — a public technical record, not a `personal:` note. */
export const ATTRIBUTION_UNIVERSE_ID = 'technology:42i_cost_attribution:2026';

/** ISO-8601 -> nanoseconds since the Unix epoch, via the shared conversion helper. */
const ns = (iso: string): bigint => dateToNanoseconds(new Date(iso));

/** The argument spans from the first observation to the reconciliation with the spec. */
const START = ns('2026-04-03T00:00:00Z');
const END = ns('2026-12-29T23:59:59Z');

/** The evidence, at public resolution. Private identifiers and figures stay out. */
const SOURCES: readonly string[] = [
  'The lab cost-accounting spec: book time ("The Mechanic\'s Book Time Model"), checkpointed execution, and recovery ("The \'Don\'t Pay Twice\' Problem").',
  'The lab protocol spec: per-tool cost model, budget policy, retry behavior, and fallback behavior.',
  'The attribution record (private, vault): the real-vs-reactive split and the three testimonies.',
];

/** One keyframe of the argument. Day-precise; the times are not published. */
interface AttributionKeyframe {
  id: string;
  day: string;
  significance: number;
  certainty: number;
  tags: readonly string[];
  type: KeyframeType;
  description: string;
}

const KEYFRAMES: readonly AttributionKeyframe[] = [
  {
    id: 'real_and_reactive_observed',
    day: '2026-04-03T00:00:00Z',
    significance: 0.8,
    certainty: 0.9,
    tags: ['observation', 'real_power', 'reactive_power'],
    type: KeyframeType.MILESTONE,
    description:
      'Real and reactive power are observed together in one working session: a trust model is built (real), and in a single window a correct fix is written and then reverted — net work zero (reactive).',
  },
  {
    id: 'first_split',
    day: '2026-04-05T00:00:00Z',
    significance: 0.8,
    certainty: 0.9,
    tags: ['diagnosis', 'intentional', 'amplified'],
    type: KeyframeType.MILESTONE,
    description:
      'The first diagnosis separates the bill into intentional spend and an amplified, cache-heavy pattern that runs past the active work.',
  },
  {
    id: 'record_registered',
    day: '2026-12-05T00:00:00Z',
    significance: 0.6,
    certainty: 0.7,
    tags: ['recovery', 'registration', 'local_time'],
    type: KeyframeType.MILESTONE,
    description:
      'The session record is recovered and registered in local-time, on its own clock.',
  },
  {
    id: 'attribution_written',
    day: '2026-12-29T00:00:00Z',
    significance: 0.9,
    certainty: 1.0,
    tags: ['attribution', 'reactive_power', 'two_mechanisms'],
    type: KeyframeType.MILESTONE,
    description:
      'The attribution is written: reactive power is two mechanisms — a model-churn loop and a keep-warm background tail — and it is token-denominated, not call-denominated.',
  },
  {
    id: 'spec_reconciled',
    day: '2026-12-29T00:00:00Z',
    significance: 0.9,
    certainty: 1.0,
    tags: ['reconciliation', 'book_time', 'fault_attribution'],
    type: KeyframeType.MILESTONE,
    description:
      'The argument is reconciled against the cost-accounting spec: book time is the should-cost, and fault attribution assigns each reactive mechanism to a payer.',
  },
];

/** Build the public attribution universe. */
const buildAttributionUniverse = (): Universe => {
  if (!isValidUniverseId(ATTRIBUTION_UNIVERSE_ID)) {
    throw new Error(`Invalid 42i attribution universe ID: ${ATTRIBUTION_UNIVERSE_ID}`);
  }

  const builder = new UniverseBuilder(ATTRIBUTION_UNIVERSE_ID, UniverseType.TECHNICAL_LOG)
    .withCanonicalName('42i cost attribution')
    .withAliases(['42i real vs reactive', '42i book time', '42i cost-of-goods argument'])
    .withDescription(
      'The public keyframes of the 42i cost-attribution argument: real power (the work that survives) vs reactive power (the loop and the keep-warm tail that do no net work), and the book-time / fault-attribution vocabulary that prices the difference. The scrubbed cut — the argument is public, the session and its cost are not.',
    )
    .withRealityRelation('documentary', 0.0, [])
    .withSources([...SOURCES])
    .withReleased('2026-12-29T00:00:00Z')
    .withCulturalSignificance(
      0.2,
      'A lab-internal argument about token cost accounting; it matters to the lab record and to no public audience, so the rating stays low.',
    )
    .withTags(['42i', 'cost', 'attribution', 'reactive_power', 'book_time', 'public'])
    .addEpoch('primary_layer', '42i_cost_attribution:2026', {
      epochId: '42i_cost_attribution:2026',
      startTime: START,
      endTime: END,
      precision: TimePrecision.DAY,
      description:
        'The argument, from the first observation of real and reactive power to its reconciliation with the spec, day-precise.',
    })
    .addSegment(
      'attribution_argument',
      START,
      END,
      'phase',
      'The argument as keyframes: observation, first split, registration, attribution, reconciliation.',
      'active',
    )
    .withWindowing('phase_based');

  for (const keyframe of KEYFRAMES) {
    builder.addDateKeyframe(
      keyframe.day,
      keyframe.id,
      keyframe.significance,
      [...keyframe.tags],
      {
        type: keyframe.type,
        certainty: keyframe.certainty,
        precision: TimePrecision.DAY,
        description: keyframe.description,
      },
    );
  }

  const universe = builder.build();

  // The scrub contract, on the universe itself. What was removed is not enumerated:
  // enumerating it would be the disclosure the scrub exists to prevent.
  (universe.metadata as {
    scrubbing?: {
      applied: boolean;
      enforcedBy: string;
      appliesTo: 'data';
      note: string;
    };
  }).scrubbing = {
    applied: true,
    enforcedBy: 'attribution.usage_terms',
    appliesTo: 'data',
    note:
      'The published form is the scrubbed derivative of the private attribution record. Session identifiers, dollar figures, and incident specifics are held in the vault and the internal_analysis_only universes, and are not reproduced here.',
  };

  return universe;
};

/** The public attribution universe. */
export const attributionUniverse: Universe = buildAttributionUniverse();

/** Everything this module registers: one universe. */
export const attributionUniverses: Universe[] = [attributionUniverse];
