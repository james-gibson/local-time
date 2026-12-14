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
 * — a container plus one node per verified citation branch.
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
            'so the bridge is not a shortcut, and H_bridge stays open. 126 experiments, all compiled, ' +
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
