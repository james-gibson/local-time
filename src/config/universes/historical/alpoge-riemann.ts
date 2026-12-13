import { TimePrecision } from '../../../core/types';
import { CommonUniverseIds } from '../../../core/common-universe-ids';
import { createHistoricalBuilder } from '../../../core/universe-builder';

/**
 * Alpöge's proof of the Riemann hypothesis — released 20 November 2026.
 *
 * A documentary record of the announcement, machine verification and human
 * response to Levent Alpöge's Lean-formalized proof of the Riemann hypothesis
 * (and of the generalized Riemann hypothesis for Dirichlet L-functions),
 * developed with an internal version of Anthropic's Claude.
 *
 * The zero-point is the public release: Alpöge passed the uploaded proof to
 * Tristan Buckmaster and Scott Armstrong at NYU, and Armstrong's post of the
 * link made it public on 20 November 2026. Keyframes address the timeline in
 * days relative to that instant, from the Jacobian-conjecture counterexample
 * (T-124 days) through the Lean FRO / Mathlib verification (T+1 day), Sernau's
 * shortened versions (T+5 days) and the Clay Mathematics Institute's
 * re-affirmation of its two-year prize rule (T+14 days).
 *
 * As of the pinned capture (December 2026), no complete human-readable account
 * has been published in a journal; the record's keyframes hold only what the
 * sources assert on the dates they assert it.
 *
 * KB source of truth: the lore compendium `history:alpoge_riemann_proof:2026`
 * (kb vault, `lore/alpoge-riemann-hypothesis-proof.md`), itself a digest of the
 * English Wikipedia article pinned to revision oldid=1389832381 (CC BY-SA 4.0,
 * attributed to Wikipedia contributors).
 */

const at = (iso: string): bigint => BigInt(new Date(iso).getTime()) * 1_000_000n;

/** 2026-11-20 — Armstrong posts the link; the proof is public. */
const ZERO_TIME = '2026-11-20T00:00:00Z';
/** Exported for the lineage family: the zero instant is owned here, imported not restated (#202). */
export const ALPOGE_ZERO_TIME = ZERO_TIME;
const ZERO_EVENT =
  "Alpöge's formal proof of the Riemann hypothesis is released to the public: " +
  'Scott Armstrong posts the link to the Lean formalization on 20 November 2026.';

export const alpogeRiemannProofUniverse = createHistoricalBuilder()
  .historical('alpoge_riemann_proof', 2026)
  .withAliases([
    "Alpöge's proof of the Riemann hypothesis",
    'The Alpöge–Claude proof of GRH',
    'The 2026 Riemann hypothesis announcement',
  ])
  .withCanonicalName("Alpöge's proof of the Riemann hypothesis")
  .withDescription(
    "On 20 November 2026, Levent Alpöge released a Lean-formalized proof of the Riemann " +
      'hypothesis — and of the generalized Riemann hypothesis for Dirichlet L-functions — ' +
      "developed with an internal version of Anthropic's Claude. The record documents the " +
      'announcement, the machine verification, the human response, and the still-open ' +
      'questions of human understanding and credit.',
  )
  .withReleased(ZERO_TIME)
  .withCulturalSignificance(
    0.92,
    'The first machine-verified solution claim for a Millennium Prize Problem, and the ' +
      'event that forced the mathematical community to confront proofs that are formally ' +
      'checked but not yet humanly understood — with the Fields Medal and Clay prize ' +
      'credit rules colliding with AI-assisted mathematics for the first time in public.',
  )
  .withRealityRelation('documentary', 0.0, [
    {
      realEventId: 'history:alpoge_riemann_proof:2026',
      relationshipType: 'documents',
      confidence: 1.0,
      evidence: [
        "Alpöge's remark (alpo.ge/remark.pdf), archived 20 November 2026 14:19 UTC",
        "Scott Armstrong's announcement post, 20 November 2026",
        'Lean FRO / Mathlib Initiative verification statement, 21 November 2026',
        'Independent checks by Andrew Sutherland and Michael Rubinstein',
      ],
    },
  ])
  .withCopyright(['Wikipedia contributors'], 2026, 'active')
  .withSources([
    'https://en.wikipedia.org/wiki/Alp%C3%B6ge%27s_proof_of_the_Riemann_hypothesis — pinned revision oldid=1389832381 (2026-12-05)',
    "Alpöge, Levent — 'Remark' (20 November 2026), https://alpo.ge/remark.pdf",
    "Lean FRO and Mathlib Initiative — 'Lean verification of the Riemann Hypothesis' (21 November 2026), https://leanprover-community.github.io/blog/posts/riemann-hypothesis/",
    'Howlett, Joseph — Scientific American, 20 and 24 November 2026',
    'Castelvecchi, Davide — Nature d41586-026-03812-7 (20 November 2026)',
    "Rubinstein, Michael — 'Alpöge/Claude proof of the Generalized Riemann Hypothesis', https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/",
  ])
  .withUsageRestrictions([
    'Digest derived from the English Wikipedia article of the same name (CC BY-SA 4.0); reuse must attribute Wikipedia and share alike.',
  ])
  .withTags(['mathematics', 'ai', 'lean', 'formal-verification', 'number-theory', '2020s'])
  .withWindowing('phase_based')
  .addLayer({
    layerId: 'zero_reference',
    type: 'primary',
    epochs: {
      zero_reference: {
        epochId: 'zero_reference',
        startTime: at(ZERO_TIME),
        precision: TimePrecision.DAY,
        zeroPoint: at(ZERO_TIME),
        zeroEvent: ZERO_EVENT,
        beforePrefix: 'T-',
        afterPrefix: 'T+',
        relativeFormat: 'days',
      },
    },
  })
  .addDateSegment(
    '2026-07-19T00:00:00Z',
    '2026-10-05T23:59:59Z',
    'buildup',
    'phase',
    'active',
    undefined,
    'AI-assisted mathematics escalates: the Jacobian counterexample, the Sumner experiment, and the run-up to the mathocalypse.',
  )
  .addDateSegment(
    '2026-10-06T00:00:00Z',
    '2026-11-19T23:59:59Z',
    'development',
    'phase',
    'active',
    undefined,
    "Alpöge and Claude develop the proof; it is finished on 16 November and the announcement is held for Anthropic's IPO.",
  )
  .addDateSegment(
    '2026-11-20T00:00:00Z',
    '2026-11-21T23:59:59Z',
    'release',
    'phase',
    'active',
    undefined,
    'Public release and the first machine verification: the Lean FRO and the Mathlib Initiative declare full confidence.',
  )
  .addDateSegment(
    '2026-11-22T00:00:00Z',
    '2026-11-27T23:59:59Z',
    'consolidation',
    'phase',
    'active',
    undefined,
    "Sernau's shortened versions, Sutherland's confirmation, and the first human and AI-assisted expositions.",
  )
  .addDateSegment(
    '2026-11-28T00:00:00Z',
    '2026-12-04T23:59:59Z',
    'aftermath',
    'phase',
    'active',
    undefined,
    "The credit question opens: CMI re-affirms its two-year wait, and no human-readable account has yet appeared in a journal.",
  )
  .addDateKeyframe('2026-07-19T00:00:00Z', 'jacobian-counterexample', 0.7, ['ai-math', 'counterexample', 'claude'], {
    certainty: 1.0,
    description:
      'Alpöge releases a counterexample to the Jacobian conjecture, credited to Claude — the result that establishes the AI-assisted method in this story.',
  })
  .addDateKeyframe('2026-08-10T00:00:00Z', 'sumner-experiment', 0.6, ['ai-math', 'experiment', 'claude'], {
    certainty: 1.0,
    description:
      "Anthropic reports Jarred Sumner's experiment, in which Claude generated 31 million output tokens on 650 ideas over 60 agents. It improved a lower bound on the proportion of zeros on the critical line but did not prove the hypothesis.",
  })
  .addDateKeyframe('2026-10-06T00:00:00Z', 'mathocalypse', 0.85, ['openai', 'mathocalypse', 'quasi-rh'], {
    certainty: 1.0,
    description:
      "OpenAI releases hundreds of manuscripts — the 'mathocalypse' — including a proof of the quasi-Riemann hypothesis. Alpöge starts work on the Riemann hypothesis the same day.",
  })
  .addDateKeyframe('2026-11-16T00:00:00Z', 'proof-finished', 0.9, ['development', 'claude', 'anthropic'], {
    certainty: 1.0,
    description:
      "Alpöge and Claude finish the proof on the morning of 16 November. Alpöge notifies CEO Dario Amodei, who advises holding the announcement until after Anthropic's IPO.",
  })
  .addDateKeyframe('2026-11-19T00:00:00Z', 'anthropic-ipo', 0.6, ['ipo', 'anthropic'], {
    certainty: 1.0,
    description: "Anthropic's initial public offering; the announcement waits for it.",
  })
  .addDateKeyframe('2026-11-20T00:00:00Z', 'public-release', 1.0, ['zero-point', 'release', 'lean', 'masullo'], {
    certainty: 1.0,
    description:
      "The zero-point. Alpöge passes the uploaded proof to Tristan Buckmaster and Scott Armstrong at NYU, and Armstrong tweets the link, notifying the public. Hours later, Ravi Vakil posts Alessandro Masullo's rival 940-page draft, The Music of the Primes.",
  })
  .addDateKeyframe('2026-11-21T00:00:00Z', 'lean-fro-verification', 0.95, ['verification', 'lean', 'mathlib'], {
    certainty: 1.0,
    description:
      "The Lean FRO and the Mathlib Initiative announce 'full confidence' that the proof is correct; the five headline theorems pass Lean checking by Andrew Sutherland, among others.",
  })
  .addDateKeyframe('2026-11-25T00:00:00Z', 'sernau-shortened-versions', 0.85, ['lean', 'refactor'], {
    certainty: 1.0,
    description:
      'Luke Sernau releases shortened versions under the Apache license: a compact version in 76,000 lines and a readable version in 300,000 lines — a size reduction of over 99%. The readable version becomes the basis for the Lean community refactors.',
  })
  .addDateKeyframe('2026-11-26T00:00:00Z', 'sutherland-short-confirmation', 0.75, ['verification', 'lean'], {
    certainty: 1.0,
    description: 'Sutherland finishes testing the two shortened versions and confirms they are correct.',
  })
  .addDateKeyframe('2026-11-27T00:00:00Z', 'human-expositions', 0.7, ['exposition', 'maynard', 'rubinstein'], {
    certainty: 1.0,
    description:
      "James Maynard's Numberphile reaction and Michael Rubinstein's outline of the shortened proof (v1.5.7) mark the start of human-readable exposition; AI-assisted presentations by Baiying Liu and Yutian Li follow at 698 and 665 pages.",
  })
  .addDateKeyframe('2026-12-04T00:00:00Z', 'cmi-two-year-rule', 0.8, ['clay', 'prize', 'credit'], {
    certainty: 1.0,
    description:
      'The Clay Mathematics Institute re-affirms its rule to wait at least two years before evaluating the prize, stating that despite AI and formal methods it remains important to wait for rigorous human understanding.',
  })
  .addParent(CommonUniverseIds.WORLD_HISTORY)
  .addParent(CommonUniverseIds.SOFTWARE_ENGINEERING)
  .build();

/** All universes of the Alpöge Riemann proof record. */
export const alpogeRiemannProofUniverses = [alpogeRiemannProofUniverse];
