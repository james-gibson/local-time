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
  GENERATION_SHIP_HOMECOMING_PUBLISHED,
  GENERATION_SHIP_HOMECOMING_RUNTIME_SECONDS,
  GENERATION_SHIP_HOMECOMING_UNIVERSE_ID,
  generationShipHomecomingCaptionArtifacts,
  generationShipHomecomingPhases,
  generationShipHomecomingPlaneChallenges,
  generationShipHomecomingPresumedAnchors,
  generationShipHomecomingUniverse,
} from '../../src/config/universes/youtube';

/**
 * The content guard for the generation-ship narrative (youtube:Hyxu1GI0wyk).
 *
 * Registration is proved repo-wide by `src/config/__tests__/defined-vs-registered.test.ts`.
 * What that guard cannot see is whether the record is coherent: one publication-anchored
 * clock of 13,592 s, eighteen gapless editorial phases, keyframes that sit inside the epoch
 * and strictly increase, and a reflective-turn density the record had to carry (254
 * keyframes, not a runtime-proportional handful). Those are pinned here.
 */

const SEC = 1_000_000_000n;

const universe = generationShipHomecomingUniverse as unknown as Universe & {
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
      plane?: { real: number; departure: number; zeroStatus: string };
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
  Number(timestamp - GENERATION_SHIP_HOMECOMING_PUBLISHED) / Number(SEC);

describe('the generation-ship narrative is a publication-anchored work (youtube:Hyxu1GI0wyk)', () => {
  test('the id is a series id, produced by the factory and not merely well-formed', () => {
    expect(GENERATION_SHIP_HOMECOMING_UNIVERSE_ID).toBe(
      createSeriesUniverseId(
        'series',
        'what_if_a_generation_ship_came_home_and_earth_had_forgotten_it_ever_left',
        2026,
      ),
    );
    expect(isSeriesUniverseId(GENERATION_SHIP_HOMECOMING_UNIVERSE_ID)).toBe(true);
    expect(isValidUniverseId(GENERATION_SHIP_HOMECOMING_UNIVERSE_ID)).toBe(true);
    expect(universe.universeId).toBe(GENERATION_SHIP_HOMECOMING_UNIVERSE_ID);
  });

  test('it is registered and retrievable after initialize()', async () => {
    const registry = new UniverseRegistry(new ConfigLoader());
    await registry.initialize();
    expect(registry.getUniverse(GENERATION_SHIP_HOMECOMING_UNIVERSE_ID)).toBeDefined();
    expect(
      (allUniverses as unknown as unknown[]).some(
        (entry) =>
          (entry as { universeId?: string })?.universeId === GENERATION_SHIP_HOMECOMING_UNIVERSE_ID,
      ),
    ).toBe(true);
  });

  test('one runtime epoch of 13,592 s, starting at the measured upload instant', () => {
    expect(epoch).toBeDefined();
    expect(epoch.epochId).toBe(
      'youtube:what_if_a_generation_ship_came_home_and_earth_had_forgotten_it_ever_left:runtime',
    );
    expect(epoch.startTime).toBe(GENERATION_SHIP_HOMECOMING_PUBLISHED);
    expect(epoch.endTime).toBe(
      GENERATION_SHIP_HOMECOMING_PUBLISHED + BigInt(GENERATION_SHIP_HOMECOMING_RUNTIME_SECONDS) * SEC,
    );
    expect(epoch.precision).toBe(TimePrecision.SECOND);
    expect(universe.metadata.durationSeconds).toBe(GENERATION_SHIP_HOMECOMING_RUNTIME_SECONDS);
    expect(GENERATION_SHIP_HOMECOMING_RUNTIME_SECONDS).toBe(13592);
  });

  test('the eighteen editorial phases are gapless segments covering the runtime', () => {
    const { segments } = universe.temporalStructure;

    expect(segments).toHaveLength(18);
    expect(segments.map((segment) => segment.id)).toEqual(
      generationShipHomecomingPhases.map((phase) => phase.id),
    );
    expect(segments[0].start).toBe(GENERATION_SHIP_HOMECOMING_PUBLISHED);
    expect(segments[segments.length - 1].end).toBe(epoch.endTime);
    expect(segments.every((segment) => segment.type === 'phase')).toBe(true);

    for (let i = 1; i < segments.length; i += 1) {
      expect(segments[i].start).toBe(segments[i - 1].end);
      expect(segments[i].start).toBeGreaterThan(segments[i - 1].start);
    }

    expect(generationShipHomecomingPhases.map((phase) => phase.startSeconds)).toEqual([
      0, 676, 1359.3, 2046.4, 2624.5, 3400, 4354.3, 5348.9, 6016.7, 6800, 7650, 8514.1,
      9345.2, 10200, 11016, 11892, 12525.8, 13101.6,
    ]);
  });

  test('the reflective-turn density is carried: 254 keyframes, all inside the epoch, strictly increasing', () => {
    const { keyframes } = universe.temporalStructure;

    expect(keyframes).toHaveLength(254);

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
    expect(Math.max(...offsets)).toBeLessThan(GENERATION_SHIP_HOMECOMING_RUNTIME_SECONDS);
  });

  test('each phase carries at least one keyframe', () => {
    const { segments, keyframes } = universe.temporalStructure;

    for (const segment of segments) {
      const inside = keyframes.filter(
        (keyframe) => keyframe.timestamp >= segment.start && keyframe.timestamp < segment.end,
      );
      expect(inside.length).toBeGreaterThan(0);
    }
  });

  test('the thesis is a keyframe at its stated offset, and only one keyframe claims 1.0', () => {
    const thesis = universe.temporalStructure.keyframes.find(
      (keyframe) => keyframe.id === 'thesis_reunion_not_return',
    );

    expect(thesis).toBeDefined();
    expect(offsetSeconds(thesis!.timestamp)).toBeCloseTo(13216.5, 3);
    expect(thesis!.tags).toContain('thesis');
    expect(thesis!.significance).toBe(1);
    // The two tracks are byte-identical: the offset resolves, the wording has no cross-check.
    expect(thesis!.certainty).toBeLessThanOrEqual(0.8);

    const ones = universe.temporalStructure.keyframes.filter(
      (keyframe) => keyframe.significance === 1,
    );
    expect(ones).toHaveLength(2); // publication + thesis
  });

  test('the work is fiction inspired by real science, with one container', () => {
    const relation = universe.realityRelation;
    expect(relation.type).toBe('inspired_by');
    expect(relation.fictionalizationDegree).toBe(0.7);

    expect(universe.connections?.natural?.parentUniverses).toEqual([
      CommonUniverseIds.NASA_OPERATIONS,
    ]);
  });
});

describe('the real science the work cites is presumed, not declared', () => {
  test('the ledger and the anchors are the same three ids', () => {
    expect(generationShipHomecomingPresumedAnchors).toHaveLength(3);
    const ledger = universe.metadata.presumed as Array<{
      universeId: string;
      hydration: string;
      contributesCharge: boolean;
    }>;

    expect(ledger.map((entry) => entry.universeId)).toEqual(
      generationShipHomecomingPresumedAnchors.map((anchor) => anchor.realEventId),
    );
    expect(ledger.every((entry) => entry.hydration === 'presumed')).toBe(true);
    expect(ledger.every((entry) => entry.contributesCharge === false)).toBe(true);
  });

  test('a presumed id is well-formed and still unregistered', async () => {
    const registry = new UniverseRegistry(new ConfigLoader());
    await registry.initialize();

    for (const anchor of generationShipHomecomingPresumedAnchors) {
      expect(isValidUniverseId(anchor.realEventId)).toBe(true);
      expect(registry.getUniverse(anchor.realEventId)).toBeUndefined();
    }
  });

  test('the anchors name the ISS, Biosphere 2 and Apollo 11', () => {
    const ids = generationShipHomecomingPresumedAnchors.map((anchor) => anchor.realEventId);
    expect(ids).toContain('technology:international_space_station:1998');
    expect(ids).toContain('history:biosphere_2:1991');
    expect(ids).toContain('history:apollo_11:1969');
  });
});

describe('the single-rendering artifacts are recorded, not normalised away', () => {
  test('the historian name drift is kept', () => {
    const first = generationShipHomecomingCaptionArtifacts.find(
      (entry) => entry.atSeconds === 1934.7,
    );
    const close = generationShipHomecomingCaptionArtifacts.find(
      (entry) => entry.atSeconds === 13231.4,
    );

    expect(first!.enOrig).toContain('Vashtikwell');
    expect(close!.enOrig).toContain('Kwell');
    expect(first!.reading).toBe('Teodora Vashti Quell');
    expect(close!.reading).toBe('Teodora Vashti Quell');
  });

  test('the doubled word and the clinical term are kept', () => {
    const doubled = generationShipHomecomingCaptionArtifacts.find(
      (entry) => entry.atSeconds === 7474.3,
    );
    const term = generationShipHomecomingCaptionArtifacts.find(
      (entry) => entry.atSeconds === 7239.4,
    );

    expect(doubled!.enOrig).toContain('At At');
    expect(term!.reading).toBe('immune dysregulation');
  });

  test('the garbled possessive is kept, not turned into a ship name', () => {
    const artifact = generationShipHomecomingCaptionArtifacts.find(
      (entry) => entry.atSeconds === 7175.3,
    );

    expect(artifact).toBeDefined();
    expect(artifact!.enOrig).toContain('Tidoras');
    expect(artifact!.reading).toContain("Teodora's");
  });

  test('the artifacts are also linked from metadata', () => {
    expect(universe.metadata.captionArtifacts).toBe(generationShipHomecomingCaptionArtifacts);
  });
});

describe('the transcript states its confidence and the byte-identical tracks', () => {
  test('two identical tracks are single-source: 0.8 and a second-attempt verdict', () => {
    const verification = universe.metadata.verification as {
      confidence: number;
      scope: { startSeconds: number; endSeconds: number };
      secondAttempt: { recommended: boolean; attempted: string };
      measured: { captionTracksAcquired: number; captionTracksByteIdentical: boolean; chapterCount: number };
    };

    expect(verification.confidence).toBe(0.8);
    expect(verification.scope).toEqual({ startSeconds: 0, endSeconds: 13592 });
    expect(verification.secondAttempt.recommended).toBe(true);
    expect(verification.secondAttempt.attempted).toContain('identical');
    expect(verification.measured.captionTracksAcquired).toBe(2);
    expect(verification.measured.captionTracksByteIdentical).toBe(true);
    expect(verification.measured.chapterCount).toBe(0);
  });
});

describe('the 42i plane reading covers both sides', () => {
  test('the challenge set is balanced: six ship, six Earth, two shared', () => {
    expect(generationShipHomecomingPlaneChallenges).toHaveLength(14);
    const sides = generationShipHomecomingPlaneChallenges.reduce<Record<string, number>>(
      (acc, challenge) => ({ ...acc, [challenge.side]: (acc[challenge.side] ?? 0) + 1 }),
      {},
    );
    expect(sides.ship).toBe(6);
    expect(sides.earth).toBe(6);
    expect(sides.shared).toBe(2);
  });

  test('every sample is a valid 42i value and its notation agrees', () => {
    for (const challenge of generationShipHomecomingPlaneChallenges) {
      expect(challenge.plane.real).toBeGreaterThanOrEqual(0);
      expect(challenge.plane.real).toBeLessThanOrEqual(1);
      expect(challenge.plane.departure).toBeGreaterThanOrEqual(0);
      expect(challenge.plane.departure).toBeLessThanOrEqual(1);
      expect(['established', 'not_established']).toContain(challenge.plane.zeroStatus);
      expect(challenge.notation).toBe(
        `${challenge.plane.real.toFixed(2)}+${challenge.plane.departure.toFixed(2)}i`,
      );
    }
  });

  test('each challenge sits on a keyframe carrying the same sample', () => {
    const byId = new Map(
      (universe.temporalStructure.keyframes as Array<{
        id: string;
        timestamp: bigint;
        plane?: { real: number; departure: number; zeroStatus: string };
      }>).map((keyframe) => [keyframe.id, keyframe]),
    );
    for (const challenge of generationShipHomecomingPlaneChallenges) {
      const keyframe = byId.get(challenge.keyframeId);
      expect(keyframe).toBeDefined();
      expect(offsetSeconds(keyframe!.timestamp)).toBeCloseTo(challenge.atSeconds, 3);
      expect(keyframe!.plane).toEqual(challenge.plane);
    }
  });

  test('the reading names the notation and links the ledger', () => {
    const reading = universe.metadata.planeReading as {
      notation: string;
      challenges: number;
    };
    expect(reading.notation).toContain('i');
    expect(reading.challenges).toBe(14);
    expect(universe.metadata.planeChallenges).toBe(generationShipHomecomingPlaneChallenges);
  });
});
