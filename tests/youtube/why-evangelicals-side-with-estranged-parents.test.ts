import { ConfigLoader } from '../../src/config/config-loader';
import { UniverseRegistry } from '../../src/config/universe-registry';
import { CommonUniverseIds } from '../../src/core/common-universe-ids';
import {
  createSeriesUniverseId,
  isSeriesUniverseId,
  isValidUniverseId,
} from '../../src/core/universe-ids';
import { KeyframeType, TimePrecision, Universe } from '../../src/core/types';
import {
  WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_PUBLISHED,
  WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_RUNTIME_SECONDS,
  WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_UNIVERSE_ID,
  whyEvangelicalsSideWithEstrangedParentsCaptionArtifacts,
  whyEvangelicalsSideWithEstrangedParentsChapters,
  whyEvangelicalsSideWithEstrangedParentsPresumedAnchors,
  whyEvangelicalsSideWithEstrangedParentsUniverse,
} from '../../src/config/universes/youtube/why-evangelicals-side-with-estranged-parents';

/**
 * The content guard for Belief It Or Not's estranged-parents essay.
 *
 * Registration is proved repo-wide by `src/config/__tests__/defined-vs-registered.test.ts`
 * after the barrel merge. What that guard cannot see is whether the record is coherent:
 * one publication-anchored clock of 3494 s, thirteen gapless editorial phases (the channel
 * published no chapters), keyframes that sit inside the epoch and strictly increase, and a
 * transcript whose offsets came from cue starts rather than reflowed paragraphs. Those are
 * pinned here.
 *
 * The module is imported directly, not from `universes/youtube`, because the barrel is not
 * merged in this change. The presumed anchors are still checked against the registry: an
 * anchor that has quietly been authored must fail this test.
 */

const SEC = 1_000_000_000n;
const THESIS_OFFSET_SECONDS = 74.4;

const universe = whyEvangelicalsSideWithEstrangedParentsUniverse as unknown as Universe & {
  temporalStructure: {
    segments: Array<{ id: string; start: bigint; end: bigint; type: string }>;
    keyframes: Array<{
      id: string;
      timestamp: bigint;
      significance: number;
      certainty?: number;
      tags: string[];
      description?: string;
      type?: KeyframeType;
      precision?: TimePrecision;
    }>;
    windows: { strategy: string };
  };
  metadata: Record<string, unknown>;
};

const epoch = (
  universe.layers.find(
    (layer) => (layer as { layerId?: string }).layerId === 'primary_layer',
  ) as unknown as {
    epochs: Record<
      string,
      {
        epochId?: string;
        startTime?: bigint;
        endTime?: bigint;
        precision?: TimePrecision;
      }
    >;
  }
).epochs.runtime;

/** Seconds from the publication instant, fractional. */
const offsetSeconds = (timestamp: bigint): number =>
  Number(timestamp - WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_PUBLISHED) / Number(SEC);

describe('the estranged-parents essay is a publication-anchored work (youtube:a1_9jdSHw-c)', () => {
  test('the id is a series id, produced by the factory and not merely well-formed', () => {
    expect(WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_UNIVERSE_ID).toBe(
      createSeriesUniverseId(
        'series',
        'why_evangelicals_side_with_estranged_parents',
        2026,
      ),
    );
    expect(isSeriesUniverseId(WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_UNIVERSE_ID)).toBe(
      true,
    );
    expect(isValidUniverseId(WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_UNIVERSE_ID)).toBe(
      true,
    );
    expect(universe.universeId).toBe(WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_UNIVERSE_ID);
  });

  test('one runtime epoch of 3494 s, starting at the measured upload instant', () => {
    expect(epoch).toBeDefined();
    expect(epoch.epochId).toBe(
      'youtube:why_evangelicals_side_with_estranged_parents:runtime',
    );
    expect(epoch.startTime).toBe(WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_PUBLISHED);
    expect(epoch.startTime).toBe(BigInt(1795211354) * SEC);
    expect(epoch.endTime).toBe(
      WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_PUBLISHED +
        BigInt(WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_RUNTIME_SECONDS) * SEC,
    );
    expect(epoch.precision).toBe(TimePrecision.SECOND);
    expect(universe.metadata.durationSeconds).toBe(
      WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_RUNTIME_SECONDS,
    );
    expect(WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_RUNTIME_SECONDS).toBe(3494);
  });

  test('the channel published no chapters; the thirteen phases are marked editorial', () => {
    expect(whyEvangelicalsSideWithEstrangedParentsChapters).toHaveLength(13);
    expect(universe.metadata.chapterSource).toBe('editorial');
    expect(universe.metadata.publishedChapters).toEqual([]);
    expect(
      (universe.metadata.chapters as Array<{ id: string }>).map((chapter) => chapter.id),
    ).toEqual(whyEvangelicalsSideWithEstrangedParentsChapters.map((chapter) => chapter.id));
  });

  test('the editorial phases are thirteen gapless segments that cover the runtime', () => {
    const { segments } = universe.temporalStructure;

    expect(segments).toHaveLength(13);
    expect(segments.map((segment) => segment.id)).toEqual(
      whyEvangelicalsSideWithEstrangedParentsChapters.map((chapter) => chapter.id),
    );
    expect(segments[0].start).toBe(WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_PUBLISHED);
    expect(segments[segments.length - 1].end).toBe(epoch.endTime);
    expect(segments.every((segment) => segment.type === 'phase')).toBe(true);

    for (let i = 1; i < segments.length; i += 1) {
      expect(segments[i].start).toBe(segments[i - 1].end);
      expect(segments[i].start).toBeGreaterThan(segments[i - 1].start);
    }

    expect(
      whyEvangelicalsSideWithEstrangedParentsChapters.map((chapter) => chapter.startSeconds),
    ).toEqual([
      0, 122.6, 418.4, 683.7, 847.8, 1071.1, 1218.9, 1743.3, 1942.1, 2084.0, 2412.3,
      2843.4, 3121.8,
    ]);
  });

  test('every keyframe sits inside the epoch and the offsets strictly increase', () => {
    const { keyframes } = universe.temporalStructure;

    expect(keyframes).toHaveLength(51);

    const ids = keyframes.map((keyframe) => keyframe.id);
    expect(new Set(ids).size).toBe(ids.length);

    for (const keyframe of keyframes) {
      expect(keyframe.timestamp).toBeGreaterThanOrEqual(epoch.startTime!);
      expect(keyframe.timestamp).toBeLessThan(epoch.endTime!);
      expect(keyframe.description?.length ?? 0).toBeGreaterThan(0);
      expect(keyframe.certainty).toBeGreaterThan(0);
      expect(keyframe.precision).toBe(TimePrecision.SECOND);
    }

    const offsets = keyframes.map((keyframe) => offsetSeconds(keyframe.timestamp));
    expect(offsets[0]).toBe(0);
    for (let i = 1; i < offsets.length; i += 1) {
      expect(offsets[i]).toBeGreaterThan(offsets[i - 1]);
    }
  });

  test('each editorial phase carries at least one keyframe, and none is past the runtime', () => {
    const { segments, keyframes } = universe.temporalStructure;

    for (const segment of segments) {
      const inside = keyframes.filter(
        (keyframe) => keyframe.timestamp >= segment.start && keyframe.timestamp < segment.end,
      );
      expect(inside.length).toBeGreaterThan(0);
    }

    expect(
      Math.max(...keyframes.map((keyframe) => offsetSeconds(keyframe.timestamp))),
    ).toBeLessThanOrEqual(WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_RUNTIME_SECONDS);
    expect(keyframes[keyframes.length - 1].id).toBe('access_is_the_adults');
  });

  test('the thesis is a keyframe at its stated offset, not only in the prose', () => {
    const thesis = universe.temporalStructure.keyframes.find(
      (keyframe) => keyframe.id === 'thesis_estrangement_is_dobson',
    );

    expect(thesis).toBeDefined();
    expect(offsetSeconds(thesis!.timestamp)).toBeCloseTo(THESIS_OFFSET_SECONDS, 2);
    expect(thesis!.tags).toContain('thesis');
    expect(thesis!.significance).toBe(1);
    // Single caption track: the offset resolution is 0.8, not the two-track 0.9.
    expect(thesis!.certainty).toBe(0.8);
  });

  test('the work is an interpretation with no invented facts, and one container', () => {
    const relation = universe.realityRelation;
    expect(relation.type).toBe('interpretation');
    expect(relation.fictionalizationDegree).toBe(0);

    expect(universe.connections?.natural?.parentUniverses).toEqual([
      CommonUniverseIds.US_GOVERNANCE,
    ]);
  });
});

describe('the analysed people and institutions are presumed, not declared', () => {
  test('the ledger and the anchors are the same three ids', () => {
    expect(whyEvangelicalsSideWithEstrangedParentsPresumedAnchors).toHaveLength(3);
    const ledger = universe.metadata.presumed as Array<{
      universeId: string;
      hydration: string;
      contributesCharge: boolean;
      referredBy: string;
    }>;

    expect(ledger.map((entry) => entry.universeId)).toEqual(
      whyEvangelicalsSideWithEstrangedParentsPresumedAnchors.map(
        (anchor) => anchor.realEventId,
      ),
    );
    expect(ledger.every((entry) => entry.hydration === 'presumed')).toBe(true);
    expect(ledger.every((entry) => entry.contributesCharge === false)).toBe(true);
    expect(
      ledger.every(
        (entry) =>
          entry.referredBy === WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_UNIVERSE_ID,
      ),
    ).toBe(true);
  });

  test('a presumed id is well-formed and still unregistered', async () => {
    const registry = new UniverseRegistry(new ConfigLoader());
    await registry.initialize();

    for (const anchor of whyEvangelicalsSideWithEstrangedParentsPresumedAnchors) {
      expect(isValidUniverseId(anchor.realEventId)).toBe(true);
      // The day one of these is authored, this fails — which is the reminder to flip
      // `hydration` rather than a silent entry into the charge graph.
      expect(registry.getUniverse(anchor.realEventId)).toBeUndefined();
    }
  });

  test('the anchor ids name the namespace each thing would own', () => {
    expect(
      whyEvangelicalsSideWithEstrangedParentsPresumedAnchors.map(
        (anchor) => anchor.realEventId,
      ),
    ).toEqual([
      'biography:james_dobson:1936-2025',
      'history:focus_on_the_family:1977',
      'biography:allie_beth_stuckey:1992-present',
    ]);
  });
});

describe('the caption artifacts are recorded, not normalised away', () => {
  test('the proper-noun error is kept with its corrected reading', () => {
    const artifact = whyEvangelicalsSideWithEstrangedParentsCaptionArtifacts.find(
      (entry) => entry.atSeconds === 1348.3,
    );

    expect(artifact).toBeDefined();
    expect(artifact!.enOrig).toContain('Stucky');
    expect(artifact!.reading).toContain('Stuckey');
    expect(artifact!.enUs).toBeNull();
  });

  test('the unmistakable ASR substitution is kept with the grammatical reading', () => {
    const artifact = whyEvangelicalsSideWithEstrangedParentsCaptionArtifacts.find(
      (entry) => entry.atSeconds === 676.1,
    );

    expect(artifact).toBeDefined();
    expect(artifact!.enOrig).toContain('Gotham');
    expect(artifact!.reading).toContain('got them');
  });

  test('the artifacts are also linked from metadata, so they survive a field-level read', () => {
    expect(universe.metadata.captionArtifacts).toBe(
      whyEvangelicalsSideWithEstrangedParentsCaptionArtifacts,
    );
  });
});

describe('the transcription measurement is stated with its limits', () => {
  test('confidence, scope and the second-attempt verdict are on the record', () => {
    const verification = universe.metadata.verification as {
      performed: string;
      scope: { startSeconds: number; endSeconds: number };
      confidence: number;
      secondAttempt: {
        recommended: boolean;
        why: string;
        what: string;
        attempted: unknown;
      };
      limits: string[];
    };

    expect(verification.performed).toBe('2026-11-29');
    expect(verification.scope).toEqual({
      startSeconds: 0,
      endSeconds: WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_RUNTIME_SECONDS,
    });
    expect(verification.confidence).toBe(0.8);
    expect(verification.secondAttempt.recommended).toBe(true);
    expect(verification.secondAttempt.why.length).toBeGreaterThan(0);
    expect(verification.secondAttempt.what.length).toBeGreaterThan(0);
    expect(verification.secondAttempt.attempted).toBeNull();
    expect(verification.limits.some((limit) => limit.includes('measurement, not a checked text'))).toBe(
      true,
    );
  });
});
