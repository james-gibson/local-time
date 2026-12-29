import { createHash } from 'node:crypto';
import { dateToNanoseconds } from '../../../utils/temporal-conversion';
import {
  KeyframeType,
  TimePrecision,
  Universe,
  UniverseType,
  UsageRestriction,
} from '../../../core/types';
import { UniverseBuilder } from '../../../core/universe-builder';
import { isValidUniverseId } from '../../../core/universe-ids';

/**
 * The 42i disclosure incident, in its correct temporal order and at the full
 * resolution the logs support.
 *
 * This is the origin record of the parts of 42i that act as a security
 * framework, and it is detailed on purpose: the detail is the explanation of
 * why. The mathematics is hard, and hard mathematics is where a session loops —
 * this one churned into hundreds of edits and millions of cache-read tokens —
 * and the record of that loop is what later went out of order, posted to a
 * public repository the lab does not own, without the approval the rules now
 * require. The approval gate, the `unshippable-offense` skill, and the dd
 * public/private split are the seals over that failure, and this universe
 * records the failure, the remedy, and the evidence that explains why, together.
 *
 * Because the logs are all present, the record keeps the identifiers rather
 * than redacting them: the session ids and message indexes in
 * `~/.local/share/opencode/opencode.db`, the transcript filenames, the issue
 * numbers, and the exact files the rule change was sealed into. The one class
 * that is redacted is a credential — an API key from the cost export — and
 * that redaction is deterministic, not ad-hoc: a credential is never committed
 * in plaintext, and if one must be referenced it is referenced by
 * `redactSecret` (the SHA-256 digest, truncated to 16 hex characters and
 * prefixed `sha256:`). That is one-way for anyone who does not hold the value
 * and reproducible for anyone who does, so the redaction can be re-derived and
 * audited rather than guessed at. A key is evidence of nothing, so none is
 * reproduced here; the cost export is cited as a source instead.
 *
 * The record is one node in an interconnected system, and its identifiers are
 * the edges of it. This machine's opencode.db holds the 42i development
 * sessions the ids above resolve into; the skillz claims registry and its
 * witness tests attest to the work (a claim needs a witness); and the 42i
 * ledger records its versions. That is why the identifiers are kept rather
 * than redacted: a scrubbed id would sever this record from the development
 * history it documents, not protect it.
 *
 * The timeline, in order:
 *
 *  1. 2026-04-03 — the request-layer loop (session `85984c52`).
 *  2. 2026-12-05/06 — recovery of that data and its local-time registration.
 *  3. 2026-12-29 — the out-of-order post.
 *  4. 2026-12-29 — the scrub: close and delete.
 *  5. 2026-12-29 — the approval-gate rule change.
 *  6. This record.
 *
 * This is a record of real events, not fiction: `documentary` at degree 0.0.
 * It is private working material (`internal_analysis_only`) and claims no
 * target status.
 */

/** The universe id. */
export const DISCLOSURE_UNIVERSE_ID = 'personal:42i_disclosure:2026';

/**
 * Deterministic redaction for credentials.
 *
 * A credential — an API key, a token — is never committed, neither in plaintext
 * nor by an ad-hoc deletion that cannot be verified. When a credential must be
 * referenced from a record, it is referenced through this scheme: the SHA-256
 * digest of the value, truncated to 16 hex characters and prefixed `sha256:`.
 * The raw value is held out-of-band and never enters source, so the output is
 * one-way for anyone who does not already hold it and reproducible for anyone
 * who does. The scheme is the rule; applying it by hand to different inputs is
 * what the word "deterministic" rules out.
 */
export function redactSecret(value: string): string {
  return `sha256:${createHash('sha256').update(value).digest('hex').slice(0, 16)}`;
}

/** The earliest event (the loop) and the terminal event (this record). */
const LOOP_DAY = '2026-04-03T00:00:00Z';
const INCIDENT_END = '2026-12-29T23:59:59Z';

/** ISO-8601 -> nanoseconds since the Unix epoch, via the shared conversion helper. */
const ns = (iso: string): bigint => dateToNanoseconds(new Date(iso));

const START = ns(LOOP_DAY);
const END = ns(INCIDENT_END);

/**
 * The evidence, at full resolution. Every fact in the keyframes traces to one
 * of these: a transcript, the cost export, the opencode.db session/message
 * index, the sealed rule files, or the handoff that ordered this record.
 */
const SOURCES: readonly string[] = [
  // The April session whose data later went out of order.
  'Claude Code session 85984c52 (2026-04-03): the request-layer loop. Proven 2,313 responses and 240,786,342 cache-read tokens. Transcripts claude-85984c52-42i-loop.md and claude-85984c52-full.md.',
  // The instrument applied to that transcript.
  'The read/edit instrument applied to the 85984c52 transcript (anthropics/claude-code#42796, captured 2026-12-05): Read:Edit 0.53 (233 reads / 442 edits), write share of mutations 28.2% (174 of 615), edits without a prior read 26.5% (163 of 615), and the 10:20–11:10Z loop window at Read:Edit 0.36.',
  // The cost. The export carries an api_key column; those values are credentials,
  // redacted per redactSecret (never plaintext, never reproduced here).
  'Claude API cost export 2026-03-08..2026-04-05 (claude_api_cost_2026_03_08_to_2026_04_05.csv); the $92.36 projection recorded for the session.',
  // The session where the draft was built.
  'opencode.db session ses_d418b01c4ffeHWg7FO31ykdNch ("Fixing rh-witness-action timeouts and missing delta directory"): seq 3529 (prep for an april addition), 3580 (provenance join + the $92.36 projection and the "42i before the ledger" material), 3648 (the final draft + the message markdown that became the issue), 3675 (the verification review), 3685 (attached artifacts: cost CSV, two transcripts, issue 42796).',
  // The session where the incident happened.
  'opencode.db session ses_d3fab005fffe7iaAMYK9TQBZxP ("Claude Code request-layer loop and issue-post revisions"): seq 5 (the handoff message, wrongly treated as approval), 367 ("that content is FOR 42i!"), 388 ("unshippable offense fail dd").',
  // The precedent for filing correctly.
  'opencode.db session ses_db1198f5effeobbcJAVgDXUo6U (seq 1471–1489): the precedent where 42i issue #1 (the unshippable-offense build finding) was filed correctly.',
  // The sealed rule change.
  'The sealed approval-gate rule change: the OpenCode global agent instructions (AGENTS.md), skillz/AGENTS.md, skills/dd/SKILL.md, skills/dd/references/public-private.md, skills/unshippable-offense/SKILL.md.',
  // The 42i system this incident is one node of.
  'The 42i ledger (https://github.com/james-gibson/42i): the external record of 42i work — versions 0.36.0, 0.40.0, 0.41.0, 0.42.0, target riemann-invariance-42i.',
  'The skillz claims registry and its witness tests (claims/): each claim carries the witness kinds (api, pr, release) that may settle it — a claim needs a witness.',
  // The handoff.
  'The 42i disclosure handoff (kb vault, 42i-disclosure-handoff.md): the note that ordered this record and enumerated the session-and-message index above.',
];

/** One keyframe of the incident. */
interface IncidentKeyframe {
  id: string;
  /** ISO-8601 date, day-precise. */
  day: string;
  significance: number;
  certainty: number;
  tags: readonly string[];
  type: KeyframeType;
  description: string;
  /** When the day is a span (the recovery ran over two days), bound it. */
  dateRange?: { earliest: string; latest: string };
}

const KEYFRAMES: readonly IncidentKeyframe[] = [
  {
    id: 'session_loop',
    day: '2026-04-03T00:00:00Z',
    significance: 0.9,
    certainty: 0.9,
    tags: ['session', 'loop', 'claude_code'],
    type: KeyframeType.MILESTONE,
    description:
      'The request-layer loop of session 85984c52: 2,313 responses and 240,786,342 cache-read tokens in one session, Read:Edit 0.53 — the data that was later posted out of order.',
  },
  {
    id: 'recovery_registration',
    day: '2026-12-05T00:00:00Z',
    significance: 0.6,
    certainty: 0.7,
    tags: ['recovery', 'registration', 'local_time'],
    type: KeyframeType.MILESTONE,
    description:
      'Recovery of the session data and its registration in local-time (PR #292), in the correct temporal order.',
    dateRange: { earliest: '2026-12-05T00:00:00Z', latest: '2026-12-06T23:59:59Z' },
  },
  {
    id: 'out_of_order_post',
    day: '2026-12-29T00:00:00Z',
    significance: 1.0,
    certainty: 1.0,
    tags: ['offense', 'public_post', 'approval'],
    type: KeyframeType.PUBLICATION,
    description:
      'The offense: the session record was posted to anthropics/claude-code#121245, a public repository the lab does not own, without the approval the rules require.',
  },
  {
    id: 'scrub_close',
    day: '2026-12-29T00:00:00Z',
    significance: 0.8,
    certainty: 1.0,
    tags: ['scrub', 'close', 'delete'],
    type: KeyframeType.MILESTONE,
    description:
      'The scrub: anthropics/claude-code#121245 closed as not-planned with the body "Posted in error; closing." (full deletion needs a repo admin, so the original title survives in the rename event), and james-gibson/42i#3 deleted.',
  },
  {
    id: 'approval_gate_rule',
    day: '2026-12-29T00:00:00Z',
    significance: 0.7,
    certainty: 1.0,
    tags: ['rule', 'approval_gate', 'sealed'],
    type: KeyframeType.AMENDMENT,
    description:
      'The approval-gate rule change, sealed across the OpenCode global agent instructions, skillz/AGENTS.md, skills/dd/SKILL.md, skills/dd/references/public-private.md, and skills/unshippable-offense/SKILL.md: a public unowned repository needs explicit operator approval, and a handoff is not approval.',
  },
  {
    id: 'this_record',
    day: '2026-12-29T00:00:00Z',
    significance: 0.5,
    certainty: 1.0,
    tags: ['record', 'state_of_the_universe'],
    type: KeyframeType.MILESTONE,
    description:
      'This record: the incident registered in local-time as state of the universe, in its correct temporal order, with the session-and-message evidence index in its sources.',
  },
];

/** Build the disclosure-incident universe. */
const buildDisclosureUniverse = (): Universe => {
  if (!isValidUniverseId(DISCLOSURE_UNIVERSE_ID)) {
    throw new Error(`Invalid 42i disclosure universe ID: ${DISCLOSURE_UNIVERSE_ID}`);
  }

  const builder = new UniverseBuilder(
    DISCLOSURE_UNIVERSE_ID,
    UniverseType.PERSONAL_EXPERIENCE,
  )
    .withCanonicalName('42i disclosure incident')
    .withAliases(['42i disclosure', '42i out-of-order post', '42i approval gate'])
    .withDescription(
      'The 42i disclosure incident: the request-layer loop whose data was later posted out of order, the post, its scrub, and the approval gate that now gates it — the origin record of the parts of 42i that act as a security framework. A self-managed record in local-time, not a post anywhere external.',
    )
    .withRealityRelation('documentary', 0.0, [])
    .withSources([...SOURCES])
    .withReleased('2026-12-29T00:00:00Z')
    .withCulturalSignificance(
      0.2,
      'A private incident record: it matters to the lab record and to no public audience, so the rating stays low.',
    )
    .withTags(['personal', '42i', 'disclosure', 'incident', 'approval_gate'])
    .withUsageRestrictions([UsageRestriction.INTERNAL_ANALYSIS_ONLY])
    .addEpoch('primary_layer', '42i_disclosure:2026', {
      epochId: '42i_disclosure:2026',
      startTime: START,
      endTime: END,
      precision: TimePrecision.DAY,
      description:
        'The incident window, from the request-layer loop to this record, day-precise.',
    })
    .addSegment(
      'disclosure_timeline',
      START,
      END,
      'phase',
      'The whole incident: the loop, the recovery, the out-of-order post, the scrub, the rule change, and this record.',
      'active',
    )
    .withWindowing('phase_based');

  for (const keyframe of KEYFRAMES) {
    builder.addDateKeyframe(
      keyframe.day,
      keyframe.id,
      keyframe.significance,
      [...keyframe.tags],
      {
        type: keyframe.type,
        certainty: keyframe.certainty,
        precision: TimePrecision.DAY,
        ...(keyframe.dateRange
          ? {
              dateRange: {
                earliest: ns(keyframe.dateRange.earliest),
                latest: ns(keyframe.dateRange.latest),
              },
            }
          : {}),
        description: keyframe.description,
      },
    );
  }

  return builder.build();
};

/** The disclosure-incident universe. */
export const disclosureUniverse: Universe = buildDisclosureUniverse();

/** Everything this module registers: one universe. */
export const disclosureUniverses: Universe[] = [disclosureUniverse];
