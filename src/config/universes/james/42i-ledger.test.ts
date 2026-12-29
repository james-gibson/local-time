import { TimePrecision, Universe, UniverseType } from '../../../core/types';
import { isValidUniverseId } from '../../../core/universe-ids';
import { ConfigLoader } from '../../config-loader';
import { UniverseRegistry } from '../../universe-registry';
import { allUniverses } from '../index';
import { LEDGER_UNIVERSE_ID, LAYERS, ledgerUniverse, ledgerUniverses, THEOREMS, VERIFICATIONS } from './42i-ledger';

/**
 * The 42i ledger, captured into local-time.
 *
 * The guards are the same ones every registered universe carries: the id is
 * registered and survives a real lookup (#27, #67), the primary identifier
 * agrees with the id, every epoch has an explicit `epochId` (#19), and every
 * keyframe is day-precise, typed, and inside the ledger epoch — in the order the
 * ledger's own timeline specifies.
 */

const emptyLoader = { loadConfigurations: async () => [] } as unknown as ConfigLoader;

const idOf = (universe: Universe): string => String(universe.universeId);

const epochsOf = (universe: Universe) =>
  (universe.layers ?? []).flatMap((layer) =>
    Object.entries(layer.epochs ?? {}).map(([key, epoch]) => ({
      label: `${layer.layerId}.${key}`,
      epochId: (epoch as { epochId?: string }).epochId,
      start: (epoch as { startTime?: bigint }).startTime,
      end: (epoch as { endTime?: bigint }).endTime,
    })),
  );

const segmentsOf = (universe: Universe) =>
  (universe.temporalStructure?.segments ?? []).map((segment) => ({
    id: segment.id,
    start: segment.start,
    end: segment.end,
  }));

const keyframesOf = (universe: Universe) =>
  (universe.temporalStructure?.keyframes ?? []).map((keyframe) => ({
    id: keyframe.id,
    timestamp: keyframe.timestamp,
    precision: keyframe.precision,
    type: keyframe.type,
    range: keyframe.dateRange,
  }));

describe('the 42i ledger universe', () => {
  test('the universe is valid and its primary identifier agrees with its id', () => {
    expect(LEDGER_UNIVERSE_ID).toBe('personal:42i_ledger:2026');
    expect(idOf(ledgerUniverse)).toBe(LEDGER_UNIVERSE_ID);
    expect(ledgerUniverse.identifiers.primary).toBe(LEDGER_UNIVERSE_ID);
    expect(isValidUniverseId(LEDGER_UNIVERSE_ID)).toBe(true);
    expect(ledgerUniverse.type).toBe(UniverseType.TECHNICAL_LOG);
  });

  test('the walk is not vacuous: one universe', () => {
    expect(ledgerUniverses).toHaveLength(1);
    expect(idOf(ledgerUniverses[0])).toBe(LEDGER_UNIVERSE_ID);
  });

  test('the id is in allUniverses exactly once', () => {
    const registered = allUniverses.map((entry) => String((entry as Universe).universeId));
    expect(registered.filter((id) => id === LEDGER_UNIVERSE_ID)).toHaveLength(1);
  });

  test('the universe survives a real registry lookup', async () => {
    const registry = new UniverseRegistry(emptyLoader);
    await registry.initialize();

    expect(registry.getUniverse(LEDGER_UNIVERSE_ID)).toBeDefined();
  });

  test('every epoch has an explicit epochId, and every segment fits an epoch', () => {
    const epochs = epochsOf(ledgerUniverse);
    expect(epochs.length).toBeGreaterThan(0);
    for (const epoch of epochs) {
      expect(epoch.epochId).toBeTruthy();
      expect(epoch.start).toBeDefined();
      expect(epoch.end).toBeDefined();
    }
    for (const segment of segmentsOf(ledgerUniverse)) {
      expect(
        epochs.some(
          (epoch) => segment.start >= epoch.start! && segment.end <= epoch.end!,
        ),
      ).toBe(true);
    }
  });

  test('the keyframes are ordered, day-precise, typed, and inside the ledger epoch', () => {
    const epoch = epochsOf(ledgerUniverse)[0];
    const keyframes = keyframesOf(ledgerUniverse);

    expect(keyframes.map((keyframe) => keyframe.id)).toEqual([
      'before_the_ledger',
      'ledger_seeded',
      'target_proved',
      'tfae6_verified',
    ]);

    for (const keyframe of keyframes) {
      expect(keyframe.precision).toBe(TimePrecision.DAY);
      expect(keyframe.type).toBeTruthy();
      expect(keyframe.timestamp).toBeGreaterThanOrEqual(epoch.start!);
      expect(keyframe.timestamp).toBeLessThanOrEqual(epoch.end!);
    }
  });

  test('the record is documentary and private, and claims no target of its own', () => {
    expect(ledgerUniverse.realityRelation?.type).toBe('documentary');
    expect(ledgerUniverse.realityRelation?.fictionalizationDegree).toBe(0);
    expect(ledgerUniverse.attribution?.usage_restrictions).toContain(
      'internal_analysis_only',
    );
    expect((ledgerUniverse as { target?: unknown }).target).toBeUndefined();
  });

  test('the theorem content is captured on the universe, sealed by statement_sha256', () => {
    const captured = (ledgerUniverse as unknown as {
      metadata: { theorems?: typeof THEOREMS };
    }).metadata.theorems;

    expect(captured).toBeDefined();
    expect(captured).toHaveLength(THEOREMS.length);

    // The target statement and the witness bridge are transcribed verbatim, and
    // each carries the sha256 the ledger pins its bytes with.
    const byName = new Map(captured!.map((theorem) => [theorem.name, theorem]));

    expect(byName.get('FortyTwoI.WitnessBridge.riemann_invariance_42i')).toEqual({
      name: 'FortyTwoI.WitnessBridge.riemann_invariance_42i',
      statement:
        'theorem riemann_invariance_42i (s : ℂ) (hζ : riemannZeta s = 0) (hne : s ≠ 1) (hpos : 0 < s.re) (hlt : s.re < 1) : s.re = 1 / 2',
      statement_sha256: 'dc956f2cc05ac64569c2bbe45984a75d6b538d232bacd18c3633644b20a3c5b3',
      proven_by: '0.42.424202612290418 (verified, no hypotheses)',
    });

    expect(byName.get('FortyTwoI.WitnessBridge.witness_h_bridge')).toEqual({
      name: 'FortyTwoI.WitnessBridge.witness_h_bridge',
      statement: 'theorem witness_h_bridge : FortyTwoI.Analytic.H_bridge',
      statement_sha256: '2a90ec95dcb9d8fa0167ef31914d6f89ba3234d3b44e46d0cfcd787bd3d69897',
      proven_by: '0.42.424202612290418 (verified)',
    });
  });

  test('the verification context is captured, and verified ≠ conditional', () => {
    const captured = (ledgerUniverse as unknown as {
      metadata: { verifications?: typeof VERIFICATIONS };
    }).metadata.verifications;

    expect(captured).toBeDefined();
    expect(captured).toHaveLength(VERIFICATIONS.length);

    const byId = new Map(captured!.map((version) => [version.id, version]));

    // The target-proving version is verified: no hypotheses, zero sorry, standard
    // axioms only, and a receipt seal — the machine check, not just the claim.
    const witness = byId.get('0.42.424202612290418')!;
    expect(witness.status).toBe('verified');
    expect(witness.hypotheses).toEqual([]);
    expect(witness.sorry_count).toBe(0);
    expect(witness.axioms).toEqual(['propext', 'Classical.choice', 'Quot.sound']);
    expect(witness.proof.commit).toBe('f5584964f4a66d0d3396a63910888ca5934cfe07');
    expect(witness.receipt_sha256).toBe(
      'a42032f82eb8f6649e5fa1f62f1f0c26bac15672fc7c18c2f8e88912e282d175',
    );

    // The seed is conditional — it carries named hypotheses, so it is *not* a
    // proof of the target. That contrast is the anti-crank distinction.
    const seed = byId.get('0.1.0')!;
    expect(seed.status).toBe('conditional');
    expect(seed.hypotheses).toEqual(['H_pos', 'H_cal']);
  });

  test('the witness statements and bridge are captured', () => {
    const captured = (ledgerUniverse as unknown as {
      metadata: { theorems?: typeof THEOREMS };
    }).metadata.theorems;

    const byName = new Map(captured!.map((theorem) => [theorem.name, theorem]));

    // The upstream witness statement — the far side of the bridge.
    expect(byName.get('riemannZeta_eq_zero_re')).toEqual({
      name: 'riemannZeta_eq_zero_re',
      statement: 'riemannZeta_eq_zero_re : RiemannZetaZerosOnLine',
      statement_sha256: '',
      proven_by:
        'upstream — Alpöge–Claude (leanprover-community/riemann-hypothesis@40e56bab) and rh-witness-action claim lean-claim:ac2d64564163e52c',
    });

    // The bridge theorem connecting H_bridge to that upstream statement.
    expect(byName.get('FortyTwoI.Partition.h_bridge_iff_zeros_on_line')).toEqual({
      name: 'FortyTwoI.Partition.h_bridge_iff_zeros_on_line',
      statement:
        'theorem h_bridge_iff_zeros_on_line : FortyTwoI.Analytic.H_bridge ↔ RiemannZetaZerosOnLine',
      statement_sha256: 'd3b48feecccc35c1683970b8787a79fd45d6743ef36cd550aaa2ae3654a12246',
      proven_by: 'target (h-bridge-iff-rh); proved through by 0.42.424202612290418',
    });
  });

  test('the sibling layers are cross-referenced, not duplicated', () => {
    const captured = (ledgerUniverse as unknown as {
      metadata: { layers?: typeof LAYERS };
    }).metadata.layers;

    expect(captured).toBeDefined();
    expect(captured).toHaveLength(LAYERS.length);

    // Every layer is a distinct universe, and none is this ledger's own id.
    const ids = captured!.map((layer) => layer.universeId);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).not.toContain(LEDGER_UNIVERSE_ID);

    // The two most load-bearing siblings are named with their role.
    expect(ids).toContain('personal:42i_notation:2026');
    expect(ids).toContain('history:lean_42i_lab:2026');
  });
});
