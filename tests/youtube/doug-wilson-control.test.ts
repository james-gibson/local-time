import { allUniverses } from '../../src/config/universes';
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
  DOUG_WILSON_CONTROL_PUBLISHED,
  DOUG_WILSON_CONTROL_RUNTIME_SECONDS,
  DOUG_WILSON_CONTROL_UNIVERSE_ID,
  dougWilsonControlCaptionArtifacts,
  dougWilsonControlChapters,
  dougWilsonControlPresumedAnchors,
  dougWilsonControlUniverse,
} from '../../src/config/universes/youtube';

/**
 * The content guard for the Straight White American Jesus interview on Doug Wilson
 * (youtube:kZjLNZbEiUU).
 *
 * Registration is proved repo-wide by `src/config/__tests__/defined-vs-registered.test.ts`.
 * What that guard cannot see is whether the record is coherent: one publication-anchored
 * clock of 2,914 s, nine gapless chapter segments, keyframes that sit inside the epoch and
 * strictly increase, and offsets that came from a cue start rather than from a reflowed
 * paragraph. Those are pinned here.
 */

const SEC = 1_000_000_000n;

const universe = dougWilsonControlUniverse as unknown as Universe & {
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

const epoch = (universe.layers.find((layer) => (layer as { layerId?: string }).layerId === 'primary_layer') as unknown as {
  epochs: Record<string, { epochId?: string; startTime?: bigint; endTime?: bigint; precision?: TimePrecision }>;
}).epochs.runtime;

/** Seconds from the publication instant, fractional. */
const offsetSeconds = (timestamp: bigint): number =>
  Number(timestamp - DOUG_WILSON_CONTROL_PUBLISHED) / Number(SEC);

describe('the Doug Wilson interview is a publication-anchored work (youtube:kZjLNZbEiUU)', () => {
  test('the id is a series id, produced by the factory and not merely well-formed', () => {
    expect(DOUG_WILSON_CONTROL_UNIVERSE_ID).toBe(
      createSeriesUniverseId(
        'series',
        'doug_wilson_just_lost_control_of_his_own_movement',
        2026,
      ),
    );
    expect(isSeriesUniverseId(DOUG_WILSON_CONTROL_UNIVERSE_ID)).toBe(true);
    expect(isValidUniverseId(DOUG_WILSON_CONTROL_UNIVERSE_ID)).toBe(true);
    expect(universe.universeId).toBe(DOUG_WILSON_CONTROL_UNIVERSE_ID);
  });

  test('it is registered and retrievable after initialize()', async () => {
    const registry = new UniverseRegistry(new ConfigLoader());
    await registry.initialize();
    expect(registry.getUniverse(DOUG_WILSON_CONTROL_UNIVERSE_ID)).toBeDefined();
    expect(
      (allUniverses as unknown as unknown[]).some(
        (entry) =>
          (entry as { universeId?: string })?.universeId === DOUG_WILSON_CONTROL_UNIVERSE_ID,
      ),
    ).toBe(true);
  });

  test('one runtime epoch of 2,914 s, starting at the measured upload instant', () => {
    expect(epoch).toBeDefined();
    expect(epoch.epochId).toBe(
      'youtube:doug_wilson_just_lost_control_of_his_own_movement:runtime',
    );
    expect(epoch.startTime).toBe(DOUG_WILSON_CONTROL_PUBLISHED);
    expect(epoch.endTime).toBe(DOUG_WILSON_CONTROL_PUBLISHED + BigInt(DOUG_WILSON_CONTROL_RUNTIME_SECONDS) * SEC);
    expect(epoch.precision).toBe(TimePrecision.SECOND);
    expect(universe.metadata.durationSeconds).toBe(DOUG_WILSON_CONTROL_RUNTIME_SECONDS);
    expect(DOUG_WILSON_CONTROL_RUNTIME_SECONDS).toBe(2914);
  });

  test('the nine published chapters become nine gapless segments that cover the runtime', () => {
    const { segments } = universe.temporalStructure;

    expect(segments).toHaveLength(9);
    expect(segments.map((segment) => segment.id)).toEqual(
      dougWilsonControlChapters.map((chapter) => chapter.id),
    );
    expect(segments[0].start).toBe(DOUG_WILSON_CONTROL_PUBLISHED);
    expect(segments[segments.length - 1].end).toBe(epoch.endTime);
    expect(segments.every((segment) => segment.type === 'phase')).toBe(true);

    for (let i = 1; i < segments.length; i += 1) {
      expect(segments[i].start).toBe(segments[i - 1].end);
      expect(segments[i].start).toBeGreaterThan(segments[i - 1].start);
    }

    // The chapter list published by the channel, in seconds.
    expect(dougWilsonControlChapters.map((chapter) => chapter.startSeconds)).toEqual([
      0, 117, 424, 848, 1206, 1446, 1848, 2115, 2426,
    ]);
  });

  test('every keyframe sits inside the epoch and the offsets strictly increase', () => {
    const { keyframes } = universe.temporalStructure;

    expect(keyframes).toHaveLength(40);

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

    expect(Math.max(...keyframes.map((keyframe) => offsetSeconds(keyframe.timestamp)))).toBeLessThanOrEqual(
      DOUG_WILSON_CONTROL_RUNTIME_SECONDS,
    );
    // The last keyframe is the closing line, and it is on the record: the final cue is at
    // 2,911.4 s and the file ends at 2,914 s.
    expect(keyframes[keyframes.length - 1].id).toBe('closing');
    const closingOffset = offsetSeconds(keyframes[keyframes.length - 1].timestamp);
    expect(closingOffset).toBeGreaterThan(DOUG_WILSON_CONTROL_RUNTIME_SECONDS - 60);
    expect(closingOffset).toBeLessThan(2911.4);
  });

  test('the title claim is a keyframe at its stated offset, not only in the prose', () => {
    const thesis = universe.temporalStructure.keyframes.find(
      (keyframe) => keyframe.id === 'thesis_losing_control',
    );

    expect(thesis).toBeDefined();
    expect(offsetSeconds(thesis!.timestamp)).toBeCloseTo(834.399, 3);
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

describe('the analysed works and people are presumed, not declared', () => {
  test('the ledger and the anchors are the same four ids', () => {
    expect(dougWilsonControlPresumedAnchors).toHaveLength(4);
    const ledger = universe.metadata.presumed as Array<{
      universeId: string;
      hydration: string;
      contributesCharge: boolean;
    }>;

    expect(ledger.map((entry) => entry.universeId)).toEqual(
      dougWilsonControlPresumedAnchors.map((anchor) => anchor.realEventId),
    );
    expect(ledger.every((entry) => entry.hydration === 'presumed')).toBe(true);
    expect(ledger.every((entry) => entry.contributesCharge === false)).toBe(true);
  });

  test('a presumed id is well-formed and still unregistered', async () => {
    const registry = new UniverseRegistry(new ConfigLoader());
    await registry.initialize();

    for (const anchor of dougWilsonControlPresumedAnchors) {
      expect(isValidUniverseId(anchor.realEventId)).toBe(true);
      // The day one of these is authored, this fails — which is the reminder to flip
      // `hydration` rather than a silent entry into the charge graph.
      expect(registry.getUniverse(anchor.realEventId)).toBeUndefined();
    }
  });

  test('the anchors name a person, a book, an official and an event, each with a defensible year', () => {
    const ids = dougWilsonControlPresumedAnchors.map((anchor) => anchor.realEventId);

    expect(ids).toContain('biography:doug_wilson:1953-present');
    expect(ids).toContain('book:canon_press:the_case_for_christian_nationalism:2022');
    expect(ids).toContain('biography:pete_hegseth:1980-present');
    expect(ids).toContain('history:holy_wars_conference:2026');
  });
});

describe('the caption artifacts are recorded, not normalised away', () => {
  test('the garble in the show opener is kept with its corrected reading', () => {
    const artifact = dougWilsonControlCaptionArtifacts.find(
      (entry) => entry.atSeconds === 6.5,
    );

    expect(artifact).toBeDefined();
    expect(artifact!.enOrig).toContain('the ocrats');
    expect(artifact!.reading).toContain('Theocrats');
    expect(artifact!.en).toBeNull();
  });

  test('the organiser surname disagreement is kept as an artifact', () => {
    const artifact = dougWilsonControlCaptionArtifacts.find(
      (entry) => entry.atSeconds === 1300.905,
    );

    expect(artifact).toBeDefined();
    expect(artifact!.enOrig).toContain('Rench');
    expect(artifact!.reading).toBe('Gabriel Rench');
    expect(artifact!.note).toContain('Wrench');
  });

  test('the Schmitt and Hegseth garbles are kept', () => {
    const schmitt = dougWilsonControlCaptionArtifacts.find(
      (entry) => entry.atSeconds === 2216.216,
    );
    const hegseth = dougWilsonControlCaptionArtifacts.find(
      (entry) => entry.atSeconds === 2383.217,
    );

    expect(schmitt!.enOrig).toContain('Karl Schmidt');
    expect(schmitt!.reading).toContain('Carl Schmitt');
    expect(hegseth!.enOrig).toContain('Hexeph');
    expect(hegseth!.reading).toContain('Hegseth');
  });

  test('the artifacts are also linked from metadata, so they survive a field-level read', () => {
    expect(universe.metadata.captionArtifacts).toBe(dougWilsonControlCaptionArtifacts);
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
    expect(verification.scope).toEqual({ startSeconds: 0, endSeconds: 2914 });
    expect(verification.secondAttempt.recommended).toBe(true);
    expect(verification.secondAttempt.attempted).toContain('429');
    expect(verification.measured.captionTracksAcquired).toBe(1);
    expect(verification.measured.chapterCount).toBe(9);
  });
});
