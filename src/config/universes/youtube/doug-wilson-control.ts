import { KeyframeType, TimePrecision, Universe, UniverseType } from '../../../core/types';
import { CommonUniverseIds } from '../../../core/common-universe-ids';
import { dateToNanoseconds } from '../../../utils/temporal-conversion';

/**
 * Doug Wilson Just Lost Control of His Own Movement — Axis Mundi Network | SWAJ (2026).
 *
 * A 48:34 Sunday interview on Straight White American Jesus. Brad Onishi talks to Phil
 * Williams, the News Channel 5 investigative reporter, about the Holy Wars conference in
 * Franklin, Tennessee (October 2026) and the Contra Mundum election-night livestream after
 * the blue tsunami of the 2026 midterms. The through-line is a claim about authority: the
 * movement Doug Wilson built has outgrown him. Wilson opened his own conference with a
 * rebuke of "arrogant anti-semitism"; the younger pastors who dismissed the Antioch
 * Declaration as "boomer slop" no longer ask what he would do, and the interview reads the
 * opening address as a rear-guard action rather than a conversion. Around that spine sit
 * the lesser-magistrate permission structure (Kenneth Hansen's Righteous Violence), the
 * respectable upstream (Stephen Wolfe's The Case for Christian Nationalism, Canon Press),
 * the Iran-war break around Pete Hegseth, and the GOP talent pipeline the speakers call the
 * real generational wipeout.
 *
 * THE WORK IS THE UNIT. Every keyframe is addressed on the video's own clock, at
 * publication + offset, and every description is what the interview says at that point.
 * The argument is recorded as the work's interpretation (`metadata.interpretations`), not
 * asserted here as a fact about the movement.
 *
 * TIME BASE. `timestamp` is 1795320002 (= 2026-11-22T04:00:02Z) and
 * `videoDetails.lengthSeconds` is 2914 (48:34). The channel publishes nine gapless
 * chapters. The auto-caption track `en-orig` carries 1,300 text events and 7,963 words;
 * its first cue is at 0.4 s and its last at 2,911.4 s (48:31.4). The secondary English
 * track (`en`) returned HTTP 429 on two attempts and was not acquired, so this is a
 * single-source transcript: `certainty` is 0.8 on cue-derived offsets (about a third of a
 * second) and 1.0 on the metadata-derived publication instant. The skill's `confidence` is
 * 0.8 for the same reason, and `secondAttempt` is a recorded recommendation rather than a
 * completed check.
 *
 * ID: `series:doug_wilson_just_lost_control_of_his_own_movement:2026`. `series:` is the
 * namespace the other YouTube works use, because `UniverseType` has no video-essay member;
 * the id is produced by `createSeriesUniverseId` and guarded by `isSeriesUniverseId` in the
 * test, not merely by `isValidUniverseId`.
 *
 * PRESUMED ANCHORS. The subject (Doug Wilson), the book that supplies the respectable
 * upstream (The Case for Christian Nationalism), the official whose admiration made Wilson
 * a household name (Pete Hegseth), and the conference itself are referenced and declared
 * nowhere in this corpus. Their ids are kept visible with `hydration: 'presumed'` and
 * `metadata.presumed` is the ledger of the same ids; the test pins that each is still
 * unregistered. Righteous Violence is referenced but carries no year in the source, so it
 * gets no id — a reference left out is recorded in `uncertaintyNotes`, not invented.
 *
 * CONTAINMENT. One owner: the interview is a member of the US governance container because
 * its subject is the American religious right and the party it is reshaping.
 *
 * Sources: the video's public metadata and `en-orig` auto-caption track
 * (`youtube:kZjLNZbEiUU`), read 2026-11-29; the published description for names and links;
 * Wikipedia only to confirm the two naming years in the anchors. See
 * `metadata.verification` for the instruments and their limits.
 */

export const DOUG_WILSON_CONTROL_UNIVERSE_ID =
  'series:doug_wilson_just_lost_control_of_his_own_movement:2026';

/** Publication instant from `info.json` timestamp 1795320002. */
export const DOUG_WILSON_CONTROL_PUBLISHED = dateToNanoseconds(
  new Date('2026-11-22T04:00:02Z'),
);

/** YouTube `videoDetails.lengthSeconds`. 2,914 s = 48:34. */
export const DOUG_WILSON_CONTROL_RUNTIME_SECONDS = 2914;

/** A runtime offset on the video's own clock: publication instant + mm:ss. */
const at = (seconds: number): bigint =>
  DOUG_WILSON_CONTROL_PUBLISHED + BigInt(Math.round(seconds * 1000)) * 1_000_000n;

/**
 * The nine chapters the channel publishes, in order and gapless.
 *
 * Read from the video's `chapters` list (info.json), not from the description text, and
 * exported so the segments and the test read one list. Ends are the next chapter's start;
 * the last end is the runtime.
 */
export const dougWilsonControlChapters = [
  { id: 'intro', title: 'Introduction to the interview', startSeconds: 0, endSeconds: 117 },
  { id: 'mood_after_election', title: 'The mood after the election', startSeconds: 117, endSeconds: 424 },
  { id: 'holy_wars_conference', title: 'The Holy Wars conference', startSeconds: 424, endSeconds: 848 },
  { id: 'righteous_violence', title: 'Arguments for righteous violence', startSeconds: 848, endSeconds: 1206 },
  { id: 'christian_dominion', title: 'The logic of Christian dominion', startSeconds: 1206, endSeconds: 1446 },
  { id: 'precarious_position', title: "Doug Wilson's precarious position", startSeconds: 1446, endSeconds: 1848 },
  { id: 'hegseth', title: 'The role of figures like Hegseth', startSeconds: 1848, endSeconds: 2115 },
  { id: 'future_risks', title: 'Future risks and radicalization', startSeconds: 2115, endSeconds: 2426 },
  { id: 'future_of_gop', title: 'The future of the GOP', startSeconds: 2426, endSeconds: 2914 },
] as const;

/**
 * The works and people the interview analyses, all referenced and none declared yet.
 *
 * The year in each id is the naming anchor — a birth year for a person, a publication
 * year for a book, the conference year for the event — and never a keyframe. Hydrating
 * one means authoring its universe, not editing this file.
 */
export const dougWilsonControlPresumedAnchors = [
  {
    realEventId: 'biography:doug_wilson:1953-present',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'The interview\'s subject: the pastor who built the movement and who opens his own conference with a rebuke of "arrogant anti-semitism"',
    ],
  },
  {
    realEventId: 'book:canon_press:the_case_for_christian_nationalism:2022',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'Named as the respectable upstream whose lesser-magistrate and Christian-prince arguments the less tidy versions take further; published by Doug Wilson\'s Canon Press',
    ],
  },
  {
    realEventId: 'biography:pete_hegseth:1980-present',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'Named as the most high-profile official who has expressed admiration for and indebtedness to Wilson, and as the reason most Americans learned who Wilson is',
    ],
  },
  {
    realEventId: 'history:holy_wars_conference:2026',
    relationshipType: 'documents' as const,
    confidence: 0.85,
    hydration: 'presumed' as const,
    evidence: [
      'The October 2026 conference in Franklin, Tennessee that the interview is built around; Phil attended as a paid attendee after media were refused',
    ],
  },
];

/**
 * Places where the single caption track is demonstrably wrong, or where it disagrees with
 * the published description. Kept as artifacts because the disagreement bounds how much
 * of the transcript is verbatim, and because a corrected token is a claim about the audio
 * that a reader should be able to check.
 *
 * There is no second track to compare against: `en` returned HTTP 429 twice. `en` is null
 * here to say that, rather than to imply agreement.
 */
export const dougWilsonControlCaptionArtifacts = [
  {
    atSeconds: 6.5,
    enOrig: 'How the ocrats and Tech Lords are',
    en: null,
    reading: 'How Theocrats and Tech Lords are',
    note:
      'The engine dropped the start of "Theocrats", which is the subtitle of Brad Onishi\'s ' +
      'book, American Caesar: How Theocrats and Tech Lords Are Turning America into a Monarchy.',
  },
  {
    atSeconds: 9.6,
    enOrig: 'founder of Access Media Media',
    en: null,
    reading: 'founder of Axis Mundi Media',
    note:
      'The brand is garbled twice over. The channel is "Axis Mundi Network | SWAJ" and the ' +
      'show is Straight White American Jesus; "Access Media Media" is not a reading of either.',
  },
  {
    atSeconds: 1300.905,
    enOrig: 'conference, Gabe Gabriel Rench, about',
    en: null,
    reading: 'Gabriel Rench',
    note:
      'The caption\'s repeated form is "Rench", and Christ Church in Moscow, Idaho records a ' +
      'deacon named Gabriel Rench. The published video description spells the organiser ' +
      '"Gabriel Wrench". The record uses "Rench" and keeps the disagreement rather than ' +
      'silently choosing.',
  },
  {
    atSeconds: 2014.813,
    enOrig: 'Stephen Wolf, William Wolf, uh these are all',
    en: null,
    reading: 'Stephen Wolfe',
    note:
      'The author of The Case for Christian Nationalism is Stephen Wolfe. The track writes ' +
      '"Stephen Wolf" and then appears to invent a second "William Wolf"; there is only one ' +
      'Wolfe in the sentence.',
  },
  {
    atSeconds: 2216.216,
    enOrig: 'What would Karl Schmidt do is a question',
    en: null,
    reading: 'What would Carl Schmitt do',
    note:
      'The German jurist is Carl Schmitt. The track anglicises both names; the context is ' +
      'C.J. Engel\'s recurring Schmittian question about sovereignty and the exception.',
  },
  {
    atSeconds: 2383.217,
    enOrig: 'If Hexeph is impeached and removed',
    en: null,
    reading: 'If Hegseth is impeached and removed',
    note:
      'The same name is rendered "Hegseth" elsewhere in the track; this is a local ASR ' +
      'failure, not a second spelling.',
  },
];

export const dougWilsonControlUniverse = {
  universeId: DOUG_WILSON_CONTROL_UNIVERSE_ID,
  type: UniverseType.SERIES,

  identifiers: {
    primary: DOUG_WILSON_CONTROL_UNIVERSE_ID,
    aliases: [
      'Doug Wilson Just Lost Control of His Own Movement',
      'Straight White American Jesus — Doug Wilson interview',
      'youtube:kZjLNZbEiUU',
    ],
  },

  realityRelation: {
    type: 'interpretation',
    fictionalizationDegree: 0.0,
    realityAnchors: dougWilsonControlPresumedAnchors,
  },

  attribution: {
    public_domain: false,
    copyright: {
      holders: ['Axis Mundi Network | SWAJ (Straight White American Jesus)'],
      year: 2026,
      status: 'active',
    },
    sources: [
      'YouTube kZjLNZbEiUU — public metadata via info.json, read 2026-11-29 (timestamp 1795320002, duration 2914, nine chapters)',
      'Auto-caption track en-orig (json3): 1,300 text events, 7,963 words; first cue 0.4 s, last cue 2,911.4 s',
      'YouTube auto-caption track en (json3): requested twice, HTTP 429 both times; not acquired',
      'Video description: the conference, the released books, the names and links, and the "Gabriel Wrench" spelling',
      'Wikipedia (read 2026-11-29) only to confirm naming years: Doug Wilson (born 1953), The Case for Christian Nationalism (Canon Press, 2022), Pete Hegseth (born 1980)',
    ],
    citations_required: true,
    usage_restrictions: [
      'Do not reproduce the audio or video. This module stores metadata, offsets and short quotations.',
      'Quotations are caption renderings, not a checked transcript. With one track there is no cross-check for wording.',
      'The interview\'s claims about the movement, the conference and the election are the speakers\' account, recorded as interpretations rather than findings.',
    ],
  },

  layers: [
    {
      layerId: 'primary_layer',
      type: 'primary',
      epochs: {
        runtime: {
          epochId:
            'youtube:doug_wilson_just_lost_control_of_his_own_movement:runtime',
          startTime: DOUG_WILSON_CONTROL_PUBLISHED,
          endTime: at(DOUG_WILSON_CONTROL_RUNTIME_SECONDS),
          precision: TimePrecision.SECOND,
          description:
            'The 2,914 s runtime, from the measured upload instant. Offsets are cue starts ' +
            'on the single auto-caption track; the last cue is at 2,911.4 s (48:31.4), and ' +
            'the file ends at 2,914 s.',
        },
      },
    },
  ],

  epochs: {},

  temporalStructure: {
    segments: dougWilsonControlChapters.map((chapter) => ({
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
          'Upload instant measured from the video\'s own metadata: 2026-11-22T04:00:02Z. ' +
          'Runtime 2,914 s (48:34), nine published chapters, one auto-caption track.',
      },
      {
        id: 'conference_as_decoder_ring',
        timestamp: at(89.8),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['framing', 'conference', 'method'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Brad frames the October conference in Franklin, Tennessee as "a little bit of a ' +
          'decoder ring" for what the American right does after the 2026 midterms. That is ' +
          'the episode\'s organising question, and the conference is the evidence.',
      },
      {
        id: 'mood_despondent',
        timestamp: at(179.592),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['election_night', 'contra_mundum', 'mood'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Phil\'s one-word summary of the Contra Mundum election-night livestream after the ' +
          'blue tsunami: "the mood was despondent." C.J. Engel is quoted as saying he had no ' +
          'idea it would be this bad.',
      },
      {
        id: 'no_way_to_vote_out',
        timestamp: at(218.292),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['election_night', 'contra_mundum', 'ballot_box'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Engel\'s conclusion, as Phil renders it: "we\'re not going to be able to vote our ' +
          'way out of this." Phil places the line beside the white-supremacist cry that there ' +
          'is no political solution.',
      },
      {
        id: 'no_political_solution',
        timestamp: at(228.592),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['election_night', 'violence', 'rhetoric'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Phil draws the comparison explicitly: Engel\'s line is "very close to the white ' +
          'supremacist war cry of there is no political solution," with the caveat that Engel ' +
          'now says a political solution exists — full-blown authoritarianism.',
      },
      {
        id: 'more_dangerous_right',
        timestamp: at(327.894),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['thesis', 'radicalization', 'post_constitutional'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Brad warns against reading the midterms as a generational wipeout: what may come ' +
          'next is "an even more dangerous white Christian nationalist right that will openly ' +
          'say democracy didn\'t work" and turn to authoritarianism, violence and a ' +
          'post-constitutional order.',
      },
      {
        id: 'more_dangerous_now',
        timestamp: at(368.995),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['radicalization', 'timing'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Phil agrees: "they are probably more dangerous now than they were a week, two ' +
          'weeks ago," and says the battles may be intensifying rather than over.',
      },
      {
        id: 'violence_morally_justified',
        timestamp: at(395.095),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['violence', 'engel', 'x_posts'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Phil reports Engel\'s position on X: he "refuses to disavow political violence" ' +
          'and "thinks that political violence is currently morally justified," with the ' +
          'timing objection that there is no leader to rally around.',
      },
      {
        id: 'radicalized_beyond_wilson',
        timestamp: at(461.295),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['succession', 'crec', 'genealogy'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Brad\'s genealogy: Isker, Engel, Webbon and others came out of Doug Wilson\'s CREC ' +
          'and "have gone on to kind of radicalize the movement even beyond what I think ' +
          'Wilson himself envisioned."',
      },
      {
        id: 'internal_holy_wars',
        timestamp: at(606.197),
        significance: 0.95,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['thesis', 'conference', 'control'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Phil says the surprise was "the depth of the internal holy wars": the movement ' +
          'Wilson armed through his teaching now "fear[s] losing control of Christian ' +
          'nationalism as it\'s defined in America." The title claim, stated as a finding ' +
          'about the conference.',
      },
      {
        id: 'christ_is_king_fault_line',
        timestamp: at(710.898),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['conference', 'antisemitism', 'christ_is_king'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Brad names the fault line: "the holy war is an internal one. It\'s a question of ' +
          'who are we? ... what does it mean to say Christ is King?" He reads Wilson\'s answer ' +
          'as turning the antisemitic trope back on the conference itself.',
      },
      {
        id: 'arrogant_antisemitism',
        timestamp: at(789.899),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['conference', 'wilson', 'opening_address'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Wilson\'s opening address condemned "arrogant anti-semitism," using the arrogance ' +
          'of the Jews in Jesus\' time as the analogy and telling the conference it was no ' +
          'different from the "arrogant Jew" it claimed to despise.',
      },
      {
        id: 'thesis_losing_control',
        timestamp: at(834.399),
        significance: 1.0,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['thesis', 'wilson', 'control'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'THE TITLE CLAIM. Phil: "Doug Wilson will never come out and say that he thinks ' +
          'he\'s losing control, but that was certainly my perception as I sat there in the ' +
          'audience." The opening lecture is read as a rear-guard action, not a conversion.',
      },
      {
        id: 'lesser_magistrate_intro',
        timestamp: at(910.301),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['violence', 'hansen', 'lesser_magistrate'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The chapter turns to Kenneth Hansen\'s writing on abortion and the killing of ' +
          'doctors, and to the "lesser magistrate" doctrine that supplies the permission ' +
          'structure.',
      },
      {
        id: 'righteous_violence_book',
        timestamp: at(967.201),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['violence', 'hansen', 'book'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Hansen\'s book is "Righteous Violence"; Phil describes it as an exploration of ' +
          '"when Christians can morally use violence and when they should not," anchored on ' +
          'Paul Hill\'s 1994 killing of an abortion doctor and his bodyguard in Pensacola, ' +
          'Florida.',
      },
      {
        id: 'romans_13_magistrate',
        timestamp: at(1048.7),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['violence', 'doctrine', 'romans_13'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Phil traces the "lesser magistrate" argument to Romans 13: magistrates are chosen ' +
          'by God to wield the sword, so if national leaders will not carry out God\'s will, ' +
          'local officials may.',
      },
      {
        id: 'process_justifies_killing',
        timestamp: at(1089.902),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['violence', 'hansen', 'process'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Hansen\'s move, as Phil reports it: Paul Hill was not justified acting alone, but ' +
          'had a sheriff, mayor or state representative authorised him, the killing would ' +
          'have been "completely justified" — "God cares about the process."',
      },
      {
        id: 'sword_of_christ',
        timestamp: at(1153.003),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['violence', 'ogden', 'rudolph'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Phil connects it to a book sold at an earlier Ogden, Utah conference, "The Sword ' +
          'of Christ," which argues the Olympic bomber Eric Rudolph was justified and that ' +
          'such violence is "commanded."',
      },
      {
        id: 'case_for_christian_nationalism',
        timestamp: at(1233.3),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['books', 'wolfe', 'canon_press'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Brad locates the respectable upstream: Stephen Wolfe\'s "The Case for Christian ' +
          'Nationalism," published by Doug Wilson\'s Canon Press, argues the lesser magistrate ' +
          'and the Christian prince in academic prose.',
      },
      {
        id: 'less_tidy_versions',
        timestamp: at(1273.005),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['books', 'causation', 'radicalization'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Brad\'s causal claim: a few years after the academic book come "less tidy, less ' +
          'polished, less respectable versions" that draw the conclusion — killing an ' +
          'abortion doctor with a magistrate\'s blessing is what Jesus wants.',
      },
      {
        id: 'what_have_we_unleashed',
        timestamp: at(1341.005),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['rench', 'conference', 'control'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Pressed on the logic, organiser Gabriel Rench is read by Phil as embodying the ' +
          'same question Wilson faces: "wow, what have we unleashed here?"',
      },
      {
        id: 'doctrine_we_embrace',
        timestamp: at(1395.606),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['rench', 'hedging', 'violence'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Phil\'s reading of Rench: first "yes, that\'s the doctrine we embrace," then a ' +
          'retreat to "we may get there, but we\'re not there yet" once the implication is ' +
          'named.',
      },
      {
        id: 'wilson_names_fuentes',
        timestamp: at(1446.706),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['wilson', 'antisemitism', 'fuentes'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Back to Wilson: asked who is dangerous, he names Nick Fuentes and Alex Jones, but ' +
          'the interview\'s subject is the antisemitism rising among the younger ' +
          'reconstructionist pastors.',
      },
      {
        id: 'associate_with_anybody',
        timestamp: at(1629.709),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['wilson', 'interview', 'deflection'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The interview\'s most revealing moment for Phil: confronted about associating with ' +
          'Holocaust minimisers, Wilson says "I\'ll associate with anybody. I\'m hanging out ' +
          'with you, a liberal journalist" — equating a reporter\'s questions with the people ' +
          'he is asked about.',
      },
      {
        id: 'boomer_slop',
        timestamp: at(1788.31),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['antioch_declaration', 'succession', 'control'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The Antioch Declaration, a 2024 statement against antisemitism, was dismissed by ' +
          'younger Christian-nationalist pastors as "boomer slop"; Wilson attributed the ' +
          'rejection to bots rather than to his own movement.',
      },
      {
        id: 'danger_of_losing_control',
        timestamp: at(1827.11),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['thesis', 'wilson', 'control'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Phil\'s diagnosis: "a real inability or unwillingness to recognize just how much ' +
          'he is in danger of losing control" — because admitting it would be losing it.',
      },
      {
        id: 'hegseth_admirer',
        timestamp: at(1850.312),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['hegseth', 'wilson', 'dc_church_plant'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The chapter opens on Pete Hegseth as the most high-profile official who has ' +
          'openly expressed admiration for and indebtedness to Wilson, and who attends the ' +
          'DC church plant.',
      },
      {
        id: 'iran_war_break',
        timestamp: at(1917.012),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['hegseth', 'iran_war', 'break'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The younger pastors read Hegseth as Wilson\'s man and attack him over the Iran ' +
          'war; Phil calls it "an open break with Wilson over the Iran war."',
      },
      {
        id: 'no_power_over_them',
        timestamp: at(1980.113),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['wilson', 'control', 'succession'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Phil\'s explanation for why Wilson will not name the pastors: "he recognizes he ' +
          'has no power over them" — they no longer care what he says, and he cannot rein ' +
          'them in.',
      },
      {
        id: 'maga_failed_us',
        timestamp: at(2077.213),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['election_night', 'younger_pastors', 'succession'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'On election night the younger radicals did not ask what Wilson would advise; their ' +
          'verdict was "MAGA failed us. Trump failed us," and their conclusion was that Wilson ' +
          'did not go far enough.',
      },
      {
        id: 'not_on_their_radar',
        timestamp: at(2131.914),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['wilson', 'control', 'succession'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Phil cannot remember the last time any of these figures mentioned Wilson: "he\'s ' +
          'just not on their radar."',
      },
      {
        id: 'become_more_authoritarian',
        timestamp: at(2191.114),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['radicalization', 'authoritarianism', 'texas'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'What they discuss instead is "how can we become more authoritarian," how to make ' +
          'life miserable for immigrants and their children in Texas, and whether young men ' +
          'working for ICE could be part of a coup d\'état.',
      },
      {
        id: 'stephen_miller_standard',
        timestamp: at(2206.116),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['succession', 'miller', 'movement'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Phil\'s summary of the movement\'s operating question: not "what would Jesus do" ' +
          'or "what would Doug Wilson do," but "what would Stephen Miller do."',
      },
      {
        id: 'ruby_ridge_register',
        timestamp: at(2274.016),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['violence', 'history', 'terrorism'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Brad raises the historical register — Ruby Ridge, Timothy McVeigh — as the ' +
          'expression of a white Christian nationalist movement that feels terrorism is its ' +
          'only route back to power.',
      },
      {
        id: 'before_hegseth',
        timestamp: at(2410.317),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['hegseth', 'wilson', 'fame'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Phil: most Americans "did not know Doug Wilson before Pete Hegseth"; if Hegseth is ' +
          'removed, Wilson drops off the radar with him.',
      },
      {
        id: 'true_america_first',
        timestamp: at(2553.718),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['gop', '2028', 'lane'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Brad expects a push for a "true America First" candidate — hardline immigration, no ' +
          'Iran war, isolationist — as one lane in the regrouped GOP.',
      },
      {
        id: 'no_normie_pathway',
        timestamp: at(2628.72),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['gop', 'primary', '2028'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Phil sees no pathway for a "normie" candidate through the primary system; the ' +
          'lanes that remain run through the Christian-nationalist dissident right.',
      },
      {
        id: 'talent_pipeline',
        timestamp: at(2707.521),
        significance: 0.95,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['gop', 'pipeline', 'generational_wipeout'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The real generational wipeout, Phil agrees, is the GOP talent pipeline: young ' +
          'staffers and state-legislature men who are "fully on board with Nick Fuentes," with ' +
          'no McCain-Romney recruitment line left.',
      },
      {
        id: 'closer_to_third_reich',
        timestamp: at(2845.122),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['gop', 'tennessee', 'risk'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Phil\'s Tennessee Heritage Association investigation is the worked example: a group ' +
          'that posted about taking over the Republican Party ended up at a major event with ' +
          'the incoming governor and Republican congressional candidates — "the Republican ' +
          'Party moves closer and closer to the Third Reich."',
      },
      {
        id: 'closing',
        timestamp: at(2881.9),
        significance: 0.6,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['closing'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Brad closes the interview, leaving the 2028 question for another time.',
      },
    ],

    windows: { strategy: 'time_based' },
  },

  metadata: {
    canonicalName: 'Doug Wilson Just Lost Control of His Own Movement',
    description:
      'A 48:34 interview about the Holy Wars conference in Franklin, Tennessee and the ' +
      'Contra Mundum election-night livestream after the 2026 blue tsunami. The argument is ' +
      'that Doug Wilson has lost control of the movement he built: his opening rebuke of ' +
      '"arrogant anti-semitism" is read as a rear-guard action, the younger pastors who ' +
      'called the Antioch Declaration "boomer slop" no longer ask what he would do, and the ' +
      'movement\'s permission structure for violence and its GOP talent pipeline are now more ' +
      'dangerous than the man who supplied its vocabulary.',
    creators: ['Brad Onishi', 'Phil Williams'],
    publisher: 'Axis Mundi Network | SWAJ (Straight White American Jesus)',
    released: new Date('2026-11-22T04:00:02Z'),
    cultural_significance: 0.45,
    significance:
      'A current-events interview that fixes the state of the American Christian-nationalist ' +
      'movement at the end of 2026: the succession from Wilson to a younger, more openly ' +
      'authoritarian generation, the theological permission structure for violence, and the ' +
      'party pipeline that carries it. Recorded for the claims and the named works, not for ' +
      'influence.',
    tags: [
      'youtube',
      'interview',
      'christian-nationalism',
      'doug-wilson',
      'american-right',
      '2026-midterms',
    ],
    platform: 'YouTube',
    externalId: 'kZjLNZbEiUU',
    externalIds: { youtubeVideoId: 'kZjLNZbEiUU' },
    durationSeconds: DOUG_WILSON_CONTROL_RUNTIME_SECONDS,
    contentType: 'podcast interview',
    metricsAsOf: '2026-11-29',

    credits: {
      host: 'Brad Onishi',
      guest: 'Phil Williams (News Channel 5 chief investigative reporter; Confront the Hate)',
      show: 'Straight White American Jesus',
      channel: 'Axis Mundi Network | SWAJ',
    },

    /** The chapter list as published, so the segments can be checked against it. */
    chapters: dougWilsonControlChapters.map((chapter) => ({
      id: chapter.id,
      title: chapter.title,
      startSeconds: chapter.startSeconds,
      endSeconds: chapter.endSeconds,
    })),

    /**
     * The argument, at its own standing. These are the speakers' readings, not findings:
     * the interview cites no survey, no study and no independently checked election result.
     */
    interpretations: [
      {
        id: 'I-1',
        claim:
          'Doug Wilson has lost control of the movement he built; his opening rebuke of ' +
          '"arrogant anti-semitism" is evidence of that loss, not a conversion.',
        statedAtSeconds: 834.399,
        standing:
          'The title claim, stated as Phil Williams\'s perception from the audience. The ' +
          'support is the conference programme and the younger pastors\' public dismissals, ' +
          'not a measurement of Wilson\'s authority.',
      },
      {
        id: 'I-2',
        claim:
          'The post-midterm mood among the younger Christian nationalists is not despair but a ' +
          'turn to "other means" — authoritarianism and political violence — and they regard ' +
          'Wilson as insufficiently radical.',
        statedAtSeconds: 218.292,
        standing:
          'Argued from the election-night livestream and the younger pastors\' posts. The ' +
          'record does not treat the 2026 result or the livestream as independently verified.',
      },
      {
        id: 'I-3',
        claim:
          'The "lesser magistrate" doctrine supplies a theological permission structure for ' +
          'violence; the respectable book and the untidy versions form a chain from argument ' +
          'to act.',
        statedAtSeconds: 1089.902,
        standing:
          'Phil Williams\'s reading of Righteous Violence and the Rench interview. The book\'s ' +
          'own argument is paraphrased, not adjudicated, and the causal claim is the speaker\'s.',
      },
      {
        id: 'I-4',
        claim:
          'The real generational wipeout is the GOP talent pipeline, which is filled with ' +
          'radicalized young men rather than the party\'s traditional recruits.',
        statedAtSeconds: 2707.521,
        standing:
          'Agreed by both speakers from their reporting and the Tennessee Heritage Association ' +
          'case. It is an interpretation of a staffing pattern, not a count.',
      },
    ],

    /**
     * The single track is demonstrably wrong in named places, and disagrees with the
     * published description about the organiser. Kept because a disagreement is a
     * measurement: it bounds how much of the transcript is verbatim.
     */
    captionArtifacts: dougWilsonControlCaptionArtifacts,

    verification: {
      performed: '2026-11-29',
      instruments: [
        'yt-dlp 2026.11.23 (standalone macOS binary) — info.json (videoDetails, chapters) and the en-orig auto-caption track',
        'YouTube auto-caption track en-orig (json3): 1,300 text events, 7,963 words; first cue 0.4 s, last cue 2,911.4 s',
        'YouTube auto-caption track en (json3): requested twice, HTTP 429 both times; not acquired',
        'Video description: conference, released books, names and links',
        'Wikipedia (read 2026-11-29) only to confirm naming years: Doug Wilson (born 1953), The Case for Christian Nationalism (Canon Press, 2022), Pete Hegseth (born 1980)',
      ],
      measured: {
        title: 'Doug Wilson Just Lost Control of His Own Movement',
        channel: 'Axis Mundi Network | SWAJ',
        handle: '@axismundinetwork',
        published: '2026-11-22T04:00:02Z',
        durationSeconds: DOUG_WILSON_CONTROL_RUNTIME_SECONDS,
        viewCountAtVerification: 39590,
        likeCountAtVerification: 869,
        chapterCount: 9,
        captionTracksAcquired: 1,
        lastCueSeconds: 2911.4,
      },
      scope: { startSeconds: 0, endSeconds: 2914 },
      confidence: 0.8,
      secondAttempt: {
        recommended: true,
        why:
          'Single auto-caption track — no cross-check; the secondary en track returned HTTP ' +
          '429 on two attempts.',
        what:
          'Acquire the en track when the rate limit clears, or ASR the quoted spans and ' +
          'record the model; the proper-noun artifacts are the places to re-check first.',
        attempted:
          'Requested the en track twice on 2026-11-29; HTTP 429 both times; not acquired.',
      },
      limits: [
        'One auto-caption track only (en-orig); the channel publishes no manual track and the secondary en track could not be fetched. Confidence is capped at 0.8 and no quotation has a cross-check for wording.',
        'Two speakers (Brad Onishi and Phil Williams). The track\'s ">>" markers often, but not reliably, mark a change of speaker; attributions follow the audible exchange and the description, and a disputed boundary is left unresolved.',
        'A cue start is where the engine began a phrase, not where a word begins; offset certainty is 0.8, about a third of a second.',
        'Proper nouns are frequently garbled in the single track: "theocrats" becomes "the ocrats", "Axis Mundi Media" becomes "Access Media Media", "Hegseth" becomes "Hexeph", "Carl Schmitt" becomes "Karl Schmidt", "Stephen Wolfe" becomes "Stephen Wolf" and then "William Wolf", "C.J. Engel" becomes "Engel"/"Engle"/"Anglin", and "Joel Webbon" becomes "Webbon"/"Webbin". The record uses the published description and the speakers\' repeated forms and keeps the disagreements as caption artifacts.',
        'The published description spells the organiser "Gabriel Wrench"; the caption track says "Rench" repeatedly, and Christ Church records a deacon named Gabriel Rench. The record uses "Rench" and keeps the disagreement.',
        'One cue renders as 12:60.0 in the parser because its start is 779.999 s; the record does not keyframe it and the epoch is unaffected.',
        'The video describes the 2026 midterms, an October 2026 conference and election-night reactions as its present. The record takes those as the speakers\' account, not as independently verified election results.',
        'View and like counts (39,590 / 869) are point-in-time reads, not properties of the work.',
        'Righteous Violence (Kenneth Hansen) has no publication year in the source, so it is not given an anchor id; American Caesar and the SWAJ podcast are referenced but likewise not anchored.',
        'No archive capture: the video is not in archive-sources.json, so no media was preserved and the source remains volatile.',
      ],
    },

    /** The presumption ledger for the anchors above. */
    presumed: dougWilsonControlPresumedAnchors.map((anchor) => ({
      universeId: anchor.realEventId,
      hydration: anchor.hydration,
      referredBy: DOUG_WILSON_CONTROL_UNIVERSE_ID,
      contributesCharge: false,
      revisitIf:
        'Author the work\'s or person\'s universe, then flip this anchor to hydration: ' +
        '"declared" — the suite fails while a declared id is still marked presumed.',
    })),

    uncertaintyNotes: [
      'Two speakers, one track: the record does not claim a verified speaker boundary for every line. Quoted speech is attributed to the person the exchange names, and no diarisation was attempted.',
      'The four anchors are presumed addresses, not verified links. The year in each id is a naming anchor (a birth year, a publication year, the conference year), not a keyframe.',
      'Righteous Violence is referenced but has no publication year in the source, so it was left out rather than given an invented id. American Caesar and the Straight White American Jesus podcast are referenced but not anchored for the same reason.',
      'The video is a current-events account: the 2026 midterm result, the conference programme and the livestream are reported as the speakers describe them, not independently verified here.',
      'The published description and the caption track disagree on the organiser\'s surname ("Wrench" vs "Rench"). The record follows the caption\'s repeated form and Christ Church\'s record, and does not resolve it further.',
    ],
  },

  connections: {
    natural: {
      parentUniverses: [CommonUniverseIds.US_GOVERNANCE],
    },
  },
} as unknown as Universe;
