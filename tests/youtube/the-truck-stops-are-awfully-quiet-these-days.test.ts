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
  THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_PUBLISHED,
  THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_RUNTIME_SECONDS,
  THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_UNIVERSE_ID,
  theTruckStopsAreAwfullyQuietTheseDaysCaptionArtifacts,
  theTruckStopsAreAwfullyQuietTheseDaysChapters,
  theTruckStopsAreAwfullyQuietTheseDaysPresumedAnchors,
  theTruckStopsAreAwfullyQuietTheseDaysUniverse,
} from '../../src/config/universes/youtube/the-truck-stops-are-awfully-quiet-these-days';

/**
 * The content guard for "The Truck Stops Are Awfully Quiet These Days..." (The Enemy From
 * Within, 2026).
 *
 * Registration is proved repo-wide after the barrel merge. What this test pins is the
 * record's internal coherence: one publication-anchored clock of 1372 s, six gapless
 * chapter segments, keyframes that sit inside the epoch and strictly increase, a thesis
 * at the offset where the work states it, and a presumed ledger that stays unregistered
 * until the anchors are authored.
 */

const SEC = 1_000_000_000n;

const universe = theTruckStopsAreAwfullyQuietTheseDaysUniverse as unknown as Universe & {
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
  Number(timestamp - THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_PUBLISHED) / Number(SEC);

describe('the truck-stops commentary is a publication-anchored work (youtube:-osBiQmLGrs)', () => {
  test('the id is a series id, produced by the factory and not merely well-formed', () => {
    expect(THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_UNIVERSE_ID).toBe(
      createSeriesUniverseId(
        'series',
        'the_truck_stops_are_awfully_quiet_these_days',
        2026,
      ),
    );
    expect(isSeriesUniverseId(THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_UNIVERSE_ID)).toBe(
      true,
    );
    expect(isValidUniverseId(THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_UNIVERSE_ID)).toBe(
      true,
    );
    expect(universe.universeId).toBe(THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_UNIVERSE_ID);
  });

  test('one runtime epoch of 1372 s, starting at the measured upload instant', () => {
    expect(epoch).toBeDefined();
    expect(epoch.epochId).toBe(
      'youtube:the_truck_stops_are_awfully_quiet_these_days:runtime',
    );
    expect(epoch.startTime).toBe(THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_PUBLISHED);
    expect(epoch.endTime).toBe(
      THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_PUBLISHED +
        BigInt(THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_RUNTIME_SECONDS) * SEC,
    );
    expect(epoch.precision).toBe(TimePrecision.SECOND);
    expect(universe.metadata.durationSeconds).toBe(
      THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_RUNTIME_SECONDS,
    );
    expect(THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_RUNTIME_SECONDS).toBe(1372);
  });

  test('the six published chapters become six gapless segments that cover the runtime', () => {
    const { segments } = universe.temporalStructure;

    expect(segments).toHaveLength(6);
    expect(segments.map((segment) => segment.id)).toEqual(
      theTruckStopsAreAwfullyQuietTheseDaysChapters.map((chapter) => chapter.id),
    );
    expect(segments[0].start).toBe(THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_PUBLISHED);
    expect(segments[segments.length - 1].end).toBe(epoch.endTime);
    expect(segments.every((segment) => segment.type === 'phase')).toBe(true);

    for (let i = 1; i < segments.length; i += 1) {
      expect(segments[i].start).toBe(segments[i - 1].end);
      expect(segments[i].start).toBeGreaterThan(segments[i - 1].start);
    }

    // The chapter list published by the channel, in seconds, verbatim.
    expect(theTruckStopsAreAwfullyQuietTheseDaysChapters.map((chapter) => chapter.startSeconds)).toEqual([
      0, 230, 472, 660, 870, 1102,
    ]);
    expect(theTruckStopsAreAwfullyQuietTheseDaysChapters.map((chapter) => chapter.endSeconds)).toEqual([
      230, 472, 660, 870, 1102, 1372,
    ]);
  });

  test('every keyframe sits inside the epoch and the offsets strictly increase', () => {
    const { keyframes } = universe.temporalStructure;

    expect(keyframes).toHaveLength(28);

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

  test('each chapter carries at least one keyframe', () => {
    const { segments, keyframes } = universe.temporalStructure;

    for (const segment of segments) {
      const inside = keyframes.filter(
        (keyframe) => keyframe.timestamp >= segment.start && keyframe.timestamp < segment.end,
      );
      expect(inside.length).toBeGreaterThan(0);
    }

    // No keyframe is placed after the runtime.
    expect(
      Math.max(...keyframes.map((keyframe) => offsetSeconds(keyframe.timestamp))),
    ).toBeLessThanOrEqual(THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_RUNTIME_SECONDS);
  });

  test('the thesis is a keyframe at its stated offset, not only in the prose', () => {
    const thesis = universe.temporalStructure.keyframes.find(
      (keyframe) => keyframe.id === 'thesis_maga_dying_in_truck_stops',
    );

    expect(thesis).toBeDefined();
    expect(offsetSeconds(thesis!.timestamp)).toBeCloseTo(471.5, 2);
    expect(thesis!.tags).toContain('thesis');
    expect(thesis!.significance).toBe(1);
    expect(thesis!.certainty).toBeGreaterThan(0);
  });

  test('the publication keyframe is the zero offset and is metadata-certain', () => {
    const published = universe.temporalStructure.keyframes.find(
      (keyframe) => keyframe.id === 'published',
    );

    expect(published).toBeDefined();
    expect(offsetSeconds(published!.timestamp)).toBe(0);
    expect(published!.type).toBe(KeyframeType.RELEASE);
    expect(published!.certainty).toBe(1);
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

describe('the five named subjects are presumed, not declared', () => {
  test('the ledger and the anchors are the same ids', () => {
    expect(theTruckStopsAreAwfullyQuietTheseDaysPresumedAnchors).toHaveLength(5);
    const ledger = universe.metadata.presumed as Array<{
      universeId: string;
      hydration: string;
      contributesCharge: boolean;
    }>;

    expect(ledger.map((entry) => entry.universeId)).toEqual(
      theTruckStopsAreAwfullyQuietTheseDaysPresumedAnchors.map((anchor) => anchor.realEventId),
    );
    expect(ledger.every((entry) => entry.hydration === 'presumed')).toBe(true);
    expect(ledger.every((entry) => entry.contributesCharge === false)).toBe(true);
  });

  test('a presumed id is well-formed and still unregistered', async () => {
    const registry = new UniverseRegistry(new ConfigLoader());
    await registry.initialize();

    for (const anchor of theTruckStopsAreAwfullyQuietTheseDaysPresumedAnchors) {
      expect(isValidUniverseId(anchor.realEventId)).toBe(true);
      // The day one of these is authored, this fails — which is the reminder to flip
      // `hydration` rather than a silent entry into the charge graph.
      expect(registry.getUniverse(anchor.realEventId)).toBeUndefined();
    }
  });

  test('the anchors name the people, the event and the site the work leans on', () => {
    const ids = theTruckStopsAreAwfullyQuietTheseDaysPresumedAnchors.map(
      (anchor) => anchor.realEventId,
    );
    expect(ids).toEqual([
      'biography:donald_trump:1946-present',
      'biography:joe_biden:1942-present',
      'biography:ronald_reagan:1911-2004',
      'history:2026_us_midterm_elections:2026',
      'tv:fox_news:1996',
    ]);
  });
});

describe('the caption artifacts are recorded, not normalised away', () => {
  test('the "see power" / "seize power" error is kept with the corrected reading', () => {
    const artifact = theTruckStopsAreAwfullyQuietTheseDaysCaptionArtifacts.find(
      (entry) => entry.atSeconds === 262.0,
    );

    expect(artifact).toBeDefined();
    expect(artifact!.enOrig).toContain('see power');
    expect(artifact!.reading).toContain('seize power');
    expect(artifact!.en).toBe(artifact!.enOrig);
  });

  test('the garbled truck-price line is kept with the corrected reading', () => {
    const artifact = theTruckStopsAreAwfullyQuietTheseDaysCaptionArtifacts.find(
      (entry) => entry.atSeconds === 1141.2,
    );

    expect(artifact).toBeDefined();
    expect(artifact!.enOrig).toContain('was gets');
    expect(artifact!.reading).toContain('is a 2021');
  });

  test('the systematic profanity mask is recorded as an artifact', () => {
    const artifact = theTruckStopsAreAwfullyQuietTheseDaysCaptionArtifacts.find(
      (entry) => entry.atSeconds === 51.0,
    );

    expect(artifact).toBeDefined();
    expect(artifact!.enOrig).toContain('[ __ ]');
    expect(artifact!.note).toContain('systematic');
  });

  test('the artifacts are also linked from metadata, so they survive a field-level read', () => {
    expect(universe.metadata.captionArtifacts).toBe(
      theTruckStopsAreAwfullyQuietTheseDaysCaptionArtifacts,
    );
  });
});

describe('the transcript is a measurement with a scope, confidence and second attempt', () => {
  test('the verification block carries the whole-work scope and the two-track confidence', () => {
    const verification = universe.metadata.verification as {
      performed: string;
      measured: { captionTracksAcquired: number; captionTracksByteIdentical: boolean };
      scope: { startSeconds: number; endSeconds: number };
      confidence: number;
      secondAttempt: { recommended: boolean; why: string; what: string; attempted: string | null };
      limits: string[];
    };

    expect(verification.performed).toBe('2026-11-29');
    expect(verification.scope).toEqual({ startSeconds: 0, endSeconds: 1372 });
    expect(verification.confidence).toBe(0.9);
    expect(verification.measured.captionTracksAcquired).toBe(2);
    expect(verification.measured.captionTracksByteIdentical).toBe(true);
    expect(verification.secondAttempt.recommended).toBe(true);
    expect(verification.secondAttempt.why).toContain('byte-identical');
    expect(verification.limits.length).toBeGreaterThan(0);
    expect(verification.limits.join(' ')).toContain('not a checked text');
  });

  test('the interpretations are the work\'s arguments at their stated offsets', () => {
    const interpretations = universe.metadata.interpretations as Array<{
      id: string;
      claim: string;
      statedAtSeconds: number;
      standing: string;
    }>;

    expect(interpretations).toHaveLength(4);
    expect(interpretations.map((entry) => entry.id)).toEqual(['I-1', 'I-2', 'I-3', 'I-4']);
    expect(interpretations[0].statedAtSeconds).toBe(471.5);
    expect(interpretations.every((entry) => entry.claim.length > 0)).toBe(true);
    expect(interpretations.every((entry) => entry.standing.length > 0)).toBe(true);
  });
});
