import { TimePrecision, Universe, UniverseType } from '../../../core/types';
import { isValidUniverseId } from '../../../core/universe-ids';
import { ConfigLoader } from '../../config-loader';
import { UniverseRegistry } from '../../universe-registry';
import { allUniverses } from '../index';
import {
  DISCLOSURE_UNIVERSE_ID,
  disclosureUniverse,
  disclosureUniverses,
  redactSecret,
} from './42i-disclosure';

/**
 * The 42i disclosure incident record.
 *
 * The guards are the ones a single self-managed universe makes possible: the id
 * is registered and survives a real lookup (#27, #67), the primary identifier
 * agrees with the id, every epoch has an explicit `epochId` (#19), and every
 * keyframe is day-precise, typed, and inside the incident epoch — in the order
 * the handoff specifies.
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

describe('the 42i disclosure incident record', () => {
  test('the universe is valid and its primary identifier agrees with its id', () => {
    expect(DISCLOSURE_UNIVERSE_ID).toBe('personal:42i_disclosure:2026');
    expect(idOf(disclosureUniverse)).toBe(DISCLOSURE_UNIVERSE_ID);
    expect(disclosureUniverse.identifiers.primary).toBe(DISCLOSURE_UNIVERSE_ID);
    expect(isValidUniverseId(DISCLOSURE_UNIVERSE_ID)).toBe(true);
    expect(disclosureUniverse.type).toBe(UniverseType.PERSONAL_EXPERIENCE);
  });

  test('the walk is not vacuous: one universe', () => {
    expect(disclosureUniverses).toHaveLength(1);
    expect(idOf(disclosureUniverses[0])).toBe(DISCLOSURE_UNIVERSE_ID);
  });

  test('the id is in allUniverses exactly once', () => {
    const registered = allUniverses.map((entry) => String((entry as Universe).universeId));
    expect(registered.filter((id) => id === DISCLOSURE_UNIVERSE_ID)).toHaveLength(1);
  });

  test('the universe survives a real registry lookup', async () => {
    const registry = new UniverseRegistry(emptyLoader);
    await registry.initialize();

    expect(registry.getUniverse(DISCLOSURE_UNIVERSE_ID)).toBeDefined();
  });

  test('every epoch has an explicit epochId, and every segment fits an epoch', () => {
    const epochs = epochsOf(disclosureUniverse);
    expect(epochs.length).toBeGreaterThan(0);
    for (const epoch of epochs) {
      expect(epoch.epochId).toBeTruthy();
      expect(epoch.start).toBeDefined();
      expect(epoch.end).toBeDefined();
    }
    for (const segment of segmentsOf(disclosureUniverse)) {
      expect(
        epochs.some(
          (epoch) => segment.start >= epoch.start! && segment.end <= epoch.end!,
        ),
      ).toBe(true);
    }
  });

  test('the keyframes are ordered, day-precise, typed, and inside the incident epoch', () => {
    const epoch = epochsOf(disclosureUniverse)[0];
    const keyframes = keyframesOf(disclosureUniverse);

    expect(keyframes.map((keyframe) => keyframe.id)).toEqual([
      'session_loop',
      'recovery_registration',
      'out_of_order_post',
      'scrub_close',
      'approval_gate_rule',
      'this_record',
    ]);

    for (const keyframe of keyframes) {
      expect(keyframe.precision).toBe(TimePrecision.DAY);
      expect(keyframe.type).toBeTruthy();
      expect(keyframe.timestamp).toBeGreaterThanOrEqual(epoch.start!);
      expect(keyframe.timestamp).toBeLessThanOrEqual(epoch.end!);
      if (keyframe.range) {
        expect(keyframe.range.earliest).toBeGreaterThanOrEqual(epoch.start!);
        expect(keyframe.range.latest).toBeLessThanOrEqual(epoch.end!);
      }
    }
  });

  test('the record is documentary and private, not fiction and not a target', () => {
    expect(disclosureUniverse.realityRelation?.type).toBe('documentary');
    expect(disclosureUniverse.realityRelation?.fictionalizationDegree).toBe(0);
    expect(disclosureUniverse.attribution?.usage_restrictions).toContain(
      'internal_analysis_only',
    );
    expect((disclosureUniverse as { target?: unknown }).target).toBeUndefined();
  });

  test('redactSecret is deterministic, stable, and marks its output', () => {
    // Same input always yields the same pseudonym — the redaction is reproducible,
    // not a guess. This is what "deterministic" means: anyone who holds the value
    // can re-derive the redaction and audit it.
    expect(redactSecret('a_credential')).toBe(redactSecret('a_credential'));
    // The output is self-describing and fixed-width.
    expect(redactSecret('a_credential')).toMatch(/^sha256:[0-9a-f]{16}$/);
    // Distinct inputs do not collide in the truncated prefix.
    expect(redactSecret('a_credential')).not.toBe(redactSecret('a_different_credential'));
    // The raw value never appears in the output.
    expect(redactSecret('a_credential')).not.toContain('a_credential');
  });
});
