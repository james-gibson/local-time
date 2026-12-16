import { dateToNanoseconds } from '../../../utils/temporal-conversion';
import {
  KeyframeType,
  TimePrecision,
  Universe,
  UniverseType,
  UsageRestriction,
} from '../../../core/types';
import { UniverseBuilder } from '../../../core/universe-builder';
import { isValidUniverseId } from '../../../core/universe-ids';

/**
 * 42i notation research plan — a container and its four workstreams.
 *
 * The tree is the point. One container (`personal:42i_notation:2026`) owns the
 * shared record (sources, reality relation, the planning epoch, the work log),
 * and four member universes declare exactly one membership each
 * (`addParent(CONTAINER_ID)`). The registry derives the tree from those edges:
 * `getChildren` / `getAllDescendants` answer it without any id being registered
 * twice (james-gibson/local-time#74).
 *
 * The workstreams are the plan's sections, not separate projects:
 *
 * | workstream | plan section |
 * | --- | --- |
 * | review | 2612.00887 §9, the directly relevant review |
 * | primes | 2309.08522, prime distributions and the score hypothesis |
 * | crosscheck | the X-rows: 42i vs the paper vs upstream Lean |
 * | prediction | the pre-registration record for the score |
 *
 * This is a record of a real research plan, not fiction: `documentary` at
 * degree 0.0. It is private working material (`internal_analysis_only`), and it
 * claims no target status. The 42i ledger remains the place where a version is a
 * Lean receipt.
 */

/** The container id. Children name it in their one membership edge. */
export const NOTATION_RESEARCH_CONTAINER_ID = 'personal:42i_notation:2026';

/** The plan was written on this day; the epoch is day-precise, not second-precise. */
const PLAN_DAY = '2026-12-15T00:00:00Z';

/** The planning horizon. Not a fact about the work: a bound on the record. */
const HORIZON = '2026-12-31T23:59:59Z';

/** ISO-8601 -> nanoseconds since the Unix epoch, via the shared conversion helper. */
const ns = (iso: string): bigint => dateToNanoseconds(new Date(iso));

const PLAN_START = ns(PLAN_DAY);
const PLAN_END = ns(HORIZON);

const SOURCES: readonly string[] = [
  'Askianakis. "Recombining earlier mathematics in an AI-assisted proof: The Alpöge–Claude Lean proof of the Riemann hypothesis." arXiv:2612.00887v1, §9.',
  'Lichtman. "Primes in arithmetic progressions to large moduli, and Goldbach beyond the square-root barrier." arXiv:2309.08522v1 (appendix with S. Drappeau).',
  '42i ledger: https://github.com/james-gibson/42i (versions 0.36.0, 0.40.0, 0.41.0, 0.42.0; target riemann-invariance-42i).',
  'lean-42i: https://github.com/james-gibson/lean-42i (integration 500239c; PhasorAction a899384).',
  'The plan: skillz docs/ocd/plans/42i-notation-two-papers.md.',
];

/** One workstream of the plan: a member of the container, never a second copy. */
interface Workstream {
  slug: string;
  name: string;
  description: string;
  epochId: string;
  significance: number;
  tags: readonly string[];
  aliases: readonly string[];
}

const WORKSTREAMS: readonly Workstream[] = [
  {
    slug: 'review',
    name: 'The review',
    description:
      'Notate 2612.00887 §9 (the procedure for reading a formal reference as an inference) and cross-check 42i against the paper and upstream Lean.',
    epochId: 'notation:2026:review',
    significance: 0.8,
    tags: ['review', 'section_9', 'crosscheck'],
    aliases: ['42i notation review', 'Askianakis section 9'],
  },
  {
    slug: 'primes',
    name: 'Prime distributions',
    description:
      'Notate 2309.08522 (level of distribution, exceptional spectrum, sieve weights) and test the score-prediction hypothesis under pre-registration.',
    epochId: 'notation:2026:primes',
    significance: 0.8,
    tags: ['primes', 'level_of_distribution', 'score'],
    aliases: ['42i notation primes', 'Lichtman level of distribution'],
  },
  {
    slug: 'crosscheck',
    name: 'The cross-check ledger',
    description:
      'One X-row per mapped claim: 42i theorem, paper H/B/λ, upstream declaration, sign/normalization/quantifier/auxiliary comparison, verdict, first unmatched hypothesis.',
    epochId: 'notation:2026:crosscheck',
    significance: 0.75,
    tags: ['crosscheck', 'receipt', 'upstream'],
    aliases: ['42i X-rows', '42i upstream comparison'],
  },
  {
    slug: 'prediction',
    name: 'The score record',
    description:
      'Pre-register an admissible 42i derivation of a paper score (66/107, 3.2290, 3.3907), commit it by hash, then compare. A miss is a miss; no post-hoc fitting.',
    epochId: 'notation:2026:prediction',
    significance: 0.75,
    tags: ['prediction', 'preregistration', 'anti_crank'],
    aliases: ['42i score prediction', '42i pre-registration'],
  },
];

/** `personal:42i_notation_<slug>:2026`; validated before it is handed to the builder. */
const workstreamId = (workstream: Workstream): string =>
  `personal:42i_notation_${workstream.slug}:2026`;

/** One workstream universe: its own epoch and segment, one membership. */
const buildWorkstream = (workstream: Workstream): Universe => {
  const id = workstreamId(workstream);
  if (!isValidUniverseId(id)) {
    throw new Error(`Invalid 42i notation universe ID: ${id}`);
  }

  return new UniverseBuilder(id, UniverseType.ABSTRACT_CONCEPT)
    .withCanonicalName(`42i notation research — ${workstream.name}`)
    .withAliases([...workstream.aliases])
    .withDescription(
      `${workstream.description} A workstream of ${NOTATION_RESEARCH_CONTAINER_ID}; it declares one membership and no second copy of the plan.`,
    )
    .withRealityRelation('documentary', 0.0, [])
    .withSources([...SOURCES])
    .withReleased(PLAN_DAY)
    .withCulturalSignificance(
      workstream.significance,
      'Significance is to the lab record, not to the public: this is a working plan over published mathematics.',
    )
    .withTags(['research', '42i', 'notation', 'riemann', ...workstream.tags])
    .withUsageRestrictions([UsageRestriction.INTERNAL_ANALYSIS_ONLY])
    // The one membership edge. The container is the owner; this universe is a member.
    .addParent(NOTATION_RESEARCH_CONTAINER_ID)
    .addEpoch('primary_layer', workstream.epochId, {
      epochId: workstream.epochId,
      startTime: PLAN_START,
      endTime: PLAN_END,
      precision: TimePrecision.DAY,
      description: `The planning window for the ${workstream.name} workstream.`,
    })
    .addSegment(
      workstream.slug,
      PLAN_START,
      PLAN_END,
      'phase',
      workstream.description,
      'active',
    )
    .withWindowing('phase_based')
    .build();
};

/** The work-log moments. Day precision is the claim; the exact time is not known. */
const WORK_LOG: readonly {
  id: string;
  significance: number;
  tags: readonly string[];
  type: KeyframeType;
  description: string;
}[] = [
  {
    id: 'plan_written',
    significance: 1.0,
    tags: ['plan', 'zero_point'],
    type: KeyframeType.ZERO_POINT,
    description:
      'The notation plan is written: value test, row schema, workstreams and the anti-crank rules.',
  },
  {
    id: 'data_sheet_added',
    significance: 0.7,
    tags: ['plan', 'data_sheet', 'cost'],
    type: KeyframeType.MILESTONE,
    description:
      'The likely-touched data sheet is added: measured sizes, cost classes, and what to prepare.',
  },
  {
    id: 'function_checklist_added',
    significance: 0.75,
    tags: ['plan', 'checklist', 'score'],
    type: KeyframeType.MILESTONE,
    description:
      'The function checklist and score rubric are added: tried + notated + scored, with the home side prefilled.',
  },
  {
    id: 'dd_cleanup',
    significance: 0.65,
    tags: ['plan', 'dd', 'dedupe'],
    type: KeyframeType.MILESTONE,
    description:
      'dd cleanup: one row type, one cost source, the anti-crank index, and the missing invariants (tick, verifier, derived score, pre-registration hash).',
  },
  {
    id: 'next_step_declared',
    significance: 0.6,
    tags: ['plan', 'next'],
    type: KeyframeType.MILESTONE,
    description:
      'The next step is declared: fill the three §9 rows; continue only if they need no new 42i primitive.',
  },
  {
    id: 'local_time_tree_registered',
    significance: 0.7,
    tags: ['plan', 'local_time', 'tree', 'registration'],
    type: KeyframeType.MILESTONE,
    description:
      'The plan is registered in local-time as a container with four member universes: one membership edge per workstream, derived by the registry, never a second copy.',
  },
];

/** The container: the shared record and the work log. */
const buildContainer = (): Universe => {
  if (!isValidUniverseId(NOTATION_RESEARCH_CONTAINER_ID)) {
    throw new Error(`Invalid 42i notation container ID: ${NOTATION_RESEARCH_CONTAINER_ID}`);
  }

  const builder = new UniverseBuilder(
    NOTATION_RESEARCH_CONTAINER_ID,
    UniverseType.ABSTRACT_CONCEPT,
  )
    .withCanonicalName('42i notation research plan')
    .withAliases([
      '42i notation plan',
      '42i notation two papers',
      '42i notation of Askianakis and Lichtman',
    ])
    .withDescription(
      'The research plan for notating two external papers in 42i: 2612.00887 §9 (the procedure for reading a formal reference as an inference) and 2309.08522 (primes in arithmetic progressions, level of distribution, exceptional spectrum). It is a container for four workstreams; the tree, not a second copy of each plan, is the record.',
    )
    .withRealityRelation('documentary', 0.0, [])
    .withSources([...SOURCES])
    .withReleased(PLAN_DAY)
    .withCulturalSignificance(
      0.2,
      'A private research plan: it matters to the lab record and to no public audience, so the rating stays low.',
    )
    .withTags([
      'research',
      '42i',
      'notation',
      'riemann',
      'complexity',
      'container',
    ])
    .withUsageRestrictions([UsageRestriction.INTERNAL_ANALYSIS_ONLY])
    .addEpoch('primary_layer', 'notation:2026:planning', {
      epochId: 'notation:2026:planning',
      startTime: PLAN_START,
      endTime: PLAN_END,
      precision: TimePrecision.DAY,
      description:
        'The planning window: the plan and its workstreams, day-precise because the session times are not recorded.',
    })
    .addSegment(
      'notation_research',
      PLAN_START,
      PLAN_END,
      'phase',
      'The whole plan: notation, cross-check, and the pre-registered score.',
      'active',
    )
    .withWindowing('phase_based');

  for (const entry of WORK_LOG) {
    builder.addDateKeyframe(
      PLAN_DAY,
      entry.id,
      entry.significance,
      [...entry.tags],
      {
        type: entry.type,
        // The day is known; the time of day is not. A range is the honest bound.
        certainty: 0.8,
        precision: TimePrecision.DAY,
        dateRange: { earliest: PLAN_START, latest: PLAN_END },
        description: entry.description,
      },
    );
  }

  return builder.build();
};

/** The container universe. */
export const notationResearchContainerUniverse: Universe = buildContainer();

/** The four workstream universes, in plan order. */
export const notationResearchWorkstreamUniverses: readonly Universe[] =
  WORKSTREAMS.map(buildWorkstream);

/** Everything this module registers: the container first, then its members. */
export const notationResearchUniverses: Universe[] = [
  notationResearchContainerUniverse,
  ...notationResearchWorkstreamUniverses,
];

/** The workstream ids, derived from the same table as the universes. */
export const notationResearchWorkstreamIds: readonly string[] =
  WORKSTREAMS.map(workstreamId);
