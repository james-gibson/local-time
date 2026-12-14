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

    test('the detailed spec is captured, not just referenced', () => {
        const spec = metadata.specification;
        expect(spec.seed.path).toMatch(/seeds\/smoke-alarm-42i-mapping\/README\.md$/);

        // The rules the agent was violating, stated as rules rather than a file path.
        const rules = spec.seed.rules.join(' ');
        expect(rules).toMatch(/lowest rung where distance ≤ MaxDistance/i);
        expect(rules).toMatch(/starts at rung 0/i);
        expect(rules).toMatch(/demoted/i);

        expect(spec.gherkin.files).toEqual([
            'physical.feature',
            'temporal.feature',
            'relational.feature',
            'epistemic.feature',
        ]);
        expect(spec.gherkin.lastRewrittenAt > spec.gherkin.firstWrittenAt).toBe(true);

        // The compaction briefed the fix instead of losing it.
        const briefing = spec.compactionBriefing;
        expect(briefing.at).toBe('2026-04-03T10:06:33Z');
        expect(briefing.minutesBeforeFirstFlip).toBe(19);
        const carried = briefing.carriedSolution.join(' ');
        expect(carried).toMatch(/low-to-high first-fit/);
        expect(carried).toMatch(/TotalDistance > 0/);

        // Verbatim user instructions, typos included, in chronological order.
        const instructions = spec.userInstructions;
        const times = instructions.map((instruction) => instruction.at);
        expect(times).toEqual([...times].sort());
        const verbatim = instructions.map((instruction) => instruction.verbatim).join('\n');
        expect(verbatim).toMatch(/the previous agent was interupted; they identified the solution but ignored it/);
        expect(verbatim).toMatch(/-i hiding in plaing sight/);
        expect(verbatim).toMatch(/split boundary detection and rung dectection/);
        expect(verbatim).toMatch(/a trusted actor taking a non action is still a trusted actor/);
        expect(verbatim).toMatch(/DO NOT LOOP/);
    });

    test('the discarded work is dated, and the same fix is written twice', () => {
        const discarded = metadata.discardedWork;
        expect(discarded.length).toBeGreaterThanOrEqual(8);

        // Ordered, so the reversal reads as a sequence rather than a set.
        const times = discarded.map((event) => event.at);
        expect(times).toEqual([...times].sort());

        // The first discard predates the loop by three days.
        const first = discarded[0];
        expect(first.at).toBe('2026-03-31T08:28:21Z');
        expect(first.action).toMatch(/determineRung.*low-to-high first-fit/i);
        expect(first.discarded).toMatch(/142 seconds/);
        expect(first.discarded).toMatch(/pre-existing state/);

        // The threshold model was removed in both directions, and the tests followed it.
        const actions = discarded.map((event) => event.action).join('\n');
        expect(actions).toMatch(/seven rungs to \[0, 20\]/);
        expect(actions).toMatch(/two-rung model replaced by seven/);
        expect(actions).toMatch(/same two tests rewritten back to the two-rung model/);
        expect(discarded.some((event) => /shipped as v0\.1\.1/.test(event.discarded))).toBe(
            true,
        );

        // The churn is counted, and the counts agree with the loop metadata.
        const churn = metadata.churnPattern;
        expect(churn.thresholdFlips).toBe(metadata.loop.thresholdFlips);
        expect(churn.thresholdFlipTimestamps).toHaveLength(6);
        const flipTimes = churn.thresholdFlipTimestamps;
        expect(flipTimes).toEqual([...flipTimes].sort());
        expect(churn.testRewrites).toBe(3);
        expect(churn.summary).toMatch(/did not lack instructions/);
        expect(churn.summary).toMatch(/No compaction occurs inside the loop window/);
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

    test('the external report is captured, and its instrument is applied locally', () => {
        const reports = metadata.externalReports;
        expect(reports).toHaveLength(1);

        const report = reports[0];
        expect(report.id).toBe('anthropics/claude-code#42796');
        expect(report.url).toBe('https://github.com/anthropics/claude-code/issues/42796');
        expect(report.author).toBe('stellaraccident');
        expect(report.openedAt < report.closedAt).toBe(true);
        expect(report.stateReason).toBe('completed');
        expect(report.claims.length).toBeGreaterThanOrEqual(8);
        expect(report.thesis).toMatch(/thinking/i);
        expect(report.maintainerResponse.points.join(' ')).toMatch(
            /redact-thinking-2026-02-12 hides thinking from the UI only/,
        );

        // Corroboration after the fact, not a cause the session proves.
        expect(report.relationToSession).toMatch(/thirteen hours/);
        expect(report.relationToSession).toMatch(/never mentions/);
        expect(report.relationToSession).toMatch(/not a source/);

        // The report's metrics, recomputed on this transcript, reconcile.
        const check = report.localCheck;
        expect(check.read + check.edit + check.write).toBeLessThan(check.toolCalls);
        expect(check.edit + check.write).toBe(check.mutatingEdits);
        expect(check.readEditRatio).toBeCloseTo(check.read / check.edit, 2);
        expect(check.writeShareOfMutations).toBeCloseTo(
            (check.write / check.mutatingEdits) * 100,
            1,
        );
        expect(check.editsWithoutPriorReadShare).toBeCloseTo(
            (check.editsWithoutPriorRead / check.mutatingEdits) * 100,
            1,
        );

        // The loop window is the same session at a stricter scope.
        expect(check.loopWindow.toolCalls).toBeLessThan(check.toolCalls);
        expect(check.loopWindow.readEditRatio).toBeCloseTo(
            check.loopWindow.read / check.loopWindow.edit,
            2,
        );

        // The correlation replicates; the caveats keep n=1 from becoming a trend.
        expect(check.thinkingSignatureCorrelation).toBeGreaterThan(0.97);
        const caveats = report.caveats.join(' ');
        expect(caveats).toMatch(/cannot validate or refute a population claim/);
        expect(caveats).toMatch(/not comparable to the \$92\.36/);
    });

    test('the formal continuation is recorded, with the conversational-log attribution', () => {
        const continuation = metadata.formalContinuation;
        expect(continuation.lineage).toMatch(/origin, not the proof/);

        // The ledger and the scaffold are named, not folded into a single repo.
        expect(continuation.ledger.name).toBe('james-gibson/42i');
        expect(continuation.ledger.site).toBe('https://james-gibson.github.io/42i/');
        // The count is deliberately not pinned — it grows; the invariant is stable.
        expect(continuation.ledger.status).toMatch(/riemann-invariance-42i remains unproved/);
        expect(continuation.ledger.target.id).toBe('riemann-invariance-42i');
        expect(continuation.ledger.target.status).toBe('unproved');
        expect(continuation.ledger.target.openLemma).toBe('H_bridge');

        expect(continuation.lean.name).toBe('james-gibson/lean-42i');
        expect(continuation.lean.interfaceModule).toBe('FortyTwoI/Basic.lean');
        expect(continuation.lean.analyticModule).toBe('FortyTwoI/Analytic.lean');
        expect(continuation.lean.openSorry).toBe('h_bridge');

        // The experimental lab hardens hypotheses into theorems before the ledger.
        expect(continuation.lab.name).toBe('james-gibson/lean-42i-lab');
        expect(continuation.lab.repo).toBe('https://github.com/james-gibson/lean-42i-lab');
        expect(continuation.lab.hardened.branch).toBe('exp/branch-detection-hard');
        expect(continuation.lab.hardened.commit).toBe('73bb77c2585186417fc2b0eba4e573e10d19e751');
        expect(continuation.lab.hardened.summary).toMatch(/norm iff unimodular/);
        expect(continuation.lab.hardened.summary).toMatch(/distinct from H_bridge/);
        expect(continuation.lab.finding).toMatch(/H_bridge is RH-equivalent/);
        expect(continuation.lab.finding).toMatch(/not a shortcut/);
        expect(continuation.lab.finding).toMatch(/not independently re-verified here/);

        // Attribution is both structured and prose, and each session is dated.
        const sessions = continuation.attribution.sessions;
        expect(sessions.length).toBeGreaterThanOrEqual(6);
        expect(sessions[0].sessionId).toBe('ses_db80a2710ffeFuxE0gnINTlIkR');
        expect(sessions[0].introduced).toMatch(/dedicated pages deploy/);
        expect(sessions.some((s) => s.sessionId === 'ses_db1aff05bffehUZ5HaEZRAgCpf')).toBe(true);
        for (const session of sessions) {
            expect(session.sessionId).toMatch(/^ses_/);
            expect(session.at).toMatch(/^\d{4}-\d{2}-\d{2}$/);
            expect(session.introduced.length).toBeGreaterThan(20);
        }
        expect(continuation.attribution.prose).toMatch(/42i is the point, solving RH was a prototype/);
        expect(continuation.attribution.prose).toMatch(/H_bridge/);
    });
});
