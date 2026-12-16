import { TimePrecision, Universe, UniverseType } from '../../../core/types';
import { isValidUniverseId } from '../../../core/universe-ids';
import { ConfigLoader } from '../../config-loader';
import { UniverseRegistry } from '../../universe-registry';
import { allUniverses } from '../index';
import {
  NOTATION_RESEARCH_CONTAINER_ID,
  notationResearchContainerUniverse,
  notationResearchUniverses,
  notationResearchWorkstreamIds,
  notationResearchWorkstreamUniverses,
} from './42i-notation';

/**
 * The 42i notation research tree.
 *
 * The guards are the ones membership makes possible: every id is registered and
 * survives a real lookup (#27, #67), each child declares exactly one parent and
 * the registry derives the tree from it (#74), every epoch has an explicit
 * `epochId` (#19), and every keyframe is day-precise inside the planning epoch.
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

describe('the 42i notation research tree', () => {
  test('the container is valid and its primary identifier agrees with its id', () => {
    expect(NOTATION_RESEARCH_CONTAINER_ID).toBe('personal:42i_notation:2026');
    expect(idOf(notationResearchContainerUniverse)).toBe(NOTATION_RESEARCH_CONTAINER_ID);
    expect(notationResearchContainerUniverse.identifiers.primary).toBe(
      NOTATION_RESEARCH_CONTAINER_ID,
    );
    expect(isValidUniverseId(NOTATION_RESEARCH_CONTAINER_ID)).toBe(true);
    expect(notationResearchContainerUniverse.type).toBe(UniverseType.ABSTRACT_CONCEPT);
  });

  test('the walk is not vacuous: one container and four workstreams', () => {
    expect(notationResearchUniverses).toHaveLength(5);
    expect(notationResearchWorkstreamUniverses).toHaveLength(4);
    expect(new Set(notationResearchWorkstreamIds).size).toBe(4);
  });

  test('every id is in allUniverses exactly once', () => {
    const registered = allUniverses.map((entry) => String((entry as Universe).universeId));
    for (const universe of notationResearchUniverses) {
      expect(registered.filter((id) => id === idOf(universe))).toHaveLength(1);
    }
  });

  test('every universe survives a real registry lookup', async () => {
    const registry = new UniverseRegistry(emptyLoader);
    await registry.initialize();

    const failures = notationResearchUniverses
      .map(idOf)
      .filter((id) => registry.getUniverse(id) === undefined);

    expect(failures).toEqual([]);
  });

  test('the tree is derived from one membership edge per workstream', async () => {
    const registry = new UniverseRegistry(emptyLoader);
    await registry.initialize();

    expect([...registry.getChildren(NOTATION_RESEARCH_CONTAINER_ID)].sort()).toEqual(
      [...notationResearchWorkstreamIds].sort(),
    );

    for (const child of notationResearchWorkstreamIds) {
      // One edge, not an array of copies.
      const universe = registry.getUniverse(child)!;
      expect(
        (universe.connections?.natural?.parentUniverses ?? []) as string[],
      ).toEqual([NOTATION_RESEARCH_CONTAINER_ID]);
      expect(registry.getParentChain(child)).toContain(NOTATION_RESEARCH_CONTAINER_ID);
      expect(registry.contains(NOTATION_RESEARCH_CONTAINER_ID, child)).toBe(true);
    }
  });

  test('every epoch has an explicit epochId, and every segment fits an epoch', () => {
    for (const universe of notationResearchUniverses) {
      const epochs = epochsOf(universe);
      expect(epochs.length).toBeGreaterThan(0);
      for (const epoch of epochs) {
        expect(epoch.epochId).toBeTruthy();
        expect(epoch.start).toBeDefined();
        expect(epoch.end).toBeDefined();
      }
      for (const segment of segmentsOf(universe)) {
        expect(
          epochs.some(
            (epoch) => segment.start >= epoch.start! && segment.end <= epoch.end!,
          ),
        ).toBe(true);
      }
    }
  });

  test('the work log is day-precise, typed, and inside the planning epoch', () => {
    const epoch = epochsOf(notationResearchContainerUniverse)[0];
    const keyframes = keyframesOf(notationResearchContainerUniverse);

    expect(keyframes.map((keyframe) => keyframe.id)).toEqual([
      'plan_written',
      'data_sheet_added',
      'function_checklist_added',
      'dd_cleanup',
      'next_step_declared',
      'local_time_tree_registered',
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

  test('the tree is documentary and private, not fiction and not a target', () => {
    for (const universe of notationResearchUniverses) {
      expect(universe.realityRelation?.type).toBe('documentary');
      expect(universe.realityRelation?.fictionalizationDegree).toBe(0);
      expect(universe.attribution?.usage_restrictions).toContain('internal_analysis_only');
      // Nothing in this tree pins a 42i target.
      expect((universe as { target?: unknown }).target).toBeUndefined();
    }
  });
});
