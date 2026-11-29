import { ConfigLoader } from '../../src/config/config-loader';
import { UniverseRegistry } from '../../src/config/universe-registry';
import {
  SEAN_DUFFYS_FAA_FIASCO_PUBLISHED,
  SEAN_DUFFYS_FAA_FIASCO_RUNTIME_SECONDS,
  SEAN_DUFFYS_FAA_FIASCO_UNIVERSE_ID,
  seanDuffysFaaFiascoCaptionArtifacts,
  seanDuffysFaaFiascoChapters,
  seanDuffysFaaFiascoPresumedAnchors,
  seanDuffysFaaFiascoUniverse,
} from '../../src/config/universes/youtube/sean-duffys-faa-fiasco';
import { CommonUniverseIds } from '../../src/core/common-universe-ids';
import {
  createSeriesUniverseId,
  isSeriesUniverseId,
  isValidUniverseId,
} from '../../src/core/universe-ids';
import { KeyframeType, TimePrecision, Universe } from '../../src/core/types';

/**
 * The content guard for The Intercept's "Sean Duffy's FAA Fiasco" briefing.
 *
 * Registration is proved repo-wide by `src/config/__tests__/defined-vs-registered.test.ts`
 * after the barrel merge; this file must not depend on the barrel, so it imports the module
 * directly. What the registration guard cannot see is whether the record is coherent: one
 * publication-anchored clock of 2,300 s, eleven EDITORIAL phases (the channel published no
 * chapters) tiling the runtime, keyframes inside the epoch at strictly increasing cue-start
 * offsets, and a presumed ledger whose ids are still undeclared.
 */

const SEC = 1_000_000_000n;

const universe = seanDuffysFaaFiascoUniverse as unknown as Universe & {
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

const meta = universe.metadata as {
  chaptersPublished: boolean;
  chapters: Array<{ id: string; startSeconds: number; endSeconds: number }>;
  captionArtifacts: unknown;
  presumed: Array<{
    universeId: string;
    hydration: string;
    contributesCharge: boolean;
    referredBy: string;
  }>;
  verification: {
    confidence: number;
    scope: { startSeconds: number; endSeconds: number };
    secondAttempt: { recommended: boolean; why: string; what: string; attempted: unknown };
    limits: string[];
  };
};

const epoch = (universe.layers.find(
  (layer) => (layer as { layerId?: string }).layerId === 'primary_layer',
) as unknown as {
  epochs: Record<
    string,
    { epochId?: string; startTime?: bigint; endTime?: bigint; precision?: TimePrecision }
  >;
}).epochs.runtime;

/** Seconds from the publication instant, fractional. */
const offsetSeconds = (timestamp: bigint): number =>
  Number(timestamp - SEAN_DUFFYS_FAA_FIASCO_PUBLISHED) / Number(SEC);

describe('the FAA-fiasco briefing is a publication-anchored work (youtube:AjaQwCcruyE)', () => {
  test('the id is a series id, produced by the factory and not merely well-formed', () => {
    expect(SEAN_DUFFYS_FAA_FIASCO_UNIVERSE_ID).toBe(
      createSeriesUniverseId('series', 'sean_duffys_faa_fiasco', 2026),
    );
    expect(isSeriesUniverseId(SEAN_DUFFYS_FAA_FIASCO_UNIVERSE_ID)).toBe(true);
    expect(isValidUniverseId(SEAN_DUFFYS_FAA_FIASCO_UNIVERSE_ID)).toBe(true);
    expect(universe.universeId).toBe(SEAN_DUFFYS_FAA_FIASCO_UNIVERSE_ID);
  });

  test('one runtime epoch of 2,300 s, starting at the measured upload instant', () => {
    expect(epoch).toBeDefined();
    expect(epoch.epochId).toBe('youtube:sean_duffys_faa_fiasco:runtime');
    expect(epoch.startTime).toBe(SEAN_DUFFYS_FAA_FIASCO_PUBLISHED);
    expect(epoch.endTime).toBe(
      SEAN_DUFFYS_FAA_FIASCO_PUBLISHED + BigInt(SEAN_DUFFYS_FAA_FIASCO_RUNTIME_SECONDS) * SEC,
    );
    expect(epoch.precision).toBe(TimePrecision.SECOND);
    expect(SEAN_DUFFYS_FAA_FIASCO_RUNTIME_SECONDS).toBe(2300);

    // 2026-11-20T11:00:25Z, the info.json `timestamp`.
    expect(SEAN_DUFFYS_FAA_FIASCO_PUBLISHED).toBe(
      BigInt(Date.UTC(2026, 10, 20, 11, 0, 25)) * 1_000_000n,
    );
  });

  test('the eleven editorial phases tile the runtime, because the channel published none', () => {
    const { segments } = universe.temporalStructure;

    expect(meta.chaptersPublished).toBe(false);
    expect(segments).toHaveLength(11);
    expect(segments.map((segment) => segment.id)).toEqual(
      seanDuffysFaaFiascoChapters.map((chapter) => chapter.id),
    );
    expect(segments[0].start).toBe(SEAN_DUFFYS_FAA_FIASCO_PUBLISHED);
    expect(segments[segments.length - 1].end).toBe(epoch.endTime);
    expect(segments.every((segment) => segment.type === 'phase')).toBe(true);

    for (let i = 1; i < segments.length; i += 1) {
      expect(segments[i].start).toBe(segments[i - 1].end);
      expect(segments[i].start).toBeGreaterThan(segments[i - 1].start);
    }

    // The editorial list is gapless in seconds too, and ends at the runtime.
    expect(seanDuffysFaaFiascoChapters[0].startSeconds).toBe(0);
    expect(seanDuffysFaaFiascoChapters[seanDuffysFaaFiascoChapters.length - 1].endSeconds).toBe(
      SEAN_DUFFYS_FAA_FIASCO_RUNTIME_SECONDS,
    );
    for (let i = 1; i < seanDuffysFaaFiascoChapters.length; i += 1) {
      expect(seanDuffysFaaFiascoChapters[i].startSeconds).toBe(
        seanDuffysFaaFiascoChapters[i - 1].endSeconds,
      );
    }
  });

  test('keyframes sit inside the epoch at strictly increasing cue-start offsets', () => {
    const { keyframes } = universe.temporalStructure;

    expect(keyframes).toHaveLength(31);
    expect(new Set(keyframes.map((keyframe) => keyframe.id)).size).toBe(keyframes.length);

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

  test('every editorial phase carries at least one keyframe', () => {
    const { segments, keyframes } = universe.temporalStructure;

    for (const segment of segments) {
      const inside = keyframes.filter(
        (keyframe) => keyframe.timestamp >= segment.start && keyframe.timestamp < segment.end,
      );
      expect(inside.length).toBeGreaterThan(0);
    }
  });

  test('the thesis is a keyframe at its stated offset, not only in the prose', () => {
    const thesis = universe.temporalStructure.keyframes.find(
      (keyframe) => keyframe.id === 'nothing_is_normal',
    );

    expect(thesis).toBeDefined();
    expect(offsetSeconds(thesis!.timestamp)).toBeCloseTo(660.898, 3);
    expect(thesis!.tags).toContain('thesis');
    expect(thesis!.significance).toBe(1);
    expect(thesis!.type).toBe(KeyframeType.PUBLIC_STATEMENT);

    // The only other 1.0 is the upload itself, and it is a RELEASE.
    const atOne = universe.temporalStructure.keyframes.filter(
      (keyframe) => keyframe.significance === 1,
    );
    expect(atOne.map((keyframe) => keyframe.id).sort()).toEqual([
      'nothing_is_normal',
      'published',
    ]);
    expect(
      universe.temporalStructure.keyframes.find((keyframe) => keyframe.id === 'published')!.type,
    ).toBe(KeyframeType.RELEASE);
  });

  test('the work is an interpretation with no invented facts, under U.S. governance', () => {
    const relation = universe.realityRelation;
    expect(relation.type).toBe('interpretation');
    expect(relation.fictionalizationDegree).toBe(0);

    expect(universe.connections?.natural?.parentUniverses).toEqual([
      CommonUniverseIds.US_GOVERNANCE,
    ]);
  });
});

describe('the people and works the briefing names are presumed, not declared', () => {
  test('the ledger and the anchors are the same six ids', () => {
    expect(seanDuffysFaaFiascoPresumedAnchors).toHaveLength(6);
    expect(meta.presumed.map((entry) => entry.universeId)).toEqual(
      seanDuffysFaaFiascoPresumedAnchors.map((anchor) => anchor.realEventId),
    );
    expect(meta.presumed.every((entry) => entry.hydration === 'presumed')).toBe(true);
    expect(meta.presumed.every((entry) => entry.contributesCharge === false)).toBe(true);
    expect(meta.presumed.every((entry) => entry.referredBy === SEAN_DUFFYS_FAA_FIASCO_UNIVERSE_ID))
      .toBe(true);
  });

  test('a presumed id is well-formed and still unregistered', async () => {
    const registry = new UniverseRegistry(new ConfigLoader());
    await registry.initialize();

    for (const anchor of seanDuffysFaaFiascoPresumedAnchors) {
      expect(isValidUniverseId(anchor.realEventId)).toBe(true);
      // The day one of these is authored, this fails — which is the reminder to flip
      // `hydration` rather than a silent entry into the charge graph.
      expect(registry.getUniverse(anchor.realEventId)).toBeUndefined();
    }
  });
});

describe('the caption artifacts are recorded, not normalised away', () => {
  test('the semantic disagreement about the group label is kept', () => {
    const artifact = seanDuffysFaaFiascoCaptionArtifacts.find(
      (entry) => entry.atSeconds === 136.592,
    );

    expect(artifact).toBeDefined();
    expect(artifact!.enOrig).toContain('Maverick middle');
    expect(artifact!.en).toContain('independent center');
    expect(artifact!.reading).toContain('Maverick middle');
  });

  test('the name both tracks got wrong is kept with its correction', () => {
    const artifact = seanDuffysFaaFiascoCaptionArtifacts.find(
      (entry) => entry.atSeconds === 1071.302,
    );

    expect(artifact).toBeDefined();
    expect(artifact!.enOrig).toContain('Russ Vote');
    expect(artifact!.en).toContain('Russ Vote');
    expect(artifact!.reading).toBe('Russ Vought');
  });

  test('a one-token grammatical error is localised by the second track', () => {
    const artifact = seanDuffysFaaFiascoCaptionArtifacts.find(
      (entry) => entry.atSeconds === 567.497,
    );

    expect(artifact).toBeDefined();
    expect(artifact!.enOrig).toContain('It was more limited');
    expect(artifact!.en).toContain('She was more');
  });

  test('the artifacts are also linked from metadata, so they survive a field-level read', () => {
    expect(meta.captionArtifacts).toBe(seanDuffysFaaFiascoCaptionArtifacts);
  });
});

describe('the measurement carries its own honesty budget', () => {
  test('confidence, scope and a second-attempt verdict are present', () => {
    const { verification } = meta;

    expect(verification.confidence).toBe(0.9);
    expect(verification.scope).toEqual({
      startSeconds: 0,
      endSeconds: SEAN_DUFFYS_FAA_FIASCO_RUNTIME_SECONDS,
    });
    expect(typeof verification.secondAttempt.recommended).toBe('boolean');
    expect(verification.secondAttempt.why.length).toBeGreaterThan(0);
    expect(verification.secondAttempt.what.length).toBeGreaterThan(0);
    expect(verification.secondAttempt.attempted).toBeNull();
    expect(verification.limits.length).toBeGreaterThan(0);
  });
});
