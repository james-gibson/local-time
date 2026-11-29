import { KeyframeType, TimePrecision, Universe, UniverseType } from '../../../core/types';
import { CommonUniverseIds } from '../../../core/common-universe-ids';
import { dateToNanoseconds } from '../../../utils/temporal-conversion';

/**
 * Trump's Worst Crime Is Stephen Miller and Jim Jordan — Frank Schaeffer (2026).
 *
 * An 18:19 video commentary published nine days after the 2026 United States midterms.
 * Its argument is a moral one: after the Democratic "blue tsunami", Trump did not correct
 * course — he elevated Stephen Miller and Jim Jordan, and that elevation is the crime. The
 * essay reads Miller as the architect of family separation and of a "world governed by
 * strength, force, and power", reads Jordan as a career of demanding accountability from
 * others while refusing it himself, and then turns on the narrator: Frank Schaeffer says
 * the evangelical movement he and his father Francis helped build became Trump's most
 * reliable constituency, and that he shares the responsibility. The closing line is the
 * thesis in one sentence: "you cannot make cruelty into virtue."
 *
 * THE WORK IS THE UNIT. Every keyframe is addressed on the video's own clock, at
 * publication + offset, and every description says what the commentary says at that point.
 * The commentary's characterisations are recorded as the work's rhetoric and argument
 * (`metadata.interpretations`), not asserted here as findings about the people it names.
 *
 * TIME BASE. `info.json` `timestamp` is 1795203908 (2026-11-20T19:45:08Z) and
 * `videoDetails.lengthSeconds` is 1099. One runtime epoch runs from the publication
 * instant to publication + 1099 s. The channel published fifteen gapless chapters; they
 * are used verbatim as the segments. Offsets are cue starts on the single auto-caption
 * track (`en-orig`), which resolves a line to about a third of a second. The track's first
 * cue is at 0.7 s and its last spoken cue at 1095.1 s; the final event, a non-speech cue at
 * 18:19.1 s, overhangs the 1099 s runtime by a tenth of a second.
 *
 * ID: `series:trumps_worst_crime_is_stephen_miller_and_jim_jordan:2026`. `series:` is the
 * namespace the other YouTube works use, because `UniverseType` has no video-essay member;
 * the id is produced by `createSeriesUniverseId` and guarded by `isSeriesUniverseId` in
 * the test, not merely by `isValidUniverseId`.
 *
 * PRESUMED ANCHORS. The people, events and one film the commentary names — Stephen Miller,
 * Jim Jordan, Donald Trump, Vladimir Putin, Elon Musk, Frank and Francis Schaeffer, the
 * January 6 attack, the Chinese Communist Party, the 2026 midterms, and *Downfall* — are
 * referenced and declared nowhere in this corpus. The ids are kept visible with
 * `hydration: 'presumed'`, each naming year checked against the Wikipedia REST summary,
 * and `metadata.presumed` is the ledger of the same ids. The test pins that a presumed id
 * is still unregistered, so the day one is authored the failure is the reminder to flip
 * the marker.
 *
 * CONTAINMENT. One owner: the commentary is a member of the US governance container
 * (`history:us_governance:*`) because its subject is the conduct of American political
 * power, not a film or a medium.
 *
 * Sources: the video's own public metadata and its single caption track
 * (`youtube:EBKtL1n0BHQ`), read 2026-11-29 — see `metadata.verification` for the
 * instruments and their limits. No media is stored; the video is not an archive source.
 */

export const TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_UNIVERSE_ID =
  'series:trumps_worst_crime_is_stephen_miller_and_jim_jordan:2026';

/** Publication instant: `info.json` timestamp 1795203908 == 2026-11-20T19:45:08Z. */
export const TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_PUBLISHED = dateToNanoseconds(
  new Date('2026-11-20T19:45:08Z'),
);

/** YouTube `videoDetails.lengthSeconds`. 1099 s = 18:19. */
export const TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_RUNTIME_SECONDS = 1099;

/** A runtime offset on the video's own clock: publication instant + whole/fractional seconds. */
const at = (seconds: number): bigint =>
  TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_PUBLISHED +
  BigInt(Math.round(seconds * 1000)) * 1_000_000n;

/**
 * The fifteen chapters the channel publishes, in order and gapless.
 *
 * Read from the video's `chapters` list (info.json), not from the description text, and
 * exported so the segments and the test read one list. Titles are verbatim; the last end
 * is the runtime.
 */
export const trumpsWorstCrimeStephenMillerJimJordanChapters = [
  {
    id: 'worst_crime_title',
    title: "Trump's Worst Crime Is Stephen Miller and Jim Jordan",
    startSeconds: 0,
    endSeconds: 84,
  },
  { id: 'insult_to_america', title: 'Trump\'s Insult to America', startSeconds: 84, endSeconds: 167 },
  {
    id: 'miller_cruelty_to_children',
    title: "Stephen Miller's Cruelty to Children",
    startSeconds: 167,
    endSeconds: 238,
  },
  {
    id: 'strength_force_power',
    title: 'Strength, Force, and Power',
    startSeconds: 238,
    endSeconds: 311,
  },
  {
    id: 'submission_to_putin',
    title: "Trump's Submission to Putin",
    startSeconds: 311,
    endSeconds: 388,
  },
  {
    id: 'jordan_hypocrisy',
    title: "Jim Jordan's Record of Hypocrisy",
    startSeconds: 388,
    endSeconds: 453,
  },
  {
    id: 'january_6_and_ohio_state',
    title: 'January 6 and Ohio State',
    startSeconds: 453,
    endSeconds: 532,
  },
  {
    id: 'morality_without_accountability',
    title: 'Morality Without Accountability',
    startSeconds: 532,
    endSeconds: 595,
  },
  {
    id: 'parasites_and_bunker',
    title: 'Political Parasites and the Bunker',
    startSeconds: 595,
    endSeconds: 670,
  },
  {
    id: 'my_role_evangelical_base',
    title: "My Role in Creating Trump's Evangelical Base",
    startSeconds: 670,
    endSeconds: 735,
  },
  {
    id: 'betrayal_of_christian_values',
    title: 'The Betrayal of Christian Values',
    startSeconds: 735,
    endSeconds: 807,
  },
  { id: 'draw_a_line', title: 'We Can Draw a Line Now', startSeconds: 807, endSeconds: 891 },
  {
    id: 'restore_democracy',
    title: 'The Fight to Restore Democracy',
    startSeconds: 891,
    endSeconds: 963,
  },
  {
    id: 'against_authoritarianism',
    title: 'Standing Against Authoritarianism',
    startSeconds: 963,
    endSeconds: 1027,
  },
  {
    id: 'cruelty_into_virtue',
    title: 'You Cannot Make Cruelty Into Virtue',
    startSeconds: 1027,
    endSeconds: 1099,
  },
] as const;

/**
 * The people, events and one film the commentary names, all referenced and none declared.
 *
 * The year in each id is a naming anchor — a birth year, the event's year, or a film's
 * release year — checked against the Wikipedia REST summary on 2026-11-29. It is not a
 * keyframe and not a claim made by the commentary. Hydrating one means authoring its
 * universe, not editing this file.
 */
export const trumpsWorstCrimeStephenMillerJimJordanPresumedAnchors = [
  {
    realEventId: 'biography:stephen_miller:1985-present',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'Named in the title and throughout as the first half of the crime; the commentary calls him the architect of family separation and of a "strength, force, and power" worldview',
    ],
  },
  {
    realEventId: 'biography:jim_jordan:1964-present',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'Named in the title and the second half of the argument: the January 6 subpoena he refused and the Ohio State abuse allegations he denies knowing about',
    ],
  },
  {
    realEventId: 'biography:donald_trump:1946-present',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'The president whose elevation of Miller and Jordan is the subject; named as the author of the insult and of the deference to Putin',
    ],
  },
  {
    realEventId: 'biography:vladimir_putin:1952-present',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'Named as the international counterpart whose "smaller nations exist at the pleasure of larger ones" worldview the commentary equates with Miller\'s',
    ],
  },
  {
    realEventId: 'biography:frank_schaeffer:1952-present',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'The narrator and author, who confesses his own role in building the American evangelical movement that became Trump\'s base',
    ],
  },
  {
    realEventId: 'biography:francis_schaeffer:1912-1984',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'The narrator\'s father, "the evangelist and theologian Francis Schaeffer", named as co-builder of the movement and imagined "vomiting" at what it became',
    ],
  },
  {
    realEventId: 'biography:elon_musk:1971-present',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'Named as a funder and ally ("filthy Elon Musk-like corruption") and asked why he has not guaranteed Ukraine uninterrupted Starlink access',
    ],
  },
  {
    realEventId: 'history:january_6_capitol_attack:2021',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'The event the commentary uses to frame Jordan\'s hypocrisy: the committee sought his testimony and he refused the subpoena',
    ],
  },
  {
    realEventId: 'history:chinese_communist_party:1921',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'Named as a friend of Trump and as the power the commentary says is preparing to destroy Taiwan as Russia is destroying Ukraine',
    ],
  },
  {
    realEventId: 'history:2026_us_midterm_elections:2026',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'The "blue tsunami of 2026" the commentary treats as the American rebuke Trump answered by elevating Miller and Jordan',
    ],
  },
  {
    realEventId: 'film:downfall:2004',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'Named as "one of my favorite movies" and used as the bunker image for Miller, Jordan and Trump\'s last stand',
    ],
  },
];

/**
 * Six places where the single auto-caption track is demonstrably wrong: the narrator's own
 * surname, a compound the track writes as two words, a hyphenation lost at a word
 * boundary, one unrecoverable garbled cue, a scatological pun, and a spelling. Kept as
 * artifacts so nobody normalises them away, and because each one bounds how much of the
 * transcript is verbatim.
 */
export const trumpsWorstCrimeStephenMillerJimJordanCaptionArtifacts = [
  {
    atSeconds: 0.7,
    track: 'en-orig',
    enOrig: 'Hi, this is Frank Shaeffer, and I want',
    reading: 'Hi, this is Frank Schaeffer, and I want',
    note:
      'The narrator\'s own surname. The track spells it "Shaeffer" in the opening and again ' +
      'at 18.6 s; it spells "Schaeffer" correctly at 119.7 s ("Francis Schaeffer") and at ' +
      '1095.1 s ("My name is Frank Schaeffer"). The corrected reading is supported by those ' +
      'later cues, not by a second track.',
  },
  {
    atSeconds: 37.4,
    track: 'en-orig',
    enOrig: 'lick spittle cowardly Republican enablers',
    reading: 'lickspittle cowardly Republican enablers',
    note:
      'A compound written as two words. The same track spells it "lickspittle" at 384.4 s ' +
      '("the same sort of lickspittle currying of favor"), which is what makes the ' +
      'correction demonstrable rather than editorial.',
  },
  {
    atSeconds: 58.5,
    track: 'en-orig',
    enOrig: 'from billions in filthy Elon Musk like',
    reading: 'from billions in filthy Elon-Musk-like',
    note:
      'A word boundary lost: the intended compound is "Elon-Musk-like corruption". The ' +
      'track writes "Elon Musk like", which reads as a verb phrase. Recorded, not quoted ' +
      'as written.',
  },
  {
    atSeconds: 120.4,
    track: 'en-orig',
    enOrig: 'a of teen satire in one man',
    reading: '(unrecovered — the cue is garbled)',
    note:
      'Plainly wrong ("a of teen satire") and not recoverable from a single track; the ' +
      'surrounding lines ("aimed at every decent American value") suggest a phrase such as ' +
      '"a one-man satire", but that is inference. The record does not quote this cue as a ' +
      'claim and a second attempt should ASR the span.',
  },
  {
    atSeconds: 757.3,
    track: 'en-orig',
    enOrig: 'we call Trump and his bow movement of',
    reading: 'we call Trump and his bowel movement of',
    note:
      'The scatological pun is the context: the commentary has already said Trump ' +
      '"urinated on us all", compared Jordan to a "colostomy bag", and described Trump ' +
      '"defecating on our country". "Bow movement" is a dropped "el" in "bowel movement".',
  },
  {
    atSeconds: 930.5,
    track: 'en-orig',
    enOrig: 'pigmies of the far deranged right',
    reading: 'pygmies of the far deranged right',
    note:
      'Spelling only: the standard form is "pygmies". The mis-spelling is the engine\'s, ' +
      'not the author\'s; the record uses the standard form.',
  },
];

export const trumpsWorstCrimeStephenMillerJimJordanUniverse = {
  universeId: TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_UNIVERSE_ID,
  type: UniverseType.SERIES,

  identifiers: {
    primary: TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_UNIVERSE_ID,
    aliases: [
      "Trump's Worst Crime Is Stephen Miller and Jim Jordan",
      'Frank Schaeffer Trump worst crime commentary',
      'youtube:EBKtL1n0BHQ',
    ],
  },

  realityRelation: {
    type: 'interpretation',
    fictionalizationDegree: 0.0,
    realityAnchors: trumpsWorstCrimeStephenMillerJimJordanPresumedAnchors,
  },

  attribution: {
    public_domain: false,
    copyright: {
      holders: ['Frank Schaeffer (YouTube channel)'],
      year: 2026,
      status: 'active',
    },
    creators: [{ name: 'Frank Schaeffer', roles: ['writer', 'host'] }],
    sources: [
      'YouTube EBKtL1n0BHQ — public metadata read 2026-11-29 (info.json: timestamp 1795203908, duration 1099, fifteen chapters)',
      'Auto-caption track en-orig (json3): 426 events carrying text, 2,181 words, first cue 0:00.7, last cue 18:19.1',
      'Queue acquisition record (.fetch.json): one track, yt-dlp 2026.11.23, secondary en track returned HTTP 429',
      'Wikipedia REST page summaries read 2026-11-29 for the naming years of the presumed anchors',
    ],
    citations_required: true,
    usage_restrictions: [
      'Do not reproduce the audio or video. This module stores metadata, offsets and short quotations.',
      'Quotations are renderings from one automatic caption track, not a checked transcript.',
      'The commentary\'s characterisations of named people are the work\'s rhetoric, recorded as interpretation, not as findings about those people.',
    ],
  },

  layers: [
    {
      layerId: 'primary_layer',
      type: 'primary',
      epochs: {
        runtime: {
          epochId:
            'youtube:trumps_worst_crime_is_stephen_miller_and_jim_jordan:runtime',
          startTime: TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_PUBLISHED,
          endTime: at(TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_RUNTIME_SECONDS),
          precision: TimePrecision.SECOND,
          description:
            'The 1099 s runtime, from the measured publication instant. Offsets are cue ' +
            'starts on the single auto-caption track; the first cue is 0.7 s, the last ' +
            'spoken cue is 1095.1 s ("My name is Frank Schaeffer"), and the track\'s final ' +
            'non-speech event sits at 18:19.1 s, just past the runtime.',
        },
      },
    },
  ],

  epochs: {},

  temporalStructure: {
    segments: trumpsWorstCrimeStephenMillerJimJordanChapters.map((chapter) => ({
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
          'Upload instant measured from the video\'s own metadata: 2026-11-20T19:45:08Z. ' +
          'Runtime 1099 s, fifteen published chapters, one auto-caption track.',
      },
      {
        id: 'title_claim',
        timestamp: at(24.8),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['thesis', 'title', 'framing'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'States the title as the subject: "Trump\'s worst crime is Stephen Miller and Jim ' +
          'Jordan" — the elevation, not a policy, is named as the offence.',
      },
      {
        id: 'people_have_spoken',
        timestamp: at(32.5),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['2026_midterms', 'framing'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Frames the moment: "The American people have spoken" — the commentary begins ' +
          'after an election it treats as already decided.',
      },
      {
        id: 'blue_tsunami',
        timestamp: at(46.0),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['2026_midterms', 'premise'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Names the premise: "the blue tsunami of 2026" was not a gentle suggestion but a ' +
          'declaration that Americans had had enough of "the lies, the cruelty, the ' +
          'corruption".',
      },
      {
        id: 'elevated_miller',
        timestamp: at(117.2),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['miller', 'thesis', 'elevation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The act the commentary calls the crime: "Trump elevated Stephen Miller" within ' +
          'moments of being rebuked by the American people.',
      },
      {
        id: 'insult_not_correction',
        timestamp: at(163.3),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['thesis', 'insult'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The judgement that organises the first act: "That isn\'t a course correction. ' +
          'It\'s an insult." The elevation of Miller and Jordan is read as a political ' +
          'tantrum, not a reappraisal.',
      },
      {
        id: 'miller_architect',
        timestamp: at(187.9),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['miller', 'family_separation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Opens the Miller section: "Miller was a central architect of the Trump ' +
          'administration family separation policies".',
      },
      {
        id: 'family_separation',
        timestamp: at(194.1),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['miller', 'family_separation', 'children'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The charge in its concrete form: "ripping children from mothers\' arms, ' +
          'literally, and putting them in cages", with families the government could not ' +
          'reassemble.',
      },
      {
        id: 'himmler_gulag',
        timestamp: at(208.1),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['miller', 'rhetoric', 'detention'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The rhetoric escalates: Miller as "our very own Himmler in spirit", designing ' +
          '"an American gulag system of detention camps" run for profit by Trump\'s allies.',
      },
      {
        id: 'frightened_child',
        timestamp: at(257.1),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['miller', 'cruelty', 'moral_question'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Turns the policy into a question about character: "What sort of a person looks ' +
          'at a frightened child separated from his or her mother" and sees an opportunity ' +
          'to demonstrate toughness?',
      },
      {
        id: 'strength_by_cruelty',
        timestamp: at(298.2),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['cruelty', 'strength', 'thesis'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The moral pivot: is this what his son joined the Marines to defend — "the United ' +
          'States proving its strength by its cruelty to children?"',
      },
      {
        id: 'miller_strength_force_power',
        timestamp: at(306.2),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['miller', 'worldview', 'strength_force_power'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Names the doctrine the chapter is titled for: Miller\'s declaration to CNN\'s ' +
          'Jake Tapper about "a world governed by strength, force, and power rather than ' +
          'virtue and morals".',
      },
      {
        id: 'stalin_mao_pol_pot',
        timestamp: at(320.5),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['miller', 'worldview', 'comparison'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Makes the comparison explicit: "Stalin and Mao Zedong and Pol Pot believed in the ' +
          'same ideology" — the commentary calls Miller\'s views un-American.',
      },
      {
        id: 'putin_smaller_nations',
        timestamp: at(339.7),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['putin', 'worldview'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Equates the two worldviews: "Putin, like Miller, also believes that smaller ' +
          'nations exist at the pleasure of larger ones" — Ukraine has no right to its own ' +
          'future.',
      },
      {
        id: 'putin_deference',
        timestamp: at(379.6),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['trump', 'putin', 'deference'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Charges Trump with submission: "Donald Trump has repeatedly treated Putin with ' +
          'deference", the "lickspittle currying of favor" of a boy before a bully.',
      },
      {
        id: 'jordan_intro',
        timestamp: at(442.2),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['jordan', 'hypocrisy'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Opens the Jordan section: "the filth covered absurdity of ignorance and prejudice ' +
          'we call Jim Jordan", a man whose career the commentary says has "no legislative ' +
          'accomplishments whatsoever".',
      },
      {
        id: 'jordan_no_accomplishments',
        timestamp: at(448.5),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['jordan', 'hypocrisy'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The charge against his record: an entire congressional career built "out of ' +
          'shrieking about accountability while avoiding it when accountability threatens ' +
          'Donald Trump\'s crime family".',
      },
      {
        id: 'jordan_overturn_election',
        timestamp: at(469.7),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['jordan', 'january_6', '2020_election'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The January 6 charge: "Jordan helped Trump in his efforts to overturn the 2020 ' +
          'election"; the committee investigating the attack sought his testimony.',
      },
      {
        id: 'jordan_subpoena_refusal',
        timestamp: at(477.6),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['jordan', 'january_6', 'hypocrisy'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The hypocrisy made concrete: "Jordan refused to comply with its subpoena" while ' +
          'demanding that others answer questions under oath.',
      },
      {
        id: 'ohio_state_abuse',
        timestamp: at(520.0),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['jordan', 'ohio_state', 'abuse'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Raises "the terrible history of sexual abuse at Ohio State University": former ' +
          'wrestlers allege Jordan, then an assistant coach, knew about abuse by team doctor ' +
          'Richard Strauss and failed to act.',
      },
      {
        id: 'strauss_failed_to_act',
        timestamp: at(542.0),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['jordan', 'ohio_state', 'denial'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Notes the denial — "Jordan denies knowing about the abuse just like Trump denies ' +
          'knowing he was ripping off ordinary Bitcoin buyers" — and that Strauss\'s abuse ' +
          'itself is "not disputed".',
      },
      {
        id: 'moral_humility',
        timestamp: at(569.1),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['jordan', 'morality', 'accountability'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The standard the commentary holds him to: a self-proclaimed defender of morality ' +
          'ought to approach such allegations "with humility and compassion for the victims" ' +
          'rather than as "another partisan wrestling match".',
      },
      {
        id: 'jordan_identity',
        timestamp: at(581.2),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['jordan', 'hypocrisy'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Compresses the case: "Jordan\'s political identity consists entirely of combat on ' +
          'behalf of liars."',
      },
      {
        id: 'political_parasites',
        timestamp: at(651.0),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['trump', 'miller', 'jordan', 'summation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The three are named together: "What a collection of political parasites Jordan, ' +
          'Miller, and Trump are" — men cultivating resentment and manufacturing enemies.',
      },
      {
        id: 'downfall_bunker',
        timestamp: at(666.3),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['downfall', 'bunker', 'analogy'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The controlling image: "the famous scene from one of my favorite movies Downfall" ' +
          '— the last days in the bunker beneath Berlin, followers preparing cyanide.',
      },
      {
        id: 'deeper_obscenity',
        timestamp: at(706.2),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['schaeffer', 'evangelicalism', 'confession'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Turns from the politicians to the narrator: "the deeper obscenity of all this" is ' +
          'the religious movement that made Trump possible.',
      },
      {
        id: 'schaeffer_confession',
        timestamp: at(716.7),
        significance: 0.95,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['schaeffer', 'evangelicalism', 'confession', 'thesis'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The confession: "My father, the evangelist and theologian Francis Schaeffer, and I ' +
          'as a young man spent years helping to build the American evangelical movement" ' +
          'that became Trump\'s most reliable constituency.',
      },
      {
        id: 'share_of_responsibility',
        timestamp: at(737.3),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['schaeffer', 'responsibility'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Accepts the blame: "I cannot escape my share of responsibility for what happened" ' +
          '— the 1970s and 1980s talk of Christian values, family and abortion produced this.',
      },
      {
        id: 'what_did_i_achieve',
        timestamp: at(764.8),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['schaeffer', 'betrayal'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The indictment of his own work: "What did I actually achieve? This." — soulless ' +
          'politicians proclaiming love for Jesus while excusing family separation.',
      },
      {
        id: 'worship_strength',
        timestamp: at(801.1),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['christian_values', 'betrayal'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Names the inversion: politicians "who worship strength instead of mercy while ' +
          'treating mercy as weakness", allied with Putin and the Chinese Communist Party.',
      },
      {
        id: 'grotesque_betrayal',
        timestamp: at(832.5),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['christian_values', 'betrayal', 'thesis'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The verdict on the movement: "What a grotesque betrayal of everything we thought ' +
          'we were standing for, everything Christianity was supposed to teach us."',
      },
      {
        id: 'father_vomiting',
        timestamp: at(842.1),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['schaeffer', 'confession', 'image'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The most personal image: "Somewhere in heaven or perhaps in hell, my father who ' +
          'meant so well is vomiting" — followed by "I am so sorry for what I did."',
      },
      {
        id: 'draw_a_line',
        timestamp: at(877.4),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['democracy', 'call_to_action'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The turn to remedy: "We can draw a line now with a Democratic majority in ' +
          'Congress and say no to the cult leader" — no to dehumanisation, captured courts ' +
          'and the glorification of force.',
      },
      {
        id: 'blue_tsunami_not_the_end',
        timestamp: at(915.0),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['democracy', 'struggle'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Reframes the win: "The blue tsunami was not the end of our struggle."',
      },
      {
        id: 'struggle_just_beginning',
        timestamp: at(921.1),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['democracy', 'miller', 'jordan'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The elevation proves the opposite of closure: "The appointment of Miller and ' +
          'Jordan show it was just the beginning" — the beginning of the fight, and the ' +
          'losers\' chance to foment chaos.',
      },
      {
        id: 'restore_constitutional_government',
        timestamp: at(948.6),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['democracy', 'constitution'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'States the goal: "the opportunity at last to restore our constitutional ' +
          'government" in spite of Miller\'s cruelty and Jordan\'s obedience.',
      },
      {
        id: 'congress_must_investigate',
        timestamp: at(965.0),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['democracy', 'accountability', 'call_to_action'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The concrete programme: Congress must "investigate abuses of power, expose ' +
          'corruption, defend the independence of the courts" and hold that no president or ' +
          'official stands above the law.',
      },
      {
        id: 'same_side_authoritarians',
        timestamp: at(982.1),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['authoritarianism', 'putin', 'ccp'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Groups the antagonists: "Putin, Trump, Miller, and Jordan, and the Chinese ' +
          'Communist Party" are "all on the same side" in their contempt for democratic ' +
          'restraint.',
      },
      {
        id: 'stand_up',
        timestamp: at(1006.7),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['democracy', 'closing'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The closing wish: "May the Ukrainians and we Americans stand up to these dreadful ' +
          'men huddled in their bunkers" as they age and descend into senility.',
      },
      {
        id: 'thesis_cruelty_into_virtue',
        timestamp: at(1045.7),
        significance: 1.0,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['thesis', 'cruelty', 'closing'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The thesis, stated plainly: "But you cannot make cruelty into virtue. You cannot ' +
          'make cowardice into courage. And you cannot make obedience to Trump\'s deranged ' +
          'vision into patriotism."',
      },
      {
        id: 'american_people_spoken_again',
        timestamp: at(1059.1),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['closing', '2026_midterms'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Returns to the opening claim: "We, the American people, have spoken" — the only ' +
          'believers left "may soon be you three losers huddled in your bunker".',
      },
      {
        id: 'may_god_protect',
        timestamp: at(1087.3),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['closing', 'benediction'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The benediction: "May God protect America against you" — the essay ends by ' +
          'addressing the three men directly.',
      },
      {
        id: 'signoff',
        timestamp: at(1095.1),
        significance: 0.5,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['signoff'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Signs off: "My name is Frank Schaeffer." The final track event at 1099.1 s is a ' +
          'non-speech cue.',
      },
    ],

    windows: { strategy: 'time_based' },
  },

  metadata: {
    canonicalName: "Trump's Worst Crime Is Stephen Miller and Jim Jordan",
    description:
      'An 18:19 video commentary published after the 2026 US midterms. Its argument: the ' +
      'Democratic "blue tsunami" was answered not with a course correction but with the ' +
      'elevation of Stephen Miller and Jim Jordan, and that act is Trump\'s worst crime — ' +
      'an insult to America and to God. It reads Miller as the architect of family ' +
      'separation and of a "strength, force, and power" doctrine shared with Putin, reads ' +
      'Jordan as a career of demanding accountability while refusing it, and closes with ' +
      'Frank Schaeffer\'s confession of his own role in building the evangelical base that ' +
      'made Trump possible. The thesis is the last line: "you cannot make cruelty into ' +
      'virtue."',
    creators: ['Frank Schaeffer'],
    released: new Date('2026-11-20T19:45:08Z'),
    cultural_significance: 0.4,
    significance:
      'A post-election political commentary by a long-running YouTube essayist and former ' +
      'evangelical insider. Recorded for the structure of its argument and for the specific ' +
      'public claims it makes about named officials, not for influence or reach.',
    tags: [
      'youtube',
      'video-commentary',
      'politics',
      'us-governance',
      'stephen-miller',
      'jim-jordan',
      'evangelicalism',
    ],
    platform: 'YouTube',
    externalId: 'EBKtL1n0BHQ',
    externalIds: { youtubeVideoId: 'EBKtL1n0BHQ' },
    durationSeconds: TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_RUNTIME_SECONDS,
    contentType: 'video commentary',
    metricsAsOf: '2026-11-29',

    /** The chapter list as published, so the segments can be checked against it. */
    chapters: trumpsWorstCrimeStephenMillerJimJordanChapters.map((chapter) => ({
      id: chapter.id,
      title: chapter.title,
      startSeconds: chapter.startSeconds,
      endSeconds: chapter.endSeconds,
    })),

    /**
     * The argument, at its own standing. These are the commentary's claims: it cites no
     * study and no document, and its characterisations are rhetoric rather than findings.
     */
    interpretations: [
      {
        id: 'I-1',
        claim:
          'Trump\'s worst crime is the elevation of Stephen Miller and Jim Jordan after the ' +
          '2026 election — not a course correction but an insult, and a declaration that ' +
          'cruelty is the project.',
        statedAtSeconds: 24.8,
        standing:
          'The essay\'s framing thesis. Recorded as the work\'s argument; the support is the ' +
          'narrator\'s reading of the appointments, not a documented decision record.',
      },
      {
        id: 'I-2',
        claim:
          'Miller\'s "strength, force, and power" worldview is the same ideology as Stalin, ' +
          'Mao, Pol Pot and Putin, and is the through-line from family separation to the war ' +
          'on Ukraine.',
        statedAtSeconds: 306.2,
        standing:
          'Argued by comparison and quotation of Miller\'s own televised statement. The ' +
          'comparison is evaluative; the record does not carry it as a historical finding.',
      },
      {
        id: 'I-3',
        claim:
          'Jordan\'s career is defined by hypocrisy: he demands accountability from others ' +
          'while refusing the January 6 subpoena and dismissing the Ohio State abuse ' +
          'allegations.',
        statedAtSeconds: 469.7,
        standing:
          'The strongest fact-anchored strand: the subpoena refusal and the Strauss ' +
          'allegations are public events. The characterisation of motive is the narrator\'s.',
      },
      {
        id: 'I-4',
        claim:
          'The American evangelical movement that Frank and Francis Schaeffer helped build ' +
          'became Trump\'s most reliable constituency, and its Christian-values rhetoric now ' +
          'shelters cruelty; the narrator shares responsibility.',
        statedAtSeconds: 716.7,
        standing:
          'A first-person confession and historical claim. It is the commentary\'s most ' +
          'personal and least externally checkable argument; recorded as stated.',
      },
      {
        id: 'I-5',
        claim:
          'Cruelty cannot be made into virtue, cowardice into courage, or obedience to Trump ' +
          'into patriotism — so the political fight is a moral one and must continue past the ' +
          '2026 win.',
        statedAtSeconds: 1045.7,
        standing:
          'The closing thesis. Normative rather than empirical; it is the standard the rest ' +
          'of the essay argues from, not a conclusion it measures.',
      },
    ],

    /** The six points where the single track is demonstrably wrong. */
    captionArtifacts: trumpsWorstCrimeStephenMillerJimJordanCaptionArtifacts,

    verification: {
      performed: '2026-11-29',
      instruments: [
        'yt-dlp 2026.11.23 — info.json (videoDetails, timestamp, chapters) and the en-orig auto-caption track',
        'YouTube auto-caption track en-orig (json3): 426 events carrying text, 2,181 words, 425 cues, first cue 0:00.7, last cue 18:19.1, 99.9% coverage of 1099 s',
        'Queue acquisition record .fetch.json: one track, coverage 0.999, 23.2 cues/min, secondary en track HTTP 429',
        'Wikipedia REST page summaries (read 2026-11-29) for the naming years of the eleven presumed anchors',
      ],
      measured: {
        title: "Trump's Worst Crime Is Stephen Miller and Jim Jordan",
        channel: 'Frank Schaeffer',
        handle: '@FrankSchaefferYouTube',
        published: '2026-11-20T19:45:08Z',
        durationSeconds: TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_RUNTIME_SECONDS,
        viewCountAtVerification: 8059,
        likeCountAtVerification: 537,
        chapterCount: 15,
        captionTrackCount: 1,
      },
      scope: {
        startSeconds: 0,
        endSeconds: TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_RUNTIME_SECONDS,
      },
      confidence: 0.8,
      secondAttempt: {
        recommended: true,
        why:
          'single caption track — no cross-check; the en/en-US track was not acquired ' +
          '(yt-dlp recorded HTTP 429 on the secondary track)',
        what:
          'retry the en or en-US track; if none exists, ASR the quoted span, especially the ' +
          'garbled cue at 120.4 s',
        attempted: null,
      },
      limits: [
        'The transcript is a measurement, not a checked text: it records where the engine placed words on the clock, not a verified rendering of the audio.',
        'Both the transcript and every quotation come from one automatic track. Word order is reliable; punctuation, proper nouns and quoted lines are the engine\'s.',
        'A cue start is where the engine began a phrase, not where a word begins. Offset certainty is 0.8 for caption-derived keyframes, about a third of a second.',
        'The last spoken cue is 1095.1 s; the track\'s final event is a non-speech cue beginning at 18:19.1 s, 0.1 s past the measured 1099 s runtime. A cue is not the file, and the final event is not speech.',
        'Six artifacts are recorded: the narrator\'s surname ("Shaeffer" for Schaeffer), "lick spittle" for lickspittle, "Elon Musk like" for Elon-Musk-like, an unrecoverable "a of teen satire" at 120.4 s, "bow movement" for bowel movement, and "pigmies" for pygmies.',
        'The commentary is a polemic. Its labels ("Himmler", "gulag", "parasites") are the work\'s rhetoric and are recorded as interpretation, not as facts about the people named.',
        'The 2026 election result is taken as the narrator states it; the Wikipedia REST summary of the 2026 United States elections corroborates a Democratic sweep on 2026-11-03, which is the year the anchor carries.',
        'JD Vance is named once (13:13.8) but the summary endpoint did not state a birth year, so no anchor was minted; the reference is left out rather than guessed.',
        'View and like counts are point-in-time reads, not properties of the work.',
        'The video is not listed in projects/scripts/archive-sources.json; no media was captured and none is held in this repo.',
      ],
    },

    /** The presumption ledger for the anchors above. */
    presumed: trumpsWorstCrimeStephenMillerJimJordanPresumedAnchors.map((anchor) => ({
      universeId: anchor.realEventId,
      hydration: anchor.hydration,
      referredBy: TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_UNIVERSE_ID,
      contributesCharge: false,
      revisitIf:
        'Author the referenced universe, then flip this anchor to hydration: "declared" — ' +
        'the suite fails while a declared id is still marked presumed.',
    })),

    uncertaintyNotes: [
      'One narrator, so there is no diarisation problem: every spoken line is Frank Schaeffer\'s. There is no quoted clip with a distinct voice that either the track or this record can delimit.',
      'The eleven anchors are presumed addresses, not verified links. Each year is a birth year, an event year or a release year used as a naming anchor, checked against the Wikipedia REST summary on 2026-11-29.',
      'JD Vance (named at 13:13.8) and Jake Tapper (named at 5:08.7) are real references but have no presumed anchor: the summary endpoint did not supply a defensible naming year for Vance, and Tapper was left out to keep the ledger to the people the argument turns on.',
      'The Ohio State abuse allegations and Richard Strauss are named by the commentary without a year; the record anchors January 6 (2021) instead and does not mint a scandal universe it cannot date.',
      'The commentary\'s claim that Trump "lost an election" in 2026 is the narrator\'s reading of the midterms; the anchor is the 2026 United States elections, not a presidential election.',
      'The garbled cue at 120.4 s is not quoted as a claim; a second pass (ASR or a secondary track) is the way to recover it.',
    ],
  },

  connections: {
    natural: {
      parentUniverses: [CommonUniverseIds.US_GOVERNANCE],
    },
  },
} as unknown as Universe;
