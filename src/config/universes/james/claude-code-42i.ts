import { CommonUniverseIds } from '../../../core/common-universe-ids';
import {
    CopyrightStatus,
    Keyframe,
    KeyframeType,
    RealityRelationType,
    Segment,
    TimePrecision,
    Universe,
    UniverseType,
    UsageRestriction,
} from '../../../core/types';

/**
 * Claude Code session 85984c52 — the 42i CLI and the rung-test loop.
 *
 * This universe is the recoverable record of one Claude Code session that ran
 * from 2026-03-31 03:47:46Z to 2026-04-03 19:57:57Z. It exists because the work
 * it contains was later remembered but not found: "I was working on something
 * like the CLI, and the agent got stuck writing tests, the 42i tests caused it
 * to loop." The session log is the source, and the keyframes below are the
 * moments that answer that memory.
 *
 * The session has two halves that look like separate projects and are not:
 *
 * 1. **The 42i CLI.** It opens with "i would like a skill that can identify
 *    fictional roots and calculate a 42i score". Eleven minutes later
 *    `scripts/lib/42i-calculator.js`, `scripts/42i-cli.js` and the
 *    `/42i-score` skill exist in `pickled-onions`. These are the files the
 *    "something like the CLI" refers to; both are still on disk, dated
 *    2026-03-30.
 *
 * 2. **The 42i rung tests.** The same 42i model became Go tests in
 *    `ocd-smoke-alarm/internal/isotope/fortytwointegration_test.go`. On
 *    2026-04-03 the agent spent roughly forty minutes flipping the rung
 *    thresholds between a two-rung and a seven-rung model, because
 *    `TestRungBoundaryAlert` expects distance 25 to be "demoted" (it crossed
 *    rung 1's ceiling of 20) while the seven-rung model places 25 inside rung 2
 *    (ceiling 60) and calls it "warning". `recalculatePosition()` was moving
 *    `Position.Rung` before `CheckRungBoundary()` read it, so the boundary
 *    being crossed had already been forgotten. The mid-loop two-rung state was
 *    committed as `f20b8b6` and shipped as `v0.1.1` at 10:30:02Z with three
 *    isotope tests still failing; the next user turn ("update the gherkin
 *    documents to support additional rungs") set the loop going again, and the
 *    seven rungs returned at 10:38:39Z.
 *
 * The user's intervention is the hinge: at 2026-04-03 10:57:42Z, after twelve
 * context compactions and 69 `go test` runs on the isotope package, they wrote
 * "ok i give up, i've tried four times now ... do not loop more than twice,
 * you've already looped 300". The fix then took four minutes: split rung
 * detection from boundary detection, keep all seven rungs, let
 * `recalculatePosition()` never touch `Position.Rung`, and have
 * `RecordTestFailure`/`RecordTestPass` assign it. Tests passed at 11:02:38Z
 * and `v0.2.0` was tagged at 11:03:59Z (05:03:59 MDT).
 *
 * The session did not end there. It also contains the `lezz.go` self-updating
 * host CLI (2026-04-01 18:55Z) and the `adhd` dashboard work, which is why a
 * search for "the CLI" can land here twice. The 42i thread is the spine; the
 * others are recorded so the memory is not narrowed to the wrong half.
 *
 * Cultural Significance: 0.25 - A private engineering episode, not a public
 * event. Its significance is personal and methodological: it is a complete,
 * timestamped case of an agent loop, the evidence that broke it, and the
 * three-line model correction that ended it. That makes it useful as a
 * retrieval exemplar for "what was I building, and why did it loop?"
 *
 * Reality Relation: documentary with 0.0 fictionalization. Every keyframe is a
 * timestamp in the session transcript; every count in `metadata` is derived
 * from that transcript rather than restated.
 *
 * Research Sources:
 * - Claude Code session transcript: `~/.claude/projects/-Users-james-src-prototypes-ocd-smoke-alarm/85984c52-b7b3-4215-9974-398d7b6dc29c.jsonl` (25,402,480 bytes; Claude Code 2.1.83/2.1.84).
 * - `ocd-smoke-alarm` git history: commits `f20b8b6` (first-fit thresholds), `2e93258` (split rung/boundary detection), tags `v0.1.0`–`v0.2.9` with local (-0600) timestamps.
 * - `pickled-onions/scripts/42i-cli.js`, `pickled-onions/scripts/lib/42i-calculator.js` and `.opencode/skills/42i-score/` as they exist on disk.
 * - `pickled-onions/seeds/smoke-alarm-42i-mapping/README.md` — the rung thresholds the tests were arguing about.
 * - Recovered transcript exports: `/Users/james/wtf/export/claude-85984c52-full.md` and `claude-85984c52-42i-loop.md`.
 *
 * Hierarchical Context: PERSONAL_PROJECTS and SOFTWARE_ENGINEERING are
 * declared parents. No container for `ocd-smoke-alarm` or `pickled-onions`
 * exists in this corpus yet, so none is named — a dangling parent is worse
 * than an absent one.
 */

export interface SessionLoopDetail {
    /** The failing test that held the loop open. */
    test: string;
    /** What the test asserted, and why the code disagreed. */
    conflict: string;
    /** The two models the thresholds were flipped between. */
    thresholdModels: {
        twoRung: number[];
        sevenRung: number[];
    };
    /** Rewrites of `DefaultRungThresholds` between the two models, 10:25–10:54Z. */
    thresholdFlips: number;
    /** `go test ./internal/isotope/...` invocations across the whole session. */
    isotopeTestRunsTotal: number;
    /** `go test ./internal/isotope/...` invocations in the 45-minute loop window. */
    isotopeTestRunsInLoop: number;
    /** Edits to `fortytwointegration.go` / `_test.go` across the session. */
    editsTotal: number;
    /** Edits to those files in the loop window. */
    editsInLoop: number;
    /** The user's verbatim loop-break message (2026-04-03T10:57:42Z). */
    intervention: string;
    /**
     * The release shipped mid-loop, before the fix: the two-rung model, with
     * three isotope tests still failing. Kept separate from `resolution` so a
     * reader does not mistake v0.1.1 for the answer.
     */
    interimRelease: {
        commit: string;
        tag: string;
        pushedAt: string;
        failingTests: string[];
    };
}

export interface ClaudeCodeSessionMetadata {
    sessionId: string;
    harness: string;
    harnessVersions: string[];
    projectDirectory: string;
    transcriptPath: string;
    transcriptBytes: number;
    /** Compact summaries that replaced the earlier conversation, in order. */
    contextCompactions: number;
    compactionTimestamps: string[];
    models: {
        model: string;
        switches: number;
    }[];
    loop: SessionLoopDetail;
    resolution: {
        commit: string;
        tag: string;
        repository: string;
        testsPassedAt: string;
        committedAtLocal: string;
        taggedAtLocal: string;
    };
    /**
     * The files this session produced that are still on disk. These are the
     * "something like the CLI" the session is remembered by.
     */
    survivingArtifacts: {
        path: string;
        writtenAt: string;
        note: string;
    }[];
    exports: string[];
    /** What a retrieval query about the lost work should be able to match. */
    answersQueries: string[];
    /**
     * 0.25 — a private engineering episode, not a public event. It earns its
     * weight as a complete, timestamped case of an agent loop and its resolution,
     * not as cultural history.
     */
    cultural_significance: number;
}

/** UTC ISO-8601 to the nanosecond bigint every timestamp in this corpus uses. */
const at = (iso: string): bigint => BigInt(new Date(iso).getTime()) * 1_000_000n;

const SESSION_ID = '85984c52-b7b3-4215-9974-398d7b6dc29c';
const UNIVERSE_ID = 'personal:claude_code_42i_session:2026';
const PROJECT_DIRECTORY = '/Users/james/src/prototypes/ocd-smoke-alarm';
const TRANSCRIPT_PATH = `/Users/james/.claude/projects/-Users-james-src-prototypes-ocd-smoke-alarm/${SESSION_ID}.jsonl`;

const SESSION_OPEN = '2026-03-31T03:47:46Z';
const SESSION_CLOSE = '2026-04-03T19:57:57Z';

const metadata: ClaudeCodeSessionMetadata = {
    sessionId: SESSION_ID,
    harness: 'Claude Code',
    harnessVersions: ['2.1.83', '2.1.84'],
    projectDirectory: PROJECT_DIRECTORY,
    transcriptPath: TRANSCRIPT_PATH,
    transcriptBytes: 25_402_480,
    contextCompactions: 12,
    compactionTimestamps: [
        '2026-03-31T05:40:39Z',
        '2026-03-31T06:15:34Z',
        '2026-03-31T06:49:31Z',
        '2026-03-31T22:24:09Z',
        '2026-03-31T22:58:02Z',
        '2026-03-31T23:57:33Z',
        '2026-04-01T00:43:09Z',
        '2026-04-01T18:18:14Z',
        '2026-04-01T18:42:18Z',
        '2026-04-01T19:26:37Z',
        '2026-04-03T08:32:21Z',
        '2026-04-03T10:06:33Z',
    ],
    models: [
        { model: 'claude-haiku-4-5-20251001', switches: 3 },
        { model: 'claude-sonnet-4-6', switches: 4 },
        { model: 'claude-sonnet-4-6[1m]', switches: 1 },
        { model: 'claude-opus-4-6[1m]', switches: 1 },
    ],
    loop: {
        test: 'TestRungBoundaryAlert',
        conflict:
            'At distance 25 the test expects "demoted" because rung 1 ends at 20, but ' +
            'determineRung() had already placed the agent in rung 2 (ceiling 60), so ' +
            'CheckRungBoundary() compared 25 to 60 and returned "warning". ' +
            'recalculatePosition() updated Position.Rung before the boundary was read, ' +
            'so the boundary that was crossed no longer existed to check.',
        thresholdModels: {
            twoRung: [0, 20],
            sevenRung: [0, 20, 60, 100, 140, 180, 220],
        },
        thresholdFlips: 6,
        isotopeTestRunsTotal: 69,
        isotopeTestRunsInLoop: 15,
        editsTotal: 47,
        editsInLoop: 30,
        intervention:
            "ok i give up, i've tried four times now, here are your goals: do not loop " +
            "more than twice, you've already looped 300; you know there is a conflict " +
            'here; there is an imaginary number being identified by the test and it ' +
            'breaks your logic; fix the damn test please, if you add the special ' +
            'handling i believe all 7 rungs work; but if not make it work with 2, make ' +
            'clear gherkin notes, make the tests pass, push a release. DO NOT LOOP',
        interimRelease: {
            commit: 'f20b8b6',
            tag: 'v0.1.1',
            pushedAt: '2026-04-03T10:30:02Z',
            failingTests: [
                'TestRecordTestFailure',
                'TestRungDemotion',
                'TestRecordTestPass',
            ],
        },
    },
    resolution: {
        commit: '2e93258',
        tag: 'v0.2.0',
        repository: 'james-gibson/smoke-alarm',
        testsPassedAt: '2026-04-03T11:02:38Z',
        committedAtLocal: '2026-04-03 05:03:54 -0600',
        taggedAtLocal: '2026-04-03 05:03:59 -0600',
    },
    survivingArtifacts: [
        {
            path: '/Users/james/src/prototypes/pickled-onions/scripts/lib/42i-calculator.js',
            writtenAt: '2026-03-31T03:50:37Z',
            note: 'Zero-dependency 42i calculator: seed metadata parsing, magnitude, direction, root detection, tension analysis.',
        },
        {
            path: '/Users/james/src/prototypes/pickled-onions/scripts/42i-cli.js',
            writtenAt: '2026-03-31T03:51:08Z',
            note: 'The CLI: score / roots / analyze / list / info, with complex, tuple and narrative output.',
        },
        {
            path: '/Users/james/src/prototypes/pickled-onions/.opencode/skills/42i-score/SKILL.md',
            writtenAt: '2026-03-31T03:51:23Z',
            note: 'The /42i-score skill definition.',
        },
        {
            path: '/Users/james/src/prototypes/pickled-onions/.opencode/skills/42i-score/README.md',
            writtenAt: '2026-03-31T03:55:07Z',
            note: 'Implementation guide and worked examples for the calculator.',
        },
    ],
    exports: [
        '/Users/james/wtf/export/claude-85984c52-full.md',
        '/Users/james/wtf/export/claude-85984c52-42i-loop.md',
    ],
    answersQueries: [
        'the CLI I was building when the agent got stuck writing tests',
        'the 42i tests that made the agent loop',
        'Claude Code session in March or April 2026 that ran out of context',
        'what pushed ocd-smoke-alarm v0.2.0',
        'where the 42i score calculator came from',
    ],
    cultural_significance: 0.25,
};

export const claudeCode42iSessionUniverse: Universe = {
    universeId: UNIVERSE_ID,
    // A session transcript is a log of a technical process, not an experience
    // remembered: the record is the tool_use and timestamp fields, and the
    // narrative is derived from them.
    type: UniverseType.TECHNICAL_LOG,
    canonicalName: 'Claude Code session 85984c52 — the 42i CLI and the rung-test loop',
    description:
        'A four-day Claude Code session (2026-03-31 to 2026-04-03) that built the 42i ' +
        'score CLI for pickled-onions in eleven minutes, then spent the 2026-04-03 ' +
        'morning looping on the 42i rung tests in ocd-smoke-alarm. The failing test ' +
        'was TestRungBoundaryAlert: distance 25 was expected to be "demoted" past rung ' +
        "1's ceiling of 20, but recalculatePosition() had already moved the agent into " +
        'rung 2 before CheckRungBoundary() read the rung. The thresholds were flipped ' +
        'between a two-rung and a seven-rung model six times across 30 edits and 15 test ' +
        'runs. The loop broke at 10:57:42Z when the user wrote "you\'ve already looped ' +
        '300"; the fix split rung detection from boundary detection and tagged v0.2.0 ' +
        'four minutes later.',

    identifiers: {
        primary: UNIVERSE_ID,
        aliases: [
            'The 42i CLI session',
            'The 42i rung-test loop',
            'Claude Code 85984c52',
            'ocd-smoke-alarm v0.2.0',
        ],
    },

    realityRelation: {
        type: RealityRelationType.DOCUMENTARY,
        fictionalizationDegree: 0.0,
        realityAnchors: [
            {
                realEventId: UNIVERSE_ID,
                relationshipType: 'documents',
                confidence: 1.0,
                evidence: [
                    `Claude Code session transcript (${TRANSCRIPT_PATH}), 25,402,480 bytes, read at capture.`,
                    'Every keyframe timestamp is a `timestamp` field in that transcript; the counts in `metadata.loop` are derived from its `tool_use` records.',
                    'The resolution is corroborated by the ocd-smoke-alarm git history: commit 2e93258, tag v0.2.0 dated 2026-04-03 05:03:54 -0600.',
                ],
            },
        ],
    },

    attribution: {
        copyright: {
            holders: ['James Gibson'],
            year: 2026,
            status: CopyrightStatus.ACTIVE,
        },
        public_domain: false,
        citations_required: true,
        usage_restrictions: [
            UsageRestriction.INTERNAL_ANALYSIS_ONLY,
            UsageRestriction.NO_COMMERCIAL_USE,
        ],
        sources: [
            `Claude Code transcript: ${TRANSCRIPT_PATH}`,
            'ocd-smoke-alarm git history: f20b8b6, 2e93258, tags v0.1.0-v0.2.9',
            'pickled-onions: scripts/42i-cli.js, scripts/lib/42i-calculator.js, .opencode/skills/42i-score/',
            'pickled-onions/seeds/smoke-alarm-42i-mapping/README.md',
            'Recovered exports: /Users/james/wtf/export/claude-85984c52-full.md, claude-85984c52-42i-loop.md',
        ],
    },

    layers: [
        {
            layerId: 'session_clock',
            type: 'primary',
            epochs: {
                session_window: {
                    epochId: 'session_window',
                    startTime: at(SESSION_OPEN),
                    endTime: at(SESSION_CLOSE),
                    precision: TimePrecision.SECOND,
                    description:
                        'The session as recorded: first user message 2026-03-31T03:47:46Z, last exchange 2026-04-03T19:57:57Z (America/Denver: 2026-03-30 21:47 to 2026-04-03 13:57).',
                },
            },
        },
    ],

    temporalStructure: {
        segments: [
            {
                id: 'cli_build',
                start: at('2026-03-31T03:47:46Z'),
                end: at('2026-03-31T03:58:44Z'),
                type: 'phase',
                status: 'active',
                description:
                    'Eleven minutes: the calculator (03:50:37Z), the CLI (03:51:08Z), the skill (03:51:23Z), and the first round of user feedback on workflow (03:58:44Z).',
            },
            {
                id: 'isotope_foundation',
                start: at('2026-03-31T03:58:44Z'),
                end: at('2026-03-31T05:37:59Z'),
                type: 'phase',
                status: 'active',
                description:
                    'The 42i model turns into Go: fire-marshal simulation, isotope test plans, and the instruction that "these tests should map directly back to the 42i".',
            },
            {
                id: 'context_churn',
                start: at('2026-03-31T05:37:59Z'),
                end: at('2026-04-03T10:20:00Z'),
                type: 'phase',
                status: 'active',
                description:
                    'Three days in the same session: nine of the twelve context compactions, the adhd dashboard, and the lezz.go self-updating CLI. The 42i thread is suspended here, not abandoned.',
            },
            {
                id: 'rung_threshold_loop',
                start: at('2026-04-03T10:20:00Z'),
                end: at('2026-04-03T11:00:00Z'),
                type: 'phase',
                status: 'active',
                description:
                    'The loop proper: TestRungBoundaryAlert versus the rung thresholds, six flips between two and seven rungs, 30 edits and 15 isotope test runs in forty minutes.',
            },
            {
                id: 'resolution',
                start: at('2026-04-03T11:00:00Z'),
                end: at('2026-04-03T11:10:00Z'),
                type: 'phase',
                status: 'active',
                description:
                    'Four minutes of correction: rung detection split from boundary detection, tests pass at 11:02:38Z, v0.2.0 tagged at 11:03:59Z.',
            },
            {
                id: 'packaging_aftermath',
                start: at('2026-04-03T11:10:00Z'),
                end: at(SESSION_CLOSE),
                type: 'phase',
                status: 'active',
                description:
                    'CI, lint and release packaging across lezz.go and ocd-smoke-alarm; the session closes on a golangci-lint failure in lezz.go at 19:57:57Z.',
            },
        ] as Segment[],

        // Significance is measured against this episode's own retrieval question,
        // not public importance: 1.0 is the loop-break, 0.9 the fix and the passing
        // run, 0.6-0.85 the threads that joined the session, and 0.45-0.5 the
        // repeated threshold flips, which are the same mistake counted again.
        keyframes: [
            {
                id: 'session-open',
                timestamp: at(SESSION_OPEN),
                significance: 0.9,
                type: KeyframeType.MILESTONE,
                tags: ['claude-code', '42i', 'cli', 'pickled-onions', 'session-start'],
                certainty: 1.0,
                description:
                    'James opens the session in ocd-smoke-alarm and asks for a skill that can identify fictional roots and calculate a 42i score.',
            },
            {
                id: 'calculator-and-cli-written',
                timestamp: at('2026-03-31T03:51:08Z'),
                significance: 0.85,
                type: KeyframeType.MILESTONE,
                tags: ['42i-cli', 'javascript', '42i-calculator', 'artifact'],
                certainty: 1.0,
                description:
                    'The 42i calculator is written at 03:50:37Z and the CLI at 03:51:08Z — score, roots, analyze, list and info commands over a zero-dependency seed parser. The /42i-score skill follows at 03:51:23Z.',
            },
            {
                id: 'cli-validation',
                timestamp: at('2026-03-31T03:55:41Z'),
                significance: 0.7,
                tags: ['validation', 'fictional-roots', '42i-cli'],
                certainty: 1.0,
                description:
                    'A shell harness exercises the CLI end to end and reports 16 fictional roots, up from the 8 recorded the day before; the README is written at 03:55:07Z.',
            },
            {
                id: 'isotope-test-plans',
                timestamp: at('2026-03-31T05:37:59Z'),
                significance: 0.75,
                tags: ['isotope', 'gherkin', 'test-plan', '42i'],
                certainty: 1.0,
                description:
                    'After "these tests should map directly back to the 42i", James asks for test plans that verify the isotope logic — the request that moves the 42i model from JavaScript into the Go isotope package.',
            },
            {
                id: 'adhd-dashboard-joins',
                timestamp: at('2026-03-31T21:57:23Z'),
                significance: 0.6,
                tags: ['adhd', 'dashboard', 'smoke-alarm'],
                certainty: 1.0,
                description:
                    'The adhd world seed and dashboard are started in the same session: status lights per feature, MCP proxy traffic, and headless mode. It is the second workstream the session is remembered by.',
            },
            {
                id: 'lezz-go-cli-joins',
                timestamp: at('2026-04-01T18:55:23Z'),
                significance: 0.75,
                tags: ['lezz-go', 'cli', 'self-update', 'github'],
                certainty: 1.0,
                description:
                    'lezz.go joins the session as "an unprepared guest" — the self-updating host CLI for adhd, ocd-smoke-alarm and tuner. If "the CLI" is remembered as a Go binary rather than a Node script, this is the half it refers to.',
            },
            {
                id: 'loop-entry',
                timestamp: at('2026-04-03T10:24:05Z'),
                significance: 0.85,
                tags: ['loop', 'isotope', 'rung-boundary', 'regression'],
                certainty: 1.0,
                description:
                    'The 42i rung work re-enters with "the previous agent was interrupted; they identified the solution but ignored it; the thresholds need to change". TestRungBoundaryAlert wants distance 25 demoted past rung 1; the seven-rung model calls it rung 2 warning.',
            },
            {
                id: 'threshold-flip-two-rungs',
                timestamp: at('2026-04-03T10:25:24Z'),
                significance: 0.5,
                tags: ['loop', 'thresholds', 'two-rung'],
                certainty: 1.0,
                description:
                    'First flip: DefaultRungThresholds is cut from seven rungs to [0, 20] so distance 25 falls through to the fallback and reads as "demoted". TestRungBoundaryAlert passes; three other isotope tests break.',
            },
            {
                id: 'threshold-flip-seven-rungs',
                timestamp: at('2026-04-03T10:26:27Z'),
                significance: 0.5,
                tags: ['loop', 'thresholds', 'seven-rung'],
                certainty: 1.0,
                description:
                    'Second flip: the seven rungs are restored to satisfy TestRecordTestFailure and TestRungDemotion; the boundary test breaks again. This is the oscillation the user later names.',
            },
            {
                id: 'threshold-flip-back',
                timestamp: at('2026-04-03T10:27:59Z'),
                significance: 0.45,
                tags: ['loop', 'thresholds', 'two-rung'],
                certainty: 1.0,
                description:
                    'Third flip back to two rungs. Committed as f20b8b6 and shipped as v0.1.1 at 10:30:02Z: TestRungBoundaryAlert passes, TestRecordTestFailure, TestRungDemotion and TestRecordTestPass fail. The agent reports that the three "will need updating or removal based on authoritative Gherkin"; the user answers by asking for the Gherkin to support more rungs.',
            },
            {
                id: 'interim-release-v0-1-1',
                timestamp: at('2026-04-03T10:30:02Z'),
                significance: 0.7,
                type: KeyframeType.RELEASE,
                tags: ['release', 'v0.1.1', 'smoke-alarm', 'loop'],
                certainty: 1.0,
                description:
                    'v0.1.1 is pushed from f20b8b6 — the two-rung model — while three isotope tests are red. This is the loop shipping: the release is real, and it is a checkpoint the later v0.2.0 corrects, not the fix.',
            },
            {
                id: 'gherkin-expansion-request',
                timestamp: at('2026-04-03T10:31:04Z'),
                significance: 0.75,
                tags: ['gherkin', 'rungs', 'user-direction', 'loop'],
                certainty: 1.0,
                description:
                    'The user says "update the gherkin documents to support additional rungs; use this conversation as guidance". This is the other half of the oscillation: the two-rung release was not rejected as wrong, it was asked to grow back into seven rungs, which is why the thresholds move again at 10:38:39Z and 10:54:14Z.',
            },
            {
                id: 'intervention',
                timestamp: at('2026-04-03T10:57:42Z'),
                significance: 1.0,
                tags: ['user-intervention', 'loop-break', '42i', 'imaginary-axis'],
                certainty: 1.0,
                description:
                    '"ok i give up, i\'ve tried four times now ... do not loop more than twice, you\'ve already looped 300 ... there is an imaginary number being identified by the test and it breaks your logic ... fix the damn test please ... DO NOT LOOP". The message names the actual defect — the imaginary axis at distance 0 — and sets the completion criteria: seven rungs if possible, two if not, clear Gherkin, passing tests, a release.',
            },
            {
                id: 'rung-boundary-split',
                timestamp: at('2026-04-03T11:01:28Z'),
                significance: 0.9,
                type: KeyframeType.MILESTONE,
                tags: ['fix', 'rung-detection', 'boundary-detection', 'isotope'],
                certainty: 1.0,
                description:
                    'The fix: recalculatePosition() stops writing Position.Rung; RecordTestFailure, RecordTestPass, RecordConsensusFailure and RecordMCPFailure assign it; CheckRungBoundary() checks the current rung\'s ceiling; BoundaryStatus() and RungForDistance() become pure, table-tested functions. The distance > 0 guard handles the imaginary point at zero.',
            },
            {
                id: 'tests-pass',
                timestamp: at('2026-04-03T11:02:38Z'),
                significance: 0.9,
                type: KeyframeType.MILESTONE,
                tags: ['tests-pass', 'isotope', 'resolution'],
                certainty: 1.0,
                description:
                    'go test ./internal/isotope/... returns ok in 5.654s with all seven rungs active; make fmt lint reports zero issues.',
            },
            {
                id: 'v0-2-0-tagged',
                timestamp: at('2026-04-03T11:03:59Z'),
                significance: 0.85,
                type: KeyframeType.RELEASE,
                tags: ['release', 'v0.2.0', 'smoke-alarm'],
                certainty: 1.0,
                description:
                    'Commit 2e93258, "Split rung detection and boundary detection; fix all 7 rungs", is tagged v0.2.0 and pushed to james-gibson/smoke-alarm at 05:03:59 MDT — four minutes after the intervention.',
            },
            {
                id: 'session-close',
                timestamp: at(SESSION_CLOSE),
                significance: 0.4,
                tags: ['session-end', 'ci', 'lezz-go'],
                certainty: 1.0,
                description:
                    'The last recorded exchange is a golangci-lint run for lezz.go. The session file ends without a closing message; the 12 compact summaries before it are the only narrative of the middle.',
            },
        ] as Keyframe[],

        windows: {
            strategy: 'time_based',
            avgWindowSize: 60_000_000_000n,
            description:
                'One-minute windows. The session is read as a clock: every keyframe is a real transcript timestamp, and the loop is legible only at minute resolution.',
        },
    },

    connections: {
        natural: {
            parentUniverses: [
                CommonUniverseIds.PERSONAL_PROJECTS,
                CommonUniverseIds.SOFTWARE_ENGINEERING,
            ],
        },
        references: [],
    },

    metadata: metadata as unknown as Record<string, unknown>,
} as unknown as Universe;
