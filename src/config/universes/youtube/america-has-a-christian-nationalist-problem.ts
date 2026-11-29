import { KeyframeType, TimePrecision, Universe, UniverseType } from '../../../core/types';
import { CommonUniverseIds } from '../../../core/common-universe-ids';
import { dateToNanoseconds } from '../../../utils/temporal-conversion';

/**
 * America Has a Christian Nationalist Problem — LJ (2026).
 *
 * A 51:10 video essay built around one weekend: the "Christ is King: America after Trump"
 * conference at the Irving Convention Center outside Dallas, November 12-14 2026, also
 * called the NXR Conference. The essay's argument is that the conference is not a curiosity
 * but a readable sample of a much larger politics. Its rhetoric — Christian nationalism,
 * "race realism", patriarchy and antisemitism — already has the sympathy of roughly one in
 * three Americans in the survey the essay cites; the same language appears in state law and
 * in the manifestos of mass shooters; and one of the movement's church networks has a branch
 * in Washington because its members took government jobs, including a Secretary of Defense.
 * The essay also separates the "new Christian right" into two camps that fight over Israel
 * and agree on almost everything else, and closes by reading the whole weekend as a
 * repackaged 1930s America First politics and its organisers as grifters rather than pastors.
 *
 * THE WORK IS THE UNIT. Every keyframe is addressed on the video's own clock, at publication
 * + offset, and every description is what the essay says at that point. The argument is
 * recorded as the work's interpretation (`metadata.interpretations`), not asserted here as a
 * finding about American religion or politics.
 *
 * TIME BASE. `info.json` `timestamp` is 1795129883 (= 2026-11-19T23:11:23Z) and
 * `videoDetails.lengthSeconds` is 3070 (51:10). The channel publishes fifteen gapless
 * chapters; they are exported below and the segments and metadata copy are derived from
 * them, so the two cannot drift. The single auto-caption track `en-orig` carries 1,432 text
 * events and 9,420 words; its first cue is at 4.0 s and its last at 3,060.195 s (51:00.2).
 * The last spoken cue is at 3,050.8 s (50:50.8); the final event is a `[music]` cue, and the
 * file ends at 3,070 s. Every offset is a cue start from that one track, which resolves a
 * line to about a third of a second.
 *
 * The secondary English track was requested and not acquired: yt-dlp exited 1 after an
 * HTTP 429 on `en`, and only `en-orig` landed. The transcript is therefore single-source.
 * `certainty` is 0.8 on cue-derived offsets and 1.0 on the metadata-derived publication
 * instant; `verification.confidence` is 0.8 for the same reason, and `secondAttempt` is a
 * recorded recommendation rather than a completed check. The places where the single track
 * is demonstrably wrong are kept as caption artifacts: the host's surname is rendered
 * "Webbin", "Webbman" and even "Joel women" for Joel Webbon; "Brenton Tarrant" becomes
 * "Britain Tarant"; "Hegseth" becomes "Hexath" and "Hexa"; "Mein Kampf" becomes "mine comp"
 * and "Minecomf"; and so on.
 *
 * ID: `series:america_has_a_christian_nationalist_problem:2026`. `series:` is the namespace
 * the other YouTube works use, because `UniverseType` has no video-essay member; the id is
 * produced by `createSeriesUniverseId` and guarded by `isSeriesUniverseId` in the test, not
 * merely by `isValidUniverseId`.
 *
 * PRESUMED ANCHORS. The people, works and events the essay reads are referenced and
 * declared nowhere in this corpus. Their ids are kept visible with `hydration: 'presumed'`
 * and `metadata.presumed` is the ledger of the same ids; the test pins that each is still
 * unregistered. The year in each id is a naming anchor (a birth year for a person, a
 * publication year for a book, the event year for an event), never a keyframe. References
 * without a defensible year in the source — Joel Webbon himself, John Hagee, David Lane,
 * White Genocide, The Silent Jihad, The Hyphenated Heresy, 19 Reasons to Repeal the 19th
 * Amendment, Run, Hide, Fight: Infidels and Southern Slavery as It Was — are left out of the
 * ledger and noted in `uncertaintyNotes` rather than given an invented id.
 *
 * CONTAINMENT. One owner: the essay is a member of the US governance container because its
 * subject is the American religious right and the party and government it is reshaping.
 *
 * Sources: the video's public metadata and its `en-orig` auto-caption track
 * (`youtube:N_2BOQ7Xa3Q`), read 2026-11-29; Wikipedia only to confirm naming years. See
 * `metadata.verification` for the instruments and their limits.
 */

export const AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_UNIVERSE_ID =
  'series:america_has_a_christian_nationalist_problem:2026';

/** Publication instant from `info.json` timestamp 1795129883. */
export const AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_PUBLISHED = dateToNanoseconds(
  new Date('2026-11-19T23:11:23Z'),
);

/** YouTube `videoDetails.lengthSeconds`. 3,070 s = 51:10. */
export const AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_RUNTIME_SECONDS = 3070;

/** A runtime offset on the video's own clock: publication instant + mm:ss. */
const at = (seconds: number): bigint =>
  AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_PUBLISHED +
  BigInt(Math.round(seconds * 1000)) * 1_000_000n;

/**
 * The fifteen chapters the channel publishes, in order and gapless, verbatim.
 *
 * Read from the video's `chapters` list (info.json), not from the description text, and
 * exported so the segments and the test read one list. Ends are the next chapter's start;
 * the last end is the runtime.
 */
export const americaHasAChristianNationalistProblemChapters = [
  {
    id: 'nxr_conference_overview',
    title: 'NXR conference overview',
    startSeconds: 0,
    endSeconds: 23,
  },
  {
    id: 'ideology_of_the_conference',
    title: 'Ideology of the conference',
    startSeconds: 23,
    endSeconds: 285,
  },
  {
    id: 'organizational_structure',
    title: 'Organizational structure',
    startSeconds: 285,
    endSeconds: 408,
  },
  {
    id: 'literature_and_messaging',
    title: 'Literature and messaging',
    startSeconds: 408,
    endSeconds: 545,
  },
  {
    id: 'extremist_rhetoric_and_sales',
    title: 'Extremist rhetoric and sales',
    startSeconds: 545,
    endSeconds: 768,
  },
  {
    id: 'political_context',
    title: 'Political context',
    startSeconds: 768,
    endSeconds: 860,
  },
  {
    id: 'audience_demographics',
    title: 'Audience demographics',
    startSeconds: 860,
    endSeconds: 1135,
  },
  {
    id: 'connections_to_government',
    title: 'Connections to government',
    startSeconds: 1135,
    endSeconds: 1440,
  },
  {
    id: 'two_camps_of_christian_rights',
    title: 'Two camps of Christian rights',
    startSeconds: 1440,
    endSeconds: 1765,
  },
  {
    id: 'anti_israel_rhetoric',
    title: 'Anti-Israel rhetoric',
    startSeconds: 1765,
    endSeconds: 2019,
  },
  {
    id: 'opening_night_at_nxr',
    title: 'Opening night at NXR',
    startSeconds: 2019,
    endSeconds: 2250,
  },
  {
    id: 'alex_jones_appearance',
    title: "Alex Jones's appearance",
    startSeconds: 2250,
    endSeconds: 2372,
  },
  {
    id: 'closing_keynote_by_fuentes',
    title: 'Closing keynote by Fuentes',
    startSeconds: 2372,
    endSeconds: 2640,
  },
  {
    id: 'hitler_and_christian_sharia',
    title: 'Hitler and Christian Sharia',
    startSeconds: 2640,
    endSeconds: 2916,
  },
  {
    id: 'historical_parallels',
    title: 'Historical parallels',
    startSeconds: 2916,
    endSeconds: 3070,
  },
] as const;

/**
 * The people, works and events the essay reads, all referenced and none declared yet.
 *
 * The year in each id is the naming anchor — a birth year for a person, a publication year
 * for a book, the event year for an event — and never a keyframe. Hydrating one means
 * authoring its universe, not editing this file.
 */
export const americaHasAChristianNationalistProblemPresumedAnchors = [
  {
    realEventId: 'history:nxr_conference:2026',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'The work\'s subject: "Christ is King, America after Trump", also called the NXR Conference, at the Irving Convention Center, November 12-14 2026',
    ],
  },
  {
    realEventId: 'biography:nick_fuentes:1998-present',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'The undisclosed closing speaker, introduced as 28, from Chicago, host of America First since 2017',
    ],
  },
  {
    realEventId: 'biography:alex_jones:1974-present',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'The opening keynote: founder of Infowars, who called Sandy Hook a hoax and whose company helped pay for the January 6 rally',
    ],
  },
  {
    realEventId: 'biography:doug_wilson:1953-present',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'Co-founder of the Communion of Reformed Evangelical Churches, the network the Secretary of Defense\'s church belongs to; the essay reads his slavery booklet and his 19th Amendment position',
    ],
  },
  {
    realEventId: 'biography:pete_hegseth:1980-present',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'The Secretary of Defense, a member of Pilgrim Hill Reformed Fellowship and "a proud member" of a church affiliated with Doug Wilson',
    ],
  },
  {
    realEventId: 'book:the_handmaids_tale:1985',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'The image Fuentes says outsiders have of Christian nationalism: Atwood\'s novel about a Christian theocracy that strips women of jobs, money and the vote',
    ],
  },
  {
    realEventId: 'book:the_age_of_entitlement:2020',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'The intellectual source the essay names for Fuentes\'s "civil rights constituted America": Caldwell\'s argument that civil-rights law became a rival constitution',
    ],
  },
  {
    realEventId: 'book:mein_kampf:1925',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'Named as the text where "poisoning the blood" is almost word for word the language the essay compares to the conference and the polls; also the book Webbon asks Fuentes whether he has read',
    ],
  },
  {
    realEventId: 'history:unite_the_right_rally:2017',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'Named as the Charlottesville rally where League of the South members marched and where James Alex Fields Jr. drove into a crowd',
    ],
  },
  {
    realEventId: 'history:january_6_capitol_attack:2021',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'Named twice: Fuentes\'s followers chanted "Christ is king" outside the Capitol, and Alex Jones was on the grounds and his company helped pay for the rally',
    ],
  },
  {
    realEventId: 'history:german_american_bund_rally:1939',
    relationshipType: 'documents' as const,
    confidence: 0.85,
    hydration: 'presumed' as const,
    evidence: [
      'The essay\'s historical parallel: about 20,000 people at Madison Square Garden beneath a Washington portrait flanked by swastikas, organised by the German-American Bund',
    ],
  },
];

/**
 * Places where the single caption track is demonstrably wrong. Kept as artifacts because a
 * corrected token is a claim about the audio a reader should be able to check, and because
 * the count bounds how much of the transcript is verbatim.
 *
 * There is no second track to compare against: the secondary `en` track returned HTTP 429.
 * `en` is null here to say that, rather than to imply agreement.
 */
export const americaHasAChristianNationalistProblemCaptionArtifacts = [
  {
    atSeconds: 8.0,
    enOrig: 'pastor named Joel Webbin held a',
    en: null,
    reading: 'Joel Webbon',
    note:
      'The host\'s surname is garbled three ways in the track: "Webbin" at 8.0 s, ' +
      '"Webbman" at 5:11.0 and "Joel women" at 33:41.1. The record uses "Joel Webbon", ' +
      'the form the sibling record for the Doug Wilson interview also uses.',
  },
  {
    atSeconds: 599.6,
    enOrig: 'French writer named Renard Camu in his',
    en: null,
    reading: 'Renaud Camus',
    note:
      'The author of the 2011 book the essay calls the source of the great-replacement ' +
      'idea is Renaud Camus; the track anglicises and truncates both names.',
  },
  {
    atSeconds: 608.6,
    enOrig: 'Tarant murdered 51 Muslims at Tumos in',
    en: null,
    reading: 'Brenton Tarrant murdered 51 Muslims at two mosques in Christchurch',
    note:
      'Three errors in one sentence: the Christchurch killer\'s first name is lost, ' +
      '"two mosques" becomes "Tumos", and the next cue renders Christchurch as ' +
      '"Christurch". The record uses the corrected reading and does not keyframe the ' +
      'garbled token.',
  },
  {
    atSeconds: 617.7,
    enOrig: 'Crucius drove to a Walmart in El Paso,',
    en: null,
    reading: 'Patrick Crusius',
    note: 'The El Paso killer is Patrick Crusius; the track drops the "s".',
  },
  {
    atSeconds: 639.3,
    enOrig: 'Then in 2019, John Ernest attacked a',
    en: null,
    reading: 'John Earnest',
    note:
      'The Poway synagogue killer is John Earnest. The next cue also renders the town as ' +
      '"Powe, California"; the essay says "Poway" later when it names the Chabad synagogue.',
  },
  {
    atSeconds: 646.1,
    enOrig: 'Payton Kendron killed 10 black people at a top',
    en: null,
    reading: 'Payton Gendron ... at a Tops supermarket',
    note:
      'The Buffalo killer is Payton Gendron and the store is Tops. The track writes ' +
      '"Kendron" and "top"; the same killer is closer to correct later, as "Pton Gendron".',
  },
  {
    atSeconds: 1140.1,
    enOrig: 'Defense, Pete Hexath, or the Secretary',
    en: null,
    reading: 'Pete Hegseth',
    note:
      'The same name is garbled throughout: "Hexus Church" at 19:09.0, "Hexa reposted" at ' +
      '21:53.5 and "Heg said has stated" at 22:12.1. The record uses Hegseth.',
  },
  {
    atSeconds: 1568.7,
    enOrig: 'this is John Heg, pastor of the',
    en: null,
    reading: 'John Hagee',
    note:
      'The Cornerstone Church pastor is John Hagee. The track renders the name "Heg", then ' +
      '"John Higgi" at 26:10.8 and "Haggi theology" at 26:33.3.',
  },
  {
    atSeconds: 976.1,
    enOrig: 'for word for what Hitler wrote in mine',
    en: null,
    reading: 'Mein Kampf',
    note:
      'The next cue continues "comp about Jews"; the book is Mein Kampf. The same title is ' +
      'rendered "Minecomf" at 45:00.9, when Webbon asks Fuentes whether he has read it.',
  },
  {
    atSeconds: 1901.4,
    enOrig: 'Ter Carlson sitting across from Nick Fuentes',
    en: null,
    reading: 'Tucker Carlson',
    note:
      'The host is Tucker Carlson; the track drops the first syllable. Fuentes is also ' +
      'rendered "Fentes" at 48:20.3.',
  },
  {
    atSeconds: 2341.1,
    enOrig: 'His fans call themselves gropers',
    en: null,
    reading: 'groypers',
    note:
      'Fuentes\'s followers are "groypers", after the cartoon frog. The track alternates ' +
      'between "gropers", "Gorders", "Gorbers" and "groper" for the same word.',
  },
  {
    atSeconds: 2511.3,
    enOrig: 'marchers on the Edund Pettis Bridge in',
    en: null,
    reading: 'Edmund Pettus Bridge',
    note: 'The Selma bridge is the Edmund Pettus Bridge; the track garbles both words.',
  },
  {
    atSeconds: 2587.7,
    enOrig: 'Margaret me. Never doubt that a small',
    en: null,
    reading: 'Margaret Mead',
    note:
      'The anthropologist is Margaret Mead. The essay quotes the shape of her line and says ' +
      'Fuentes swaps "thoughtful" for "fanatics" and "committed" for "martyrs".',
  },
  {
    atSeconds: 2889.2,
    enOrig: 'about the Handmmaid\'s Tail image problem',
    en: null,
    reading: 'The Handmaid\'s Tale',
    note:
      'The essay names the novel correctly at 41:30.2; this later reference is garbled in ' +
      'both words. The record uses the earlier, correct rendering.',
  },
  {
    atSeconds: 2933.0,
    enOrig: 'The organizers, the German-American bun,',
    en: null,
    reading: 'the German-American Bund',
    note: 'The organisation is the German-American Bund; the track drops the final "d".',
  },
  {
    atSeconds: 2940.9,
    enOrig: 'And the leader, Fritzkun, went to',
    en: null,
    reading: 'Fritz Kuhn',
    note: 'The Bund\'s leader was Fritz Kuhn; the track runs the two names together.',
  },
  {
    atSeconds: 2955.3,
    enOrig: 'Charles Lindberg, was the face of a',
    en: null,
    reading: 'Charles Lindbergh',
    note: 'The aviator is Charles Lindbergh; the track drops the final "h".',
  },
];

export const americaHasAChristianNationalistProblemUniverse = {
  universeId: AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_UNIVERSE_ID,
  type: UniverseType.SERIES,

  identifiers: {
    primary: AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_UNIVERSE_ID,
    aliases: [
      'America Has a Christian Nationalist Problem',
      'LJ — NXR conference essay',
      'youtube:N_2BOQ7Xa3Q',
    ],
  },

  realityRelation: {
    type: 'interpretation',
    fictionalizationDegree: 0.0,
    realityAnchors: americaHasAChristianNationalistProblemPresumedAnchors,
  },

  attribution: {
    public_domain: false,
    copyright: {
      holders: ['LJ (YouTube channel)'],
      year: 2026,
      status: 'active',
    },
    sources: [
      'YouTube N_2BOQ7Xa3Q — public metadata via info.json, read 2026-11-29 (timestamp 1795129883, duration 3070, fifteen chapters)',
      'Auto-caption track en-orig (json3): 1,432 text events, 9,420 words; first cue 4.0 s, last cue 3,060.195 s',
      'YouTube auto-caption track en (json3): requested, HTTP 429; not acquired. No manual track is published.',
      'Video description: the chapter list, conference name and speaker credits',
      'Wikipedia REST summaries (read 2026-11-29) to confirm naming years: Nick Fuentes (born 1998), Alex Jones (born 1974), Doug Wilson (born 1953), Pete Hegseth (born 1980), Mein Kampf (1925), January 6 Capitol attack (2021)',
    ],
    citations_required: true,
    usage_restrictions: [
      'Do not reproduce the audio or video. This module stores metadata, offsets and short quotations.',
      'Quotations are caption renderings, not a checked transcript. With one track there is no cross-check for wording.',
      'The essay\'s claims about the conference, the movement, the government connections and the historical parallels are the creator\'s account, recorded as interpretations rather than findings.',
    ],
  },

  layers: [
    {
      layerId: 'primary_layer',
      type: 'primary',
      epochs: {
        runtime: {
          epochId:
            'youtube:america_has_a_christian_nationalist_problem:runtime',
          startTime: AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_PUBLISHED,
          endTime: at(AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_RUNTIME_SECONDS),
          precision: TimePrecision.SECOND,
          description:
            'The 3,070 s runtime, from the measured upload instant. Offsets are cue starts ' +
            'on the single auto-caption track; the last spoken cue is at 3,050.8 s ' +
            '(50:50.8), the final event is a [music] cue at 3,060.195 s (51:00.2), and the ' +
            'file ends at 3,070 s.',
        },
      },
    },
  ],

  epochs: {},

  temporalStructure: {
    segments: americaHasAChristianNationalistProblemChapters.map((chapter) => ({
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
          'Upload instant measured from the video\'s own metadata: 2026-11-19T23:11:23Z. ' +
          'Runtime 3,070 s (51:10), fifteen published chapters, one auto-caption track.',
      },
      {
        id: 'conference_intro',
        timestamp: at(4.0),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['framing', 'conference', 'opening'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Opens on the event: from November 12th to the 14th, a Texas pastor named Joel ' +
          'Webbon held a conference at the Irving Convention Center outside Dallas — ' +
          '"Christ is King, America after Trump", also known as the NXR Conference — three ' +
          'days, eleven announced speakers and one surprise guest, tickets $250.',
      },
      {
        id: 'lineup_doubt',
        timestamp: at(27.1),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['lineup', 'criticism', 'framing'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Reports the scepticism that met the lineup before the event: it "doesn\'t seem ' +
          'very Christianesque" — Alex Jones, a Florida governor candidate, and a British ' +
          'priest who lost his licence for mimicking Elon Musk\'s salute.',
      },
      {
        id: 'contract_promise',
        timestamp: at(88.0),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['rhetoric', 'contract', 'framing'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The host\'s answer to critics: every speaker signed a contract about "the ' +
          'rhetoric and verbiage that they use". The essay\'s reply is that having to make ' +
          'a guest sign a contract already tells you what they were going to say.',
      },
      {
        id: 'pillars_clip',
        timestamp: at(191.4),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['ideology', 'clip', 'programme'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'A clip of the host\'s stump speech fixes the conference\'s programme: "American ' +
          'sovereignty", "race realism" and "masculine leadership, men doing what they\'ve ' +
          'been designed by God to do, and women cheerful and happy in the home".',
      },
      {
        id: 'thesis_doesnt_stay_on_stage',
        timestamp: at(263.7),
        significance: 1.0,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['thesis', 'conference', 'consequence'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The thesis, stated: what these men say on stage "doesn\'t stay on stage". It ' +
          'shows up in the polls, in state law, in manifestos written by men with rifles, ' +
          'and in a speech a few feet from the Secretary of Defense; the conference is the ' +
          'entry point, not the whole story.',
      },
      {
        id: 'nxr_structure',
        timestamp: at(305.8),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['organisation', 'nxr', 'structure'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Names the organisation: NXR stands for "new Christian right"; NXR Studios is a ' +
          'media company run by Joel Webbon, who is also pastor of a Reformed Baptist church ' +
          'in Texas and president of Right Response Ministries.',
      },
      {
        id: 'only_charity_visible',
        timestamp: at(373.3),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['money', 'charity', 'transparency'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The financial structure: a church, a media company and a charity share one man ' +
          'at the top. Only the charity files public numbers — around $400,000 in revenue, ' +
          'Webbon listed as taking nothing — while the for-profit company that sells the ' +
          '$10-a-month app and the $250 tickets keeps its books closed.',
      },
      {
        id: 'four_books',
        timestamp: at(429.5),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['books', 'messaging', 'merchandise'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Early registration came with two signed NXR books chosen from four: The ' +
          'Hyphenated Heresy, The Silent Jihad, White Genocide and 19 Reasons to Repeal the ' +
          '19th Amendment; all four sell for $19.99 in the shop.',
      },
      {
        id: 'hyphenated_heresy',
        timestamp: at(443.6),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['books', 'antisemitism', 'language'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Reads the first book: The Hyphenated Heresy argues the hyphen in ' +
          '"Judeo-Christian" bound modern faith to political Zionism — that Christians ' +
          'should not have to share a hyphen with Jews.',
      },
      {
        id: 'silent_jihad',
        timestamp: at(474.2),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['books', 'islamophobia', 'messaging'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Reads the second: The Silent Jihad says Islam advances through grooming gangs, ' +
          'Sharia councils and demographic change, and that nations without Christian faith ' +
          'at their borders, laws and pulpits will be "remade in Islam\'s image".',
      },
      {
        id: 'same_story_about_muslims',
        timestamp: at(527.2),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['books', 'camps', 'convergence'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The point of the pairing: the pro-Israel and anti-Israel camps fight each other ' +
          'but tell "the exact same story" about Muslims — a quiet takeover and leaders too ' +
          'weak to stop it.',
      },
      {
        id: 'white_genocide_book',
        timestamp: at(551.3),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['books', 'race', 'replacement'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Reads the third book: White Genocide, by Webbon with Jordan Hall, calls mass ' +
          'immigration, demographic replacement and anti-white racism a "deliberate ' +
          'coordinated assault on white western nations".',
      },
      {
        id: 'david_lane_fourteen_words',
        timestamp: at(567.5),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['race', 'provenance', 'violence'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Traces the phrase to neo-Nazi David Lane, author of the "white genocide ' +
          'manifesto" and the "14 words", a member of The Order, which murdered the Jewish ' +
          'radio host Alan Berg in Denver in 1984 — the man whose phrase is on the cover of ' +
          'the pastor\'s book.',
      },
      {
        id: 'manifesto_pipeline',
        timestamp: at(608.6),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['violence', 'manifestos', 'consequence'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The violent pipeline the language feeds: Brenton Tarrant at Christchurch (51 ' +
          'Muslims), Patrick Crusius at El Paso (23, mostly Hispanic), Robert Bowers at the ' +
          'Tree of Life synagogue (11), John Earnest at Poway, and Payton Gendron at Buffalo ' +
          '(10) — manifestos that cite one another.',
      },
      {
        id: 'host_name_on_white_genocide',
        timestamp: at(664.9),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['books', 'host', 'proximity'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The essay\'s turn: the host of a Christian conference in the same state as the ' +
          'El Paso Walmart has his name on the cover of a book called White Genocide, and is ' +
          'handing it out as a ticket bonus.',
      },
      {
        id: 'nineteenth_amendment_book',
        timestamp: at(672.8),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['books', 'patriarchy', 'suffrage'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The fourth book, Dale Partridge\'s 19 Reasons to Repeal the 19th Amendment, ' +
          'argues women\'s suffrage was "a serious mistake for both the nation and the ' +
          'church"; the essay says the book signals to the room that wanting women out of ' +
          'politics is biblical, not extreme.',
      },
      {
        id: 'timed_after_midterms',
        timestamp: at(770.2),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['timing', 'midterms', 'politics'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The timing was deliberate: Webbon said in May that the conference was scheduled ' +
          'right after the midterms. The midterms did not go his side\'s way.',
      },
      {
        id: 'blue_wave_context',
        timestamp: at(806.0),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['midterms', 'context', 'texas'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The political context: on November 3rd Democrats took back the House and Senate, ' +
          'and Texas elected Democrat James Talarico to the Senate — a blue wave a week ' +
          'before the conference.',
      },
      {
        id: 'america_after_trump',
        timestamp: at(824.7),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['succession', 'trump', 'framing'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          '"America after Trump" means the room trying to define "what the right looks ' +
          'like once Trump is gone", and these men want to be the answer.',
      },
      {
        id: 'prri_measurement',
        timestamp: at(871.5),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['survey', 'prri', 'evidence'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Introduces the evidence that this is not a few hundred men in a convention ' +
          'centre: PRRI has measured Christian nationalism for years with five questions — ' +
          'a Christian nation, law based on Christian values, Christian identity as a ' +
          'condition of being American.',
      },
      {
        id: 'one_in_three',
        timestamp: at(894.5),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['survey', 'prevalence', 'parties'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The PRRI distribution: 11% adherent and 21% sympathisers, roughly one in three ' +
          'Americans; in 2023 nearly two-thirds of white evangelical Protestants and more ' +
          'than half of Republicans were adherent or sympathetic.',
      },
      {
        id: 'prri_language',
        timestamp: at(922.6),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['survey', 'language', 'replacement'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The conference\'s language in the survey: 68% of adherents agree immigrants are ' +
          '"invading" and "replacing"; 69% agree they are "poisoning the blood"; 72% agree ' +
          'society is "too soft and feminine".',
      },
      {
        id: 'mein_kampf_echo',
        timestamp: at(976.1),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['language', 'history', 'comparison'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Notes that "poisoning the blood" is almost word for word what Hitler wrote in ' +
          'Mein Kampf about Jews poisoning the blood of the German people; the essay reads ' +
          'the poll language as continuous with the stage.',
      },
      {
        id: 'young_men_in_seats',
        timestamp: at(996.1),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['audience', 'gender', 'religion'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Who is in the seats: footage shows a lot of young men, matching a reversal in ' +
          'American churches — young women leaving because they feel like second-class ' +
          'members, young men arriving.',
      },
      {
        id: 'sales_pitch',
        timestamp: at(1038.7),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['recruitment', 'grievance', 'pitch'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The recruitment pitch, named: "You\'re not a loser. You\'re the heir of Western ' +
          'civilisation, and the reason your life sucks is because of feminists, ' +
          'immigrants, and Jews." Nothing wrong is your fault and someone else will pay.',
      },
      {
        id: 'same_pond',
        timestamp: at(1080.3),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['manosphere', 'audience', 'convergence'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The manosphere and the new Christian right are "fishing in the same pond", and ' +
          'sometimes in the same stream — the audience is the same young men the channel has ' +
          'covered at other events.',
      },
      {
        id: 'hegseth_church',
        timestamp: at(1136.5),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['government', 'hegseth', 'church'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The connection to government: Secretary of Defense Pete Hegseth is a member of ' +
          'Pilgrim Hill Reformed Fellowship outside Nashville.',
      },
      {
        id: 'crc_doug_wilson',
        timestamp: at(1149.0),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['networks', 'wilson', 'reformed'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'That church belongs to the Communion of Reformed Evangelical Churches, co-founded ' +
          'by Doug Wilson of Moscow, Idaho — a pastor who says plainly what he wants.',
      },
      {
        id: 'southern_slavery_booklet',
        timestamp: at(1235.6),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['wilson', 'race', 'history'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Wilson\'s record: in 1996 he co-wrote Southern Slavery as It Was with Steve ' +
          'Wilkins, a co-founder of the neo-Confederate League of the South; the booklet ' +
          'called slavery a relationship of "mutual affection and confidence".',
      },
      {
        id: 'pentagon_member',
        timestamp: at(1313.5),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['government', 'hegseth', 'wilson'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Hegseth has said he is "a proud member" of a church affiliated with Doug Wilson, ' +
          'and in August 2025 reposted a CNN report about Wilson\'s network.',
      },
      {
        id: 'ap_connections',
        timestamp: at(1374.3),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['government', 'wilson', 'ap'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Wilson told the AP this is "the first time we\'ve had connections with as many ' +
          'people in national government as we do now".',
      },
      {
        id: 'dc_church',
        timestamp: at(1382.3),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['government', 'networks', 'washington'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The network opened a church in Washington because so many of its members moved ' +
          'to DC to work in the Trump administration; the essay says this is not a few ' +
          'podcasters but a church network with a branch in the capital.',
      },
      {
        id: 'christ_is_king_dog_whistle',
        timestamp: at(1455.9),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['slogan', 'antisemitism', 'online'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The slogan has a second life: on January 6th, 2021, Fuentes\'s followers chanted ' +
          '"Christ is king" outside the Capitol, and online it is used to say something ' +
          'hostile about Jews while technically saying something about Jesus.',
      },
      {
        id: 'two_christian_rights',
        timestamp: at(1476.5),
        significance: 0.95,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['thesis', 'camps', 'israel'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The essay\'s structural claim: there are "basically two Christian rights" in ' +
          'America, at odds over one thing — Israel.',
      },
      {
        id: 'us_aid_aipac',
        timestamp: at(1515.8),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['israel', 'aid', 'aipac'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The stakes: Gaza\'s health ministry reports more than 73,000 Palestinians killed; ' +
          'the UN Commission of Inquiry concluded Israel committed genocide; the US gives ' +
          'Israel $3.8 billion a year, and AIPAC is the lobby keeping it flowing.',
      },
      {
        id: 'neither_camp_cares',
        timestamp: at(1553.4),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['camps', 'palestinians', 'critique'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Neither camp\'s argument is about the Palestinians: the essay says none of their ' +
          'arguments "actually care about the genocide happening to Palestinians".',
      },
      {
        id: 'camp_one_hagee',
        timestamp: at(1570.8),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['camps', 'dispensationalism', 'hagee'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Camp one, old-school evangelicals: John Hagee of Cornerstone Church founded ' +
          'Christians United for Israel in 2006; its theology is dispensationalism, in which ' +
          'Jewish return to Israel is a step on the timeline to the second coming.',
      },
      {
        id: 'camp_two_reformed',
        timestamp: at(1766.0),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['camps', 'reformed', 'israel'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Camp two, the Reformed tradition represented at NXR: the church has replaced ' +
          'Israel, so the modern state has no special prophetic role.',
      },
      {
        id: 'christian_zionism_heresy',
        timestamp: at(1781.4),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['camps', 'zionism', 'clip'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The camp\'s position in its own words: Tucker Carlson, with Nick Fuentes, called ' +
          'Christian Zionism "a dangerous heresy" and "a brain virus", and Fuentes agreed.',
      },
      {
        id: 'prager_disproportionate',
        timestamp: at(1831.3),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['camps', 'antisemitism', 'sources'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The essay lets the camp\'s own sources speak: Dennis Prager says communism, ' +
          'Marxism and transgenderism are not exclusively Jewish but "disproportionately ' +
          'represented by Jews".',
      },
      {
        id: 'fuentes_over_palestine',
        timestamp: at(1865.0),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['fuentes', 'america_first', 'empire'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Fuentes\'s own turn: he is "kind of over the free Palestine thing"; America ' +
          'First goes against all of it, because "we want an empire... We\'re Rome."',
      },
      {
        id: 'problem_is_jews',
        timestamp: at(1900.8),
        significance: 0.95,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['antisemitism', 'camps', 'claim'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The difference between the camps, stated: "the problem with Israel isn\'t the ' +
          'bombs or the genocide. It\'s the Jews."',
      },
      {
        id: 'young_side_winning',
        timestamp: at(1908.5),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['camps', 'younger', 'survey'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The younger camp is winning: support for Israel among evangelicals under 30 fell ' +
          'from 67% in 2018 to 33% in 2021, and favourable views of the Israeli government ' +
          'among white evangelicals fell from 71% to 57% between 2024 and 2026.',
      },
      {
        id: 'both_want_fewer_rights',
        timestamp: at(1988.3),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['camps', 'rights', 'conclusion'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The agreement underneath the fight: women in the home, no vote, abortion banned, ' +
          'no gay marriage, Islam a threat. For women, Muslims, gay people, immigrants and ' +
          'minorities, the essay says, it does not matter which camp wins — both want fewer ' +
          'rights.',
      },
      {
        id: 'white_pride_speech',
        timestamp: at(2024.7),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['opening_night', 'race', 'clip'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Opening night: Webbon told the room "It\'s not just okay to be white, it\'s good ' +
          'to be white. Praise God," and that living near white people and marrying white ' +
          'women are not universal rights.',
      },
      {
        id: 'jews_most_wicked',
        timestamp: at(2048.1),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['opening_night', 'antisemitism', 'clip'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'From the same speech: the Jews were "the most stiff-necked, rebellious, ' +
          'unbelieving, wicked people to ever live in human history".',
      },
      {
        id: 'race_realism_pillar',
        timestamp: at(2086.2),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['opening_night', 'race', 'programme'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The programme\'s second pillar, "race realism", is slipped between sovereignty ' +
          'and women in the home: races are born different, some smarter, some more violent.',
      },
      {
        id: 'race_science_history',
        timestamp: at(2120.0),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['race', 'history', 'law'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The essay names the doctrine: plain race science, used to defend slavery, Jim Crow ' +
          'and eugenics, and the American race laws the Nazis studied — Buck v. Bell in ' +
          '1927, Virginia\'s Racial Integrity Act of 1924, standing until 1967.',
      },
      {
        id: 'jones_adjusts',
        timestamp: at(2263.8),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['alex_jones', 'audience', 'pitch'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Alex Jones, the opening keynote, now speaks to a room where the host movement ' +
          'calls Jews the enemy, and adjusts his pitch accordingly.',
      },
      {
        id: 'jones_pushback',
        timestamp: at(2292.3),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['alex_jones', 'pushback', 'clip'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The only speaker to push back: Jones says the movement overcompensates by making ' +
          'everything about white people, and that there are "a lot of awesome people... ' +
          'different color skins... have God in their heart".',
      },
      {
        id: 'voice_of_moderation',
        timestamp: at(2308.5),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['alex_jones', 'irony', 'sandy_hook'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The essay\'s irony: the man who called Sandy Hook a hoax had to remind a ' +
          'Christian conference that black and brown Christians are Christians — Alex Jones ' +
          'as the voice of moderation.',
      },
      {
        id: 'fuentes_intro',
        timestamp: at(2333.9),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['fuentes', 'biography', 'introduction'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Introduces the closing speaker: Nick Fuentes, 28, from Chicago, host of America ' +
          'First since 2017, whose fans call themselves groypers.',
      },
      {
        id: 'fuentes_not_our_loss',
        timestamp: at(2373.0),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['fuentes', 'midterms', 'clip'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Fuentes opens by disowning the midterm defeat: "that\'s not us. We did not lose. ' +
          'It was the Republican party that lost."',
      },
      {
        id: 'civil_rights_constitution',
        timestamp: at(2387.6),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['fuentes', 'civil_rights', 'programme'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'His programme: reversing "democratic globalism" means taking control of the ' +
          'opposition, because "the civil rights constituted America" is a second ' +
          'constitution to be rolled back. The essay traces the phrase to Christopher ' +
          'Caldwell\'s The Age of Entitlement (2020).',
      },
      {
        id: 'pastors_led_civil_rights',
        timestamp: at(2464.3),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['fuentes', 'civil_rights', 'religion'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The essay notes where this is said: at a Christian conference, when many ' +
          'civil-rights leaders were pastors — Martin Luther King Jr. was a Baptist minister.',
      },
      {
        id: 'image_problem',
        timestamp: at(2471.8),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['fuentes', 'image', 'strategy'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Fuentes concedes that Christian nationalism has an image problem: outsiders hear ' +
          'the phrase and think of The Handmaid\'s Tale; the movement will win, he says, by ' +
          'transforming interior lives.',
      },
      {
        id: 'handmaids_tale',
        timestamp: at(2490.2),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['fuentes', 'literature', 'irony'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The essay supplies the reference: Margaret Atwood\'s 1985 novel about a Christian ' +
          'theocracy that strips women of jobs, money and the vote — read beside the ' +
          'conference\'s giveaway of 19 Reasons to Repeal the 19th Amendment.',
      },
      {
        id: 'groypers_plan',
        timestamp: at(2519.8),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['fuentes', 'organisation', '2028'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The plan: grow from 1,000 groypers to 10,000 and 100,000 in two years, make 100 ' +
          'million phone calls and knock on 100 million doors, starting with the Iowa ' +
          'caucus, and make 2028 a contest between a left populist and a groyper.',
      },
      {
        id: 'fanatics_not_citizens',
        timestamp: at(2560.2),
        significance: 0.95,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['fuentes', 'closing', 'martyrdom'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'His closing image is not a majority but "a small group of fanatics, zealots, the ' +
          'martyrs, the people that are willing to die for what they believe in. That\'s us."',
      },
      {
        id: 'mead_swapped',
        timestamp: at(2583.8),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['fuentes', 'rhetoric', 'saints'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The essay identifies the swap: Margaret Mead\'s "small group of thoughtful, ' +
          'committed citizens" becomes fanatics and martyrs — and on the far right, the men ' +
          'who kill are called saints (St. Tarrant, the Sons of Tarrant).',
      },
      {
        id: 'hitler_in_heaven',
        timestamp: at(2652.0),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['interview', 'hitler', 'opening'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The interview opens on the pastor\'s chosen first question: "Do you think Adolf ' +
          'Hitler is in heaven?"',
      },
      {
        id: 'hitler_loved_his_people',
        timestamp: at(2727.4),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['interview', 'hitler', 'clip'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Webbon rounds out the answer: Hitler "very clearly loved his people", was a ' +
          'nationalist, and "cared about affordability", with "some things that you would not ' +
          'support".',
      },
      {
        id: 'little_carried_away',
        timestamp: at(2744.9),
        significance: 0.95,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['interview', 'holocaust', 'euphemism'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The euphemism the essay fixes on: the Holocaust and a world war that killed 70-85 ' +
          'million people are "a little carried away".',
      },
      {
        id: 'holocaustianity',
        timestamp: at(2762.6),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['interview', 'holocaust', 'religion'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          '"Were real atrocities committed? Yes... But it\'s not the Holocaust. It\'s the ' +
          'religion of Holocaustianity."',
      },
      {
        id: 'christian_sharia',
        timestamp: at(2781.6),
        significance: 0.95,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['interview', 'sharia', 'model'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Fuentes\'s model for America: Christians can practise in the Middle East when they ' +
          'recognise Sharia as the law of the land, so "there should be something similar in ' +
          'America" — the essay calls it Christian Sharia.',
      },
      {
        id: 'article_six',
        timestamp: at(2830.4),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['constitution', 'religious_test', '1787'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The essay answers with the Constitution: Article 6 of the 1787 document forbids ' +
          'any religious test for office, which is the document the movement says it wants ' +
          'to return to.',
      },
      {
        id: 'only_christian_leaders',
        timestamp: at(2877.0),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['interview', 'christian_nation', 'deference'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Fuentes sums up: "We should only have Christian leaders", and the country needs ' +
          '"a general national deference to Christianity above all other religions"; Webbon ' +
          'agrees.',
      },
      {
        id: 'final_sales_pitch',
        timestamp: at(2895.9),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['interview', 'money', 'sales'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The conference ends as a sales pitch: a new Fuentes series in January, the ' +
          '$10-a-month or $120-a-year app, and a free ticket to next year\'s conference for ' +
          'upgrading.',
      },
      {
        id: 'nothing_new',
        timestamp: at(2920.6),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['history', 'parallel', 'frame'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The essay\'s historical frame: "none of this is new" — everything said at the ' +
          'conference has been done in America before, sometimes under the same name.',
      },
      {
        id: 'madison_square_garden',
        timestamp: at(2922.8),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['history', '1939', 'rally'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'February 1939: about 20,000 people packed Madison Square Garden for a ' +
          '"pro-American rally" beneath a giant portrait of George Washington flanked by ' +
          'swastikas.',
      },
      {
        id: 'lindbergh_america_first',
        timestamp: at(2953.4),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['history', 'lindbergh', 'america_first'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Two years later Charles Lindbergh was the face of the America First Committee, ' +
          'naming the British, the Roosevelt administration and Jewish groups as the forces ' +
          'pushing the country into war.',
      },
      {
        id: 'america_first_name',
        timestamp: at(2967.3),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['history', 'name', 'fuentes'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The name is Lindbergh\'s: "America First" is the same name Fuentes gave his ' +
          'movement.',
      },
      {
        id: 'not_pastors',
        timestamp: at(2982.4),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['closing', 'address', 'grift'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The direct address to young viewers: these people are not pastors but "grifters ' +
          'and scammers"; find people who make your life better.',
      },
      {
        id: 'theyre_clowns',
        timestamp: at(3003.5),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['closing', 'verdict'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: 'The verdict, flat: "They\'re clowns."',
      },
      {
        id: 'outro_gag',
        timestamp: at(3012.9),
        significance: 0.5,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['outro', 'joke', 'meta'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The outro turns the AI-voice accusation into a joke — "I\'m not. Here\'s my ' +
          'face" — and threatens hell on anyone who says it again, unless they pay $10 a ' +
          'month.',
      },
      {
        id: 'music_tail',
        timestamp: at(3060.195),
        significance: 0.3,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['outro', 'music', 'track_tail'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The final cue is a [music] event at 51:00.2; there is no speech after 50:50.8.',
      },
    ],

    windows: { strategy: 'time_based' },
  },

  metadata: {
    canonicalName: 'America Has a Christian Nationalist Problem',
    description:
      'A 51:10 video essay on the "Christ is King: America after Trump" NXR conference of ' +
      'November 2026, arguing that its Christian nationalism, race realism, patriarchy and ' +
      'antisemitism are continuous with a third of American public opinion, with state law ' +
      'and political violence, and with a church network connected to the Secretary of ' +
      'Defense. It separates the movement into two camps that disagree only about Israel, ' +
      'and reads the weekend as a repackaged 1930s America First politics and its organisers ' +
      'as grifters.',
    creators: ['LJ'],
    released: new Date('2026-11-19T23:11:23Z'),
    cultural_significance: 0.45,
    significance:
      'A current-events essay that gives a compact map of the American "new Christian ' +
      'right" around one conference: its books, its funding structure, its polling base, ' +
      'its two Israel camps, and its government connections. Recorded for the account of ' +
      'the movement it assembles, not as an independently verified investigation.',
    tags: [
      'youtube',
      'video-essay',
      'christian-nationalism',
      'nxr-conference',
      'nick-fuentes',
      'alex-jones',
      'us-politics',
    ],
    platform: 'YouTube',
    externalId: 'N_2BOQ7Xa3Q',
    externalIds: { youtubeVideoId: 'N_2BOQ7Xa3Q' },
    durationSeconds: AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_RUNTIME_SECONDS,
    contentType: 'video essay',
    metricsAsOf: '2026-11-29',

    /** The chapter list as published, so the segments can be checked against it. */
    chapters: americaHasAChristianNationalistProblemChapters.map((chapter) => ({
      id: chapter.id,
      title: chapter.title,
      startSeconds: chapter.startSeconds,
      endSeconds: chapter.endSeconds,
    })),

    /**
     * The argument, at its own standing. These are readings, not findings: the essay cites
     * surveys and reporting by name but does not publish its own dataset.
     */
    interpretations: [
      {
        id: 'I-1',
        claim:
          'The NXR conference is not a fringe curiosity: its rhetoric is continuous with ' +
          'the views of roughly one in three Americans, with state law, and with the ' +
          'manifestos of political violence.',
        statedAtSeconds: 263.7,
        standing:
          'The essay\'s thesis. The support is PRRI\'s published distribution, the language ' +
          'overlap with the shooters\' manifestos, and the government connections it traces. ' +
          'The record does not treat those links as independently verified causal claims.',
      },
      {
        id: 'I-2',
        claim:
          'The new Christian right is also a business: a church, a media company and a ' +
          'charity under one man, selling tickets and subscriptions while denouncing a ' +
          'money-worshipping world.',
        statedAtSeconds: 373.3,
        standing:
          'Argued from the public charity filing, the ticket and app prices, and the ' +
          'conference\'s own book offers. The essay reads the structure as a grift; the ' +
          'record keeps that as the interpretation, not a finding of fraud.',
      },
      {
        id: 'I-3',
        claim:
          'There are two Christian rights in America. They disagree about Israel — one funds ' +
          'it to hasten the second coming, the other wants it cut off because it dislikes ' +
          'Jews — and agree on patriarchy, race and Islam; neither cares about Palestinians.',
        statedAtSeconds: 1988.3,
        standing:
          'The essay\'s structural argument, built from the two camps\' own clips and the ' +
          'polling it cites. The polling is reported, not re-analysed, and the "neither ' +
          'cares" claim is the creator\'s reading of the arguments.',
      },
      {
        id: 'I-4',
        claim:
          'The weekend is a repackaged 1930s politics, and its leaders are grifters rather ' +
          'than pastors.',
        statedAtSeconds: 2920.6,
        standing:
          'The closing frame, supported by the 1939 Madison Square Garden rally and ' +
          'Lindbergh\'s America First Committee. The parallel is an interpretation of ' +
          'resemblance, not a claim of organisational continuity, and the "grifter" verdict ' +
          'is the creator\'s address to the audience.',
      },
    ],

    /**
     * The single track is demonstrably wrong in named places. Kept because a corrected
     * token is a claim about the audio, and because the count bounds how much of the
     * transcript is verbatim.
     */
    captionArtifacts: americaHasAChristianNationalistProblemCaptionArtifacts,

    verification: {
      performed: '2026-11-29',
      instruments: [
        'yt-dlp 2026.11.23 (standalone macOS binary) — info.json (videoDetails, chapters) and the en-orig auto-caption track',
        'YouTube auto-caption track en-orig (json3): 1,432 text events, 9,420 words; first cue 4.0 s, last cue 3,060.195 s; 28 cues/min; 99.6% coverage',
        'YouTube auto-caption track en (json3): requested; HTTP 429; not acquired. No manual track is published.',
        'Video description: chapter list, conference name and speaker credits',
        'Wikipedia REST summaries and search (read 2026-11-29) to confirm naming years: Nick Fuentes (born 1998), Alex Jones (born 1974), Doug Wilson (born 1953), Pete Hegseth (born 1980), The Handmaid\'s Tale (1985), The Age of Entitlement: America Since the Sixties (2020), Mein Kampf (1925), Unite the Right rally (2017), January 6 Capitol attack (2021), German American Bund (organisation, 1936-1941)',
        'kb/projects/scripts/archive-sources.json checked: the video is not an archive source',
      ],
      measured: {
        title: 'America Has a Christian Nationalist Problem',
        channel: 'LJ',
        handle: '@spaghettios',
        published: '2026-11-19T23:11:23Z',
        durationSeconds: AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_RUNTIME_SECONDS,
        viewCountAtVerification: 482884,
        likeCountAtVerification: 9387,
        chapterCount: 15,
        captionTracksAcquired: 1,
        captionEvents: 1432,
        words: 9420,
        lastCueSeconds: 3060.195,
        lastSpokenCueSeconds: 3050.8,
        coverage: 0.996,
        cuesPerMinute: 28,
      },
      scope: { startSeconds: 0, endSeconds: 3070 },
      confidence: 0.8,
      secondAttempt: {
        recommended: true,
        why:
          'Single auto-caption track — no cross-check; yt-dlp exited 1 after writing the ' +
          'track and the secondary en track returned HTTP 429.',
        what:
          'Acquire the en or en-US track when the rate limit clears, or ASR the quoted spans ' +
          'and record the model; the proper-noun artifacts are the places to re-check first.',
        attempted:
          'Requested the secondary English track on 2026-11-29; yt-dlp exited 1 after an ' +
          'HTTP 429 on en; only en-orig was acquired.',
      },
      limits: [
        'One auto-caption track only (en-orig); the channel publishes no manual track and the secondary en track could not be fetched. Confidence is capped at 0.8 and no quotation has a cross-check for wording.',
        'The transcript is a measurement, not a checked text: punctuation, sentence boundaries and proper nouns are the ASR engine\'s.',
        'A cue start is where the engine began a phrase, not where a word begins; offset certainty is 0.8, about a third of a second.',
        'Many voices: the narration is one creator, but the audio carries conference clips, news clips and chants. The track\'s ">>" markers often but not reliably mark a change of voice; no diarisation was attempted, and quoted claims are attributed to the speaker the narration names.',
        'Proper nouns are frequently garbled: Joel Webbon appears as "Webbin", "Webbman" and "Joel women"; Brenton Tarrant as "Britain Tarant"; Hegseth as "Hexath"/"Hexa"; Hagee as "Heg"/"Haggi"; Mein Kampf as "mine comp"/"Minecomf"; the German-American Bund as "bun"; Fritz Kuhn as "Fritzkun"; Charles Lindbergh as "Lindberg". The captioned artifacts carry the corrections.',
        'Numbers and survey results (73,000 Palestinians killed; $3.8 billion in annual aid; PRRI\'s 11%/21%; the 67%-to-33% and 71%-to-57% shifts) are the essay\'s citations of other sources, recorded as the work reports them and not independently recomputed here.',
        'The video is a current-events account whose present is November 2026. The midterm result, the conference programme, the government connections and the historical parallels are reported as the creator describes them.',
        'Wikipedia confirms the people (Fuentes, Jones, Wilson, Hegseth), the books (The Handmaid\'s Tale, The Age of Entitlement: America Since the Sixties, Mein Kampf), the Unite the Right rally and the January 6 attack. The NXR conference is the work\'s own subject and has no Wikipedia page; the German American Bund page confirms the organisation\'s 1936-1941 span, but no dedicated page for the February 1939 Madison Square Garden rally was fetched, so that anchor\'s year rests on the work\'s statement.',
        'View and like counts (482,884 / 9,387) are point-in-time reads, not properties of the work.',
        'No archive capture: the video is not in archive-sources.json, so no media was preserved and the source remains volatile.',
      ],
    },

    /** The presumption ledger for the anchors above. */
    presumed: americaHasAChristianNationalistProblemPresumedAnchors.map((anchor) => ({
      universeId: anchor.realEventId,
      hydration: anchor.hydration,
      referredBy: AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_UNIVERSE_ID,
      contributesCharge: false,
      revisitIf:
        'Author the work\'s, person\'s or event\'s universe, then flip this anchor to ' +
        'hydration: "declared" — the suite fails while a declared id is still marked ' +
        'presumed.',
    })),

    uncertaintyNotes: [
      'One caption track, many voices: the record does not claim a verified speaker boundary for every line. Quoted speech is attributed to the person the narration names, and no diarisation was attempted.',
      'The eleven anchors are presumed addresses, not verified links. The year in each id is a naming anchor (a birth year, a publication year, the event year), not a keyframe.',
      'Joel Webbon, John Hagee, David Lane, White Genocide (Webbon and Hall), The Silent Jihad, The Hyphenated Heresy, 19 Reasons to Repeal the 19th Amendment, Run, Hide, Fight: Infidels and Southern Slavery as It Was are referenced but not anchored: the source gives no publication year for the books and no birth year for the people, and the record does not invent one.',
      'The essay\'s historical parallel to 1939 is a resemblance argument, not a claim that the NXR organisers descend from the German-American Bund or the America First Committee.',
      'The video is current-events commentary. Its account of the 2026 midterms, the conference and the Secretary of Defense\'s church membership is the creator\'s reporting, not independently verified here.',
    ],
  },

  connections: {
    natural: {
      parentUniverses: [CommonUniverseIds.US_GOVERNANCE],
    },
  },
} as unknown as Universe;
