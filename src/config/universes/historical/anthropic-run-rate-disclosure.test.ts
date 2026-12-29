import { Universe, UniverseType } from '../../../core/types';
import { isValidUniverseId } from '../../../core/universe-ids';
import { ConfigLoader } from '../../config-loader';
import { UniverseRegistry } from '../../universe-registry';
import { allUniverses } from '../index';
import {
  ANTHROPIC_RUN_RATE_UNIVERSE_ID,
  anthropicRunRateDisclosureUniverse,
  anthropicRunRateUniverses,
} from './anthropic-run-rate-disclosure';

/**
 * Anthropic run-rate disclosure: registration and shape guards.
 *
 * A manual-object universe: the assertions read the fields back rather than
 * trusting the compile (#92/#205) — id registered once and retrievable, epochs
 * with explicit ids, ordered day-precise keyframes inside the epoch, and the
 * documentary/private stance. The market-conditions block is pinned so the
 * economic context is not dropped silently.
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
  }));

describe('the Anthropic run-rate disclosure universe', () => {
  test('the id is valid, registered once, and the primary identifier agrees', () => {
    expect(isValidUniverseId(ANTHROPIC_RUN_RATE_UNIVERSE_ID)).toBe(true);
    expect(idOf(anthropicRunRateDisclosureUniverse)).toBe(ANTHROPIC_RUN_RATE_UNIVERSE_ID);
    expect(anthropicRunRateDisclosureUniverse.identifiers.primary).toBe(
      ANTHROPIC_RUN_RATE_UNIVERSE_ID,
    );
    expect(anthropicRunRateDisclosureUniverse.type).toBe(UniverseType.HISTORICAL_EVENT);

    const registered = allUniverses.map((entry) => String((entry as Universe).universeId));
    expect(registered.filter((id) => id === ANTHROPIC_RUN_RATE_UNIVERSE_ID)).toHaveLength(1);
  });

  test('the walk is not vacuous: one universe, retrievable from a fresh registry', async () => {
    expect(anthropicRunRateUniverses).toHaveLength(1);

    const registry = new UniverseRegistry(emptyLoader);
    await registry.initialize();
    expect(registry.getUniverse(ANTHROPIC_RUN_RATE_UNIVERSE_ID)).toBeDefined();
  });

  test('every epoch has an explicit epochId, and every segment fits an epoch', () => {
    const epochs = epochsOf(anthropicRunRateDisclosureUniverse);
    expect(epochs.length).toBeGreaterThan(0);
    for (const epoch of epochs) {
      expect(epoch.epochId).toBeTruthy();
      expect(epoch.start).toBeDefined();
      expect(epoch.end).toBeDefined();
    }
    for (const segment of segmentsOf(anthropicRunRateDisclosureUniverse)) {
      expect(
        epochs.some(
          (epoch) => segment.start >= epoch.start! && segment.end <= epoch.end!,
        ),
      ).toBe(true);
    }
  });

  test('the keyframes are ordered, typed, and inside the epoch', () => {
    const epoch = epochsOf(anthropicRunRateDisclosureUniverse)[0];
    const keyframes = keyframesOf(anthropicRunRateDisclosureUniverse);

    expect(keyframes.map((keyframe) => keyframe.id)).toEqual([
      'opus_4_6_launch',
      'run_rate_14b',
      'sonnet_4_6_launch',
      'run_rate_19b',
      'rao_sworn_declaration',
      'million_token_context_ga',
      'run_rate_30b',
      'zitron_ai_is_really_weird',
      'semianalysis_44b_estimate',
      'run_rate_47b',
      'series_h_65b',
      'zitron_q2_profit_critique',
    ]);

    for (const keyframe of keyframes) {
      expect(keyframe.type).toBeTruthy();
      expect(keyframe.timestamp).toBeGreaterThanOrEqual(epoch.start!);
      expect(keyframe.timestamp).toBeLessThanOrEqual(epoch.end!);
    }
  });

  test('the record is documentary and private', () => {
    expect(anthropicRunRateDisclosureUniverse.realityRelation?.type).toBe('documentary');
    expect(anthropicRunRateDisclosureUniverse.realityRelation?.fictionalizationDegree).toBe(0);
    expect(anthropicRunRateDisclosureUniverse.attribution?.usage_restrictions).toContain(
      'internal_analysis_only',
    );
  });

  test('the market-conditions context is captured, not dropped', () => {
    const metadata = (anthropicRunRateDisclosureUniverse as unknown as {
      metadata: {
        marketConditions?: {
          compute?: { note?: string; source?: string };
          financing?: { note?: string; source?: string };
          competition?: { note?: string; source?: string };
        };
      };
    }).metadata;

    expect(metadata.marketConditions).toBeDefined();
    expect(metadata.marketConditions!.compute!.note).toMatch(/SpaceX compute/);
    expect(metadata.marketConditions!.financing!.note).toMatch(/Series H/);
    expect(metadata.marketConditions!.competition!.note).toMatch(/tokenmaxxing/);
  });
});
