import { Universe, UniverseType } from '../../../core/types';
import { isValidUniverseId } from '../../../core/universe-ids';
import { ConfigLoader } from '../../config-loader';
import { UniverseRegistry } from '../../universe-registry';
import { alpogeRiemannProofUniverse, alpogeRiemannProofUniverses } from './alpoge-riemann';

const parentUniverses = (u: Universe): string[] =>
  ((u as any).connections?.natural?.parentUniverses ?? []) as string[];

const keyframeIds = (u: Universe): string[] =>
  ((u.temporalStructure as any).keyframes ?? []).map((k: any) => k.id as string);

const segmentIds = (u: Universe): string[] =>
  ((u.temporalStructure as any).segments ?? []).map((s: any) => s.id as string);

const zeroLayer = (u: Universe): any =>
  ((u.layers as any[]).find((l) => l.layerId === 'zero_reference')?.epochs ?? {}) as any;

describe('Alpöge Riemann proof universe (history:alpoge_riemann_proof:2026)', () => {
  test('exposes a single timeline universe with the canonical id', () => {
    expect(alpogeRiemannProofUniverses).toHaveLength(1);
    expect(alpogeRiemannProofUniverse.universeId).toBe('history:alpoge_riemann_proof:2026');
  });

  test('uses a valid historical universe id', () => {
    expect(isValidUniverseId(alpogeRiemannProofUniverse.universeId as string)).toBe(true);
  });

  test('marks the event as a documentary HISTORICAL_EVENT universe', () => {
    expect(alpogeRiemannProofUniverse.type).toBe(UniverseType.HISTORICAL_EVENT);
    expect(alpogeRiemannProofUniverse.realityRelation.type).toBe('documentary');
    expect(alpogeRiemannProofUniverse.realityRelation.fictionalizationDegree).toBe(0.0);
  });

  test('declares a zero-point at the public release', () => {
    const epochs = zeroLayer(alpogeRiemannProofUniverse);
    const zero = epochs.zero_reference;
    expect(zero.epochId).toBe('zero_reference');
    expect(zero.zeroPoint).toBe(BigInt(Date.UTC(2026, 10, 20)) * 1_000_000n);
    expect(zero.beforePrefix).toBe('T-');
    expect(zero.afterPrefix).toBe('T+');
    expect(zero.relativeFormat).toBe('days');
  });

  test('records the eleven keyframes in order', () => {
    expect(keyframeIds(alpogeRiemannProofUniverse)).toEqual([
      'jacobian-counterexample',
      'sumner-experiment',
      'mathocalypse',
      'proof-finished',
      'anthropic-ipo',
      'public-release',
      'lean-fro-verification',
      'sernau-shortened-versions',
      'sutherland-short-confirmation',
      'human-expositions',
      'cmi-two-year-rule',
    ]);
  });

  test('records the five phases of the episode', () => {
    expect(segmentIds(alpogeRiemannProofUniverse)).toEqual([
      'buildup',
      'development',
      'release',
      'consolidation',
      'aftermath',
    ]);
  });

  test('names the context universes the event sits inside', () => {
    const parents = parentUniverses(alpogeRiemannProofUniverse);
    for (const id of ['history:world:*', 'history:software_engineering:*']) {
      expect(parents).toContain(id);
    }
  });

  test('carries attribution: CC BY-SA source, citations required', () => {
    const attribution = alpogeRiemannProofUniverse.attribution as any;
    expect(attribution.copyright.holders).toContain('Wikipedia contributors');
    expect(attribution.citations_required).toBe(true);
    expect(attribution.sources.length).toBeGreaterThanOrEqual(3);
  });

  test('registers the universe without throwing', () => {
    const registry = new UniverseRegistry(new ConfigLoader());
    const id = alpogeRiemannProofUniverse.universeId as string;
    expect(() => registry.registerUniverse(id, alpogeRiemannProofUniverse)).not.toThrow();
    expect(registry.getUniverse(id)).toBeDefined();
  });
});
