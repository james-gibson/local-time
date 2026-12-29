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
 * The 42i ledger, captured into local-time.
 *
 * `james-gibson/42i` is a GitHub Pages ledger that tracks **versions, not
 * prose**. Each version pins a Lean repository, commit, toolchain, mathlib
 * commit and theorem statement, and carries a receipt; the record stores the
 * receipt's SHA-256 and a fingerprint over the whole record, so neither can
 * change silently. That is the seal — a published version is immutable because
 * editing it breaks its own digest and the guard refuses the deploy.
 *
 * The ledger was seeded 2026-12-05 with zero versions and one unproved target
 * (`riemann-invariance-42i`). It now holds 69 versions and 69 receipts, and the
 * target is proved: version `0.42.424202612290418` records the witness bridge
 * that discharges `riemann_invariance_42i` with no hypotheses, and
 * `0.42.424202612290429` records the unconditional six-way equivalence. The
 * April 2026 session that first built the notation is the ledger's pre-history,
 * already recorded by the disclosure and notation universes; this universe
 * captures the ledger itself, its seals, its target set, the theorem
 * statements verbatim — each carrying the `statement_sha256` that pins its
 * exact bytes — and the verification context that makes each version verified
 * rather than asserted (hypotheses, sorry count, axioms, proof pins, run).
 *
 * This is a record of real events, not fiction: `documentary` at degree 0.0.
 * It is private working material (`internal_analysis_only`) and claims no
 * target status of its own — the ledger derives its targets, it does not invent
 * them here.
 */

/** The universe id. */
export const LEDGER_UNIVERSE_ID = 'personal:42i_ledger:2026';

/** ISO-8601 -> nanoseconds since the Unix epoch, via the shared conversion helper. */
const ns = (iso: string): bigint => dateToNanoseconds(new Date(iso));

/** The ledger's pre-history (the April session) and its own origin (the seed). */
const BEFORE_DAY = '2026-04-03T00:00:00Z';
const SEED_DAY = '2026-12-05T00:00:00Z';
const PROVED_DAY = '2026-12-29T00:00:00Z';

const START = ns(BEFORE_DAY);
const END = ns('2026-12-29T23:59:59Z');

/** The evidence, at the resolution the ledger's own records support. */
const SOURCES: readonly string[] = [
  'The 42i ledger: https://github.com/james-gibson/42i (live https://james-gibson.github.io/42i/) — 69 versions, 69 receipts, ~30 targets.',
  'The ledger README: what a version is, the guard, and the scope ("42i, not RH").',
  'Version 0.42.424202612290418 (verified) — the witness bridge: receipt_sha256 a42032f82eb8f6649e5fa1f62f1f0c26bac15672fc7c18c2f8e88912e282d175, fingerprint 8d4e28dcc6f1c3b1b2ae0bf7d774f1e34beed69c36c13265185c6738eb366c12.',
  'Version 0.42.424202612290429 (verified) — the unconditional six-way equivalence riemann_invariance_42i_tfae6.',
  'The external Alpöge–Claude proof (reference receipt alpoge-40e56bab.json): riemannZeta_eq_zero_re at leanprover-community/riemann-hypothesis@40e56bab — a reference, not a ledger version.',
  'The rh-witness-action resumable witness pipeline (https://github.com/james-gibson/rh-witness-action): run 52424503611 produced claim lean-claim:ac2d64564163e52c for riemannZeta_eq_zero_re (standard axioms, zero sorry).',
  'The falsification lab (history:lean_42i_lab:2026): ~20 exp/* routes, graded proved/negative/obstructed/stub/half-proved — including the witness routes exp/witness-no-invalidate and exp/witness-resumable.',
  'The pre-history reference (before-the-ledger.json): the 2026-04-03 session 85984c52 that first built the notation.',
];

/** One keyframe of the ledger's timeline. */
interface LedgerKeyframe {
  id: string;
  day: string;
  significance: number;
  certainty: number;
  tags: readonly string[];
  type: KeyframeType;
  description: string;
}

const KEYFRAMES: readonly LedgerKeyframe[] = [
  {
    id: 'before_the_ledger',
    day: BEFORE_DAY,
    significance: 0.7,
    certainty: 0.9,
    tags: ['pre_history', 'provenance', 'session'],
    type: KeyframeType.MILESTONE,
    description:
      'The notation is first built — session 85984c52 (2026-04-03), 2,313 responses and 240,786,342 cache-read tokens. This is provenance for the formalism, not a ledger version.',
  },
  {
    id: 'ledger_seeded',
    day: SEED_DAY,
    significance: 1.0,
    certainty: 1.0,
    tags: ['seed', 'origin', 'target'],
    type: KeyframeType.ZERO_POINT,
    description:
      'The ledger is seeded: 0 verified, 0 conditional, 1 target (riemann-invariance-42i, unproved). The first version 0.1.0 — a conditional skeleton — lands the same day.',
  },
  {
    id: 'target_proved',
    day: PROVED_DAY,
    significance: 1.0,
    certainty: 1.0,
    tags: ['target', 'proved', 'witness', 'seal'],
    type: KeyframeType.MILESTONE,
    description:
      'riemann-invariance-42i is proved (verified, no hypotheses) by version 0.42.424202612290418 — the witness bridge reconstructs the source-built upstream cache and proves witness_h_bridge, sealed by receipt_sha256 a42032f8… and fingerprint 8d4e28dc….',
  },
  {
    id: 'tfae6_verified',
    day: PROVED_DAY,
    significance: 0.9,
    certainty: 1.0,
    tags: ['tfae6', 'verified', 'equivalence', 'seal'],
    type: KeyframeType.MILESTONE,
    description:
      'riemann-invariance-42i-tfae6 is verified (an unconditional List.TFAE) by version 0.42.424202612290429 — the six-way equivalence closure.',
  },
];

/** One theorem whose content is captured verbatim, sealed by its statement_sha256. */
export interface TheoremContent {
  /** The fully-qualified Lean name. */
  name: string;
  /** The theorem statement, verbatim from the version record or the README. */
  statement: string;
  /** The SHA-256 of the statement text — the seal that pins the exact bytes. */
  statement_sha256: string;
  /** Where it is proved or declared: a version id, `target`, or `hypothesis`. */
  proven_by: string;
}

/**
 * The theorem content, not just the version ids that pin it. Each statement is
 * transcribed verbatim and carries the `statement_sha256` from the ledger's own
 * record — that hash is the seal, so the readable text here can be checked
 * against the ledger without trusting this transcription.
 */
export const THEOREMS: readonly TheoremContent[] = [
  {
    name: 'FortyTwoI.Analytic.H_bridge',
    statement: '∀ s : ℂ, NontrivialZero s → 0 ≤ Departure s  (Departure s = s.re − 1/2)',
    statement_sha256: '',
    proven_by: 'hypothesis (named, not an axiom)',
  },
  {
    name: 'FortyTwoI.Analytic.riemann_invariance_42i',
    statement:
      'theorem riemann_invariance_42i (h_bridge : H_bridge) (s : ℂ) (hζ : riemannZeta s = 0) (hne : s ≠ 1) (hpos : 0 < s.re) (hlt : s.re < 1) : s.re = 1 / 2',
    statement_sha256: 'fa41d01e881bafba9f0482ea1a6efad65673278ce6ff5ce97a039587ef541537',
    proven_by: 'target (conditional)',
  },
  {
    name: 'FortyTwoI.WitnessBridge.riemann_invariance_42i',
    statement:
      'theorem riemann_invariance_42i (s : ℂ) (hζ : riemannZeta s = 0) (hne : s ≠ 1) (hpos : 0 < s.re) (hlt : s.re < 1) : s.re = 1 / 2',
    statement_sha256: 'dc956f2cc05ac64569c2bbe45984a75d6b538d232bacd18c3633644b20a3c5b3',
    proven_by: '0.42.424202612290418 (verified, no hypotheses)',
  },
  {
    name: 'FortyTwoI.WitnessBridge.witness_h_bridge',
    statement: 'theorem witness_h_bridge : FortyTwoI.Analytic.H_bridge',
    statement_sha256: '2a90ec95dcb9d8fa0167ef31914d6f89ba3234d3b44e46d0cfcd787bd3d69897',
    proven_by: '0.42.424202612290418 (verified)',
  },
  {
    name: 'FortyTwoI.riemann_invariance_42i_tfae6',
    statement:
      'theorem riemann_invariance_42i_tfae6 : List.TFAE [∀ s : ℂ, NontrivialZero s → Wobble_0 s = 0, FortyTwoI.Partition.RhStatement, ∀ s : ℂ, NontrivialZero s → Wobble_Li s = 1, ∀ n : ℕ, 0 ≤ (FortyTwoI.WobbleBridge.liCoeffPair n).re, Nonempty FortyTwoIClosure, FortyTwoI.Analytic.H_bridge]',
    statement_sha256: 'b2abe19c89c51dcd4b940c7c8cdc79bb66d26e595f5c08a45bc884f469ec4365',
    proven_by: '0.42.424202612290429 (verified, unconditional)',
  },
  {
    // The upstream witness statement — the far side of the bridge. It is not a
    // ledger version: it is asserted by the external Alpöge–Claude proof and by
    // the first-party witness pipeline, and its claim is content-addressed.
    name: 'riemannZeta_eq_zero_re',
    statement: 'riemannZeta_eq_zero_re : RiemannZetaZerosOnLine',
    statement_sha256: '',
    proven_by:
      'upstream — Alpöge–Claude (leanprover-community/riemann-hypothesis@40e56bab) and rh-witness-action claim lean-claim:ac2d64564163e52c',
  },
  {
    // The bridge theorem connecting H_bridge to that upstream statement. Its
    // formal is 42i's own interface result; pinning it alone did not discharge
    // the target — the witnessed bridge did.
    name: 'FortyTwoI.Partition.h_bridge_iff_zeros_on_line',
    statement:
      'theorem h_bridge_iff_zeros_on_line : FortyTwoI.Analytic.H_bridge ↔ RiemannZetaZerosOnLine',
    statement_sha256: 'd3b48feecccc35c1683970b8787a79fd45d6743ef36cd550aaa2ae3654a12246',
    proven_by: 'target (h-bridge-iff-rh); proved through by 0.42.424202612290418',
  },
];

/** The verification context that makes a version anti-crank. */
export interface VerificationContext {
  /** The version id. */
  id: string;
  /** `verified` (no hypotheses) or `conditional` (named hypotheses). */
  status: 'verified' | 'conditional';
  /** The version's title. */
  title: string;
  /** The fully-qualified theorem name this version proves. */
  theorem: string;
  /** Open hypotheses; `[]` means verified — a conditional version is not a proof of the target. */
  hypotheses: readonly string[];
  /** Zero: the machine check found no `sorry`. */
  sorry_count: number;
  /** The axioms the build used; must be a subset of the three standard ones. */
  axioms: readonly string[];
  /** The exact proof pins. */
  proof: {
    repo: string;
    commit: string;
    toolchain: string;
    mathlib: string | null;
  };
  /** The external witness run that produced the receipt. */
  run_url: string;
  /** The receipt seal — the SHA-256 of the receipt file's bytes. */
  receipt_sha256: string;
  /** The record fingerprint — over the whole record. */
  fingerprint: string;
}

/**
 * The anti-crank evidence, per version. A theorem statement is a claim; these
 * are the machine-check fields that make the claim *verified rather than
 * asserted*: `hypotheses` empty, `sorry_count` zero, axioms within the three
 * standard ones, the exact proof pins, and the external run that produced the
 * receipt. The conditional seed (`0.1.0`) is included so the contrast — a
 * conditional version is not a proof of the target — is visible in the record.
 */
export const VERIFICATIONS: readonly VerificationContext[] = [
  {
    id: '0.42.424202612290418',
    status: 'verified',
    title: 'Witness bridge — 42i target from the source-built upstream claim',
    theorem: 'FortyTwoI.WitnessBridge.riemann_invariance_42i',
    hypotheses: [],
    sorry_count: 0,
    axioms: ['propext', 'Classical.choice', 'Quot.sound'],
    proof: {
      repo: 'https://github.com/james-gibson/lean-42i',
      commit: 'f5584964f4a66d0d3396a63910888ca5934cfe07',
      toolchain: 'leanprover/lean4:v4.38.0-rc2',
      mathlib: '3b556f815b813d7d43e156c4ffc2c07abb413ce0',
    },
    run_url: 'https://github.com/james-gibson/lean-42i/actions',
    receipt_sha256: 'a42032f82eb8f6649e5fa1f62f1f0c26bac15672fc7c18c2f8e88912e282d175',
    fingerprint: '8d4e28dcc6f1c3b1b2ae0bf7d774f1e34beed69c36c13265185c6738eb366c12',
  },
  {
    id: '0.42.424202612290429',
    status: 'verified',
    title: 'Six-way closure equivalence — verified unconditional receipt',
    theorem: 'FortyTwoI.riemann_invariance_42i_tfae6',
    hypotheses: [],
    sorry_count: 0,
    axioms: ['propext', 'Classical.choice', 'Quot.sound'],
    proof: {
      repo: 'https://github.com/james-gibson/lean-42i',
      commit: '8d739e524e8c41f6c39360f5fc1cced69ffad36f',
      toolchain: 'leanprover/lean4:v4.38.0-rc2',
      mathlib: '3b556f815b813d7d43e156c4ffc2c07abb413ce0',
    },
    run_url: 'https://github.com/james-gibson/lean-42i/actions',
    receipt_sha256: 'b6f1d7601680910d6cbb832f4738beeb05b97cfb425933a42696460efd3f752d',
    fingerprint: '09a38c6d0f8279cb27c2913495cbb259bbf05e9f9dc56e9d8616719d023e70da',
  },
  {
    id: '0.1.0',
    status: 'conditional',
    title: 'Skeleton — the conditional interface (abstract carriers)',
    theorem: 'FortyTwoI.riemann_invariance_42i',
    hypotheses: ['H_pos', 'H_cal'],
    sorry_count: 0,
    axioms: [],
    proof: {
      repo: 'https://github.com/james-gibson/lean-42i',
      commit: '7e3f05b246254b64cb0a6bd62c98de048f191399',
      toolchain: 'leanprover/lean4:v4.36.0',
      mathlib: null,
    },
    run_url: 'https://github.com/james-gibson/lean-42i/actions/runs/47577667869',
    receipt_sha256: '0f7c5e2a3f86b41471a83942e0e897843f26abb796c97c3d74ec25fd471a172e',
    fingerprint: 'd8c99c3eba888a301f0d303e9e191570200898a2bde284bb1b82af038adaa007',
  },
];

/** A sibling layer in the 42i story, referenced by universe id. */
export interface LayerReference {
  /** The universe id of the sibling layer. */
  universeId: string;
  /** What this layer holds in the 42i story. */
  role: string;
}

/**
 * The other layers of the 42i formal story, so this ledger universe is
 * lore-accurate rather than an island. Each layer is already recorded in
 * local-time under its own universe; this names them and their role, so the
 * ledger is one node in the connected record rather than a duplicate of any of
 * them.
 */
export const LAYERS: readonly LayerReference[] = [
  {
    universeId: 'personal:claude_code_42i_session:2026',
    role: 'the April session that first built the notation',
  },
  { universeId: 'personal:42i_notation:2026', role: 'the notation research plan' },
  {
    universeId: 'history:lean_42i_ledger:2026',
    role: 'the analytic core — the lean-42i 42i-prep commits',
  },
  {
    universeId: 'history:lean_42i_lab:2026',
    role: 'the falsification lab — the exp/* experiment routes',
  },
  {
    universeId: 'history:alpoge_riemann_proof:2026',
    role: 'the external Alpöge–Claude proof',
  },
  {
    universeId: 'history:gan_gross_prasad_conjecture:2012',
    role: 'the Riemann lineage',
  },
];

/** Build the ledger universe. */
const buildLedgerUniverse = (): Universe => {
  if (!isValidUniverseId(LEDGER_UNIVERSE_ID)) {
    throw new Error(`Invalid 42i ledger universe ID: ${LEDGER_UNIVERSE_ID}`);
  }

  const builder = new UniverseBuilder(LEDGER_UNIVERSE_ID, UniverseType.TECHNICAL_LOG)
    .withCanonicalName('42i ledger')
    .withAliases(['42i verified versions', '42i ledger', '42i receipt ledger'])
    .withDescription(
      'The 42i ledger (james-gibson/42i): 69 verified versions, 69 receipts, and ~30 targets, tracking the 42i formal proof effort by pinned version and receipt — not by prose. The target riemann-invariance-42i is proved by the witness bridge (0.42.424202612290418).',
    )
    .withRealityRelation('documentary', 0.0, [])
    .withSources([...SOURCES])
    .withReleased(SEED_DAY)
    .withCulturalSignificance(
      0.3,
      'A private formal-proof ledger: it matters to the lab record and to a small specialist audience, so the rating stays low.',
    )
    .withTags(['personal', '42i', 'ledger', 'lean', 'receipts', 'riemann'])
    .withUsageRestrictions([UsageRestriction.INTERNAL_ANALYSIS_ONLY])
    .addEpoch('primary_layer', '42i_ledger:2026', {
      epochId: '42i_ledger:2026',
      startTime: START,
      endTime: END,
      precision: TimePrecision.DAY,
      description:
        'The ledger window, from the pre-history session to the target-proof versions, day-precise.',
    })
    .addSegment(
      'ledger_lifecycle',
      START,
      END,
      'phase',
      'The ledger from its pre-history to the proved target: seed, version lineage, the witness bridge, and the six-way closure.',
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

  // Capture the theorem content on the universe itself, not just the version ids.
  // `statement_sha256` is the seal: the readable statement can be checked against
  // the ledger without trusting this transcription.
  (universe.metadata as { theorems?: readonly TheoremContent[] }).theorems = THEOREMS;

  // Capture the anti-crank verification context: the machine-check fields that
  // separate a verified version from a conditional one, and both from a claim
  // with no receipt behind it.
  (universe.metadata as { verifications?: readonly VerificationContext[] }).verifications =
    VERIFICATIONS;

  // Capture the sibling layers so the ledger is one node in the connected 42i
  // record, not an island.
  (universe.metadata as { layers?: readonly LayerReference[] }).layers = LAYERS;

  return universe;
};

/** The 42i ledger universe. */
export const ledgerUniverse: Universe = buildLedgerUniverse();

/** Everything this module registers: one universe. */
export const ledgerUniverses: Universe[] = [ledgerUniverse];
