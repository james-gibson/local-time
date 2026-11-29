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
  AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_PUBLISHED,
  AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_RUNTIME_SECONDS,
  AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_UNIVERSE_ID,
  americaHasAChristianNationalistProblemCaptionArtifacts,
  americaHasAChristianNationalistProblemChapters,
  americaHasAChristianNationalistProblemPresumedAnchors,
  americaHasAChristianNationalistProblemUniverse,
} from '../../src/config/universes/youtube/america-has-a-christian-nationalist-problem';

/**
 * The content guard for the LJ essay on the NXR conference (youtube:N_2BOQ7Xa3Q).
 *
 * Registration is proved repo-wide by `src/config/__tests__/defined-vs-registered.test.ts`.
 * What that guard cannot see is whether the record is coherent: one publication-anchored
 * clock of 3,070 s, fifteen gapless chapter segments, keyframes that sit inside the epoch
 * and strictly increase, and offsets that came from a cue start rather than from a reflowed
 * paragraph. Those are pinned here.
 */

const SEC = 1_000_000_000n;

const universe = americaHasAChristianNationalistProblemUniverse as unknown as Universe & {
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
    {
      epochId?: string;
      startTime?: bigint;
      endTime?: bigint;
      precision?: TimePrecision;
    }
  >;
}).epochs.runtime;

/** Seconds from the publication instant, fractional. */
const offsetSeconds = (timestamp: bigint): number =>
  Number(timestamp - AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_PUBLISHED) / Number(SEC);

describe('the NXR essay is a publication-anchored work (youtube:N_2BOQ7Xa3Q)', () => {
  test('the id is a series id, produced by the factory and not merely well-formed', () => {
    expect(AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_UNIVERSE_ID).toBe(
      createSeriesUniverseId(
        'series',
        'america_has_a_christian_nationalist_problem',
        2026,
      ),
    );
    expect(isSeriesUniverseId(AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_UNIVERSE_ID)).toBe(
      true,
    );
    expect(isValidUniverseId(AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_UNIVERSE_ID)).toBe(
      true,
    );
    expect(universe.universeId).toBe(
      AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_UNIVERSE_ID,
    );
  });

  test('one runtime epoch of 3,070 s, starting at the measured upload instant', () => {
    expect(epoch).toBeDefined();
    expect(epoch.epochId).toBe(
      'youtube:america_has_a_christian_nationalist_problem:runtime',
    );
    expect(epoch.startTime).toBe(AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_PUBLISHED);
    expect(epoch.endTime).toBe(
      AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_PUBLISHED +
        BigInt(AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_RUNTIME_SECONDS) * SEC,
    );
    expect(epoch.precision).toBe(TimePrecision.SECOND);
    expect(universe.metadata.durationSeconds).toBe(
      AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_RUNTIME_SECONDS,
    );
    expect(AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_RUNTIME_SECONDS).toBe(3070);
  });

  test('the fifteen published chapters become fifteen gapless segments that cover the runtime', () => {
    const { segments } = universe.temporalStructure;

    expect(segments).toHaveLength(15);
    expect(segments.map((segment) => segment.id)).toEqual(
      americaHasAChristianNationalistProblemChapters.map((chapter) => chapter.id),
    );
    expect(segments[0].start).toBe(AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_PUBLISHED);
    expect(segments[segments.length - 1].end).toBe(epoch.endTime);
    expect(segments.every((segment) => segment.type === 'phase')).toBe(true);

    for (let i = 1; i < segments.length; i += 1) {
      expect(segments[i].start).toBe(segments[i - 1].end);
      expect(segments[i].start).toBeGreaterThan(segments[i - 1].start);
    }

    // The chapter list published by the channel, in seconds.
    expect(
      americaHasAChristianNationalistProblemChapters.map((chapter) => chapter.startSeconds),
    ).toEqual([0, 23, 285, 408, 545, 768, 860, 1135, 1440, 1765, 2019, 2250, 2372, 2640, 2916]);
    expect(
      americaHasAChristianNationalistProblemChapters.map((chapter) => chapter.endSeconds),
    ).toEqual([23, 285, 408, 545, 768, 860, 1135, 1440, 1765, 2019, 2250, 2372, 2640, 2916, 3070]);
  });

  test('every keyframe sits inside the epoch and the offsets strictly increase', () => {
    const { keyframes } = universe.temporalStructure;

    expect(keyframes).toHaveLength(77);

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

  test('each chapter carries at least one keyframe, and none is placed after the runtime', () => {
    const { segments, keyframes } = universe.temporalStructure;

    for (const segment of segments) {
      const inside = keyframes.filter(
        (keyframe) => keyframe.timestamp >= segment.start && keyframe.timestamp < segment.end,
      );
      expect(inside.length).toBeGreaterThan(0);
    }

    expect(
      Math.max(...keyframes.map((keyframe) => offsetSeconds(keyframe.timestamp))),
    ).toBeLessThanOrEqual(AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_RUNTIME_SECONDS);

    // The last keyframe is the final caption cue, and it is on the record. The last spoken
    // cue is at 3,050.8 s (50:50.8); the final event is the [music] cue at 3,060.195 s.
    expect(keyframes[keyframes.length - 1].id).toBe('music_tail');
    const closingOffset = offsetSeconds(keyframes[keyframes.length - 1].timestamp);
    expect(closingOffset).toBeGreaterThan(
      AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_RUNTIME_SECONDS - 60,
    );
    expect(closingOffset).toBeGreaterThan(3050.8);
    expect(closingOffset).toBeLessThanOrEqual(3060.195);
  });

  test('the thesis is a keyframe at its stated offset, not only in the prose', () => {
    const thesis = universe.temporalStructure.keyframes.find(
      (keyframe) => keyframe.id === 'thesis_doesnt_stay_on_stage',
    );

    expect(thesis).toBeDefined();
    expect(offsetSeconds(thesis!.timestamp)).toBeCloseTo(263.7, 3);
    expect(thesis!.tags).toContain('thesis');
    expect(thesis!.significance).toBe(1);
    // Single caption track: an offset is resolvable, but the wording has no cross-check.
    expect(thesis!.certainty).toBeLessThanOrEqual(0.8);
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

describe('the people, works and events are presumed, not declared', () => {
  test('the ledger and the anchors are the same eleven ids', () => {
    expect(americaHasAChristianNationalistProblemPresumedAnchors).toHaveLength(11);
    const ledger = universe.metadata.presumed as Array<{
      universeId: string;
      hydration: string;
      contributesCharge: boolean;
    }>;

    expect(ledger.map((entry) => entry.universeId)).toEqual(
      americaHasAChristianNationalistProblemPresumedAnchors.map(
        (anchor) => anchor.realEventId,
      ),
    );
    expect(ledger.every((entry) => entry.hydration === 'presumed')).toBe(true);
    expect(ledger.every((entry) => entry.contributesCharge === false)).toBe(true);
  });

  test('a presumed id is well-formed and still unregistered', async () => {
    const registry = new UniverseRegistry(new ConfigLoader());
    await registry.initialize();

    for (const anchor of americaHasAChristianNationalistProblemPresumedAnchors) {
      expect(isValidUniverseId(anchor.realEventId)).toBe(true);
      // The day one of these is authored, this fails — which is the reminder to flip
      // `hydration` rather than a silent entry into the charge graph.
      expect(registry.getUniverse(anchor.realEventId)).toBeUndefined();
    }
  });

  test('the anchors name two camps, the government connection, the texts and the historical parallels', () => {
    const ids = americaHasAChristianNationalistProblemPresumedAnchors.map(
      (anchor) => anchor.realEventId,
    );

    expect(ids).toContain('history:nxr_conference:2026');
    expect(ids).toContain('biography:nick_fuentes:1998-present');
    expect(ids).toContain('biography:alex_jones:1974-present');
    expect(ids).toContain('biography:doug_wilson:1953-present');
    expect(ids).toContain('biography:pete_hegseth:1980-present');
    expect(ids).toContain('book:the_handmaids_tale:1985');
    expect(ids).toContain('book:the_age_of_entitlement:2020');
    expect(ids).toContain('book:mein_kampf:1925');
    expect(ids).toContain('history:unite_the_right_rally:2017');
    expect(ids).toContain('history:january_6_capitol_attack:2021');
    expect(ids).toContain('history:german_american_bund_rally:1939');
  });
});

describe('the caption artifacts are recorded, not normalised away', () => {
  test('the host surname garble is kept with its corrected reading', () => {
    const artifact = americaHasAChristianNationalistProblemCaptionArtifacts.find(
      (entry) => entry.atSeconds === 8.0,
    );

    expect(artifact).toBeDefined();
    expect(artifact!.enOrig).toContain('Joel Webbin');
    expect(artifact!.reading).toBe('Joel Webbon');
    expect(artifact!.en).toBeNull();
  });

  test('the Christchurch sentence keeps all three of its errors', () => {
    const artifact = americaHasAChristianNationalistProblemCaptionArtifacts.find(
      (entry) => entry.atSeconds === 608.6,
    );

    expect(artifact).toBeDefined();
    expect(artifact!.enOrig).toContain('Tarant');
    expect(artifact!.enOrig).toContain('Tumos');
    expect(artifact!.reading).toContain('Brenton Tarrant');
    expect(artifact!.reading).toContain('two mosques');
  });

  test('the Hegseth and Mein Kampf garbles are kept', () => {
    const hegseth = americaHasAChristianNationalistProblemCaptionArtifacts.find(
      (entry) => entry.atSeconds === 1140.1,
    );
    const meinKampf = americaHasAChristianNationalistProblemCaptionArtifacts.find(
      (entry) => entry.atSeconds === 976.1,
    );

    expect(hegseth!.enOrig).toContain('Hexath');
    expect(hegseth!.reading).toBe('Pete Hegseth');
    expect(meinKampf!.enOrig).toContain('mine');
    expect(meinKampf!.reading).toBe('Mein Kampf');
  });

  test('the historical-parallel garbles are kept', () => {
    const bund = americaHasAChristianNationalistProblemCaptionArtifacts.find(
      (entry) => entry.atSeconds === 2933.0,
    );
    const kuhn = americaHasAChristianNationalistProblemCaptionArtifacts.find(
      (entry) => entry.atSeconds === 2940.9,
    );
    const lindbergh = americaHasAChristianNationalistProblemCaptionArtifacts.find(
      (entry) => entry.atSeconds === 2955.3,
    );

    expect(bund!.enOrig).toContain('German-American bun');
    expect(bund!.reading).toContain('Bund');
    expect(kuhn!.enOrig).toContain('Fritzkun');
    expect(kuhn!.reading).toBe('Fritz Kuhn');
    expect(lindbergh!.enOrig).toContain('Lindberg');
    expect(lindbergh!.reading).toBe('Charles Lindbergh');
  });

  test('the artifacts are also linked from metadata, so they survive a field-level read', () => {
    expect(universe.metadata.captionArtifacts).toBe(
      americaHasAChristianNationalistProblemCaptionArtifacts,
    );
  });
});

describe('the transcript states its confidence and its second attempt', () => {
  test('a single track caps confidence at 0.8 and recommends a second attempt', () => {
    const verification = universe.metadata.verification as {
      confidence: number;
      scope: { startSeconds: number; endSeconds: number };
      secondAttempt: { recommended: boolean; attempted: string };
      measured: { captionTracksAcquired: number; chapterCount: number };
    };

    expect(verification.confidence).toBe(0.8);
    expect(verification.scope).toEqual({ startSeconds: 0, endSeconds: 3070 });
    expect(verification.secondAttempt.recommended).toBe(true);
    expect(verification.secondAttempt.attempted).toContain('429');
    expect(verification.measured.captionTracksAcquired).toBe(1);
    expect(verification.measured.chapterCount).toBe(15);
  });
});
