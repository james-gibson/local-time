import { KeyframeType, TimePrecision, Universe } from '../../../core/types';
import { CommonUniverseIds } from '../../../core/common-universe-ids';
import { createHistoricalBuilder } from '../../../core/universe-builder';

/**
 * The 42i falsification lab — the verified citations, one node per branch.
 *
 * `james-gibson/lean-42i-lab` is where a 42i hypothesis is hardened into a
 * sorry-free theorem before it can land in the ledger. Its `CLAIMS.md` is the
 * "logged citations": the theorems the lab actually proved, each pinned to its
 * branch and commit. This module exports that claim sheet as a universe family
 * — a container plus one node per verified citation branch. The branches the
 * lab later collected into `EXPERIMENTS.md` without a `CLAIMS.md` line join the
 * same family, so the citation set is the claim sheet plus the verified routes.
 *
 * The headline the citations converge on: **the reduction is lossless.**
 * `H_bridge ↔ RH` — the one-sided sign, the zero wobble, and `Re s = 1/2` are one
 * proposition in three coordinates — and the structural route to `H_bridge` is
 * provably closed, not merely unfinished. No proof of RH is claimed anywhere;
 * `H_bridge` stays open.
 *
 * Nothing here is a historical event: it is a documentary record of a 2026
 * formal-verification investigation, dated 2026-12-14 (the claim sheet).
 */

const at = (iso: string): bigint => BigInt(new Date(iso).getTime()) * 1_000_000n;

/** The claim sheet's date — when CLAIMS.md was authored. */
const CLAIMS_DATE = '2026-12-14T00:00:00Z';

const EVIDENCE = [
  'james-gibson/lean-42i-lab, CLAIMS.md (claim sheet) and EXPERIMENTS.md (route index)',
  'Per-branch receipts: lake env lean FortyTwoI/Check*.lean prints #print axioms',
];

/**
 * The honest boundary of this record: it is a faithful transcription, not an
 * independent verification. Every claim is pinned to a branch@sha in the lab's
 * own claim sheet, but no Lean build is run here, so the theorems are the lab's
 * receipts relayed — not re-derived. An audit of the record, not of the maths.
 */
const PROVENANCE =
    'Transcribed from james-gibson/lean-42i-lab CLAIMS.md and EXPERIMENTS.md, each pinned ' +
    'to its branch@sha. This record vouches for faithful transcription and well-formedness ' +
    '(types, registration, tests) — not for the theorems: no Lean build is run here, so every ' +
    'theorem is the lab receipt relayed, not re-derived.';

interface LabCitation {
    slug: string;
    branch: string;
    /** Short commit sha, as pinned in CLAIMS.md. */
    sha: string;
    name: string;
    summary: string;
    theorems: { name: string; statement: string }[];
}

/** The verified citations, one per branch, as pinned in CLAIMS.md. */
const CITATIONS: LabCitation[] = [
    {
        slug: 'bridge_iff_rh',
        branch: 'exp/bridge-iff-rh',
        sha: 'e5d8949',
        name: 'The reduction is lossless',
        summary:
            'H_bridge ↔ RH: the one-sided sign, the zero wobble, and Re s = 1/2 are one ' +
            'proposition in three coordinates. H_bridge → RH is the ledger development; ' +
            'RH → H_bridge is one line of arithmetic, so no reformulation weakens the debt.',
        theorems: [
            { name: 'bridge_iff_rh', statement: 'H_bridge ↔ RHForm' },
            {
                name: 'three_forms_one_obligation',
                statement: '(H_bridge ↔ RHForm) ∧ (H_pos ↔ RHForm) ∧ (RHForm → H_bridge)',
            },
        ],
    },
    {
        slug: 'bridge_decomposition',
        branch: 'exp/bridge-decomposition',
        sha: 'ce7ee40',
        name: 'The certificate cannot carry the bridge',
        summary:
            'Three of the four named primitives are theorems, so the certificate collapses and ' +
            'cannot strengthen the implication: the obligation is the analytic inequality alone.',
        theorems: [
            { name: 'certificate_inert', statement: '(cert ∧ anchor → OneSided) ↔ (anchor → OneSided)' },
            {
                name: 'anchor_not_forcing',
                statement: 'one point on the axis does not constrain the others',
            },
        ],
    },
    {
        slug: 'anti_converse',
        branch: 'exp/anti-converse',
        sha: '78959a2',
        name: 'The converse is uniqueness, not existence',
        summary:
            'A recovering section exists iff the shadow is injective. Existence is free ' +
            '(Classical.choice); uniqueness is the content — the negative result about the approach.',
        theorems: [
            {
                name: 'recovery_iff_injective',
                statement: '(∃ s, ∀ a, s (shadow a) = a) ↔ Function.Injective shadow',
            },
            {
                name: 'no_universal_recovery',
                statement: 'one section cannot recover both members of a nontrivial fibre',
            },
            {
                name: 'choice_builds_a_section',
                statement: 'existence of a section is Classical.choice, exactly',
            },
        ],
    },
    {
        slug: 'bridge_selector',
        branch: 'exp/bridge-selector',
        sha: 'bb00e13',
        name: 'No selector is entailed by the shadow',
        summary:
            "The anti-converse does not change H_bridge's statement; it makes H_bridge a selector " +
            'on a nontrivial fibre, so nothing implied by the shadow can force the class.',
        theorems: [
            { name: 'no_shadow_implied_selector', statement: 'no selector is entailed by τ-invariance' },
        ],
    },
    {
        slug: 'full_argument',
        branch: 'exp/full-argument',
        sha: 'e68e4f4',
        name: 'The pile is one reflection law',
        summary:
            'The whole argument rebuilt from scratch in one 242-line file, 21 theorems; two objects ' +
            'share the shadow and differ in class, so the shape collides but the content does not.',
        theorems: [
            { name: 'collision_shape', statement: '14 shape facts in one conjunction' },
            { name: 'content_does_not_collide', statement: 'same shadow, different class' },
        ],
    },
    {
        slug: 'assembly',
        branch: 'exp/assembly',
        sha: 'e2c905d',
        name: 'The split composes',
        summary:
            'Main imports Selector imports Reflect; the composite re-derives from module exports only ' +
            'and builds green, so the split does not break the whole.',
        theorems: [
            { name: 'assembled', statement: 'composite re-derived from module exports only' },
        ],
    },
    {
        slug: 'witness_resumable',
        branch: 'exp/witness-resumable',
        sha: 'f9349c1',
        name: 'The witness build is resumable',
        summary:
            'A separate Witness lib keeps the cached closure of Main intact; extending the roots ' +
            'of Main invalidated it (run 1 hit ENOSPC). The cache is captured with if: always(), ' +
            'so a cancelled run still warms the next.',
        theorems: [
            {
                name: 'witness/Witness.lean',
                statement: 'a separate Witness lib leaves the cached closure of Main intact',
            },
            {
                name: 'witness.yml cache steps',
                statement: 'the cache is restored, populated on a miss, and captured on failure or cancellation',
            },
        ],
    },
    {
        slug: 'witness_no_invalidate',
        branch: 'exp/witness-no-invalidate',
        sha: '5575d5f',
        name: 'Populate, pause, capture',
        summary:
            'A new Witness lib reuses every cached olean; the cache is restored, populated on a ' +
            'miss, and captured with if: always(), so a failed or cancelled run still warms the next.',
        theorems: [
            { name: 'witness/Witness.lean', statement: 'a new Witness lib reuses every cached olean' },
            {
                name: '.github/workflows/witness.yml',
                statement: 'restore, populate on a miss, capture with if: always()',
            },
            { name: 'scripts/check-witness-receipt.mjs', statement: 'the receipt is graded, not trusted' },
        ],
    },
    {
        slug: 'unfolding_trick',
        branch: 'exp/unfolding-trick',
        sha: '3b62fb5',
        name: 'A vector unfolds across N',
        summary:
            'The orbit of the null is the small one (4 addresses generic, 2 self-antipodal); the ' +
            'common null is the unique nonzero fixed address; the lift is affine (i); the collapse ' +
            'is not free.',
        theorems: [
            {
                name: 'orbit_census',
                statement: 'the generic orbit has 4 addresses, the self-antipodal orbit 2',
            },
            {
                name: 'fixed_self_diagonals',
                statement: 'the self-antipodal diagonal addresses are exactly [0, 21]',
            },
            { name: 'transmute_carries_vector', statement: 'i is affine: i(a + u) = i(a) + i(u)' },
            {
                name: 'collapse_is_not_free',
                statement: '(21,0) − (0,21) is not a zero, so the collapse is not free',
            },
        ],
    },
    {
        slug: 'sixth_clock',
        branch: 'exp/sixth-clock',
        sha: '6827693',
        name: 'π²/6 as turn × margin on a 12-face clock',
        summary:
            'The half-turn swaps h = 6; the quarters are the only fidelity-losing steps and merge ' +
            'at the clock null (6 = 21 of the face), landing on the seed pair ±42; ' +
            'π²/6 = (π/2)·(π/3).',
        theorems: [
            { name: 'half_turn_inverts', statement: 'adding 6 inverts a clock hour' },
            {
                name: 'merge_iff_quarter',
                statement: 'the quarters are the only hours that merge under the half-turn',
            },
            { name: 'clock_null_unique', statement: '6 is the unique nonzero hour with 2h ≡ 0 mod 12' },
            { name: 'sixth_flanks_null', statement: 'the sixth sits one step either side of the null' },
            { name: 'basel_two_turn_factorisations', statement: 'π²/6 = (π/2)·(π/3)' },
        ],
    },
    {
        slug: 'quadrature_one',
        branch: 'exp/quadrature-one',
        sha: '5de4e94',
        name: 'No phase match until the number one exists',
        summary:
            'The orbit of the pair starts at the one (cos 0 = 1, period four); π negates the pair ' +
            '(the half-period); sin = cos needs a halved one, empty over ℤ but present mod 7 on ' +
            'the diagonal; the seeded mirror radius² = 42² is the address count.',
        theorems: [
            {
                name: 'half_period_inverts',
                statement: 'the half-period negates the pair: R(R(1,0)) = (−1,0)',
            },
            {
                name: 'pair_preserves_one',
                statement: 'every point of the four-tick orbit lies on the unit circle',
            },
            { name: 'no_match_on_ticks', statement: 'no tick has both coordinates equal' },
            { name: 'one_undivided_over_ints', statement: '2x² = 1 has no integer solution' },
            {
                name: 'two_shares_the_one',
                statement: '2x² ≡ 1 mod 7 has the diagonal solutions [2, 5]',
            },
        ],
    },
    {
        slug: 'plexative_tree',
        branch: 'exp/plexative-tree',
        sha: '70bd13d',
        name: 'The third ray is innocent',
        summary:
            'Both readings lose associativity on the two-ray core (the third ray is never ' +
            'mentioned); triple cancellation fails on the tree and holds only after migration to ' +
            'ZMod 7 (7 ≡ 1 mod 3, 7 ∣ 42) — the ledger remembers across the zero by bookkeeping, ' +
            'not repair.',
        theorems: [
            { name: 'addA_not_assoc', statement: 'addA is not associative on the two-ray core' },
            { name: 'addB_not_assoc', statement: 'addB is not associative on the two-ray core' },
            { name: 'triple_fails', statement: 'triple cancellation fails under both readings' },
            { name: 'triple_zmod7', statement: 'the triple cancels in ZMod 7: 1 + 2 + 2² = 0' },
            {
                name: 'no_nontrivial_roots_zmod5',
                statement: 'x³ = 1 has no nontrivial root in ZMod 5',
            },
            {
                name: 'frame_admissible',
                statement: '7 ≡ 1 mod 3 and 7 divides 42, so the frame is admissible',
            },
        ],
    },
    {
        slug: 'null_first',
        branch: 'exp/null-first',
        sha: 'fdca578',
        name: 'The null is a claim, not a guarantee',
        summary:
            'Anchored scalars cannot precede their null; object scalars may never have one ' +
            '(x²+1); knowing comes after being, at tick granularity; there is no before the null.',
        theorems: [
            { name: 'scalar_no_null', statement: 'no nonzero scalar in [-2..2] has zero charge' },
            { name: 'anchored_witness', statement: 'anchoring a value to itself lands on the null' },
            {
                name: 'tick_witnesses_null',
                statement: 'a point within one tick of both 1 and −1 must be the null',
            },
            {
                name: 'jump_unknows_null',
                statement: 'the jump over [−1, 1] never lands on the null yet crosses both signs',
            },
            { name: 'null_is_least', statement: 'nothing in [-2..2] lies below the bound of the null' },
            { name: 'magnitude_never_null', statement: 'a magnitude is never the null' },
        ],
    },
    {
        slug: 'neg_zero_null',
        branch: 'exp/neg-zero-null',
        sha: 'f913cd0',
        name: 'The value collapses, the mix carries the datum',
        summary:
            'IEEE ships the signed zero: −0.0 == 0.0 yet 1/+0 ≠ 1/−0; only zero collapses ' +
            '(42 ≠ −42); von Neumann arithmetic from the two nulls; 0 > 1 is one fact with two ' +
            'readings.',
        theorems: [
            { name: 'neg_zero_equals_zero', statement: '−0.0 == 0.0' },
            { name: 'mix_reveals_sign', statement: '1/+0 ≠ 1/−0, so the sign survives in the mix' },
            { name: 'only_zero_collapses', statement: '42 ≠ −42 while −0.0 == 0.0' },
            { name: 'null_generates_arithmetic', statement: 'the two nulls generate 0, 1, 2' },
            {
                name: 'same_no_two_readings',
                statement: '0 > 1 is false but decidable: one fact, two readings',
            },
        ],
    },
    {
        slug: 'level_repulsion',
        branch: 'exp/level-repulsion',
        sha: 'e2b9e4c',
        name: 'The nuclear sighting collides at the floor',
        summary:
            'One normalised shadow, two floors; the shadow-to-floor lift is refuted; the ' +
            'non-collision of 42i is arithmetic with a witnessed collision, while the repulsion ' +
            'model has no floor — symptom shared, mechanism opposite, guard polarity flips.',
        theorems: [
            {
                name: 'shadow_shared',
                statement: 'the spectra [0,2,4] and [0,5,10] share their normalised shadow',
            },
            { name: 'floors_differ', statement: 'their minimum gaps differ' },
            {
                name: 'no_lift',
                statement: 'no value-respecting map from shadow to floor exists on the pair',
            },
            { name: 'lattice_floor', statement: 'distinct 42i distances are at least 4 apart' },
            {
                name: 'guard_fires',
                statement: 'the collision guard fires on a witnessed content collision',
            },
            { name: 'no_uniform_gap', statement: 'the repulsion gaps fall below every positive bound' },
        ],
    },
    {
        slug: 'law_of_zeros',
        branch: 'exp/law-of-zeros',
        sha: 'ff5841f',
        name: 'The seed law in both directions',
        summary:
            '0 = 42+0i = 0+42i, closed under i (four ticks are the orbit of the premise zero); ' +
            '±42i truth as signed zeros (kind, not value); the null at 21 (twice a zero, never a ' +
            'zero); 1/2 is the half-period seam; the rung comb {20..10} mod 42 lives on the open ' +
            'half-arc.',
        theorems: [
            { name: 'premise_real', statement: '(42, 0) is a zero' },
            { name: 'premise_imag', statement: '(0, 42) is a zero' },
            { name: 'four_ticks_are_zeros', statement: 'the four i-ticks of the seed are all zeros' },
            {
                name: 'truth_signed_zeros',
                statement: '(0,42) and (0,−42) are both zeros yet distinct: truth is signed',
            },
            {
                name: 'null_is_residue',
                statement: '21 is not a zero but 21+21 is: the null is a residue',
            },
            { name: 'rung_comb', statement: 'the rung distances map to [20,18,16,14,12,10] mod 42' },
            { name: 'comb_avoids_zero', statement: 'no rung lands on the null' },
            {
                name: 'seam_minus_odds',
                statement: 'the odd thresholds are the half-period seam 21 minus [1,3,5,7,9,11]',
            },
            {
                name: 'one_address_two_places',
                statement: '(42,0) and (−42,0) share an address but are not the same place',
            },
            { name: 'shadow_is_onto', statement: 'every even-cycle residue has a trivial zero' },
        ],
    },
    {
        slug: 'horizon_charge',
        branch: 'exp/horizon-charge',
        sha: '421194a',
        name: 'The day-order is a dependency',
        summary:
            'HB grounds Day two, never the reverse (the charge is blind to the horizon); the flip ' +
            'conserves bookkeeping while relocating the violation.',
        theorems: [
            { name: 'flip_conserves_sum', statement: 'the flip preserves the charge sum on every pair' },
            {
                name: 'flip_moves_paradox',
                statement: 'the flip relocates the paradox to (a>0, b<0)',
            },
            { name: 'null_is_uncharged', statement: 'the null has no paradox but passes the gate' },
            {
                name: 'charge_blind_to_horizon',
                statement: 'a paradox can have zero charge: the charge is blind to the horizon',
            },
            {
                name: 'horizon_collapses_charge',
                statement: 'at the horizon, a gated zero-charge pair is the null',
            },
        ],
    },
    {
        slug: 'falsifier_vacuity',
        branch: 'exp/falsifier-vacuity',
        sha: '80ffb39',
        name: 'The verdict is blind to the will',
        summary:
            'Losing the law leaves the paradox unstated; losing the will leaves no-paradox ' +
            'vacuous; the realised history cannot tell which — the stakes are a field, not a theorem.',
        theorems: [
            { name: 'law_holds_by_history', statement: 'the observed history satisfies the law' },
            {
                name: 'same_history_both_regimes',
                statement: 'the observation is reachable under both determinism and free will',
            },
            { name: 'det_vacuous', statement: 'under determinism the verdict is vacuous' },
            {
                name: 'free_quiet_substantive',
                statement: 'under free will the no-paradox verdict is substantive',
            },
            {
                name: 'guard_over_will_differs',
                statement: 'a guard over the will distinguishes the regimes',
            },
            {
                name: 'trace_blind_to_will',
                statement: 'no trace predicate reads the will from the realised history',
            },
        ],
    },
    {
        slug: 'duality_vacua',
        branch: 'exp/duality-vacua',
        sha: '55e08f1',
        name: 'Hard physics lands without the allegory',
        summary:
            'T-duality is the two-point fibre with a forced centre; SSB is section absence; ' +
            'metastability is the stakes bit; Pauli/Bose are the floor/free rows.',
        theorems: [
            {
                name: 'tdu_involutive_on_samples',
                statement: 'T-duality is an involution on 1/2, 2, 1, 4, 1/4',
            },
            { name: 'self_dual_forced', statement: 'only 1 is self-dual among the samples' },
            {
                name: 'no_symmetric_section',
                statement: 'no symmetric section exists on the fibre {1/2, 2}',
            },
            { name: 'no_symmetric_vacuum', statement: 'no vacuum is parity-symmetric' },
            { name: 'metastable_vacuum_substantive', statement: 'metastability is a substantive bit' },
            { name: 'one_bit_flips', statement: 'one bit flips the will' },
            { name: 'fermions_have_a_floor', statement: 'the Pauli-allowed pair configuration is unique' },
            { name: 'bosons_allow_collision', statement: 'bosons admit coincident occupancy' },
        ],
    },
    {
        slug: 'crossed_zeros',
        branch: 'exp/crossed-zeros',
        sha: 'a46649a',
        name: 'The mechanism of almost every time',
        summary:
            'Two half-turns compose to a translation (the line forbids two centres by ' +
            'construction); two transversal reflections compose to a rotation fixing exactly one ' +
            'wobble-free point; parallel axes stay incompatible.',
        theorems: [
            { name: 'each_theory_unique_zero', statement: 'each reflection line has a unique fixed point' },
            {
                name: 'composition_line_is_translation',
                statement: 'two reflection lines compose to a translation by 2(c₂ − c₁)',
            },
            { name: 'line_incompatible', statement: 'two distinct lines share no fixed point' },
            { name: 'wobble_free_iff_fixed₁', statement: 'wobble-free iff fixed for the first line' },
            { name: 'wobble_free_iff_fixed₂', statement: 'wobble-free iff fixed for the second line' },
            {
                name: 'crossed_unique_common_zero',
                statement: 'crossed lines have exactly one common zero',
            },
            { name: 'parallel_incompatible', statement: 'parallel axes share no fixed point' },
        ],
    },
    {
        slug: 'address_ring',
        branch: 'exp/address-ring',
        sha: '17dab94',
        name: 'The address is not on the real plane',
        summary:
            'One address, two places (no_lift finally witnessed); the fibre is wide; address = ' +
            'lattice; 21 is the unique self-antipodal address and never a place; the shadow is onto.',
        theorems: [
            {
                name: 'one_address_two_places',
                statement: '(42,0) and (−42,0) share an address but are not the same place',
            },
            { name: 'many_places_one_address', statement: 'six distinct points share the address' },
            {
                name: 'diff_test',
                statement: 'two points share an address exactly when their difference is a zero',
            },
            {
                name: 'null_address_no_place',
                statement: '21 is the unique self-antipodal address and is never a place',
            },
            { name: 'shadow_is_onto', statement: 'every even-cycle residue has a trivial zero' },
        ],
    },
];

const CONTAINER_ID = 'history:lean_42i_lab:2026';

/** The container that owns the claim sheet and the route index. */
export const lean42iLabUniverse: Universe = createHistoricalBuilder()
    .historical('lean_42i_lab', 2026)
    .withAliases(['The 42i falsification lab', 'lean-42i-lab'])
    .withCanonicalName('The 42i falsification lab')
    .withDescription(
        'The experimental repository where 42i hypotheses are hardened into sorry-free theorems ' +
            'before they can land in the ledger. Its claim sheet pins each verified citation to its ' +
            'branch and commit, and its headline is that the reduction H_bridge ↔ RH is lossless — ' +
            'so the bridge is not a shortcut, and H_bridge stays open. 143 experiments, all compiled, ' +
            'all indexed, coverage enforced by a failing-closed checker.',
    )
    .withCulturalSignificance(
        0.32,
        'Derived pass over the lab claim sheet; a private formal-verification investigation, not an ' +
            'independently researched public work.',
    )
    .withRealityRelation('documentary', 0.0, [
        {
            realEventId: CONTAINER_ID,
            relationshipType: 'documents',
            confidence: 0.9,
            evidence: EVIDENCE,
        },
    ])
    .withSources(EVIDENCE)
    .withWindowing('phase_based')
    .addLayer({
        layerId: 'claim_sheet',
        type: 'primary',
        epochs: {
            claim_sheet: {
                epochId: 'lean_42i_lab_claim_sheet',
                startTime: at(CLAIMS_DATE),
                precision: TimePrecision.DAY,
            },
        },
    })
    .addDateSegment(
        CLAIMS_DATE,
        '2026-12-14T23:59:59Z',
        'claim_sheet',
        'phase',
        'active',
        undefined,
        'The claim sheet: three headline results, the negative-conditional catalogue, and the external-citation protocol.',
    )
    .addDateKeyframe(CLAIMS_DATE, 'claim_sheet', 0.5, ['lean', 'formal-verification', 'lab'], {
        certainty: 0.9,
        type: KeyframeType.MILESTONE,
        description:
            'CLAIMS.md is authored: H_bridge ↔ RH is lossless, the certificate is inert, and the ' +
            'structural route to H_bridge is provably closed — not merely unfinished.',
    })
    .addParent(CommonUniverseIds.WORLD_HISTORY)
    .build();

(lean42iLabUniverse.metadata as unknown as Record<string, unknown>).provenance = PROVENANCE;

function buildCitation(citation: LabCitation): Universe {
    const universeId = `history:lean_42i_lab_${citation.slug}:2026`;
    const builder = createHistoricalBuilder()
        .historical(`lean_42i_lab_${citation.slug}`, 2026)
        .withCanonicalName(citation.name)
        .withDescription(`${citation.summary} Branch ${citation.branch} @ ${citation.sha}.`)
        .withCulturalSignificance(
            0.32,
            'A verified citation in the lab claim sheet; derived pass, not an independent work.',
        )
        .withRealityRelation('documentary', 0.0, [
            {
                realEventId: universeId,
                relationshipType: 'documents',
                confidence: 0.9,
                evidence: [`lean-42i-lab CLAIMS.md — ${citation.branch} @ ${citation.sha}`, ...EVIDENCE],
            },
        ])
        .withSources(EVIDENCE)
        .withWindowing('phase_based')
        .addLayer({
            layerId: 'citation',
            type: 'primary',
            epochs: {
                citation: {
                    epochId: `lean_42i_lab_${citation.slug}_citation`,
                    startTime: at(CLAIMS_DATE),
                    precision: TimePrecision.DAY,
                },
            },
        })
        .addDateSegment(CLAIMS_DATE, '2026-12-14T23:59:59Z', 'citation', 'phase', 'active', undefined, citation.summary);

    for (const theorem of citation.theorems) {
        builder.addDateKeyframe(CLAIMS_DATE, theorem.name, 0.4, ['lean', 'theorem', citation.slug], {
            certainty: 0.9,
            type: KeyframeType.MILESTONE,
            description: `${theorem.name}: ${theorem.statement} (${citation.branch} @ ${citation.sha}).`,
        });
    }

    builder.addParent(CONTAINER_ID);
    return builder.build();
}

/** One universe per verified citation branch. */
export const lean42iLabCitationUniverses: Universe[] = CITATIONS.map(buildCitation);

/** The whole lab claim sheet: container plus citation nodes. */
export const lean42iLabUniverses: Universe[] = [lean42iLabUniverse, ...lean42iLabCitationUniverses];
