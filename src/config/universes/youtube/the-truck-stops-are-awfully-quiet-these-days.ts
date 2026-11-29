import { KeyframeType, TimePrecision, Universe, UniverseType } from '../../../core/types';
import { CommonUniverseIds } from '../../../core/common-universe-ids';
import { dateToNanoseconds } from '../../../utils/temporal-conversion';

/**
 * The Truck Stops Are Awfully Quiet These Days... — The Enemy From Within (2026).
 *
 * A 22:52 video commentary published twelve days after the 2026 United States midterms.
 * The narrator is a working truck driver, and the work is built from what he says he sees
 * in the truck stops: the Trump hats, shirts and parking-lot sermons that were once wall
 * to wall are gone, and the movement that staged them has gone quiet. Around that
 * observation sit four supporting arguments — that MAGA votes against its own material
 * interests (healthcare, dental care), that the recent purge of immigrant drivers did not
 * improve native-born truckers' conditions, that the real damage came from Trump's trade
 * wars and an Iran war that pushed diesel to $6-8, and that "if I'm doing fine" is not a
 * reading of the economy. The prescription in the last chapter is deliberately illiberal:
 * he wants the people he calls too uninformed to participate to stay demoralised and stay
 * home.
 *
 * THE WORK IS THE UNIT. Every keyframe is addressed on the video's own clock, at
 * publication + offset, and every description says what the commentary says at that
 * point. Its characterisations and causal claims are recorded as the work's argument
 * (`metadata.interpretations`), not asserted here as findings about the people, the
 * industry or the midterm result.
 *
 * TIME BASE. `info.json` `timestamp` is 1795042818 (= 2026-11-18T23:00:18Z) and
 * `videoDetails.lengthSeconds` is 1372 (22:52). One runtime epoch runs from the
 * publication instant to publication + 1372 s. The channel publishes six gapless chapters;
 * they are used verbatim as the segments. Offsets are cue starts on the auto-caption
 * track, which resolves a line to about a third of a second. The track's first cue is at
 * 0.3 s and its last at 1,370.306 s; the file ends at 1,372 s, so the final segment runs
 * about 1.7 s past the last spoken cue.
 *
 * TWO TRACKS, ONE RENDERING. The workdir holds `en-orig` and `en`, but the two json3 files
 * are byte-identical (sha256 `170ae350446e9bded3ff3349f8fe0397d8986828`). The acquisition
 * counted two tracks and reported a 0.9 ceiling, and the record keeps that number; the
 * `limits` and `secondAttempt` say plainly that the pair is not an independent cross-check,
 * so no wording here has been checked against a second engine.
 *
 * ID: `series:the_truck_stops_are_awfully_quiet_these_days:2026`. `series:` is the
 * namespace the other YouTube works use, because `UniverseType` has no video-essay member;
 * the id is produced by `createSeriesUniverseId` and guarded by `isSeriesUniverseId` in the
 * test, not merely by `isValidUniverseId`.
 *
 * PRESUMED ANCHORS. The people, the event and the site the work leans on — Donald Trump,
 * Joe Biden, Ronald Reagan, the 2026 midterm elections and Fox News — are referenced and
 * declared nowhere in this corpus. Their ids are kept visible with `hydration:
 * 'presumed'` and `metadata.presumed` is the ledger of the same ids; the test pins that
 * each is still unregistered. The MAGA movement itself has no single defensible naming
 * year, so it gets no anchor and that omission is recorded in `uncertaintyNotes`.
 *
 * CONTAINMENT. One owner: the commentary is a member of the US governance container
 * (`history:us_governance:*`) because its subject is the conduct of American electoral
 * politics and the movement that just lost.
 *
 * Sources: the video's public metadata, description and auto-caption tracks
 * (`youtube:-osBiQmLGrs`), read 2026-11-29; Wikipedia REST summaries only to confirm the
 * anchors. See `metadata.verification` for the instruments and their limits.
 */

export const THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_UNIVERSE_ID =
  'series:the_truck_stops_are_awfully_quiet_these_days:2026';

/** Publication instant: 2026-11-18T23:00:18Z (epoch 1795042818). */
export const THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_PUBLISHED = dateToNanoseconds(
  new Date('2026-11-18T23:00:18Z'),
);

/** YouTube `videoDetails.lengthSeconds`. 1372 s = 22:52. */
export const THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_RUNTIME_SECONDS = 1372;

/** A runtime offset on the video's own clock: publication instant + mm:ss. */
const at = (seconds: number): bigint =>
  THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_PUBLISHED +
  BigInt(Math.round(seconds * 1000)) * 1_000_000n;

/**
 * The six chapters the channel publishes, in order and gapless.
 *
 * Read from the video's `chapters` list (info.json), not from the description text, and
 * exported so the segments, `metadata.chapters` and the test read one list. Ends are the
 * next chapter's start; the last end is the runtime.
 */
export const theTruckStopsAreAwfullyQuietTheseDaysChapters = [
  { id: 'maga_decline_observations', title: 'MAGA decline observations', startSeconds: 0, endSeconds: 230 },
  { id: 'trucking_industry_dynamics', title: 'Trucking industry dynamics', startSeconds: 230, endSeconds: 472 },
  { id: 'channel_support_and_updates', title: 'Channel support and updates', startSeconds: 472, endSeconds: 660 },
  { id: 'the_atmosphere_at_truck_stops', title: 'The atmosphere at truck stops', startSeconds: 660, endSeconds: 870 },
  { id: 'immigration_and_economy', title: 'Immigration and economy', startSeconds: 870, endSeconds: 1102 },
  { id: 'the_path_forward', title: 'The path forward', startSeconds: 1102, endSeconds: 1372 },
] as const;

/**
 * The people, event and site the commentary names, all referenced and none declared yet.
 *
 * The year in each id is the naming anchor — a birth year or lifespan for a person, the
 * election year for the event, the launch year for the channel — and never a keyframe.
 * Hydrating one means authoring its universe, not editing this file.
 */
export const theTruckStopsAreAwfullyQuietTheseDaysPresumedAnchors = [
  {
    realEventId: 'biography:donald_trump:1946-present',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'The movement\'s figure and the cause the commentary ultimately blames for the trade wars, the Iran war and the diesel prices that hurt trucking',
    ],
  },
  {
    realEventId: 'biography:joe_biden:1942-present',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'Named as the foil the truck-stop bars blamed while Trump was out of office ("if it wasn\'t for Joe Biden, we wouldn\'t be in this mess")',
    ],
  },
  {
    realEventId: 'biography:ronald_reagan:1911-2004',
    relationshipType: 'documents' as const,
    confidence: 0.85,
    hydration: 'presumed' as const,
    evidence: [
      'Named in the one historical aside: the window "after Reagan" and before Trump when rural America was convinced its vote did not matter',
    ],
  },
  {
    realEventId: 'history:2026_us_midterm_elections:2026',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'The precipitating event: the "Trump supporter crash out videos" are about "everything that just happened in the midterms", and the blue-state and women-governor claims are offered as its result',
    ],
  },
  {
    realEventId: 'tv:fox_news:1996',
    relationshipType: 'documents' as const,
    confidence: 0.85,
    hydration: 'presumed' as const,
    evidence: [
      'Named as what the truck-stop bar televisions carried instead of sports, and as the room\'s shared political soundtrack',
    ],
  },
];

/**
 * Places where the single rendering is demonstrably wrong, plus the one systematic
 * artifact of the track. There is no second rendering to compare against: `en` and
 * `en-orig` are the same bytes, so `en` repeats `enOrig` and the note says why. Kept
 * because a correction is a claim about the audio that a reader should be able to check.
 */
export const theTruckStopsAreAwfullyQuietTheseDaysCaptionArtifacts = [
  {
    atSeconds: 262.0,
    enOrig: 'if Donald Trump were to see power in this country',
    en: 'if Donald Trump were to see power in this country',
    reading: 'if Donald Trump were to seize power in this country',
    note:
      'The phrase is "seize power"; the engine dropped the "z" sound and wrote "see power". ' +
      'Both named tracks carry the same error because they are byte-identical.',
  },
  {
    atSeconds: 1141.2,
    enOrig: 'Plus the truck was gets a 2021',
    en: 'Plus the truck was gets a 2021',
    reading: 'Plus the truck is a 2021',
    note:
      'The sentence is a price aside: "Plus the truck is a 2021, and it was $40,000." The ' +
      'track writes "was gets", which is not a sentence; the repair is supported by the ' +
      'next cue, "$40,000".',
  },
  {
    atSeconds: 51.0,
    enOrig: 'of some [ __ ] MAGA dork that',
    en: 'of some [ __ ] MAGA dork that',
    reading: '[profanity masked as [ __ ] by the caption track]',
    note:
      'Every profanity in the track — including the thesis sentence — arrives as the token ' +
      '"[" "__" "]". This is a systematic rendering artifact, not a transcription of a ' +
      'spoken word; quotations in this record either preserve the token or mark the gap ' +
      'with an ellipsis rather than reconstruct the profanity.',
  },
];

export const theTruckStopsAreAwfullyQuietTheseDaysUniverse = {
  universeId: THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_UNIVERSE_ID,
  type: UniverseType.SERIES,

  identifiers: {
    primary: THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_UNIVERSE_ID,
    aliases: [
      'The Truck Stops Are Awfully Quiet These Days...',
      'The Enemy From Within — truck stops essay',
      'youtube:-osBiQmLGrs',
    ],
  },

  realityRelation: {
    type: 'interpretation',
    fictionalizationDegree: 0.0,
    realityAnchors: theTruckStopsAreAwfullyQuietTheseDaysPresumedAnchors,
  },

  attribution: {
    public_domain: false,
    copyright: {
      holders: ['The Enemy From Within (YouTube channel)'],
      year: 2026,
      status: 'active',
    },
    sources: [
      'YouTube -osBiQmLGrs — public metadata read 2026-11-29 (info.json, description, watch page)',
      'Auto-caption track en-orig (json3), 652 text events and 4,672 words; first cue 0:00.3, last cue 22:50.306',
      'Auto-caption track en (json3), byte-identical to en-orig (sha256 170ae350446e9bded3ff3349f8fe0397d8986828)',
      'Video description: chapter list, FreightWaves / The Trucker / EIA source links, support and Discord links',
    ],
    citations_required: true,
    usage_restrictions: [
      'Do not reproduce the audio or video. This module stores metadata, offsets and short quotations.',
      'Quotations are caption renderings, not a checked transcript. Wording, punctuation and profanity masking are the engine\'s.',
      'The commentary\'s characterisations and causal claims are recorded as the work\'s interpretation, not as findings about the people, the industry or the midterms.',
    ],
  },

  layers: [
    {
      layerId: 'primary_layer',
      type: 'primary',
      epochs: {
        runtime: {
          epochId: 'youtube:the_truck_stops_are_awfully_quiet_these_days:runtime',
          startTime: THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_PUBLISHED,
          endTime: at(THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_RUNTIME_SECONDS),
          precision: TimePrecision.SECOND,
          description:
            'The 1372 s runtime, from the measured upload instant. Offsets are cue starts ' +
            'on the auto-caption track; the first cue is 0.3 s, the last is 1370.306 s, and ' +
            'the file ends at 1372 s.',
        },
      },
    },
  ],

  epochs: {},

  temporalStructure: {
    segments: theTruckStopsAreAwfullyQuietTheseDaysChapters.map((chapter) => ({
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
          'Upload instant measured from the video\'s own metadata: 2026-11-18T23:00:18Z. ' +
          'Runtime 1372 s, six published chapters, two English caption tracks that hash ' +
          'identically.',
      },
      {
        id: 'opening_spectacle',
        timestamp: at(11.1),
        significance: 0.7,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['opening', 'maga_decline'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Opens on the pleasure of the spectacle: he is enjoying watching "the whole ' +
          'Donald Trump and MAGA Trump train come to a screeching halt right in front of ' +
          'us" and "the wheels fall off the entire" thing.',
      },
      {
        id: 'midterms_premise',
        timestamp: at(39.5),
        significance: 0.8,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['midterms', 'premise'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Names the precipitating event: the popular "Trump supporter crash out videos ' +
          'where they are coping with everything that just happened in the midterms". The ' +
          'rest of the essay reads the aftermath of that result.',
      },
      {
        id: 'trucker_vantage_point',
        timestamp: at(157.7),
        significance: 0.85,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['vantage_point', 'method'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'States the vantage point the whole work claims: "from my own perspective as a ' +
          'truck driver", watching what "used to be an absolute ... hellscape of Trump ' +
          'supporters" in the trucking industry.',
      },
      {
        id: 'something_is_changing',
        timestamp: at(204.3),
        significance: 0.7,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['maga_decline', 'observation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The question the video organises around: "something is changing within them", ' +
          'either because they have realised "the Trump train is over" or because they are ' +
          'ashamed — a shame he says is hard to find in a Trump supporter.',
      },
      {
        id: 'personal_toll',
        timestamp: at(231.8),
        significance: 0.6,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['personal_toll'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The cost to the narrator: "for the last 10 years of my life ... it has been an ' +
          'absolute ... nightmare out here" as a trucker whose personality was not Donald ' +
          'Trump.',
      },
      {
        id: 'vote_against_themselves',
        timestamp: at(403.1),
        significance: 0.9,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['self_harm', 'maga', 'healthcare'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The supporting argument that MAGA "also vote against themselves": they call ' +
          'healthcare socialism while being the population that most needs it, and so ' +
          '"vote against your own ... teeth".',
      },
      {
        id: 'most_need_healthcare',
        timestamp: at(429.5),
        significance: 0.7,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['healthcare', 'maga'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Restates the paradox: "The maga movement are the people that most need ' +
          'healthcare in this ... country" — diabetic, overweight, poor vision — and still ' +
          'reject it as socialism. The rotted teeth are offered as the visible result.',
      },
      {
        id: 'thesis_maga_dying_in_truck_stops',
        timestamp: at(471.5),
        significance: 1.0,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['thesis', 'maga_decline', 'truck_stops'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The thesis, stated: "what I\'m here to talk to you about today is that movement, ' +
          'that energy, all of that is absolutely ... dying in the truck stops all around ' +
          'America" — and he could not be more excited about it.',
      },
      {
        id: 'abrupt_end_prediction',
        timestamp: at(528.7),
        significance: 0.9,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['thesis_restated', 'prediction'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Restates the thesis as a prediction with an endpoint: "I believe that the MAGA ' +
          'movement is coming to a very very ... abrupt end in this country."',
      },
      {
        id: 'prediction_authority',
        timestamp: at(562.3),
        significance: 0.55,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['authority', 'prediction'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Claims standing for the prediction: after earlier calls that rural support was ' +
          'collapsing and that states would "turn ... blue", he says "that\'s how I earned ' +
          'the nickname Josh Trudamus" and that his predictions "carry a little weight".',
      },
      {
        id: 'aion_plug',
        timestamp: at(661.4),
        significance: 0.3,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['channel_support', 'plug'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The channel-support segment turns into a recruitment: he asks viewers to join ' +
          'his Discord and play the free MMO he calls "Aion II", insisting it "sounds ' +
          'sponsored, but it\'s not".',
      },
      {
        id: 'truck_stops_changing',
        timestamp: at(732.8),
        significance: 0.8,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['truck_stops', 'observation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Returns to the point: "things are really changing in the truck stops in the ' +
          'United States right now". The parking lot, the checkout line and the bar that ' +
          'were once wall-to-wall Trump talk are quiet.',
      },
      {
        id: 'fox_news_bars',
        timestamp: at(824.3),
        significance: 0.7,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['truck_stops', 'fox_news'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Describes the truck-stop bar as the place the politics was staged: the TVs ' +
          'carried Fox News rather than sports, the room went silent to listen to the ' +
          'hosts, then erupted against Joe Biden.',
      },
      {
        id: 'immigrant_scapegoat',
        timestamp: at(871.9),
        significance: 0.85,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['immigration', 'scapegoat'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Names the explanation he rejects: truckers "fall into the trap of it\'s the ' +
          'immigrant that\'s making my life harder", and the last two years, he says, ' +
          'proved that idea "completely and utterly full of" it.',
      },
      {
        id: 'immigration_policy',
        timestamp: at(905.4),
        significance: 0.7,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['immigration', 'policy'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Recounts the policies aimed at immigrant drivers — ICE operations in truck ' +
          'stops, English-language-proficiency roadside testing, and the cancellation of ' +
          'non-domiciled CDLs — while arguing that reading road signs, not fluency, is what ' +
          'the CDL test requires.',
      },
      {
        id: 'rules_for_thee',
        timestamp: at(979.2),
        significance: 0.8,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['hypocrisy', 'road_signs'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The "rules for the and not for me" charge: a homegrown driver speeding past a ' +
          '"trucks use left lane" sign is excused, while a driver with darker skin who makes ' +
          'a small error is said not to understand the signs.',
      },
      {
        id: 'purge_no_improvement',
        timestamp: at(1063.5),
        significance: 0.9,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['immigration', 'economy', 'finding'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The finding the immigration section builds to: after "a massive purge of actual ' +
          'immigrant drivers in the trucking industry", "it didn\'t get better for any of ' +
          'the truckers out here".',
      },
      {
        id: 'one_old_man',
        timestamp: at(1070.4),
        significance: 0.85,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['economy', 'trump'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The real cause, in his phrase: "one demented ... deranged ... elderly white man ' +
          'turns out is causing all the problems" in trucking — meaning Donald Trump, not ' +
          'the immigrants.',
      },
      {
        id: 'trade_war_and_iran',
        timestamp: at(1091.4),
        significance: 0.8,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['economy', 'war', 'diesel'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Specifies the causes: Trump\'s trade wars are "really detrimental to the trucking ' +
          'industry", and "Donald Trump\'s illegal war with Iran" has pushed diesel to "$6 ' +
          'up to $7 and even eight on the West Coast".',
      },
      {
        id: 'doing_fine_fallacy',
        timestamp: at(1118.1),
        significance: 0.8,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['maga', 'epistemics'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Names the reasoning error behind the silence: "MAGA brains" treat their own ' +
          'comfort as the economy — if "I\'m doing fine", then nothing is wrong.',
      },
      {
        id: 'not_the_economy',
        timestamp: at(1134.9),
        significance: 0.7,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['maga', 'epistemics'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The rebuttal in one line: "I\'m not the economy, stupid." A truck bought for ' +
          '$40,000 is not evidence about the freight market.',
      },
      {
        id: 'industry_toll_numbers',
        timestamp: at(1184.6),
        significance: 0.75,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['economy', 'numbers', 'uncertain'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The industry toll as he recalls it: "2,000" trucking companies (he immediately ' +
          'says he does not remember the figure), "over 100,000 independent owner ' +
          'operators leaving the industry", and companies filing bankruptcy.',
      },
      {
        id: 'eerie_silence',
        timestamp: at(1206.7),
        significance: 0.9,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['silence', 'observation', 'thesis_evidence'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The central observation stated plainly: American truck stops "have gone eerily, ' +
          'eerily ... silent when it comes to even referencing Donald Trump"; no hats, no ' +
          'shirts, no line-talk.',
      },
      {
        id: 'support_left_industry',
        timestamp: at(1255.4),
        significance: 0.85,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['support', 'decline'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The conclusion he draws: "The support for Donald Trump has left the trucking ' +
          'industry in massive massive ... numbers." He allows that it is not gone, only ' +
          '"quieted down".',
      },
      {
        id: 'course_forward',
        timestamp: at(1267.5),
        significance: 0.85,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['path_forward', 'prescription'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The prescription: what "may be the course forward" is for the people he calls ' +
          'too uninformed to participate to stay demoralised and stay home. He says he never ' +
          'wants to discourage voting, then asks them to "dip ... out of politics".',
      },
      {
        id: 'team_sport',
        timestamp: at(1330.0),
        significance: 0.8,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['maga', 'team_sport'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The diagnosis of why their silence is possible: MAGA "treats politics like a ' +
          'team sport", so losing demoralises rather than persuades. He wants them to "tuck ' +
          'their tails" and let the country get "back to a country that it\'s at least ' +
          'somewhat ... normal".',
      },
      {
        id: 'closing',
        timestamp: at(1356.2),
        significance: 0.5,
        certainty: 0.9,
        precision: TimePrecision.SECOND,
        tags: ['closing'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Closes on the observation the title names: "That\'s the video. I just wanted to ' +
          'tell you guys it\'s really really quieted down in these truck stops. It\'s ' +
          'peaceful once again."',
      },
    ],

    windows: { strategy: 'time_based' },
  },

  metadata: {
    canonicalName: 'The Truck Stops Are Awfully Quiet These Days...',
    description:
      'A 22:52 video commentary by a working truck driver arguing that the visible decline ' +
      'of Trump display and Trump talk in American truck stops is evidence the MAGA ' +
      'movement is ending. It supports that reading with claims that MAGA votes against its ' +
      'own interests, that purging immigrant drivers did not help native-born truckers, ' +
      'that trade wars and an Iran war drove diesel to $6-8, and that personal comfort is ' +
      'not an economic indicator; it closes with an anti-participation prescription for the ' +
      'voters he calls uninformed.',
    creators: ['The Enemy From Within'],
    released: new Date('2026-11-18T23:00:18Z'),
    cultural_significance: 0.3,
    significance:
      'A current-events commentary from a working-class, truck-driver vantage point, ' +
      'recorded as a datapoint of post-2026-midterm discourse on the American right and on ' +
      'the freight economy, not for influence or for the accuracy of its causal claims.',
    tags: [
      'youtube',
      'political-commentary',
      'maga',
      'trucking',
      'labor',
      'us-politics',
      '2026-midterms',
    ],
    platform: 'YouTube',
    externalId: '-osBiQmLGrs',
    externalIds: { youtubeVideoId: '-osBiQmLGrs' },
    durationSeconds: THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_RUNTIME_SECONDS,
    contentType: 'political commentary',
    metricsAsOf: '2026-11-29',

    /** The chapter list as published, so the segments can be checked against it. */
    chapters: theTruckStopsAreAwfullyQuietTheseDaysChapters.map((chapter) => ({
      id: chapter.id,
      title: chapter.title,
      startSeconds: chapter.startSeconds,
      endSeconds: chapter.endSeconds,
    })),

    /**
     * The argument, at its own standing. These are readings, not findings: the commentary
     * cites no survey, no dataset and no dated study of its own.
     */
    interpretations: [
      {
        id: 'I-1',
        claim:
          'The disappearance of Trump hats, shirts and parking-lot conversations from ' +
          'American truck stops is evidence that the MAGA movement is ending.',
        statedAtSeconds: 471.5,
        standing:
          'The work\'s thesis. The support is the narrator\'s personal observation as a ' +
          'truck driver; no survey, count or dataset is offered.',
      },
      {
        id: 'I-2',
        claim:
          'MAGA votes against its own material interests — most visibly by rejecting ' +
          'healthcare while being the population that most needs it.',
        statedAtSeconds: 403.1,
        standing:
          'A rhetorical claim supported by anecdote and characterisation. No health or ' +
          'voting data is cited; the claim is recorded as the work\'s position.',
      },
      {
        id: 'I-3',
        claim:
          'Purging immigrant drivers did not improve conditions for native-born truckers; ' +
          'the real damage came from trade wars and an Iran war that raised diesel prices.',
        statedAtSeconds: 1063.5,
        standing:
          'A causal claim drawn from the narrator\'s industry experience. The specific ' +
          'figures are recalled with admitted uncertainty ("was it 2,000 ... I don\'t ' +
          'remember"), and the war and price claims are the work\'s own assertions.',
      },
      {
        id: 'I-4',
        claim:
          'The preferred path forward is for rural Americans who believe their vote does ' +
          'not matter to stay demoralised and stay out of politics.',
        statedAtSeconds: 1267.5,
        standing:
          'An explicitly prescriptive and anti-participation argument, in tension with the ' +
          'narrator\'s stated reluctance to discourage voting. Recorded as the work\'s ' +
          'position, not as a recommendation of this record.',
      },
    ],

    /**
     * The single rendering is demonstrably wrong in named places, and it masks profanity
     * systematically. Kept because a correction is a measurement: it bounds how much of
     * the transcript is verbatim.
     */
    captionArtifacts: theTruckStopsAreAwfullyQuietTheseDaysCaptionArtifacts,

    verification: {
      performed: '2026-11-29',
      instruments: [
        'yt-dlp 2026.11.23 — info.json (videoDetails, chapters) and both auto-caption tracks',
        'YouTube auto-caption track en-orig (json3): 652 text events, 4,672 words; first cue 0.3 s, last cue 1,370.306 s',
        'YouTube auto-caption track en (json3): byte-identical to en-orig (sha256 170ae350446e9bded3ff3349f8fe0397d8986828); not an independent rendering',
        'read_captions.py --info / --words / --confidence / --gaps',
        'Video description: source links (FreightWaves, The Trucker, U.S. EIA), support and Discord links, hashtags',
        'Wikipedia REST summaries (read 2026-11-29) to confirm the subjects; naming years are the standard public dates (Trump born 1946, Biden born 1942, Reagan 1911-2004, Fox News launched 1996)',
      ],
      measured: {
        title: 'The Truck Stops Are Awfully Quiet These Days...',
        channel: 'The Enemy From Within',
        handle: '@EatingTheCats',
        published: '2026-11-18T23:00:18Z',
        durationSeconds: THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_RUNTIME_SECONDS,
        viewCountAtVerification: 312022,
        likeCountAtVerification: 10433,
        commentCountAtVerification: 1500,
        chapterCount: 6,
        captionTracksAcquired: 2,
        captionTracksByteIdentical: true,
        captionCues: 652,
        captionWords: 4672,
        firstCueSeconds: 0.3,
        lastCueSeconds: 1370.306,
      },
      scope: { startSeconds: 0, endSeconds: 1372 },
      confidence: 0.9,
      secondAttempt: {
        recommended: true,
        why:
          'The acquisition counted two English tracks and reported a 0.9 ceiling, but `en` ' +
          'and `en-orig` are byte-identical (sha256 170ae350...). In practice this is a ' +
          'single rendering: no wording, proper noun or number has a second engine to ' +
          'check it against.',
        what:
          'Acquire a genuinely independent rendering — ASR the quoted spans with a named ' +
          'model, or find a manual/second track — and re-check the caption artifacts first: ' +
          '"see power"/"seize power", "was gets a 2021", the garbled industry figures, and ' +
          'the proper nouns "Aion II" and "Josh Trudamus".',
        attempted:
          'Re-read both tracks on 2026-11-29 and compared them: the two json3 files are the ' +
          'same bytes, so the cross-check the two-track count implies does not exist. The ' +
          'duplicate is recorded rather than presented as agreement.',
      },
      limits: [
        'The transcript is a measurement, not a checked text: the cue starts, event counts and coverage above are the measurement; the wording is the engine\'s.',
        'The two named English tracks are byte-identical (sha256 170ae350446e9bded3ff3349f8fe0397d8986828). The 0.9 confidence is the acquisition\'s two-track ceiling; it is not a proven cross-check, and no quotation has an independent second rendering.',
        'Both tracks are automatic; the channel publishes no manual track. Word order is reliable; punctuation, quotation marks and profanity masking are the engine\'s.',
        'A cue start is where the engine began a phrase, not where a word begins; offset certainty is 0.9, about a third of a second.',
        'The engine replaces every profanity with the token "[ __ ]", including in the thesis sentence. The record preserves the token or marks the gap with an ellipsis; it does not reconstruct the spoken profanity.',
        'The narrator recalls figures rather than citing them: "the what, 2,000, was it 2,000 trucking companies? Now I don\'t remember" and "over 100,000 independent owner operators". The numbers are the work\'s recollection, not a measured series.',
        'The commentary asserts a 2026 midterm result, a Trump "war with Iran", and diesel at $6-8. These are the narrator\'s account of current events; the record does not independently verify them.',
        'The chapter titles are the channel\'s; the first two are looser than the content beneath them (the "Trucking industry dynamics" chapter is mostly a healthcare and dental-care digression), but they are used verbatim as the brief requires.',
        'The last spoken cue is at 1,370.306 s and the file ends at 1,372 s; the final 1.7 s are not speech.',
        'View, like and comment counts (312,022 / 10,433 / 1,500) are point-in-time reads, not properties of the work.',
        'Proper nouns used once — the game "Aion II" and the self-given nickname "Josh Trudamus" — are single-source renderings. The nickname is plausibly a "Josh + Nostradamus" portmanteau, but the spelling is not checkable from the track and is left as rendered.',
        'No archive capture: the video is not in archive-sources.json, so no media was preserved and the source remains volatile.',
      ],
    },

    /** The presumption ledger for the anchors above. */
    presumed: theTruckStopsAreAwfullyQuietTheseDaysPresumedAnchors.map((anchor) => ({
      universeId: anchor.realEventId,
      hydration: anchor.hydration,
      referredBy: THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_UNIVERSE_ID,
      contributesCharge: false,
      revisitIf:
        'Author the person\'s, event\'s or channel\'s universe, then flip this anchor to ' +
        'hydration: "declared" — the suite fails while a declared id is still marked ' +
        'presumed.',
    })),

    uncertaintyNotes: [
      'One narrator, so there is no speaker-attribution problem: every line is the essayist\'s except the quoted Trump/MAGA-culture material he describes, which neither track delimits.',
      'The five anchors are presumed addresses, not verified links. The year in each id is a naming anchor (a birth year or lifespan, the election year, the launch year), not a keyframe.',
      'The MAGA movement itself is referenced constantly but has no single defensible naming year — the slogan runs from Reagan\'s 1980 campaign to Trump\'s 2015 campaign — so it was left out rather than given an invented year. Its figure is anchored as biography:donald_trump:1946-present.',
      'The two-track acquisition is nominal: the files are byte-identical. Read the 0.9 confidence as an upper bound the acquisition reported, not as two agreeing engines.',
      'The video is a current-events account: the 2026 midterm result, the Iran war and the diesel prices are reported as the narrator describes them, not independently verified here.',
      'The work\'s prescription is illiberal in its own words (it asks some voters to stay home). It is recorded as the work\'s position at I-4, not endorsed or softened.',
    ],
  },

  connections: {
    natural: {
      parentUniverses: [CommonUniverseIds.US_GOVERNANCE],
    },
  },
} as unknown as Universe;
