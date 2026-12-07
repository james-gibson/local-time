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
  UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_PUBLISHED,
  UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_RUNTIME_SECONDS,
  UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_UNIVERSE_ID,
  unholyGroundChristianNationalistPower50YearsChapters,
  unholyGroundChristianNationalistPower50YearsUniverse,
} from '../../src/config/universes/youtube/unholy-ground-christian-nationalist-power-50-years';

/**
 * Content + registration guard for Lincoln Square, They’ve Been Building Christian
 * Nationalist Power for 50 Years | Unholy Ground (youtube:O2GP_1DJGm8).
 *
 * Source measurement happened against `en-orig` + `en`; in this fetch those two
 * renderings are byte-identical. The verification is therefore honest single-source,
 * not inflated two-track confidence. Keyframes are cue-start claims on the video clock.
 */

const SEC = 1_000_000_000n;

const universe = unholyGroundChristianNationalistPower50YearsUniverse as unknown as Universe & {
  temporalStructure: {
    segments: Array<{ id: string; start: bigint; end: bigint; type: string; description?: string }>;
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
  epochs: Record<string, { epochId?: string; startTime?: bigint; endTime?: bigint; precision?: TimePrecision }>;
}).epochs.runtime;

const offsetSeconds = (timestamp: bigint): number =>
  Number(timestamp - UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_PUBLISHED) / Number(SEC);

describe('Unholy Ground Christian nationalism essay — publication-anchored work', () => {
  test('the id is produced by createSeriesUniverseId and passes series + universe guards', () => {
    expect(UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_UNIVERSE_ID).toBe(
      createSeriesUniverseId(
        'series',
        'unholy_ground_christian_nationalist_power_50_years',
        2026,
      ),
    );
    expect(UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_UNIVERSE_ID).toBe(
      'series:unholy_ground_christian_nationalist_power_50_years:2026',
    );
    expect(isSeriesUniverseId(UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_UNIVERSE_ID)).toBe(true);
    expect(isValidUniverseId(UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_UNIVERSE_ID)).toBe(true);
    expect(universe.universeId).toBe(UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_UNIVERSE_ID);
    expect(universe.identifiers.primary).toBe(UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_UNIVERSE_ID);
  });

  test('it is in allUniverses and retrievable after initialize()', async () => {
    const registry = new UniverseRegistry(new ConfigLoader());
    await registry.initialize();
    expect(registry.getUniverse(UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_UNIVERSE_ID)).toBeDefined();
    expect(
      (allUniverses as unknown as unknown[]).some(
        (entry) =>
          (entry as { universeId?: string })?.universeId ===
          UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_UNIVERSE_ID,
      ),
    ).toBe(true);
  });

  test('one runtime epoch; measured publication; 2,459 s; no invented precision', () => {
    expect(epoch).toBeDefined();
    expect(epoch.epochId).toBe('youtube:unholy_ground_christian_nationalist_power_50_years:runtime');
    expect(epoch.startTime).toBe(UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_PUBLISHED);
    expect(epoch.endTime).toBe(
      UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_PUBLISHED +
        BigInt(UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_RUNTIME_SECONDS) * SEC,
    );
    expect(epoch.precision).toBe(TimePrecision.SECOND);
    expect(UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_RUNTIME_SECONDS).toBe(2459);
    expect(epoch.startTime).toBe(dateToNs('2026-12-07T01:00:07Z'));
  });

  test('thirteen published chapters become gapless phase segments covering [0,2459)', () => {
    const { segments } = universe.temporalStructure;

    expect(segments).toHaveLength(13);
    expect(segments.map((segment) => segment.id)).toEqual(
      unholyGroundChristianNationalistPower50YearsChapters.map((chapter) => chapter.id),
    );
    expect(segments.map((segment) => segment.description)).toEqual(
      unholyGroundChristianNationalistPower50YearsChapters.map((chapter) => chapter.title),
    );
    expect(segments[0].start).toBe(UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_PUBLISHED);
    expect(segments[segments.length - 1].end).toBe(epoch.endTime);
    expect(segments.every((segment) => segment.type === 'phase')).toBe(true);

    for (let i = 1; i < segments.length; i += 1) {
      expect(segments[i].start).toBe(segments[i - 1].end);
      expect(segments[i].start).toBeGreaterThan(segments[i - 1].start);
    }

    expect(unholyGroundChristianNationalistPower50YearsChapters.map((chapter) => chapter.startSeconds)).toEqual([
      0, 20, 139, 258, 699, 1138, 1399, 1604, 1698, 1880, 1977, 2211, 2295,
    ]);
    expect(unholyGroundChristianNationalistPower50YearsChapters.map((chapter) => chapter.endSeconds)).toEqual([
      20, 139, 258, 699, 1138, 1399, 1604, 1698, 1880, 1977, 2211, 2295, 2459,
    ]);
  });

  test('keyframes are unique, described, in-epoch, strictly increasing, certainty + precision set', () => {
    const { keyframes } = universe.temporalStructure;

    // 68 generated frames in current record; don't pin count too loosely.
    expect(keyframes.length).toBeGreaterThanOrEqual(14);

    const ids = keyframes.map((keyframe) => keyframe.id);
    expect(new Set(ids).size).toBe(ids.length);

    for (const keyframe of keyframes) {
      expect(keyframe.timestamp).toBeGreaterThanOrEqual(epoch.startTime!);
      expect(keyframe.timestamp).toBeLessThan(epoch.endTime!);
      expect(keyframe.description?.length ?? 0).toBeGreaterThan(0);
      expect(keyframe.certainty).toBeGreaterThan(0);
      expect(keyframe.certainty).toBeLessThanOrEqual(1);
      expect(keyframe.significance).toBeGreaterThanOrEqual(0);
      expect(keyframe.significance).toBeLessThanOrEqual(1);
      expect(keyframe.precision).toBe(TimePrecision.SECOND);
      expect(keyframe.tags.length).toBeGreaterThan(0);
    }

    const offsets = keyframes.map((keyframe) => offsetSeconds(keyframe.timestamp));
    expect(offsets[0]).toBe(0);
    for (let i = 1; i < offsets.length; i += 1) {
      expect(offsets[i]).toBeGreaterThan(offsets[i - 1]);
    }
    expect(Math.max(...offsets)).toBeLessThan(UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_RUNTIME_SECONDS);
  });

  test('publication keyframe + at least one claim per chapter + thesis + cue-start claims', () => {
    const { segments, keyframes } = universe.temporalStructure;

    expect(keyframes[0].id).toBe('published');
    expect(keyframes[0].timestamp).toBe(UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_PUBLISHED);
    expect(keyframes[0].type).toBe(KeyframeType.RELEASE);
    expect(keyframes[0].certainty).toBe(1);

    for (const segment of segments) {
      const inside = keyframes.filter(
        (keyframe) => keyframe.timestamp >= segment.start && keyframe.timestamp < segment.end,
      );
      expect(inside.length).toBeGreaterThan(0);
    }

    const thesis = keyframes.find((keyframe) => keyframe.id === 'thesis_movement_goal_control');
    expect(thesis).toBeDefined();
    expect(thesis!.tags).toContain('thesis');
    expect(thesis!.type).toBe(KeyframeType.PUBLIC_STATEMENT);
    expect(offsetSeconds(thesis!.timestamp)).toBeCloseTo(1407.0, 3);
    expect(thesis!.description).toContain('control');
    expect(thesis!.description).toContain('domination');
    expect(thesis!.certainty).toBeLessThanOrEqual(0.8);

    const opening = keyframes.find((keyframe) => keyframe.id === 'opening_1970s_kill_fellow_americans');
    expect(opening).toBeDefined();
    expect(offsetSeconds(opening!.timestamp)).toBeCloseTo(1.9, 3);
    expect(opening!.description).toContain('kill fellow Americans');
    expect(opening!.description).toContain('worship Jesus');
  });

  test('the essay’s argument is interpretation, not finding; no invented reality anchors', () => {
    expect(universe.realityRelation.type).toBe('interpretation');
    expect(universe.realityRelation.fictionalizationDegree).toBe(0);
    expect(universe.realityRelation.realityAnchors).toEqual([]);
    expect(universe.connections?.natural?.parentUniverses).toEqual([CommonUniverseIds.US_GOVERNANCE]);
    expect(universe.connections?.references).toEqual([]);
  });
});

describe('metadata honesty', () => {
  test('verification scope + confidence + secondAttempt + limits; measured tracks byte-identical', () => {
    const verification = universe.metadata.verification as {
      performed: string;
      instruments: string[];
      measured: {
        captionTracksAcquired: number;
        captionTracksIndependent: number;
        captionTracksByteIdentical: boolean;
        chapterCount: number;
        lastSpokenCueSeconds: number;
        lastEventCueSeconds: number;
        trackTailSeconds: number;
        coverage: number;
        words: number;
        cues: number;
      };
      scope: { startSeconds: number; endSeconds: number };
      confidence: number;
      secondAttempt: { recommended: boolean; why: string; what: string; attempted: string };
      limits: string[];
    };

    expect(verification.performed).toBe('2026-12-07');
    expect(verification.instruments.length).toBeGreaterThan(0);
    expect(verification.scope).toEqual({ startSeconds: 0, endSeconds: 2459 });
    expect(verification.confidence).toBe(0.8);
    expect(verification.confidence).toBeLessThanOrEqual(0.8);
    expect(verification.secondAttempt.recommended).toBe(true);
    expect(verification.secondAttempt.attempted).toContain('cmp identical');
    expect(verification.secondAttempt.why).toContain('byte-identical');
    expect(verification.secondAttempt.what).toContain('single-source');
    expect(verification.limits.some((limit) => limit.includes('byte-identical'))).toBe(true);
    expect(verification.limits.some((limit) => limit.includes('not independently adjudicated'))).toBe(true);

    expect(verification.measured.captionTracksAcquired).toBe(2);
    expect(verification.measured.captionTracksIndependent).toBe(1);
    expect(verification.measured.captionTracksByteIdentical).toBe(true);
    expect(verification.measured.chapterCount).toBe(13);
    expect(verification.measured.lastSpokenCueSeconds).toBe(2387.68);
    expect(verification.measured.lastEventCueSeconds).toBe(2398.637);
    expect(verification.measured.trackTailSeconds).toBe(2400.657);
    expect(verification.measured.coverage).toBe(0.976);
    expect(verification.measured.words).toBe(6123);
    expect(verification.measured.cues).toBe(924);
  });

  test('caption artifacts preserve rendering disagreements; no blanket artifact from identical tracks', () => {
    const artifacts = universe.metadata.captionArtifacts as Array<{
      atSeconds: number;
      enOrig: string;
      en?: string | null;
      note: string;
    }>;

    expect(artifacts.length).toBeGreaterThan(0);
    expect(artifacts.every((artifact) => artifact.atSeconds >= 0 && artifact.atSeconds < 2459)).toBe(true);
    expect(artifacts.some((artifact) => artifact.enOrig === 'Sam Asterhout')).toBe(true);
    expect(artifacts.some((artifact) => artifact.enOrig === 'Sam Auster')).toBe(true);
    expect(artifacts.some((artifact) => artifact.enOrig === 'RJ Rush Doneyi')).toBe(true);
    expect(artifacts.some((artifact) => artifact.enOrig === 'Fwell and Paul Hayri')).toBe(true);
    expect(artifacts.some((artifact) => artifact.note.includes('not silently corrected'))).toBe(true);
    expect(artifacts.some((artifact) => artifact.note.includes('byte-identical'))).toBe(false); // no invented artifact
  });

  test('interpretations are the work’s argument at measured cue offsets, not findings', () => {
    const interpretations = universe.metadata.interpretations as Array<{
      id: string;
      claim: string;
      statedAtSeconds: number;
      standing: string;
    }>;

    expect(interpretations.length).toBeGreaterThanOrEqual(5);
    expect(interpretations.every((entry) => entry.statedAtSeconds >= 0 && entry.statedAtSeconds < 2459)).toBe(true);
    expect(interpretations.every((entry) => /interpretation|not independently|Speaker|Essay|work’s/i.test(entry.standing))).toBe(true);
    expect(interpretations.some((entry) => entry.claim.includes('control'))).toBe(true);
  });

  test('no uncertainty is hidden; rendered proper nouns + source conflicts kept', () => {
    const notes = universe.metadata.uncertaintyNotes as string[];
    expect(notes.length).toBeGreaterThan(0);
    expect(notes.some((note) => note.includes('RJ Rush Doneyi'))).toBe(true);
    expect(notes.some((note) => note.includes('Klinganstein'))).toBe(true);
    expect(notes.some((note) => note.includes('no auto-correct'))).toBe(true);
    expect(notes.some((note) => note.includes('`[music]`'))).toBe(true);
  });

  test('no archived media; no renderPolicy invention; source attribution restrictions present', () => {
    const verification = universe.metadata.verification as { archive?: unknown };
    expect(verification.archive).toBeUndefined();
    expect(universe.attribution.public_domain).toBe(false);
    expect(universe.attribution.citations_required).toBe(true);
    expect((universe.attribution.sources ?? []).some((source) => source.includes('byte-identical'))).toBe(true);
    expect((universe.attribution.sources ?? []).some((source) => source.includes('youtube:O2GP_1DJGm8') || source.includes('YouTube O2GP_1DJGm8'))).toBe(true);
    expect(universe.attribution.usage_restrictions?.some((rule) => rule.includes('Do not reproduce'))).toBe(true);
    expect(universe.attribution.usage_restrictions?.some((rule) => rule.includes('interpretations'))).toBe(true);
  });
});

describe('presumed anchors are visible addresses, not hydrated claims', () => {
  test('metadata.presumed carries well-formed unregistered ids, hydration=presumed, contributesCharge=false', async () => {
    const presumed = universe.metadata.presumed as Array<{
      universeId: string;
      hydration: string;
      referredBy: string;
      contributesCharge: boolean;
    }>;
    expect(presumed.length).toBeGreaterThan(0);

    const registry = new UniverseRegistry(new ConfigLoader());
    await registry.initialize();

    for (const anchor of presumed) {
      expect(anchor.hydration).toBe('presumed');
      expect(anchor.referredBy).toBe(UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_UNIVERSE_ID);
      expect(anchor.contributesCharge).toBe(false);
      expect(isValidUniverseId(anchor.universeId)).toBe(true);
      expect(registry.getUniverse(anchor.universeId)).toBeUndefined();
    }
  });

  test('uncertain references were omitted, not given invented ids', () => {
    const presumed = universe.metadata.presumed as Array<{ universeId: string }>;
    const ids = presumed.map((anchor) => anchor.universeId);
    expect(ids).toContain('biography:doug_wilson:1953-present');
    expect(ids).toContain('history:heritage_foundation:1973');
    expect(ids).toContain('history:moral_majority:1979');
    expect(ids).toContain('history:american_ascent:2026');
    expect(ids).not.toContain('biography:sam_osterhout');
    expect(ids).not.toContain('channel:lincoln_square');
  });
});

function dateToNs(iso: string): bigint {
  return BigInt(Date.parse(iso)) * 1_000_000n;
}
