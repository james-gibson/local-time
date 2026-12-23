import { KeyframeType, TimePrecision, Universe } from '../../../core/types';
import { CommonUniverseIds } from '../../../core/common-universe-ids';
import { createHistoricalBuilder } from '../../../core/universe-builder';

/**
 * The 42i ledger (`james-gibson/lean-42i`) — the analytic core's verified steps.
 *
 * This is the main proof repository, NOT the falsification lab
 * (`james-gibson/lean-42i-lab`, recorded next door). Its `42i-prep` branch carries
 * the Lean development; these are the commits that closed a step and kept the
 * build green. They are recorded here as their own family, sourced to
 * `lean-42i`, and deliberately not folded into the lab's claim sheet: the lab
 * experiments, the ledger proves.
 *
 * What a commit records is a receipt, not a proof of the target: `lake build`
 * green and `#print axioms` unchanged at `[propext, Classical.choice, Quot.sound]`.
 * No proof of RH is claimed; `H_bridge` stays open, with its recorded no-go.
 *
 * Nothing here is a historical event: it is a documentary record of a 2026
 * formal-verification development, read from the branch on 2026-12-23.
 */

const at = (iso: string): bigint => BigInt(new Date(iso).getTime()) * 1_000_000n;

const RECORD_DATE = '2026-12-23T00:00:00Z';

const EVIDENCE = [
    'james-gibson/lean-42i, branch 42i-prep (the analytic core)',
    'Per-commit receipts: lake build, and lake env lean FortyTwoI/Check*.lean prints #print axioms',
    'docs/plans/analytic-core-prep.md and docs/plans/research-tasks.md (the step record)',
];

/**
 * The honest boundary: this record is a transcription of the branch, not an
 * independent verification. No Lean build is run here, so every theorem is the
 * ledger's receipt relayed, not re-derived.
 */
const PROVENANCE =
    'Transcribed from james-gibson/lean-42i branch 42i-prep, each commit pinned by sha. ' +
    'This record vouches for faithful transcription and well-formedness (types, registration, ' +
    'tests) — not for the theorems: no Lean build is run here, so every theorem is the ledger ' +
    'receipt relayed, not re-derived.';

interface LedgerCommit {
    slug: string;
    /** Short sha, as reported. */
    sha: string;
    /** Full sha, for the evidence line. */
    fullSha: string;
    /** The commit's day, ISO-8601. */
    day: string;
    name: string;
    summary: string;
    /** Theorems or artifacts the commit added, as named in the Lean sources. */
    items: { name: string; statement: string }[];
}

/** The three commits on 42i-prep, newest last. */
const COMMITS: LedgerCommit[] = [
    {
        slug: 'monotonicity_bridge',
        sha: '9e758a0',
        fullSha: '9e758a0e70ba1e11b1fc8c01497dc0a4fbc0e600',
        day: '2026-12-22T00:00:00Z',
        name: 'The half-integer von Koch bound upgrades to the unrestricted one',
        summary:
            'A monotone, nonnegative prime side lifts the half-integer von Koch bound to the ' +
            'unrestricted one; applied to Chebyshev ψ, so under zero wobble the explicit formula ' +
            'with error now gives the unrestricted bound.',
        items: [
            { name: 'sqrt_log_sq_add_two_le', statement: 'the elementary square-root/log comparison' },
            { name: 'half_le_sqrt_mul_log_sq', statement: 'the half factor is bounded by the square root times the log squared' },
            {
                name: 'primeSideVonKochBound_of_onHalfIntegers',
                statement: 'monotone + nonnegative prime side ⇒ the half-integer von Koch bound upgrades to the unrestricted bound',
            },
            { name: 'chebyshev_psi_monotone', statement: 'Chebyshev ψ is monotone' },
            { name: 'chebyshev_psi_nonneg', statement: 'Chebyshev ψ is nonnegative' },
            {
                name: 'primeSideVonKochBound_chebyshev_of_wobble',
                statement: 'under zero wobble the explicit formula with error gives the unrestricted bound',
            },
        ],
    },
    {
        slug: 'li_pair_summability',
        sha: '62ca3b6',
        fullSha: '62ca3b6b2f7faa090aff93e9fe1dd77a4e03954c',
        day: '2026-12-23T00:00:00Z',
        name: "Li's λₙ is an absolutely convergent zero sum",
        summary:
            'From the Hadamard Σ‖ρ‖⁻², the pair weight is summable; the order-one pair is ' +
            '1/(ρ(1-ρ)); off the unit circle ‖pair n‖ ≤ n²8ⁿ‖ρ‖⁻²; the pair series is summable ' +
            'for every n, giving a paired, absolutely convergent definition of λₙ.',
        items: [
            {
                name: 'summable_riemannXi_divisorZeroIndex₀_inv_norm_mul_one_sub',
                statement: 'Σ ‖ρ(1-ρ)‖⁻¹ < ∞ from the Hadamard Σ ‖ρ‖⁻²',
            },
            { name: 'summable_liTerm_add_one_sub_one', statement: 'the order-one pair is 1/(ρ(1-ρ))' },
            { name: 'norm_liTerm_add_one_sub_le', statement: '‖pair n‖ ≤ n² 8ⁿ ‖ρ‖⁻² off the unit circle' },
            { name: 'summable_liTerm_add_one_sub', statement: 'the pair series is summable for every n' },
            { name: 'liCoeffPair', statement: 'the paired, absolutely convergent definition of λₙ' },
        ],
    },
    {
        slug: 'stale_claim_hashes',
        sha: 'cc4b323',
        fullSha: 'cc4b323821680ee16e97afc5c92046d2be9a2aa3',
        day: '2026-12-23T00:00:00Z',
        name: 'The x-lean claim hashes are marked stale',
        summary:
            'After the bridge and Li commits, the x-lean bring-up doc marks its claim hashes ' +
            'stale. The daemon is up, but the lean.adopt/reassemble/claim surface is not exposed ' +
            'in this session, so E-F1 needs a re-run rather than a silent edit.',
        items: [
            {
                name: 'docs/plans/x-lean-bringup.md',
                statement: 'claim hashes marked stale; E-F1 needs a re-run',
            },
        ],
    },
];

const CONTAINER_ID = 'history:lean_42i_ledger:2026';

/** The container that owns the ledger steps. */
export const lean42iLedgerUniverse: Universe = createHistoricalBuilder()
    .historical('lean_42i_ledger', 2026)
    .withAliases(['The 42i ledger', 'lean-42i', 'The analytic core'])
    .withCanonicalName('The 42i ledger — analytic core')
    .withDescription(
        'The main 42i proof repository, where the analytic core is developed. This record carries ' +
            'the commits that closed a step on 42i-prep with the build green and the receipts ' +
            'unchanged at [propext, Classical.choice, Quot.sound]. It is not the falsification lab: ' +
            'the lab experiments, the ledger proves. No proof of RH is claimed.',
    )
    .withCulturalSignificance(
        0.32,
        'Derived pass over the 42i ledger branch; a private formal-verification development, not ' +
            'an independently researched public work.',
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
        layerId: 'record',
        type: 'primary',
        epochs: {
            record: {
                epochId: 'lean_42i_ledger_record',
                startTime: at(RECORD_DATE),
                precision: TimePrecision.DAY,
            },
        },
    })
    .addDateSegment(
        RECORD_DATE,
        '2026-12-23T23:59:59Z',
        'record',
        'phase',
        'active',
        undefined,
        'The step record as read on 2026-12-23: the monotonicity bridge, Li summability, and the stale-claim marker.',
    )
    .addDateKeyframe(RECORD_DATE, 'record', 0.5, ['lean', 'formal-verification', 'analytic-core'], {
        certainty: 0.9,
        type: KeyframeType.MILESTONE,
        description:
            'Three commits on 42i-prep, lake build green, receipts unchanged at [propext, ' +
            'Classical.choice, Quot.sound]. Open directions stay open: the Li converse, Robin ↔ RH, ' +
            'Montgomery–Vaughan, and H_bridge (with its recorded no-go).',
    })
    .addParent(CommonUniverseIds.WORLD_HISTORY)
    .build();

(lean42iLedgerUniverse.metadata as unknown as Record<string, unknown>).provenance = PROVENANCE;

function buildLedgerCommit(commit: LedgerCommit): Universe {
    const universeId = `history:lean_42i_ledger_${commit.slug}:2026`;
    const end = `${commit.day.slice(0, 10)}T23:59:59Z`;
    const builder = createHistoricalBuilder()
        .historical(`lean_42i_ledger_${commit.slug}`, 2026)
        .withCanonicalName(commit.name)
        .withDescription(`${commit.summary} 42i-prep @ ${commit.sha}.`)
        .withCulturalSignificance(
            0.32,
            'A verified step in the 42i ledger; derived pass, not an independent work.',
        )
        .withRealityRelation('documentary', 0.0, [
            {
                realEventId: universeId,
                relationshipType: 'documents',
                confidence: 0.9,
                evidence: [`lean-42i 42i-prep @ ${commit.fullSha}`, ...EVIDENCE],
            },
        ])
        .withSources(EVIDENCE)
        .withWindowing('phase_based')
        .addLayer({
            layerId: 'commit',
            type: 'primary',
            epochs: {
                commit: {
                    epochId: `lean_42i_ledger_${commit.slug}_commit`,
                    startTime: at(commit.day),
                    precision: TimePrecision.DAY,
                },
            },
        })
        .addDateSegment(commit.day, end, 'commit', 'phase', 'active', undefined, commit.summary);

    for (const item of commit.items) {
        builder.addDateKeyframe(commit.day, item.name, 0.4, ['lean', 'theorem', commit.slug], {
            certainty: 0.9,
            type: KeyframeType.MILESTONE,
            description: `${item.name}: ${item.statement} (42i-prep @ ${commit.sha}).`,
        });
    }

    builder.addParent(CONTAINER_ID);
    return builder.build();
}

/** One universe per recorded ledger commit. */
export const lean42iLedgerCommitUniverses: Universe[] = COMMITS.map(buildLedgerCommit);

/** The whole ledger step record: container plus commit nodes. */
export const lean42iLedgerUniverses: Universe[] = [
    lean42iLedgerUniverse,
    ...lean42iLedgerCommitUniverses,
];
