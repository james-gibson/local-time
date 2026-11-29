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
  HEGSETH_JUST_FKED_HIS_LIFE_PUBLISHED,
  HEGSETH_JUST_FKED_HIS_LIFE_RUNTIME_SECONDS,
  HEGSETH_JUST_FKED_HIS_LIFE_UNIVERSE_ID,
  hegsethJustFkedHisLifeCaptionArtifacts,
  hegsethJustFkedHisLifeChapters,
  hegsethJustFkedHisLifePresumedAnchors,
  hegsethJustFkedHisLifeUniverse,
} from '../../src/config/universes/youtube/hegseth-just-fked-his-life';

/**
 * The content guard for the Jack Cocchiarella / Mike Nellis "MAGA wives" episode.
 *
 * Registration is proved repo-wide by `src/config/__tests__/defined-vs-registered.test.ts`;
 * this file deliberately does not import the barrel or `allUniverses`, because the parent
 * merges the barrel after the module lands. What is pinned here is coherence: one
 * publication-anchored clock of 1,091 s, nine editorial (not published) phases that are
 * gapless, keyframes that sit inside the epoch and strictly increase, single-track
 * certainty on every cue-derived offset, the presumed ledger staying unregistered, and the
 * caption artifacts surviving a field-level read.
 */

const SEC = 1_000_000_000n;

const universe = hegsethJustFkedHisLifeUniverse as unknown as Universe & {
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
  metadata: Record<string, any>;
};

const primaryLayer = universe.layers.find(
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
};

const epoch = primaryLayer.epochs.runtime;

/** Seconds from the publication instant, fractional. */
const offsetSeconds = (timestamp: bigint): number =>
  Number(timestamp - HEGSETH_JUST_FKED_HIS_LIFE_PUBLISHED) / Number(SEC);

describe('the MAGA-wives episode is a publication-anchored work (youtube:pWLnOYCEqO0)', () => {
  test('the id is a series id, produced by the factory and not merely well-formed', () => {
    expect(HEGSETH_JUST_FKED_HIS_LIFE_UNIVERSE_ID).toBe(
      createSeriesUniverseId('series', 'hegseth_just_fked_his_life', 2026),
    );
    expect(isSeriesUniverseId(HEGSETH_JUST_FKED_HIS_LIFE_UNIVERSE_ID)).toBe(true);
    expect(isValidUniverseId(HEGSETH_JUST_FKED_HIS_LIFE_UNIVERSE_ID)).toBe(true);
    expect(universe.universeId).toBe(HEGSETH_JUST_FKED_HIS_LIFE_UNIVERSE_ID);
  });

  test('one runtime epoch of 1,091 s, from publication to publication + runtime', () => {
    expect(epoch).toBeDefined();
    expect(epoch.epochId).toBe('youtube:hegseth_just_fked_his_life:runtime');
    expect(epoch.startTime).toBe(HEGSETH_JUST_FKED_HIS_LIFE_PUBLISHED);
    expect(epoch.endTime).toBe(
      HEGSETH_JUST_FKED_HIS_LIFE_PUBLISHED +
        BigInt(HEGSETH_JUST_FKED_HIS_LIFE_RUNTIME_SECONDS) * SEC,
    );
    expect(epoch.precision).toBe(TimePrecision.SECOND);
    expect(HEGSETH_JUST_FKED_HIS_LIFE_RUNTIME_SECONDS).toBe(1091);
    expect(universe.metadata.durationSeconds).toBe(
      HEGSETH_JUST_FKED_HIS_LIFE_RUNTIME_SECONDS,
    );
  });

  test('the nine phases are editorial, because the channel published no chapters', () => {
    expect(universe.metadata.chapters).toEqual([]);
    expect(universe.metadata.chapterSource).toContain('editorial');
    expect(universe.metadata.editorialPhases).toHaveLength(
      hegsethJustFkedHisLifeChapters.length,
    );
    expect(hegsethJustFkedHisLifeChapters).toHaveLength(9);
  });

  test('the nine phases are gapless and cover the runtime', () => {
    const { segments } = universe.temporalStructure;

    expect(segments).toHaveLength(9);
    expect(segments.map((segment) => segment.id)).toEqual(
      hegsethJustFkedHisLifeChapters.map((chapter) => chapter.id),
    );
    expect(segments[0].start).toBe(HEGSETH_JUST_FKED_HIS_LIFE_PUBLISHED);
    expect(segments[segments.length - 1].end).toBe(epoch.endTime);
    expect(segments.every((segment) => segment.type === 'phase')).toBe(true);

    for (let i = 1; i < segments.length; i += 1) {
      expect(segments[i].start).toBe(segments[i - 1].end);
      expect(segments[i].start).toBeGreaterThan(segments[i - 1].start);
    }
  });

  test('every keyframe sits inside the epoch and the offsets strictly increase', () => {
    const { keyframes } = universe.temporalStructure;

    expect(keyframes).toHaveLength(56);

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

  test('certainty is 1.0 only for the publication instant and 0.8 for the single track', () => {
    const { keyframes } = universe.temporalStructure;

    const publication = keyframes[0];
    expect(publication.id).toBe('published');
    expect(publication.certainty).toBe(1.0);
    expect(publication.type).toBe(KeyframeType.RELEASE);

    for (const keyframe of keyframes.slice(1)) {
      // Single caption track, so the offset resolution is capped at 0.8.
      expect(keyframe.certainty).toBe(0.8);
      expect(keyframe.type).toBe(KeyframeType.PUBLIC_STATEMENT);
    }
  });

  test('each phase carries at least one keyframe, and none is placed after the runtime', () => {
    const { segments, keyframes } = universe.temporalStructure;

    for (const segment of segments) {
      const inside = keyframes.filter(
        (keyframe) =>
          keyframe.timestamp >= segment.start && keyframe.timestamp < segment.end,
      );
      expect(inside.length).toBeGreaterThan(0);
    }

    const lastCueSeconds = 1090.602;
    const lastKeyframeOffset = Math.max(
      ...keyframes.map((keyframe) => offsetSeconds(keyframe.timestamp)),
    );
    expect(lastKeyframeOffset).toBeLessThan(HEGSETH_JUST_FKED_HIS_LIFE_RUNTIME_SECONDS);
    expect(lastKeyframeOffset).toBeLessThan(lastCueSeconds);
    expect(keyframes[keyframes.length - 1].id).toBe('what_we_dont_know');
  });

  test('the thesis is a keyframe at its stated offset, not only in the prose', () => {
    const thesis = universe.temporalStructure.keyframes.find(
      (keyframe) => keyframe.id === 'thesis_inverse',
    );

    expect(thesis).toBeDefined();
    expect(offsetSeconds(thesis!.timestamp)).toBeCloseTo(103.4, 2);
    expect(thesis!.tags).toContain('thesis');
    expect(thesis!.significance).toBe(1);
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

describe('the named people and publications are presumed, not declared', () => {
  test('the ledger and the anchors are the same seven ids', () => {
    expect(hegsethJustFkedHisLifePresumedAnchors).toHaveLength(7);
    const ledger = universe.metadata.presumed as Array<{
      universeId: string;
      hydration: string;
      contributesCharge: boolean;
      referredBy: string;
    }>;

    expect(ledger.map((entry) => entry.universeId)).toEqual(
      hegsethJustFkedHisLifePresumedAnchors.map((anchor) => anchor.realEventId),
    );
    expect(ledger.every((entry) => entry.hydration === 'presumed')).toBe(true);
    expect(ledger.every((entry) => entry.contributesCharge === false)).toBe(true);
    expect(
      ledger.every(
        (entry) => entry.referredBy === HEGSETH_JUST_FKED_HIS_LIFE_UNIVERSE_ID,
      ),
    ).toBe(true);
  });

  test('a presumed id is well-formed and still unregistered', async () => {
    const registry = new UniverseRegistry(new ConfigLoader());
    await registry.initialize();

    for (const anchor of hegsethJustFkedHisLifePresumedAnchors) {
      expect(isValidUniverseId(anchor.realEventId)).toBe(true);
      // The day one of these is authored, this fails — which is the reminder to flip
      // `hydration` rather than a silent entry into the charge graph.
      expect(registry.getUniverse(anchor.realEventId)).toBeUndefined();
    }
  });
});

describe('the caption artifacts are recorded, not normalised away', () => {
  test('each artifact keeps the track token and the corrected reading', () => {
    expect(hegsethJustFkedHisLifeCaptionArtifacts).toHaveLength(5);

    const nellis = hegsethJustFkedHisLifeCaptionArtifacts.find(
      (entry) => entry.atSeconds === 142.8,
    );
    expect(nellis).toBeDefined();
    expect(nellis!.enOrig).toContain('Mike Nallis');
    expect(nellis!.en).toBeNull();
    expect(nellis!.reading).toContain('Mike Nellis');

    const ullyot = hegsethJustFkedHisLifeCaptionArtifacts.find(
      (entry) => entry.atSeconds === 570.3,
    );
    expect(ullyot).toBeDefined();
    expect(ullyot!.enOrig).toContain('Yellot');
    expect(ullyot!.reading).toContain('Ullyot');

    const patel = hegsethJustFkedHisLifeCaptionArtifacts.find(
      (entry) => entry.atSeconds === 847.6,
    );
    expect(patel).toBeDefined();
    expect(patel!.enOrig).toContain('Cash Patel');
    expect(patel!.reading).toContain('Kash Patel');

    const epstien = hegsethJustFkedHisLifeCaptionArtifacts.find(
      (entry) => entry.atSeconds === 242.5,
    );
    expect(epstien).toBeDefined();
    expect(epstien!.reading).toContain('Epstien');

    const palantir = hegsethJustFkedHisLifeCaptionArtifacts.find(
      (entry) => entry.atSeconds === 1013.7,
    );
    expect(palantir).toBeDefined();
    expect(palantir!.enOrig).toContain('Palantirs');
    expect(palantir!.reading).toContain("Palantir's");
  });

  test('every artifact sits at a keyframe offset and inside the epoch', () => {
    const offsets = new Set(
      universe.temporalStructure.keyframes.map((keyframe) => offsetSeconds(keyframe.timestamp)),
    );

    for (const artifact of hegsethJustFkedHisLifeCaptionArtifacts) {
      expect(offsets.has(artifact.atSeconds)).toBe(true);
      expect(artifact.atSeconds).toBeGreaterThanOrEqual(0);
      expect(artifact.atSeconds).toBeLessThan(HEGSETH_JUST_FKED_HIS_LIFE_RUNTIME_SECONDS);
    }
  });

  test('the artifacts are also linked from metadata, so they survive a field-level read', () => {
    expect(universe.metadata.captionArtifacts).toBe(
      hegsethJustFkedHisLifeCaptionArtifacts,
    );
  });
});

describe('the measurement states its own confidence and limits', () => {
  test('the verification block carries single-track confidence, whole-work scope and a second-attempt verdict', () => {
    const verification = universe.metadata.verification as {
      performed: string;
      confidence: number;
      scope: { startSeconds: number; endSeconds: number };
      secondAttempt: { recommended: boolean; why: string; what: string; attempted: string | null };
      limits: string[];
    };

    expect(verification.performed).toBe('2026-11-29');
    expect(verification.confidence).toBe(0.8);
    expect(verification.scope).toEqual({
      startSeconds: 0,
      endSeconds: HEGSETH_JUST_FKED_HIS_LIFE_RUNTIME_SECONDS,
    });
    expect(verification.secondAttempt.recommended).toBe(true);
    expect(verification.secondAttempt.why).toContain('Single');
    expect(verification.secondAttempt.attempted).not.toBeNull();
    expect(verification.limits.length).toBeGreaterThan(0);
    expect(verification.limits.join(' ')).toContain('transcript');
  });
});
