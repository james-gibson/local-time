import { CommonUniverseIds } from '../../../core/common-universe-ids';
import { KeyframeType, Universe, UniverseType } from '../../../core/types';
import { isValidUniverseId } from '../../../core/universe-ids';
import { ConfigLoader } from '../../config-loader';
import { UniverseRegistry } from '../../universe-registry';
import { allUniverses } from '../index';
import {
    claudeCode42iSessionUniverse,
    type ClaudeCodeSessionMetadata,
} from './claude-code-42i';

/**
 * Registration and shape invariants for the recovered Claude Code session.
 *
 * The universe records a real episode that was later hard to find, so the failure to
 * guard against is the one this corpus keeps repeating: a module that is written,
 * compiled, validated and then never registered (james-gibson/local-time#27, #67), so
 * the memory is not retrievable from any query. The second is the cast hiding a shape
 * error (#200) — a `connections` array or a keyframe `type` that is not a member.
 */

const UNIVERSE_ID = 'personal:claude_code_42i_session:2026';

const metadata = (claudeCode42iSessionUniverse as unknown as { metadata: ClaudeCodeSessionMetadata })
    .metadata;

const keyframes = ((claudeCode42iSessionUniverse.temporalStructure as any).keyframes ?? []) as any[];
const segments = ((claudeCode42iSessionUniverse.temporalStructure as any).segments ?? []) as any[];
const epoch = ((claudeCode42iSessionUniverse.layers as any[])[0].epochs ?? {}).session_window;

const parentUniverses = (u: Universe): string[] =>
    ((u as any).connections?.natural?.parentUniverses ?? []) as string[];

describe('Claude Code session 85984c52 (personal:claude_code_42i_session:2026)', () => {
    test('uses a valid personal universe id, and identifiers.primary is that id', () => {
        expect(claudeCode42iSessionUniverse.universeId).toBe(UNIVERSE_ID);
        expect(isValidUniverseId(UNIVERSE_ID)).toBe(true);
        expect(claudeCode42iSessionUniverse.identifiers.primary).toBe(UNIVERSE_ID);
    });

    test('is registered exactly once, and retrievable from a fresh registry', async () => {
        const ids = (allUniverses as unknown as { universeId?: unknown }[]).map((u) =>
            String(u?.universeId),
        );
        expect(ids.filter((id) => id === UNIVERSE_ID)).toHaveLength(1);

        // Being in `allUniverses` is not sufficient: `loadBuiltInUniverses` skips an
        // invalid id with a warning, so the universe can be in the array and still be
        // absent from the registry. `initialize()` is the path the application takes.
        const registry = new UniverseRegistry(new ConfigLoader());
        const warnings: unknown[][] = [];
        const warn = jest
            .spyOn(console, 'warn')
            .mockImplementation((...args: unknown[]) => warnings.push(args));
        try {
            await registry.initialize();
        } finally {
            warn.mockRestore();
        }

        expect(registry.getUniverse(UNIVERSE_ID)).toBeDefined();
        // The registry warns before it skips; a warning naming this id is the skip.
        expect(warnings.filter((args) => String(args[0]).includes(UNIVERSE_ID))).toEqual([]);
    });

    test('declares connections in object form, and every parent resolves', () => {
        const connections = (claudeCode42iSessionUniverse as any).connections;
        expect(Array.isArray(connections)).toBe(false);
        expect(connections.natural.parentUniverses).toEqual(
            expect.arrayContaining([
                CommonUniverseIds.PERSONAL_PROJECTS,
                CommonUniverseIds.SOFTWARE_ENGINEERING,
            ]),
        );
        expect(connections.references).toEqual([]);

        for (const parent of parentUniverses(claudeCode42iSessionUniverse)) {
            expect(CommonUniverseIds.resolveDeclaredName(parent)).toBeDefined();
        }
    });

    test('is a TECHNICAL_LOG and records the session as documentary', () => {
        expect(Object.values(UniverseType)).toContain(claudeCode42iSessionUniverse.type);
        expect(claudeCode42iSessionUniverse.type).toBe(UniverseType.TECHNICAL_LOG);
        expect(claudeCode42iSessionUniverse.realityRelation.type).toBe('documentary');
        expect(claudeCode42iSessionUniverse.realityRelation.fictionalizationDegree).toBe(0);
        const anchors = claudeCode42iSessionUniverse.realityRelation.realityAnchors;
        expect(anchors).toHaveLength(1);
        // RealityAnchor shape, not TemporalAnchor: realEventId / relationshipType.
        expect(anchors[0].realEventId).toBe(UNIVERSE_ID);
        expect(anchors[0].relationshipType).toBe('documents');
        expect(anchors[0].confidence).toBe(1);
        expect(anchors[0].evidence?.join(' ')).toMatch(/85984c52/);
    });

    test('every keyframe has a description, and any type is a KeyframeType member', () => {
        const members = new Set<string>(Object.values(KeyframeType));
        for (const kf of keyframes) {
            expect(typeof kf.description).toBe('string');
            expect((kf.description as string).length).toBeGreaterThan(20);
            if (kf.type !== undefined) {
                expect(members.has(kf.type)).toBe(true);
            }
        }
    });

    test('segments tile the epoch without gaps and stay inside it', () => {
        expect(epoch.epochId).toBe('session_window');
        expect(segments.length).toBeGreaterThan(1);
        expect(segments[0].start).toBe(epoch.startTime);
        expect(segments[segments.length - 1].end).toBe(epoch.endTime);

        for (let i = 1; i < segments.length; i += 1) {
            expect(segments[i].start).toBe(segments[i - 1].end);
        }
        for (const segment of segments) {
            expect(segment.start).toBeGreaterThanOrEqual(epoch.startTime);
            expect(segment.end).toBeLessThanOrEqual(epoch.endTime);
            expect(segment.start).toBeLessThan(segment.end);
        }
    });

    test('every keyframe falls inside a segment', () => {
        for (const kf of keyframes) {
            const host = segments.find(
                (segment) => kf.timestamp >= segment.start && kf.timestamp <= segment.end,
            );
            expect([kf.id, Boolean(host)]).toEqual([kf.id, true]);
        }
    });

    test('the loop counts are derived, and the resolution names the release', () => {
        expect(metadata.sessionId).toBe('85984c52-b7b3-4215-9974-398d7b6dc29c');
        expect(metadata.loop.test).toBe('TestRungBoundaryAlert');
        expect(metadata.loop.thresholdModels.twoRung).toEqual([0, 20]);
        expect(metadata.loop.thresholdModels.sevenRung).toEqual([0, 20, 60, 100, 140, 180, 220]);
        expect(metadata.loop.thresholdFlips).toBe(6);
        expect(metadata.loop.isotopeTestRunsTotal).toBeGreaterThan(
            metadata.loop.isotopeTestRunsInLoop,
        );
        expect(metadata.loop.editsTotal).toBeGreaterThan(metadata.loop.editsInLoop);
        expect(metadata.contextCompactions).toBe(12);
        expect(metadata.loop.intervention).toMatch(/already looped 300/);
        // The mid-loop release is recorded as a checkpoint, not as the answer.
        expect(metadata.loop.interimRelease.tag).toBe('v0.1.1');
        expect(metadata.loop.interimRelease.commit).toBe('f20b8b6');
        expect(metadata.loop.interimRelease.failingTests).toHaveLength(3);

        expect(metadata.resolution.tag).toBe('v0.2.0');
        expect(metadata.resolution.commit).toBe('2e93258');
        expect(metadata.resolution.taggedAtLocal).toContain('-0600');
    });

    test('the surviving CLI artifacts are the ones the memory refers to', () => {
        const paths = metadata.survivingArtifacts.map((artifact) => artifact.path);
        expect(paths).toContain('/Users/james/src/prototypes/pickled-onions/scripts/42i-cli.js');
        expect(paths).toContain(
            '/Users/james/src/prototypes/pickled-onions/scripts/lib/42i-calculator.js',
        );
        expect(metadata.answersQueries.length).toBeGreaterThanOrEqual(3);
        // A private episode: real, but not new cultural weight.
        expect(metadata.cultural_significance).toBeGreaterThan(0);
        expect(metadata.cultural_significance).toBeLessThan(0.9);
    });

    test('the cost is projected from measured tokens, and the parts reconcile', () => {
        const cost = metadata.apiCost;
        expect(cost.responses).toBe(2313);
        expect(cost.tokens.output).toBe(1_417_185);
        expect(cost.tokens.cacheRead).toBe(240_786_342);
        expect(cost.estimatedUsd).toBeCloseTo(92.36, 2);

        // The rate table travels with the number, or the number is unreproducible.
        expect(cost.pricingBasis.rates).toHaveLength(3);
        expect(cost.pricingBasis.rates.map((r) => r.model)).toEqual(
            expect.arrayContaining([
                'claude-haiku-4-5-20251001',
                'claude-sonnet-4-6',
                'claude-opus-4-6',
            ]),
        );
        expect(cost.pricingBasis.caveats.join(' ')).toMatch(/not a billed amount/i);

        // Each breakdown must reconstruct the total, within rounding.
        const source = cost.bySource.main + cost.bySource.subagents + cost.bySource.compaction;
        expect(source).toBeCloseTo(cost.estimatedUsd, 3);
        const model = cost.byModel.reduce((sum, row) => sum + row.estimatedUsd, 0);
        expect(model).toBeCloseTo(cost.estimatedUsd, 3);
        const phase = cost.byPhase.reduce((sum, row) => sum + row.estimatedUsd, 0);
        expect(phase).toBeCloseTo(cost.estimatedUsd, 3);

        // Token totals are the sum of the model rows, not a separate restatement.
        for (const field of ['input', 'output', 'cacheRead', 'cacheWrite5m'] as const) {
            const summed = cost.byModel.reduce((sum, row) => sum + row[field], 0);
            expect([field, summed]).toEqual([field, cost.tokens[field]]);
        }

        // The three churn days cost more than the loop they are remembered for.
        const churn = cost.byPhase.find((p) => p.segmentId === 'context_churn');
        const loop = cost.byPhase.find((p) => p.segmentId === 'rung_threshold_loop');
        const fix = cost.byPhase.find((p) => p.segmentId === 'resolution');
        expect(churn?.estimatedUsd ?? 0).toBeGreaterThan(loop?.estimatedUsd ?? 0);
        expect(loop?.estimatedUsd ?? 0).toBeGreaterThan(fix?.estimatedUsd ?? 0);
    });

    test('the projects after the session are dated, and only two claim descent', () => {
        const projects = metadata.projectsSpawnedAfter;
        const verified = projects.filter((project) => project.lineageVerified);
        expect(verified.map((project) => project.name)).toEqual(['isotope', 'lab-safety']);

        for (const project of verified) {
            // Both were born the day after the session closed.
            expect(project.bornAt.startsWith('2026-04-04')).toBe(true);
            expect(project.firstCommitAt).not.toBeNull();
            expect(project.firstCommit).not.toBeNull();
            expect(project.evidence.length).toBeGreaterThanOrEqual(2);
        }

        const isotope = verified.find((project) => project.name === 'isotope');
        expect(isotope?.relation).toMatch(/internal\/isotope/);
        expect(isotope?.evidence.join(' ')).toMatch(/42i capability lattice/);

        // Unverified directories are recorded with a birth time and no lineage claim.
        for (const project of projects.filter((p) => !p.lineageVerified)) {
            expect(project.firstCommitAt).toBeNull();
            expect(project.relation).toMatch(/not (claimed|a descendant)|not as a descendant/i);
        }
    });
});
