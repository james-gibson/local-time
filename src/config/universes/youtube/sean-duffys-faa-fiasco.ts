import { KeyframeType, TimePrecision, Universe, UniverseType } from '../../../core/types';
import { CommonUniverseIds } from '../../../core/common-universe-ids';
import { createSeriesUniverseId } from '../../../core/universe-ids';
import { dateToNanoseconds } from '../../../utils/temporal-conversion';

/**
 * Sean Duffy's FAA Fiasco | The Intercept Briefing — The Intercept (2026).
 *
 * A 38:20 news briefing, not a video essay: Jessica Washington and Noah Hurowitz open with
 * a report from the "What's Next" conference in Denver, then interview the aviation
 * journalist Jeff Wise about the nationwide FAA ground stop a week earlier. The work's
 * argument is not technical. The stop is treated as a symptom: a highly complex system,
 * whose stakes are hundreds of thousands of lives, is maintained by people who do not
 * understand it, will not say what happened, and will not take responsibility. The second
 * half turns that frame on the future — an AI route-planning system (SMART) introduced
 * without a demonstrated safeguard, a long-running push toward robot-friendly and
 * eventually pilotless skies, and Duffy's $30bn-then-$50bn funding ask as noise rather
 * than a programme. Wise's alternative is the aircraft-investigation method: document,
 * do not conclude early, name root causes, then fix them — "you need rigor", not money.
 *
 * THE WORK IS THE UNIT. Every keyframe is addressed on the video's own clock, at
 * publication + offset, and every description is what the work says at that point. The
 * argument is recorded as the work's interpretation (`metadata.interpretations`), not
 * asserted here as a finding about the FAA, AI, or the 2026 ground stop.
 *
 * TIME BASE. `info.json` `timestamp` is 1795172425 = 2026-11-20T11:00:25Z. `duration` is
 * 2,300 s. One runtime epoch runs from publication to publication + 2,300 s at
 * `TimePrecision.SECOND`. The caption track's last spoken cue is at 2,295.4 s ("Jessica
 * Washington.") and its final text event is a `[music]` cue starting at 2,296.456 s and
 * ending at 2,298.476 s; the file ends at 2,300 s. Offsets are cue starts from the
 * `en-orig` track, which resolves a line to about a third of a second.
 *
 * NO PUBLISHED CHAPTERS. `info.json` carries `chapters: null`. The eleven segments below
 * are EDITORIAL phases derived from the transcript's speaker turns and topic changes —
 * they are not the channel's segmentation, and the header of `metadata.chapters` says so.
 * The boundaries are not claims: only the keyframes are tied to cue starts.
 *
 * ID: `series:sean_duffys_faa_fiasco:2026`, produced by `createSeriesUniverseId`. `series:`
 * is the namespace the other YouTube works use because `UniverseType` has no video-essay
 * member; the test also guards it with `isSeriesUniverseId`, not merely `isValidUniverseId`.
 *
 * PRESUMED ANCHORS. The people and works the briefing names but the corpus has not
 * declared — Sean Duffy, Pete Buttigieg, The Real World, Malaysia Airlines Flight 370,
 * Hakeem Jeffries and Markwayne Mullin — are kept visible with `hydration: 'presumed'`,
 * and `metadata.presumed` is the ledger of the same ids. Jeff Wise and his podcast
 * `Finding MH370` are referenced in prose but carry no anchor: the direct English
 * Wikipedia titles tried (`Jeff_Wise`, `Finding_MH370`) returned 404 at measurement
 * time, so no naming year could be defended. The test pins that every presumed id is
 * still unregistered.
 *
 * CONTAINMENT. The briefing is a member of the U.S. governance container: its subject is
 * the accountability of an executive department and the people who run it.
 *
 * Sources: the video's public metadata and both caption tracks as queued under
 * `kb-lab/video-queue/youtube_AjaQwCcruyE/`, read 2026-11-29 — see
 * `metadata.verification` for instruments, scope and limits. No audio, video or full
 * transcript is stored here.
 */

export const SEAN_DUFFYS_FAA_FIASCO_UNIVERSE_ID = createSeriesUniverseId(
  'series',
  'sean_duffys_faa_fiasco',
  2026,
);

/** Publication instant: 2026-11-20T11:00:25Z (epoch 1795172425). */
export const SEAN_DUFFYS_FAA_FIASCO_PUBLISHED = dateToNanoseconds(
  new Date('2026-11-20T11:00:25Z'),
);

/** YouTube `duration` from info.json. 2,300 s = 38:20. */
export const SEAN_DUFFYS_FAA_FIASCO_RUNTIME_SECONDS = 2300;

/** A runtime offset on the video's own clock: publication instant + mm:ss. */
const at = (seconds: number): bigint =>
  SEAN_DUFFYS_FAA_FIASCO_PUBLISHED + BigInt(Math.round(seconds * 1000)) * 1_000_000n;

/**
 * The eleven editorial phases, gapless and covering the runtime.
 *
 * The channel published NO chapters (`info.json chapters: null`). These are derived from
 * the transcript: a boundary sits at a speaker turn or a change of subject, and the title
 * says what the interval is doing. They are not published metadata, and the test does not
 * pretend otherwise; it checks only that they tile the runtime.
 */
export const seanDuffysFaaFiascoChapters = [
  {
    id: 'conference_and_stranding',
    title: 'Opening: a conference with a "what next" problem',
    startSeconds: 0,
    endSeconds: 470.1,
  },
  {
    id: 'the_ground_stop_stated',
    title: 'The ground stop, stated',
    startSeconds: 470.1,
    endSeconds: 559.697,
  },
  {
    id: 'not_unprecedented',
    title: 'Not unprecedented',
    startSeconds: 559.697,
    endSeconds: 793.299,
  },
  {
    id: 'a_season_of_outages',
    title: 'A season of outages',
    startSeconds: 793.299,
    endSeconds: 934.201,
  },
  {
    id: 'the_blame_game',
    title: 'The blame game',
    startSeconds: 934.201,
    endSeconds: 1237.705,
  },
  {
    id: 'smart_and_the_ai_turn',
    title: 'SMART and the AI turn',
    startSeconds: 1237.705,
    endSeconds: 1432.106,
  },
  {
    id: 'what_a_controller_does',
    title: 'What a controller does',
    startSeconds: 1432.106,
    endSeconds: 1566.307,
  },
  {
    id: 'robot_friendly_skies',
    title: 'Robot-friendly skies',
    startSeconds: 1566.307,
    endSeconds: 1766.71,
  },
  {
    id: 'money_and_rigor',
    title: 'Money and rigour',
    startSeconds: 1766.71,
    endSeconds: 2079.813,
  },
  {
    id: 'deeply_unserious',
    title: 'Deeply unserious',
    startSeconds: 2079.813,
    endSeconds: 2238.516,
  },
  {
    id: 'outro_and_credits',
    title: 'Outro and credits',
    startSeconds: 2238.516,
    endSeconds: SEAN_DUFFYS_FAA_FIASCO_RUNTIME_SECONDS,
  },
] as const;

/**
 * The people and works the briefing names, none declared in this corpus.
 *
 * Every year is a naming anchor verified against the English Wikipedia REST summary on
 * 2026-11-29, not a claim made by the briefing: a birth year for a `biography:` id, a
 * first-release year for a `series:` id, the event year for a `history:` id. Hydrating one
 * means authoring its universe, not editing this file.
 */
export const seanDuffysFaaFiascoPresumedAnchors = [
  {
    realEventId: 'biography:sean_duffy:1971-present',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'The subject of the briefing: the transportation secretary whose tenure and funding ask the interview examines',
      'Named as a "former Real World star"; the work also calls him the former reality-TV personality turned secretary',
    ],
  },
  {
    realEventId: 'biography:pete_buttigieg:1982-present',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'The predecessor used as the comparison for Duffy\'s approach to consumer protection and business friendliness',
      'Named in the blame exchange and again when Wise is asked to grade the tenure',
    ],
  },
  {
    realEventId: 'series:the_real_world:1992',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'The work introduces Duffy as a "former Real World star" and returns to the reality-TV frame when it discusses the road-trip series',
    ],
  },
  {
    realEventId: 'history:malaysia_airlines_flight_370:2014',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'The event Wise\'s podcast Finding MH370 is described as investigating: the 2014 disappearance of the Malaysia Airlines 777',
    ],
  },
  {
    realEventId: 'biography:hakeem_jeffries:1970-present',
    relationshipType: 'documents' as const,
    confidence: 0.85,
    hydration: 'presumed' as const,
    evidence: [
      'Named as the speaker during whose remarks protesters stood up at the conference; one of the two tracks spells the name "Hakim"',
    ],
  },
  {
    realEventId: 'biography:markwayne_mullin:1977-present',
    relationshipType: 'documents' as const,
    confidence: 0.85,
    hydration: 'presumed' as const,
    evidence: [
      'Named at the close as the homeland security secretary who flew to a football game while the air traffic system recovered',
    ],
  },
];

/**
 * Where the two tracks disagree, or agree on a demonstrably wrong rendering.
 *
 * `en-orig` is the original-language auto track and is the record's quotation source.
 * `en` is a second English track that paraphrases rather than re-rendering the same words,
 * so it is useful for localising names and useless for confirming wording. Both renderings
 * are kept; `reading` is what this record uses and why.
 */
export const seanDuffysFaaFiascoCaptionArtifacts = [
  {
    atSeconds: 136.592,
    enOrig: 'themselves as the Maverick middle.',
    en: 'they are trying to present themselves as an "independent center."',
    reading: 'the "Maverick middle"',
    note:
      'A semantic disagreement, not a spelling one. The en-orig track records the organizers\' ' +
      'own phrase, quoted through Liz Smith; the en track replaces it with a paraphrase. The ' +
      'record uses the quoted phrase because the segment is about the label the group chose.',
  },
  {
    atSeconds: 533.297,
    enOrig: 'quote instability with air traffic communications and radar feeds, which',
    en: 'problem was caused by, quote, "air traffic control and radar instability," which',
    reading: 'instability with air traffic communications and radar feeds',
    note:
      'The FAA\'s initial explanation, quoted. The two tracks give different noun phrases for ' +
      'the same quotation; the en-orig wording is used because the work presents it as a quote ' +
      'and the en track reorders it. Neither track is a checked transcript of the FAA statement.',
  },
  {
    atSeconds: 567.497,
    enOrig: 'ground stop. It was more limited. It was',
    en: 'was already a suspension of flights in 2009. She was more',
    reading: 'It was more limited',
    note:
      'The en track renders "it" as "she" — a grammatical ASR error, not a person. The 2009 ' +
      'ground stop is the subject. Kept because it is exactly the kind of one-token error that ' +
      'a second track is supposed to localise.',
  },
  {
    atSeconds: 337.894,
    enOrig: 'chat. You were also among the Politico',
    en: 'were also among those from Politico who were stranded',
    reading: 'politicos (the people), not Politico (the publication)',
    note:
      'Both tracks read the common noun "politicos" as the outlet Politico. The sentence is ' +
      'about the DC press corps, senators and political operatives stranded together; the ' +
      'record uses the common noun and keeps both wrong renderings rather than silently fixing one.',
  },
  {
    atSeconds: 646.298,
    enOrig: 'think, which is why Kash Patel has sent',
    en: 'people think, so Kesh Patel sent us his',
    reading: 'Kash Patel',
    note:
      'A proper noun. The en-orig track has the name; the en track renders "Kesh". The record ' +
      'uses Kash Patel, the FBI director named by the work.',
  },
  {
    atSeconds: 220.892,
    enOrig: 'uh during the speech by Hakim Jeffries.',
    en: 'conference attendees during Hakeem',
    reading: 'Hakeem Jeffries',
    note:
      'Spelling of a proper noun. "Hakim" is phonetic; the en track and the presumed anchor use ' +
      'the representative\'s spelling, Hakeem Jeffries.',
  },
  {
    atSeconds: 266.294,
    enOrig: 'staffer, Adam Jentleson, um which has',
    en: 'John Fetterman staffer, Adam',
    reading: 'Adam Jentleson',
    note:
      'A proper noun the two tracks split on: "Jentleson" in en-orig, "Gentleson" at 270.385 in ' +
      'the en track. The record uses Jentleson, the name of the Searchlight Institute figure ' +
      'the work describes.',
  },
  {
    atSeconds: 1071.302,
    enOrig: 'allocated that Russ Vote just',
    en: 'that Russ Vote simply crossed out and did not',
    reading: 'Russ Vought',
    note:
      'Both tracks render the surname phonetically as "Vote". The office is the OMB director\'s, ' +
      'and the record uses Vought. This is the clearest case of two tracks failing the same way, ' +
      'which is why the artifact keeps both rather than treating agreement as confirmation.',
  },
  {
    atSeconds: 2208.616,
    enOrig: 'We have Mark Wayne Mullen who flies off',
    en: 'Mark Wayne Mullin flies on a government',
    reading: 'Markwayne Mullin',
    note:
      'The homeland security secretary\'s name is a single given name ("Markwayne") and the ' +
      'surname is Mullin. Both tracks split and misspell it differently; the record uses the ' +
      'name the presumed anchor carries.',
  },
];

export const seanDuffysFaaFiascoUniverse = {
  universeId: SEAN_DUFFYS_FAA_FIASCO_UNIVERSE_ID,
  type: UniverseType.SERIES,

  identifiers: {
    primary: SEAN_DUFFYS_FAA_FIASCO_UNIVERSE_ID,
    aliases: [
      'Sean Duffy\'s FAA Fiasco',
      'The Intercept Briefing: Sean Duffy\'s FAA Fiasco',
      'youtube:AjaQwCcruyE',
    ],
  },

  realityRelation: {
    type: 'interpretation',
    fictionalizationDegree: 0.0,
    realityAnchors: seanDuffysFaaFiascoPresumedAnchors,
  },

  attribution: {
    public_domain: false,
    copyright: {
      holders: ['The Intercept (YouTube channel)'],
      year: 2026,
      status: 'active',
    },
    sources: [
      'YouTube AjaQwCcruyE — public metadata from the kb-lab video queue, read 2026-11-29 (info.json: title, channel, timestamp, duration, view and like counts)',
      'Auto-caption track en-orig (json3): 2,220 events, 1,110 carrying text, 7,001 words; last spoken cue 2,295.4 s, track tail 2,298.476 s',
      'Auto-caption track en (json3): 2,010 events, 1,004 carrying text, 6,277 words; a paraphrased rendering, not a word-level re-render; track tail 2,299.372 s',
      'Video description: the ground stop, the $12.5bn allocation and the $50bn ask, the SMART denial',
      'Wikipedia REST summaries, read 2026-11-29, for the naming years in the presumed anchors',
    ],
    citations_required: true,
    usage_restrictions: [
      'Do not reproduce the audio or video. This module stores metadata, offsets and short quotations.',
      'Quotations are caption renderings, not a checked transcript; the en track paraphrases and is not a wording authority.',
      'The briefing\'s argument and its characterisations of named people are recorded as the work\'s interpretation, not as findings.',
      'The video\'s own claims about the 2026 ground stop were not independently verified by this pass.',
    ],
  },

  layers: [
    {
      layerId: 'primary_layer',
      type: 'primary',
      epochs: {
        runtime: {
          epochId: 'youtube:sean_duffys_faa_fiasco:runtime',
          startTime: SEAN_DUFFYS_FAA_FIASCO_PUBLISHED,
          endTime: at(SEAN_DUFFYS_FAA_FIASCO_RUNTIME_SECONDS),
          precision: TimePrecision.SECOND,
          description:
            'The 2,300 s runtime, from the measured upload instant. Offsets are en-orig cue ' +
            'starts; the last spoken line is 2,295.4 s, the track tail is 2,298.476 s, and the ' +
            'file ends at 2,300 s. The channel published no chapter list.',
        },
      },
    },
  ],

  epochs: {},

  temporalStructure: {
    segments: seanDuffysFaaFiascoChapters.map((chapter) => ({
      id: chapter.id,
      start: at(chapter.startSeconds),
      end: at(chapter.endSeconds),
      type: 'phase' as const,
      status: 'active' as const,
      description: chapter.title,
    })),

    keyframes: [
      {
        id: 'published',
        timestamp: at(0),
        significance: 1.0,
        certainty: 1.0,
        precision: TimePrecision.SECOND,
        tags: ['publication', 'verified_metadata', 'zero_reference'],
        type: KeyframeType.RELEASE,
        description:
          'Upload instant measured from the video\'s own metadata: 2026-11-20T11:00:25Z. ' +
          'Runtime 2,300 s, two caption tracks, no published chapters.',
      },
      {
        id: 'maverick_middle',
        timestamp: at(136.592),
        significance: 0.6,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['conference', 'framing', 'quotation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Reports the organizers\' own label, quoted through Liz Smith: Majority Dems do not ' +
          'call themselves centrists or an establishment group but the "Maverick middle", ' +
          'calling for flexibility and different strategies in different places.',
      },
      {
        id: 'stranded_in_denver',
        timestamp: at(340.594),
        significance: 0.7,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['conference', 'ground_stop', 'anecdote'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Hurowitz describes being stranded in Denver by the ground stop: a terminal mixing ' +
          'ordinary travellers with senators, representatives and the DC press corps — Liz ' +
          'Smith with a Shake Shack bag, Mayor Jacob Frey, Senator Raphael Warnock.',
      },
      {
        id: 'twelve_thousand_flights',
        timestamp: at(526.497),
        significance: 0.85,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['ground_stop', 'measurement', 'numbers'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'States the scale of the disruption: more than 12,000 flights cancelled and thousands ' +
          'more delayed, about a week after the FAA issued a nationwide ground stop.',
      },
      {
        id: 'faa_initial_explanation',
        timestamp: at(533.297),
        significance: 0.8,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['faa', 'quotation', 'explanation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Quotes the FAA\'s first account — "instability with air traffic communications and ' +
          'radar feeds", traced to a facility in El Dorado, Arkansas — then notes that on ' +
          'Tuesday Duffy said the root cause had not been determined.',
      },
      {
        id: 'not_unprecedented',
        timestamp: at(559.697),
        significance: 0.9,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['history', 'faa', 'precedent'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Wise\'s first correction: the stop was not unprecedented. A 2009 ground stop was ' +
          'caused by the same company doing the same copper-to-fibre replacement, and a router ' +
          'going haywire — "they\'ve been replacing copper wire with fiber optic forever."',
      },
      {
        id: 'fbi_seizes_router',
        timestamp: at(616.398),
        significance: 0.8,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['fbi', 'equipment', 'investigation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Reports that the FBI took possession of the router and other equipment, and that the ' +
          'Department of Transportation called the FBI in over concern about a malicious actor ' +
          'or a hacking attack.',
      },
      {
        id: 'kash_patel',
        timestamp: at(646.298),
        significance: 0.7,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['fbi', 'politics', 'characterisation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Wise marks the political frame: Kash Patel — "right-wing podcaster" — is "seizing ' +
          'equipment" under the authority of an investigative agency. The characterisation is ' +
          'the work\'s, recorded at its own standing.',
      },
      {
        id: 'nothing_is_normal',
        timestamp: at(660.898),
        significance: 1.0,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['thesis', 'accountability', 'governance'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The thesis, stated: "nothing is normal." The government is "being run by people who ' +
          'don\'t know how anything works, are deeply incurious about how everything works" — a ' +
          'drumbeat of malfunctions and rule-breaking in a system whose stakes are hundreds of ' +
          'thousands of lives.',
      },
      {
        id: 'ai_trust_deficit',
        timestamp: at(847.199),
        significance: 0.8,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['ai', 'public_trust', 'threat'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Names the first of two threats: the public has used AI, knows it can produce ' +
          'impressive images, music and technical answers, and knows it is unreliable — "they ' +
          'make stuff up, they hallucinate".',
      },
      {
        id: 'no_responsibility',
        timestamp: at(918.001),
        significance: 0.85,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['accountability', 'trump', 'quotation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The second threat: the public counts on the government to protect it, while the ' +
          'president says he takes no responsibility for the ground stop — "I don\'t take any ' +
          'responsibility. They did a great job."',
      },
      {
        id: 'buttigieg_blames_back',
        timestamp: at(965.301),
        significance: 0.8,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['blame', 'buttigieg', 'politics'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Reports the blame exchange: Trump blamed former secretary Pete Buttigieg, who ' +
          'responded on X that the previous administration reversed a decade of decline in ' +
          'controller staffing and asked why the breakdown happened under Duffy.',
      },
      {
        id: 'who_is_responsible',
        timestamp: at(1003.202),
        significance: 0.85,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['accountability', 'method'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Wise\'s answer to "who is to blame": find out who held the presidency, Congress and ' +
          'the Supreme Court over the past two years — "whoever holds political power in this ' +
          'country has to bear responsibility for the things that are done".',
      },
      {
        id: 'unspent_allocation',
        timestamp: at(1071.302),
        significance: 0.85,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['funding', 'faa', 'vought'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'On whether the FAA is underfunded: Wise says money was allocated that Russ Vought ' +
          '"crossed out and did not spend", and that the administration fired people at the FAA ' +
          'while not cutting controllers.',
      },
      {
        id: 'staffing_is_structural',
        timestamp: at(1086.902),
        significance: 0.75,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['staffing', 'faa', 'context'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Separates the staffing problem from the failure: the controller shortage is a ' +
          'long-running bipartisan, structural difficulty — strict screening, a demanding job — ' +
          'not the cause of the communications outage.',
      },
      {
        id: 'smart_defined',
        timestamp: at(1279.105),
        significance: 0.9,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['smart', 'ai', 'atc'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Introduces SMART from Duffy\'s own promotional clip — "strategic management of ' +
          'airspace, routes, and trajectories" — an AI system using predictive traffic and ' +
          'weather data to plan routes.',
      },
      {
        id: 'human_in_the_loop',
        timestamp: at(1400.106),
        significance: 0.85,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['smart', 'safeguard', 'ai'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Reports the safeguard the rollout stressed: SMART does not talk to flight crew; a ' +
          'human reviews and signs off. Wise says that is only partial protection.',
      },
      {
        id: 'hallucination_risk',
        timestamp: at(1413.206),
        significance: 0.85,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['ai', 'hallucination', 'risk'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The failure mode Wise names: these systems "have a tendency to hallucinate"; a human ' +
          'in the loop cannot tell whether the information was hallucinated, so the safeguard is ' +
          'only partial.',
      },
      {
        id: 'atc_job',
        timestamp: at(1484.707),
        significance: 0.8,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['atc', 'complexity', 'staffing'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Describes the controller\'s actual job — traffic, assigned routes, weather, ' +
          'unexpected events such as the presidential helicopter\'s takeoff — a dynamic, ' +
          'high-stakes environment that is typically understaffed.',
      },
      {
        id: 'nextgen',
        timestamp: at(1578.507),
        significance: 0.8,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['nextgen', 'history', 'objection'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Pushes back on "antiquated": Wise got his pilot\'s licence in 2002 as the NextGen ' +
          'overhaul began; billions were spent, and the equipment now called obsolete is 15–16 ' +
          'years old.',
      },
      {
        id: 'drones_and_evtols',
        timestamp: at(1668.409),
        significance: 0.8,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['drones', 'evtol', 'regulation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Describes the regulatory build-out for drone delivery and eVTOL air taxis, which ' +
          'must eventually be pilotless to be economically feasible.',
      },
      {
        id: 'robot_delivery_scale',
        timestamp: at(1707.909),
        significance: 0.75,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['drones', 'amazon', 'walmart'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The scale of the ambition: Amazon and Walmart want tens of thousands of drone ' +
          'stations, robot-loaded and automated, so that "the skies of the United States" are ' +
          'constantly buzzing overhead.',
      },
      {
        id: 'duffy_business_friendly',
        timestamp: at(1742.91),
        significance: 0.7,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['duffy', 'buttigieg', 'comparison'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Frames Duffy against Buttigieg: described as more business-friendly than a predecessor ' +
          'the Wall Street Journal says took a consumer-focused approach that carriers viewed as ' +
          'adversarial.',
      },
      {
        id: 'thirty_to_fifty',
        timestamp: at(1860.112),
        significance: 0.85,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['funding', 'duffy', 'numbers'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Wise on Duffy\'s funding ask: that morning he asked for $30bn, then after the ground ' +
          'stop asked for $50bn — and "there\'s no program attached" to the extra $20bn.',
      },
      {
        id: 'investigation_metaphor',
        timestamp: at(1921.412),
        significance: 0.9,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['method', 'aviation_safety', 'rigor'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The alternative to money: the aircraft-investigation method — document everything, ' +
          'draw no conclusion until it is done, name root causes and mitigations — the boring ' +
          'rigour that made flying safe.',
      },
      {
        id: 'money_is_not_the_answer',
        timestamp: at(1998.813),
        significance: 0.9,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['rigor', 'funding', 'thesis'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The claim the segment builds to: what is not needed is "money by itself. You need ' +
          'rigor." Tearing up regulations and then asking for money does not buy back the trust ' +
          'the system earned.',
      },
      {
        id: 'fighter_jet_beach',
        timestamp: at(2022.813),
        significance: 0.75,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['unseriousness', 'example', 'regulation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Illustrates the unseriousness with the administration\'s low fighter-jet pass over a ' +
          'beach — viral footage, an accident waiting to happen, laughed off as killjoys.',
      },
      {
        id: 'buttigieg_ranked',
        timestamp: at(2097.714),
        significance: 0.8,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['buttigieg', 'duffy', 'unseriousness'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Asked to grade the tenure, Wise says "tragic" and calls the secretary "a reality ' +
          'star" leading a serious project off the rails. The transcript attaches the question ' +
          'to Buttigieg; the record preserves the mismatch rather than repairing it.',
      },
      {
        id: 'road_trip',
        timestamp: at(2157.514),
        significance: 0.7,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['road_trip', 'duffy', 'unseriousness'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Notes the seven-month "Great American Road Trip" YouTube series, funded in part by ' +
          'companies the department regulates, as evidence the secretary was elsewhere. The ' +
          'speaker attributes it to Buttigieg; the earlier framing is Duffy\'s.',
      },
      {
        id: 'mullin_football',
        timestamp: at(2208.616),
        significance: 0.8,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['mullin', 'closing', 'unseriousness'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Closes the indictment with Markwayne Mullin flying on a government jet to a football ' +
          'game while the air traffic system recovered — "to call it unserious is really not ' +
          'even strong enough."',
      },
      {
        id: 'outro',
        timestamp: at(2238.516),
        significance: 0.5,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['closing', 'credits', 'non_speech'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Ends the episode: contact details, credits and the subscription appeal. The last ' +
          'spoken line is the host\'s sign-off at 2,295.4 s; the final cue is a [music] event, ' +
          'not speech.',
      },
    ],

    windows: { strategy: 'time_based' },
  },

  metadata: {
    canonicalName: 'Sean Duffy\'s FAA Fiasco | The Intercept Briefing',
    description:
      'A 38:20 Intercept Briefing in which Jessica Washington and Noah Hurowitz report from the ' +
      '"What\'s Next" conference and interview the aviation journalist Jeff Wise about the ' +
      'nationwide FAA ground stop. The work\'s argument is that the outage is a symptom of a ' +
      'complex system run by incurious people who will not take responsibility; it then examines ' +
      'the AI route-planning system SMART, the push toward robot-friendly skies, and Duffy\'s ' +
      'funding ask, and argues that rigour rather than money is what the system needs.',
    creators: ['The Intercept'],
    released: new Date('2026-11-20T11:00:25Z'),
    cultural_significance: 0.3,
    significance:
      'A news briefing rather than a stand-alone essay; recorded for its account of the ' +
      'ground stop and for the structure of its argument about accountability and AI in public ' +
      'infrastructure, not for influence.',
    tags: ['youtube', 'news-briefing', 'aviation', 'faa', 'ai', 'us-government'],
    platform: 'YouTube',
    externalId: 'AjaQwCcruyE',
    externalIds: { youtubeVideoId: 'AjaQwCcruyE' },
    durationSeconds: SEAN_DUFFYS_FAA_FIASCO_RUNTIME_SECONDS,
    contentType: 'news briefing / interview',
    metricsAsOf: '2026-11-29',

    /** From the outro, as the caption tracks render them. Spellings are not authoritative. */
    credits: {
      host: 'Jessica Washington',
      coHost: 'Noah Hurowitz',
      guest: 'Jeff Wise (aviation journalist)',
      producer: 'Laura Flynn',
      editorInChief: 'Ben Misig (caption rendering; spelling unverified)',
      themeMusic: 'Slipstream',
    },

    /**
     * The channel published NO chapters. These are editorial phases derived from the
     * transcript (speaker turns and topic changes), exported so the segments and this copy
     * cannot drift. `chaptersPublished` is the fact; the list is the record's reading.
     */
    chaptersPublished: false,
    chaptersNote:
      'info.json carries chapters: null. The eleven phases are editorial, not the channel\'s ' +
      'segmentation; only keyframe offsets are cue-anchored.',
    chapters: seanDuffysFaaFiascoChapters.map((chapter) => ({
      id: chapter.id,
      title: chapter.title,
      startSeconds: chapter.startSeconds,
      endSeconds: chapter.endSeconds,
    })),

    /**
     * The argument, at its own standing. These are readings, not findings: the work cites
     * no study and offers the ground stop as its own evidence.
     */
    interpretations: [
      {
        id: 'I-1',
        claim:
          'The ground stop is not primarily a technical mystery but a symptom: a high-stakes ' +
          'system maintained by people who do not understand it and will not take ' +
          'responsibility, and that absence of accountability is the real crisis.',
        statedAtSeconds: 660.898,
        standing:
          'The work\'s thesis, stated by the guest and accepted by the host. Recorded as the ' +
          'briefing\'s argument; the support is the sequence of outages and statements the ' +
          'interview cites, not an independent audit.',
      },
      {
        id: 'I-2',
        claim:
          'What the aviation system needs is rigour, patience and boring procedure, not a larger ' +
          'lump sum; Duffy\'s $30bn-to-$50bn ask is noise without an attached programme.',
        statedAtSeconds: 1998.813,
        standing:
          'Argued from the aircraft-investigation analogy and the absence of a programme for the ' +
          'extra $20bn. A judgement about method, not a measured claim about spending.',
      },
      {
        id: 'I-3',
        claim:
          'AI route-planning with a human in the loop is only partial protection, because the ' +
          'human cannot detect a hallucinated input; the same doubt applies to the broader push ' +
          'toward robot-friendly and pilotless skies.',
        statedAtSeconds: 1400.106,
        standing:
          'The guest\'s assessment of SMART and of the commercial drone/eVTOL build-out. The ' +
          'work notes that SMART was denied as the cause of the ground stop.',
      },
    ],

    /**
     * Where the two tracks disagree, or agree on a wrong rendering. Kept because a
     * disagreement localises the artifact and bounds how much of the transcript is verbatim.
     */
    captionArtifacts: seanDuffysFaaFiascoCaptionArtifacts,

    verification: {
      performed: '2026-11-29',
      instruments: [
        'kb-lab video queue artifacts for youtube:AjaQwCcruyE — info.json (title, channel, timestamp, duration, view/like counts, chapters) and both json3 caption tracks',
        'read_captions.py over the en-orig track: 2,220 events, 1,110 carrying text, 7,001 words, 29.0 cues/min, 99.9% coverage of 0–2,300 s',
        'read_captions.py over the en track: 2,010 events, 1,004 carrying text, 6,277 words',
        'A word-level diff of the two tracks, to localise name and wording disagreements',
        'Wikipedia REST page summaries, read 2026-11-29, for the naming years in the presumed anchors (Sean Duffy 1971, Pete Buttigieg 1982, The Real World 1992, Malaysia Airlines Flight 370 2014, Hakeem Jeffries 1970, Markwayne Mullin 1977, Russ Vought 1976)',
      ],
      measured: {
        title: 'Sean Duffy’s FAA Fiasco ⎸ The Intercept Briefing',
        channel: 'The Intercept',
        handle: '@TheInterceptFLM',
        published: '2026-11-20T11:00:25Z',
        durationSeconds: SEAN_DUFFYS_FAA_FIASCO_RUNTIME_SECONDS,
        viewCountAtVerification: 1582,
        likeCountAtVerification: 30,
        chapterCount: 0,
        captionTrackCount: 2,
        enOrigCueCount: 1110,
        enCueCount: 1004,
        enOrigWordCount: 7001,
        enWordCount: 6277,
        lastSpokenCueSeconds: 2295.4,
        enOrigTrackTailSeconds: 2298.476,
        enTrackTailSeconds: 2299.372,
      },
      scope: { startSeconds: 0, endSeconds: SEAN_DUFFYS_FAA_FIASCO_RUNTIME_SECONDS },
      confidence: 0.9,
      secondAttempt: {
        recommended: true,
        why:
          'The two English tracks are not two renderings of the same words: the en track ' +
          'paraphrases and sometimes changes the claim ("retracted the accusations" where ' +
          'en-orig has "threw the blame right back"), and several proper nouns are wrong in ' +
          'both tracks (Russ Vote, Kesh/Kash, Gentleson/Jentleson). The 0.9 scores track count ' +
          'and coverage, not quotation fidelity.',
        what:
          'ASR or a published transcript for the quoted spans (the FAA statement, the Trump and ' +
          'Duffy clips), and a primary-source check of the named officials; if the wording of a ' +
          'quotation matters, force-align it against the audio.',
        attempted: null,
      },
      limits: [
        'Both caption tracks are automatic; the channel publishes no manual track. Word order is broadly reliable, but punctuation and quoted lines are the engine\'s.',
        'The en track is a paraphrase, not a word-level re-render. It localises names; it does not confirm wording, and it disagrees with en-orig on substance in several places.',
        'A cue start is where the engine began a phrase, not where a word begins. Offset certainty is 0.9, about a third of a second.',
        'The channel published no chapters; the eleven segments are editorial phases, not published metadata.',
        'The last spoken line is at 2,295.4 s; the final text event is a [music] cue at 2,296.456 s ending at 2,298.476 s. The file ends at 2,300 s, and a cue is not the file.',
        'Speaker turns are marked ">>" in en-orig, but the marker is not reliable for every clip; quoted Trump/Duffy audio is not separately delimited, so attribution of a quoted line is a rendering, not a measurement.',
        'View and like counts are point-in-time reads, not properties of the work.',
        'The transcript is a measurement, not a checked text: no audio was re-listened to during this pass.',
        'No archive capture was made; the video is not listed in the archive-sources subset, so the record cannot claim the source is preserved.',
      ],
    },

    /** The presumption ledger for the anchors above. */
    presumed: seanDuffysFaaFiascoPresumedAnchors.map((anchor) => ({
      universeId: anchor.realEventId,
      hydration: anchor.hydration,
      referredBy: SEAN_DUFFYS_FAA_FIASCO_UNIVERSE_ID,
      contributesCharge: false,
      revisitIf:
        'Author the universe for this person or work, then flip this anchor to hydration: ' +
        '"declared" — the suite fails while a declared id is still marked presumed.',
    })),

    uncertaintyNotes: [
      'The channel published no chapters. The eleven phases are editorial and derived from the transcript; a boundary is a reading of where the subject changes, not a published cut.',
      'Jeff Wise and his podcast Finding MH370 are named in the work but carry no anchor: the direct English Wikipedia titles tried (Jeff_Wise, Finding_MH370) returned 404 at measurement time, so no naming year could be defended.',
      'The work attributes to Buttigieg a reality-TV history and a road-trip series that its own earlier framing attaches to Duffy. Both tracks agree on the attribution, so it is recorded as the work\'s content, not repaired as a caption error.',
      '"Russ Vote" is rendered identically by both tracks; the reading "Russ Vought" relies on the office the sentence describes (OMB), not on a caption. The same caution applies to "Washington Sun", "SMART" and the El Dorado facility: carried as the work says them, not independently verified here.',
      'The 2026 midterm results, the "What\'s Next" conference and the ground stop are the work\'s account. This pass did not use external reporting to corroborate them.',
      'The briefing quotes audio from Trump and Duffy and reads a promotional SMART video; neither track delimits those clips reliably, so quotations are renderings rather than attributed transcripts.',
    ],
  },

  connections: {
    natural: {
      parentUniverses: [CommonUniverseIds.US_GOVERNANCE],
    },
  },
} as unknown as Universe;
