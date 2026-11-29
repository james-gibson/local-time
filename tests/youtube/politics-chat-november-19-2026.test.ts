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
  POLITICS_CHAT_NOVEMBER_19_2026_PUBLISHED,
  POLITICS_CHAT_NOVEMBER_19_2026_RUNTIME_SECONDS,
  POLITICS_CHAT_NOVEMBER_19_2026_UNIVERSE_ID,
  politicsChatNovember192026CaptionArtifacts,
  politicsChatNovember192026Chapters,
  politicsChatNovember192026PresumedAnchors,
  politicsChatNovember192026Universe,
} from '../../src/config/universes/youtube/politics-chat-november-19-2026';

/**
 * The content guard for the Heather Cox Richardson politics chat of 2026-11-19.
 *
 * Registration is proved repo-wide by `src/config/__tests__/defined-vs-registered.test.ts`,
 * and the barrel is not merged here, so this file imports the module directly and never
 * asserts that the universe is in `allUniverses` or retrievable by id. What it does prove
 * is that the record is coherent: one publication-anchored clock of 2998 s, the ten
 * chapters gapless, keyframes that sit inside the epoch and strictly increase at cue
 * starts, and a single-track transcript whose wording defects are kept rather than
 * normalised away.
 */

const SEC = 1_000_000_000n;

const universe = politicsChatNovember192026Universe as unknown as Universe & {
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
  Number(timestamp - POLITICS_CHAT_NOVEMBER_19_2026_PUBLISHED) / Number(SEC);

describe('the 2026-11-19 politics chat is a publication-anchored work (youtube:uWeo4pRzs6k)', () => {
  test('the id is a series id, produced by the factory and not merely well-formed', () => {
    expect(POLITICS_CHAT_NOVEMBER_19_2026_UNIVERSE_ID).toBe(
      createSeriesUniverseId('series', 'politics_chat_november_19_2026', 2026),
    );
    expect(isSeriesUniverseId(POLITICS_CHAT_NOVEMBER_19_2026_UNIVERSE_ID)).toBe(true);
    expect(isValidUniverseId(POLITICS_CHAT_NOVEMBER_19_2026_UNIVERSE_ID)).toBe(true);
    expect(universe.universeId).toBe(POLITICS_CHAT_NOVEMBER_19_2026_UNIVERSE_ID);
  });

  test('one runtime epoch of 2998 s, starting at the measured publication instant', () => {
    expect(epoch).toBeDefined();
    expect(epoch.epochId).toBe('youtube:politics_chat_november_19_2026:runtime');
    expect(epoch.startTime).toBe(POLITICS_CHAT_NOVEMBER_19_2026_PUBLISHED);
    expect(epoch.endTime).toBe(
      POLITICS_CHAT_NOVEMBER_19_2026_PUBLISHED +
        BigInt(POLITICS_CHAT_NOVEMBER_19_2026_RUNTIME_SECONDS) * SEC,
    );
    expect(epoch.precision).toBe(TimePrecision.SECOND);
    expect(universe.metadata.durationSeconds).toBe(
      POLITICS_CHAT_NOVEMBER_19_2026_RUNTIME_SECONDS,
    );
    expect(POLITICS_CHAT_NOVEMBER_19_2026_RUNTIME_SECONDS).toBe(2998);
  });

  test('the ten published chapters become ten gapless segments that cover the runtime', () => {
    const { segments } = universe.temporalStructure;

    expect(segments).toHaveLength(10);
    expect(segments.map((segment) => segment.id)).toEqual(
      politicsChatNovember192026Chapters.map((chapter) => chapter.id),
    );
    expect(segments[0].start).toBe(POLITICS_CHAT_NOVEMBER_19_2026_PUBLISHED);
    expect(segments[segments.length - 1].end).toBe(epoch.endTime);
    expect(segments.every((segment) => segment.type === 'phase')).toBe(true);

    for (let i = 1; i < segments.length; i += 1) {
      expect(segments[i].start).toBe(segments[i - 1].end);
      expect(segments[i].start).toBeGreaterThan(segments[i - 1].start);
    }
  });

  test('the chapter list is the channel\'s, verbatim and gapless', () => {
    expect(politicsChatNovember192026Chapters.map((chapter) => chapter.title)).toEqual([
      'Introduction and greeting',
      'Trilateral meeting analysis',
      'Senatorial and legislative acts',
      'The Iowa lead plume issue',
      'Judicial confirmation process',
      'Oversight and accountability',
      'Legal battles and DOJ conduct',
      'Political shifts and future',
      'Democratic leadership and tech',
      'Final reflections',
    ]);
    expect(politicsChatNovember192026Chapters[0].startSeconds).toBe(0);
    expect(
      politicsChatNovember192026Chapters[politicsChatNovember192026Chapters.length - 1]
        .endSeconds,
    ).toBe(POLITICS_CHAT_NOVEMBER_19_2026_RUNTIME_SECONDS);
  });

  test('every keyframe sits inside the epoch and the offsets strictly increase', () => {
    const { keyframes } = universe.temporalStructure;

    expect(keyframes).toHaveLength(44);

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

  test('each of the ten chapters carries at least one keyframe', () => {
    const { segments, keyframes } = universe.temporalStructure;

    for (const segment of segments) {
      const inside = keyframes.filter(
        (keyframe) => keyframe.timestamp >= segment.start && keyframe.timestamp < segment.end,
      );
      expect(inside.length).toBeGreaterThan(0);
    }
  });

  test('the publication keyframe is metadata-certain and the rest are single-track', () => {
    const { keyframes } = universe.temporalStructure;
    const published = keyframes.find((keyframe) => keyframe.id === 'published');

    expect(published).toBeDefined();
    expect(published!.timestamp).toBe(POLITICS_CHAT_NOVEMBER_19_2026_PUBLISHED);
    expect(published!.certainty).toBe(1);
    expect(published!.type).toBe(KeyframeType.RELEASE);

    const claims = keyframes.filter((keyframe) => keyframe.id !== 'published');
    expect(claims.every((keyframe) => keyframe.certainty === 0.8)).toBe(true);
    expect(claims.every((keyframe) => keyframe.type === KeyframeType.PUBLIC_STATEMENT)).toBe(
      true,
    );
  });

  test('the thesis is a keyframe at its stated offset, not only in the prose', () => {
    const thesis = universe.temporalStructure.keyframes.find(
      (keyframe) => keyframe.id === 'thesis_photo_op',
    );

    expect(thesis).toBeDefined();
    expect(offsetSeconds(thesis!.timestamp)).toBeCloseTo(136.2, 2);
    expect(thesis!.tags).toContain('thesis');
    expect(thesis!.significance).toBe(1);
    expect(thesis!.certainty).toBeLessThanOrEqual(0.8);
    expect(thesis!.description).toContain('photographs');
  });

  test('the last keyframe is before the last spoken cue and inside the runtime', () => {
    const { keyframes } = universe.temporalStructure;
    const last = keyframes[keyframes.length - 1];

    expect(last.id).toBe('gettysburg_frame');
    expect(offsetSeconds(last.timestamp)).toBeGreaterThan(
      POLITICS_CHAT_NOVEMBER_19_2026_RUNTIME_SECONDS - 60,
    );
    // Last spoken cue starts at 2993.424 s; the file ends at 2998 s.
    expect(offsetSeconds(last.timestamp)).toBeLessThan(2993.424);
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

describe('the named people and public acts are presumed, not declared', () => {
  test('the ledger and the anchors are the same seven ids', () => {
    expect(politicsChatNovember192026PresumedAnchors).toHaveLength(7);
    const ledger = universe.metadata.presumed as Array<{
      universeId: string;
      hydration: string;
      contributesCharge: boolean;
      referredBy: string;
    }>;

    expect(ledger.map((entry) => entry.universeId)).toEqual(
      politicsChatNovember192026PresumedAnchors.map((anchor) => anchor.realEventId),
    );
    expect(ledger.every((entry) => entry.hydration === 'presumed')).toBe(true);
    expect(ledger.every((entry) => entry.contributesCharge === false)).toBe(true);
    expect(
      ledger.every(
        (entry) => entry.referredBy === POLITICS_CHAT_NOVEMBER_19_2026_UNIVERSE_ID,
      ),
    ).toBe(true);
  });

  test('a presumed id is well-formed and still unregistered', async () => {
    const registry = new UniverseRegistry(new ConfigLoader());
    await registry.initialize();

    for (const anchor of politicsChatNovember192026PresumedAnchors) {
      expect(isValidUniverseId(anchor.realEventId)).toBe(true);
      // The day one of these is authored, this fails — which is the reminder to flip
      // `hydration` rather than a silent entry into the charge graph.
      expect(registry.getUniverse(anchor.realEventId)).toBeUndefined();
    }
  });

  test('each anchor is in the namespace the thing would own', () => {
    for (const anchor of politicsChatNovember192026PresumedAnchors) {
      expect(anchor.realEventId).toMatch(/^(biography|history):/);
      expect(isValidUniverseId(anchor.realEventId)).toBe(true);
    }
  });
});

describe('the caption artifacts are recorded, not normalised away', () => {
  test('the garbled proper nouns keep both the rendering and the correction', () => {
    const expected = [
      { atSeconds: 46.0, enOrig: 'Murals Inlet', reading: 'Murrells Inlet' },
      { atSeconds: 1019.1, enOrig: 'Josh Turck', reading: 'Josh Turek' },
      { atSeconds: 2139.8, enOrig: 'Rights', reading: 'Reitz' },
      { atSeconds: 2278.4, enOrig: 'Alyssa Slotkin', reading: 'Elissa Slotkin' },
      { atSeconds: 2709.7, enOrig: 'Alex Carp', reading: 'Alex Karp' },
    ];

    for (const example of expected) {
      const artifact = politicsChatNovember192026CaptionArtifacts.find(
        (entry) => entry.atSeconds === example.atSeconds,
      );
      expect(artifact).toBeDefined();
      expect(artifact!.enOrig).toContain(example.enOrig);
      expect(artifact!.reading).toContain(example.reading);
    }
  });

  test('the number artifact keeps the false start beside the figure', () => {
    const artifact = politicsChatNovember192026CaptionArtifacts.find(
      (entry) => entry.atSeconds === 651.6,
    );

    expect(artifact).toBeDefined();
    expect(artifact!.enOrig).toContain('two 22.8 trillion');
    expect(artifact!.reading).toBe('$22.8 trillion');
  });

  test('the artifacts are also linked from metadata, so they survive a field-level read', () => {
    expect(universe.metadata.captionArtifacts).toBe(politicsChatNovember192026CaptionArtifacts);
  });
});

describe('the measurement is stated, not implied', () => {
  test('verification carries the single-track confidence and the whole-work scope', () => {
    const verification = universe.metadata.verification as {
      performed: string;
      confidence: number;
      scope: { startSeconds: number; endSeconds: number };
      secondAttempt: { recommended: boolean; why: string; what: string; attempted: unknown };
      limits: string[];
    };

    expect(verification.performed).toBe('2026-11-29');
    expect(verification.confidence).toBe(0.8);
    expect(verification.scope).toEqual({
      startSeconds: 0,
      endSeconds: POLITICS_CHAT_NOVEMBER_19_2026_RUNTIME_SECONDS,
    });
    expect(verification.secondAttempt.recommended).toBe(true);
    expect(verification.secondAttempt.attempted).toBeNull();
    expect(verification.limits.join(' ')).toContain('not a checked text');
  });

  test('the work records no archive capture, because none was justified', () => {
    const verification = universe.metadata.verification as Record<string, unknown>;
    expect(verification.archive).toBeUndefined();
  });
});
