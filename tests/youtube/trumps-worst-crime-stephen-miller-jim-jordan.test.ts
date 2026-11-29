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
  TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_PUBLISHED,
  TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_RUNTIME_SECONDS,
  TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_UNIVERSE_ID,
  trumpsWorstCrimeStephenMillerJimJordanCaptionArtifacts,
  trumpsWorstCrimeStephenMillerJimJordanChapters,
  trumpsWorstCrimeStephenMillerJimJordanPresumedAnchors,
  trumpsWorstCrimeStephenMillerJimJordanUniverse,
} from '../../src/config/universes/youtube/trumps-worst-crime-stephen-miller-jim-jordan';

/**
 * The content guard for the Frank Schaeffer commentary (youtube:EBKtL1n0BHQ).
 *
 * The module is imported from its own path, not the barrel: the barrel is merged by the
 * parent, and this suite must not depend on that. Registration is proved repo-wide by
 * `src/config/__tests__/defined-vs-registered.test.ts`. What that guard cannot see is
 * whether the record is coherent: one publication-anchored clock of 1099 s, fifteen
 * gapless chapter segments, 43 keyframes that sit inside the epoch and strictly increase,
 * a thesis at its cue, and eleven presumed anchors that stay unregistered.
 */

const SEC = 1_000_000_000n;

const universe = trumpsWorstCrimeStephenMillerJimJordanUniverse as unknown as Universe & {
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
  Number(timestamp - TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_PUBLISHED) / Number(SEC);

describe('the Frank Schaeffer commentary is a publication-anchored work (youtube:EBKtL1n0BHQ)', () => {
  test('the id is a series id, produced by the factory and not merely well-formed', () => {
    expect(
      createSeriesUniverseId(
        'series',
        'trumps_worst_crime_is_stephen_miller_and_jim_jordan',
        2026,
      ),
    ).toBe(TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_UNIVERSE_ID);
    expect(isSeriesUniverseId(TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_UNIVERSE_ID)).toBe(
      true,
    );
    expect(isValidUniverseId(TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_UNIVERSE_ID)).toBe(
      true,
    );
    expect(universe.universeId).toBe(
      TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_UNIVERSE_ID,
    );
  });

  test('the publication instant is the measured timestamp, not a guessed date', () => {
    expect(TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_PUBLISHED).toBe(
      BigInt(Date.parse('2026-11-20T19:45:08Z')) * 1_000_000n,
    );
    expect(TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_RUNTIME_SECONDS).toBe(18 * 60 + 19);
  });

  test('one runtime epoch of 1099 s, starting at the measured upload instant', () => {
    expect(epoch).toBeDefined();
    expect(epoch.epochId).toBe(
      'youtube:trumps_worst_crime_is_stephen_miller_and_jim_jordan:runtime',
    );
    expect(epoch.startTime).toBe(TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_PUBLISHED);
    expect(epoch.endTime).toBe(
      TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_PUBLISHED +
        BigInt(TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_RUNTIME_SECONDS) * SEC,
    );
    expect(epoch.precision).toBe(TimePrecision.SECOND);
    expect(universe.metadata.durationSeconds).toBe(
      TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_RUNTIME_SECONDS,
    );
  });
});

describe('the fifteen published chapters become fifteen gapless segments', () => {
  test('the segments cover the runtime, in order and without a gap', () => {
    const { segments } = universe.temporalStructure;

    expect(segments).toHaveLength(15);
    expect(segments.map((segment) => segment.id)).toEqual(
      trumpsWorstCrimeStephenMillerJimJordanChapters.map((chapter) => chapter.id),
    );
    expect(segments[0].start).toBe(TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_PUBLISHED);
    expect(segments[segments.length - 1].end).toBe(epoch.endTime);
    expect(segments.every((segment) => segment.type === 'phase')).toBe(true);

    for (let i = 1; i < segments.length; i += 1) {
      expect(segments[i].start).toBe(segments[i - 1].end);
      expect(segments[i].start).toBeGreaterThan(segments[i - 1].start);
    }
  });

  test('the chapter titles and starts are the channel\'s own, verbatim', () => {
    expect(trumpsWorstCrimeStephenMillerJimJordanChapters.map((c) => c.startSeconds)).toEqual([
      0, 84, 167, 238, 311, 388, 453, 532, 595, 670, 735, 807, 891, 963, 1027,
    ]);
    expect(trumpsWorstCrimeStephenMillerJimJordanChapters[0].title).toBe(
      "Trump's Worst Crime Is Stephen Miller and Jim Jordan",
    );
    expect(trumpsWorstCrimeStephenMillerJimJordanChapters[14].title).toBe(
      'You Cannot Make Cruelty Into Virtue',
    );
    expect(trumpsWorstCrimeStephenMillerJimJordanChapters[14].endSeconds).toBe(
      TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_RUNTIME_SECONDS,
    );
  });
});

describe('the keyframes sit inside the epoch and say what the work says', () => {
  test('there are 43, with unique ids and a non-empty description', () => {
    const { keyframes } = universe.temporalStructure;
    expect(keyframes).toHaveLength(43);
    expect(new Set(keyframes.map((keyframe) => keyframe.id)).size).toBe(keyframes.length);
    expect(
      keyframes.filter(
        (keyframe) => !keyframe.description || keyframe.description.trim() === '',
      ),
    ).toEqual([]);
  });

  test('every keyframe is inside the epoch, second-precision, with certainty > 0', () => {
    for (const keyframe of universe.temporalStructure.keyframes) {
      expect(keyframe.timestamp).toBeGreaterThanOrEqual(epoch.startTime!);
      expect(keyframe.timestamp).toBeLessThan(epoch.endTime!);
      expect(keyframe.precision).toBe(TimePrecision.SECOND);
      expect(keyframe.certainty).toBeGreaterThan(0);
    }
    // The upload is a metadata-derived RELEASE; every claim is a caption-derived statement.
    expect(universe.temporalStructure.keyframes[0].type).toBe(KeyframeType.RELEASE);
    expect(
      universe.temporalStructure.keyframes
        .slice(1)
        .every((keyframe) => keyframe.type === KeyframeType.PUBLIC_STATEMENT),
    ).toBe(true);
    // Publication is metadata, not a caption reading.
    expect(universe.temporalStructure.keyframes[0].certainty).toBe(1.0);
    expect(
      universe.temporalStructure.keyframes.slice(1).every((k) => k.certainty === 0.8),
    ).toBe(true);
  });

  test('the offsets start at zero and strictly increase', () => {
    const offsets = universe.temporalStructure.keyframes.map((keyframe) =>
      offsetSeconds(keyframe.timestamp),
    );
    expect(offsets[0]).toBe(0);
    for (let i = 1; i < offsets.length; i += 1) {
      expect(offsets[i]).toBeGreaterThan(offsets[i - 1]);
    }
    expect(Math.max(...offsets)).toBeLessThan(
      TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_RUNTIME_SECONDS,
    );
  });

  test('each published chapter carries at least one keyframe', () => {
    const { segments, keyframes } = universe.temporalStructure;
    const uncovered = segments
      .filter(
        (segment) =>
          !keyframes.some(
            (keyframe) =>
              keyframe.timestamp >= segment.start && keyframe.timestamp < segment.end,
          ),
      )
      .map((segment) => segment.id);
    expect(uncovered).toEqual([]);
  });
});

describe('the thesis is a keyframe at its cue, not only in the prose', () => {
  test('you cannot make cruelty into virtue, at 17:25.7', () => {
    const thesis = universe.temporalStructure.keyframes.find(
      (keyframe) => keyframe.id === 'thesis_cruelty_into_virtue',
    );

    expect(thesis).toBeDefined();
    expect(offsetSeconds(thesis!.timestamp)).toBeCloseTo(1045.7, 2);
    expect(thesis!.tags).toContain('thesis');
    expect(thesis!.significance).toBe(1);
    expect(thesis!.certainty).toBe(0.8);
    // Exactly one thesis claim carries the top significance.
    const topTheses = universe.temporalStructure.keyframes.filter(
      (keyframe) => keyframe.tags.includes('thesis') && keyframe.significance === 1,
    );
    expect(topTheses.map((keyframe) => keyframe.id)).toEqual(['thesis_cruelty_into_virtue']);
  });
});

describe('the work is an interpretation with one declared container', () => {
  test('realityRelation is interpretation at zero fictionalisation', () => {
    expect(universe.realityRelation.type).toBe('interpretation');
    expect(universe.realityRelation.fictionalizationDegree).toBe(0);
    expect(universe.realityRelation.realityAnchors).toBe(
      trumpsWorstCrimeStephenMillerJimJordanPresumedAnchors,
    );
  });

  test('the parent container is US governance', () => {
    expect(universe.connections?.natural?.parentUniverses).toEqual([
      CommonUniverseIds.US_GOVERNANCE,
    ]);
  });
});

describe('the named people, events and film are presumed, not declared', () => {
  test('the ledger and the anchors are the same eleven ids', () => {
    expect(trumpsWorstCrimeStephenMillerJimJordanPresumedAnchors).toHaveLength(11);
    const ledger = universe.metadata.presumed as Array<{
      universeId: string;
      hydration: string;
      contributesCharge: boolean;
    }>;

    expect(ledger.map((entry) => entry.universeId)).toEqual(
      trumpsWorstCrimeStephenMillerJimJordanPresumedAnchors.map(
        (anchor) => anchor.realEventId,
      ),
    );
    expect(ledger.every((entry) => entry.hydration === 'presumed')).toBe(true);
    expect(ledger.every((entry) => entry.contributesCharge === false)).toBe(true);
    expect(
      trumpsWorstCrimeStephenMillerJimJordanPresumedAnchors.every(
        (anchor) => anchor.hydration === 'presumed',
      ),
    ).toBe(true);
  });

  test('each presumed id is well-formed and still unregistered', async () => {
    const registry = new UniverseRegistry(new ConfigLoader());
    await registry.initialize();

    for (const anchor of trumpsWorstCrimeStephenMillerJimJordanPresumedAnchors) {
      expect(isValidUniverseId(anchor.realEventId)).toBe(true);
      // The day one of these is authored, this fails — which is the reminder to flip
      // `hydration` rather than a silent entry into the charge graph.
      expect(registry.getUniverse(anchor.realEventId)).toBeUndefined();
    }
  });

  test('the naming years are the ones verified against Wikipedia', () => {
    expect(
      trumpsWorstCrimeStephenMillerJimJordanPresumedAnchors.map((a) => a.realEventId),
    ).toEqual([
      'biography:stephen_miller:1985-present',
      'biography:jim_jordan:1964-present',
      'biography:donald_trump:1946-present',
      'biography:vladimir_putin:1952-present',
      'biography:frank_schaeffer:1952-present',
      'biography:francis_schaeffer:1912-1984',
      'biography:elon_musk:1971-present',
      'history:january_6_capitol_attack:2021',
      'history:chinese_communist_party:1921',
      'history:2026_us_midterm_elections:2026',
      'film:downfall:2004',
    ]);
  });
});

describe('the single-track artifacts are recorded, not normalised away', () => {
  test('the narrator\'s own surname is one of the artifacts', () => {
    const artifact = trumpsWorstCrimeStephenMillerJimJordanCaptionArtifacts.find(
      (entry) => entry.atSeconds === 0.7,
    );
    expect(artifact).toBeDefined();
    expect(artifact!.enOrig).toContain('Shaeffer');
    expect(artifact!.reading).toContain('Schaeffer');
  });

  test('the unrecoverable cue keeps its rendering instead of a guessed correction', () => {
    const artifact = trumpsWorstCrimeStephenMillerJimJordanCaptionArtifacts.find(
      (entry) => entry.atSeconds === 120.4,
    );
    expect(artifact).toBeDefined();
    expect(artifact!.enOrig).toBe('a of teen satire in one man');
    expect(artifact!.reading).toContain('unrecovered');
  });

  test('the artifacts are linked from metadata, so they survive a field-level read', () => {
    expect(universe.metadata.captionArtifacts).toBe(
      trumpsWorstCrimeStephenMillerJimJordanCaptionArtifacts,
    );
    expect(
      trumpsWorstCrimeStephenMillerJimJordanCaptionArtifacts.length,
    ).toBeGreaterThanOrEqual(6);
  });
});

describe('the measurement states its confidence and its limits', () => {
  test('it is a single-track transcript at 0.8, over the whole work', () => {
    const verification = universe.metadata.verification as {
      performed: string;
      confidence: number;
      scope: { startSeconds: number; endSeconds: number };
      secondAttempt: {
        recommended: boolean;
        why: string;
        what: string;
        attempted: string | null;
      };
      limits: string[];
    };

    expect(verification.performed).toBe('2026-11-29');
    expect(verification.confidence).toBe(0.8);
    expect(verification.scope).toEqual({
      startSeconds: 0,
      endSeconds: TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_RUNTIME_SECONDS,
    });
    expect(verification.secondAttempt.recommended).toBe(true);
    expect(verification.secondAttempt.why).toContain('single caption track');
    expect(verification.secondAttempt.attempted).toBeNull();
    expect(
      verification.limits.some((limit) => limit.includes('one automatic track')),
    ).toBe(true);
  });
});
