import { KeyframeType, TimePrecision, Universe, UniverseType } from '../../../core/types';
import { CommonUniverseIds } from '../../../core/common-universe-ids';
import { createSeriesUniverseId } from '../../../core/universe-ids';
import { dateToNanoseconds } from '../../../utils/temporal-conversion';

/**
 * Why Evangelicals Side With Estranged Parents — Belief It Or Not (2026).
 *
 * A 58:14 video essay about the evangelical response to adult children going "no
 * contact". Its argument has two halves. First, the estrangement is downstream of the
 * authoritarian parenting doctrine James Dobson and Focus on the Family promoted from
 * the late 1970s onward: the parents were told to be dictators, to hit the will out of
 * their children, and now have adult children who will not speak to them. Second, the
 * evangelical response is to re-describe the result as a social-media contagion, a
 * spiritual attack, or the child's rejection of God, which lets the parent avoid the
 * one explanation the essay keeps returning to: the household the parent built.
 *
 * THE WORK IS THE UNIT. Every keyframe is addressed on the video's own clock, at
 * publication + offset, and every description is what the essay says at that point.
 * The essay's argument is recorded as an interpretation in `metadata.interpretations`,
 * not asserted here as a finding about evangelicalism, Dobson, or family estrangement.
 *
 * TIME BASE. `timestamp` is 1795211354 (2026-11-20T21:49:14Z) and
 * `videoDetails.lengthSeconds` is 3494 (58:14). Offsets are cue starts from the single
 * auto-caption track. The last spoken cue is at 3482.229 s (58:02.2); the track's final
 * event ends at 3484.829 s, and the last ~9 s are non-speech tail. A cue start is where
 * the engine began a phrase, not where a word begins; because there is one track,
 * every transcript keyframe carries `certainty: 0.8`.
 *
 * NO PUBLISHED CHAPTERS. The channel published none: `info.json` has no `chapters[]`
 * and the description carries no timestamps. The thirteen segments below are therefore
 * EDITORIAL PHASES derived from the transcript's topic seams and cue starts, not channel
 * metadata. `metadata.chapterSource` says so, and `metadata.publishedChapters` is empty.
 *
 * ID: `series:why_evangelicals_side_with_estranged_parents:2026`. `series:` is the
 * namespace the other YouTube works use, because `UniverseType` has no video-essay
 * member; the id is produced by `createSeriesUniverseId` and guarded by
 * `isSeriesUniverseId` in the test, not merely by `isValidUniverseId`.
 *
 * PRESUMED ANCHORS. James Dobson, Focus on the Family and Allie Beth Stuckey are named
 * repeatedly and declared nowhere in this corpus. The ids are kept visible with
 * `hydration: 'presumed'`; `metadata.presumed` is the ledger of the same ids, and the
 * test pins that each is still unregistered. Naming years were checked against the
 * Wikipedia REST summary: Dobson 1936-2025, Focus on the Family founded 1977, Stuckey
 * born 1992.
 *
 * CONTAINMENT. One owner: the essay belongs to the US governance container because its
 * subject is an American religious-political institution and the family policy it
 * promoted.
 *
 * Sources: the video's own public metadata and single caption track
 * (`youtube:a1_9jdSHw-c`), read 2026-11-29 — see `metadata.verification` for the
 * instruments and their limits.
 */

export const WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_UNIVERSE_ID =
  createSeriesUniverseId(
    'series',
    'why_evangelicals_side_with_estranged_parents',
    2026,
  );

/** Publication instant: 2026-11-20T21:49:14Z (epoch 1795211354). */
export const WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_PUBLISHED = dateToNanoseconds(
  new Date('2026-11-20T21:49:14Z'),
);

/** YouTube `videoDetails.lengthSeconds`. 3494 s = 58:14. */
export const WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_RUNTIME_SECONDS = 3494;

/** A runtime offset on the video's own clock: publication instant + mm:ss. */
const at = (seconds: number): bigint =>
  WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_PUBLISHED +
  BigInt(Math.round(seconds * 1000)) * 1_000_000n;

/**
 * The thirteen editorial phases, in order and gapless.
 *
 * The channel published NO chapters. These boundaries were drawn from the transcript's
 * topic seams (and, where possible, on a cue start) after reading the whole track; they
 * are an editorial reading of the work's structure, not channel metadata. Exported so
 * the segments, the metadata copy and the test read one list.
 */
export const whyEvangelicalsSideWithEstrangedParentsChapters = [
  {
    id: 'cold_open',
    title: 'Cold open — the fad and the question',
    startSeconds: 0,
    endSeconds: 122.6,
  },
  {
    id: 'viral_estrangement',
    title: 'The estranged-parent TikTok wave',
    startSeconds: 122.6,
    endSeconds: 418.4,
  },
  {
    id: 'dobson_and_focus',
    title: 'James Dobson and the wet-shoe analogy',
    startSeconds: 418.4,
    endSeconds: 683.7,
  },
  {
    id: 'sponsor_break',
    title: 'Sponsor read (Incogni)',
    startSeconds: 683.7,
    endSeconds: 847.8,
  },
  {
    id: 'stucky_and_blame',
    title: 'The ripple effect and the martyrdom frame',
    startSeconds: 847.8,
    endSeconds: 1071.1,
  },
  {
    id: 'no_contact_defined',
    title: 'Defining no contact and who gets to call it abuse',
    startSeconds: 1071.1,
    endSeconds: 1218.9,
  },
  {
    id: 'statistics_and_sensitivity',
    title: 'Statistics and the "too sensitive" dismissal',
    startSeconds: 1218.9,
    endSeconds: 1743.3,
  },
  {
    id: 'contagion_and_shame',
    title: 'Social contagion and the shame script',
    startSeconds: 1743.3,
    endSeconds: 1942.1,
  },
  {
    id: 'emotional_immaturity',
    title: 'Emotional immaturity as the real epidemic',
    startSeconds: 1942.1,
    endSeconds: 2084.0,
  },
  {
    id: 'god_and_accountability',
    title: 'Associating the parent with God',
    startSeconds: 2084.0,
    endSeconds: 2412.3,
  },
  {
    id: 'lgbtq_estrangement',
    title: 'LGBTQ estrangement and the canon of memory',
    startSeconds: 2412.3,
    endSeconds: 2843.4,
  },
  {
    id: 'honour_and_command',
    title: 'Honour, Ephesians, and "I didn\'t choose to be born"',
    startSeconds: 2843.4,
    endSeconds: 3121.8,
  },
  {
    id: 'prodigal_and_close',
    title: 'The prodigal frame and the adult\'s decision',
    startSeconds: 3121.8,
    endSeconds: 3494,
  },
] as const;

/**
 * The people and institutions the essay analyses, all referenced and none declared yet.
 *
 * The year in each id is the naming anchor verified against the Wikipedia REST summary
 * on 2026-11-29 — not a keyframe and not a claim made by the essay. Hydrating one means
 * authoring its universe, not editing this file.
 */
export const whyEvangelicalsSideWithEstrangedParentsPresumedAnchors = [
  {
    realEventId: 'biography:james_dobson:1936-2025',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'Named as "the answer" to why evangelical parents are being cut off, and identified as the founder of Focus on the Family',
      'His books and clips about hitting children and authoritarian parenting are the essay\'s causal claim',
    ],
  },
  {
    realEventId: 'history:focus_on_the_family:1977',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'Named as the organisation Dobson founded and as the source of the parenting advice the essay holds responsible',
      'Its current articles and counselling calls about adult children going no contact are the essay\'s present-day evidence',
    ],
  },
  {
    realEventId: 'biography:allie_beth_stuckey:1992-present',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'Her clips about the "no contact" trend, her book tour and her definition of abuse are the essay\'s main counter-voice',
      'The caption track renders her name as "Ally Beth Stucky"; the correct spelling is kept as a caption artifact',
    ],
  },
];

/**
 * Places where the single auto-caption track is demonstrably wrong, or where a garble
 * cannot be resolved without a second track. Both renderings are kept: the caption
 * token is what a text search would find, and the reading is the record's judgement.
 *
 * There is no second track to cross-check against (`en` returned HTTP 429 during
 * acquisition), so these are not two-track disagreements; they are single-track errors.
 */
export const whyEvangelicalsSideWithEstrangedParentsCaptionArtifacts = [
  {
    atSeconds: 676.1,
    enOrig: 'that Gotham into this mess in the first',
    enUs: null,
    reading: 'that got them into this mess in the first',
    note:
      'A clear ASR substitution: "Gotham" for "got them". The sentence\'s grammar requires ' +
      'the latter, and the surrounding argument ("they are going back to the same source") ' +
      'confirms it. Recorded rather than silently corrected because the en-orig token is the ' +
      'searchable string.',
  },
  {
    atSeconds: 666.6,
    enOrig: 'children, to hit the wheel out of them,',
    enUs: null,
    reading: 'children, to hit the will out of them (probable)',
    note:
      'The caption\'s "wheel" does not fit the idiom or the sentence. "Will" is the probable ' +
      'word, but with one track this cannot be decided. The record does not quote the phrase; ' +
      'it notes the garble so a later ASR pass has a target.',
  },
  {
    atSeconds: 1348.3,
    enOrig: 'Stucky because I believe in the right to',
    enUs: null,
    reading: 'Allie Beth Stuckey',
    note:
      'A proper-noun error repeated at 20:43.7, 32:29.2 and 42:10.3: the caption track writes ' +
      '"Ally Beth Stucky", the commentator\'s name is Allie Beth Stuckey. Confirmed against ' +
      'the published name; the caption spelling is kept here so a search for the token still ' +
      'finds the record.',
  },
  {
    atSeconds: 2414.8,
    enOrig: '>> The Po Bodies Nerf Herd argument. And',
    enUs: null,
    reading: 'not recoverable from one track',
    note:
      'Unintelligible in the single track. Context places it as the narrator naming an ' +
      'argument just made by the preceding clip, but no wording is defensible. Left ' +
      'uncorrected and flagged rather than guessed.',
  },
];

export const whyEvangelicalsSideWithEstrangedParentsUniverse = {
  universeId: WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_UNIVERSE_ID,
  type: UniverseType.SERIES,

  identifiers: {
    primary: WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_UNIVERSE_ID,
    aliases: [
      'Why Evangelicals Side With Estranged Parents',
      'Why Evangelicals Side With Estranged Parents | Belief It Or Not',
      'Belief It Or Not evangelical estrangement essay',
      'youtube:a1_9jdSHw-c',
    ],
  },

  realityRelation: {
    type: 'interpretation',
    fictionalizationDegree: 0.0,
    realityAnchors: whyEvangelicalsSideWithEstrangedParentsPresumedAnchors,
  },

  attribution: {
    public_domain: false,
    copyright: {
      holders: ['Belief It Or Not (YouTube channel)'],
      year: 2026,
      status: 'active',
    },
    sources: [
      'YouTube a1_9jdSHw-c — public metadata read 2026-11-29 (info.json: videoDetails, timestamp, duration; no chapters)',
      'Auto-caption track en-orig (json3): 3,272 events, 1,636 carrying text, 10,734 words; first cue 0.4 s, last spoken cue 3,482.229 s, final event ends 3,484.829 s',
      'read_captions.py --confidence: 99.7% coverage of the 3,494 s scope, 28.1 cues/min, one track, ceiling 0.80',
      'Video description: created by Trevor Poelman, channel and sponsor links; no chapter list',
      'Wikipedia REST summary (2026-11-29): James Dobson 1936-2025; Focus on the Family founded 1977; Allie Beth Stuckey born 1992',
    ],
    citations_required: true,
    usage_restrictions: [
      'Do not reproduce the audio or video. This module stores metadata, offsets and short quotations.',
      'Quotations are caption renderings, not a checked transcript; the single track has no cross-check.',
      'The essay\'s causal and normative claims are recorded as the work\'s interpretation, not as findings about evangelicals, Dobson, or family estrangement.',
    ],
  },

  layers: [
    {
      layerId: 'primary_layer',
      type: 'primary',
      epochs: {
        runtime: {
          epochId: 'youtube:why_evangelicals_side_with_estranged_parents:runtime',
          startTime: WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_PUBLISHED,
          endTime: at(WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_RUNTIME_SECONDS),
          precision: TimePrecision.SECOND,
          description:
            'The 3494 s (58:14) runtime, from the measured upload instant. Offsets are cue ' +
            'starts on the single auto-caption track; the last spoken cue is 3482.229 s and ' +
            'the final event ends at 3484.829 s, leaving ~9 s of non-speech tail.',
        },
      },
    },
  ],

  epochs: {},

  temporalStructure: {
    segments: whyEvangelicalsSideWithEstrangedParentsChapters.map((chapter) => ({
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
          'Upload instant measured from the video\'s own metadata: 2026-11-20T21:49:14Z. ' +
          'Runtime 3494 s (58:14). The channel publishes no chapters; the thirteen phases in ' +
          'this record are editorial.',
      },
      {
        id: 'cold_open_fad',
        timestamp: at(0.4),
        significance: 0.5,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['cold_open', 'framing', 'no_contact'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Opens on a mock news framing — "A new fad is sweeping the nation" — and two viral ' +
          'clips, one calling no-contact a waste of food and one calling it the trend of ' +
          '"ghosting, cutting people out of your lives". The cold open poses the question ' +
          'rather than stating the argument.',
      },
      {
        id: 'thesis_estrangement_is_dobson',
        timestamp: at(74.4),
        significance: 1.0,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['thesis', 'james_dobson', 'focus_on_the_family', 'estrangement'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The thesis, stated: "why are so many evangelical parents getting cut off by their ' +
          'kids? … it\'s James Dobson. He\'s the answer to that question." The essay adds that ' +
          'the current evangelical move is to "blame social media and blame the people who are ' +
          'cutting off their parents", rather than the doctrine that produced the estrangement.',
      },
      {
        id: 'tiktok_wave',
        timestamp: at(122.6),
        significance: 0.6,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['tiktok', 'framing', 'no_contact'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Begins the body on TikTok: "the growing number of estranged parents making really ' +
          'cringey TikToks", including a mother estranged from four of five adult children and ' +
          'a clip calling silent estrangement "illegal spiritual theft".',
      },
      {
        id: 'owe_nothing_rebuttal',
        timestamp: at(148.1),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['obligation', 'parenthood', 'rebuttal'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Answers the clip that calls "they don\'t owe their parents anything" a cop-out: the ' +
          'narrator agrees with it in substance — obligation follows good parenting, not the ' +
          'bare fact of having been created.',
      },
      {
        id: 'parental_basics',
        timestamp: at(256.6),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['participation_trophy', 'parenthood', 'rebuttal'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Turns the "we cleaned up your messes" defence back: "that\'s your job as a parent… ' +
          'You don\'t get medals for doing the bare minimum", and notes the generation accused ' +
          'of wanting participation trophies is the one that introduced them.',
      },
      {
        id: 'evangelical_parents_named',
        timestamp: at(394.8),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['evangelicalism', 'james_dobson', 'focus_on_the_family'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Names the subject: "there is no group of parents more hit by this than evangelical ' +
          'parents", and points to "this man here, James Dobson, and the organization he ' +
          'founded, Focus on the Family".',
      },
      {
        id: 'dobson_clip_origin',
        timestamp: at(418.4),
        significance: 0.65,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['james_dobson', 'focus_on_the_family', 'quotation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Dobson in his own words: a professor of pediatrics at USC School of Medicine who ' +
          'left to start Focus on the Family because he "saw that the family was starting to ' +
          'fall apart".',
      },
      {
        id: 'authoritarian_advice',
        timestamp: at(454.3),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['james_dobson', 'authoritarian_parenting', 'causal_claim'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The narrator\'s counter-claim: Dobson "wrote a lot of books about why it is super ' +
          'cool and a really good idea to hit your kids and to be an authoritarian parent", ' +
          'and sold that as producing a respectful, well-adjusted adult.',
      },
      {
        id: 'willful_defiance',
        timestamp: at(469.9),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['james_dobson', 'authoritarian_parenting', 'quotation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'A Dobson clip defines "willful defiance" as a child refusing "parental leadership" ' +
          'and prescribes "a firm response", with the confrontation framed as the question ' +
          '"who\'s in charge here?"',
      },
      {
        id: 'wet_shoes_analogy',
        timestamp: at(642.7),
        significance: 0.95,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['analogy', 'accountability', 'causal_claim'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The essay\'s central analogy: an organisation that told people to store their shoes ' +
          'in a bucket of water should not respond to wet shoes with an "epidemic of wet shoes" ' +
          'study; it should stop telling people to use the bucket. The parents were "told to be ' +
          'a dictator" and now return to "the same source that got them into this mess".',
      },
      {
        id: 'sponsor_read',
        timestamp: at(735.9),
        significance: 0.2,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['sponsor', 'ad_break', 'out_of_argument'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'A mid-roll sponsor read for Incogni (data-broker removal), introduced through a ' +
          'personal anecdote about being doxxed. It is an ad break, not part of the argument; ' +
          'the essay resumes at 14:07.8.',
      },
      {
        id: 'ripple_effect',
        timestamp: at(847.8),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['focus_on_the_family', 'evangelicalism', 'structure'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Returns to the argument: because Focus on the Family was "such a big part of ' +
          'evangelical culture from the \'70s to the \'2000s", you now see "the ripple effect ' +
          'all through evangelicalism".',
      },
      {
        id: 'martyrdom_not_regret',
        timestamp: at(942.1),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['martyrdom', 'responsibility', 'estrangement'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Answers the claim that estranged parents feel "brokenness" and "regret": "the more ' +
          'estranged parents I hear from, it\'s not regret. It\'s martyrdom. It\'s victimhood." ' +
          'The parent treats the estrangement as something done to them.',
      },
      {
        id: 'stuckey_book_tour',
        timestamp: at(1003.1),
        significance: 0.65,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['allie_beth_stuckey', 'book_tour', 'politics'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Introduces Allie Beth Stuckey\'s book-tour clip: audiences asking what to do about ' +
          'adult children who have "left the faith" or become "very progressive", which the ' +
          'narrator reads as a parent meeting the consequences of her own politics.',
      },
      {
        id: 'no_contact_defined',
        timestamp: at(1071.1),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['definition', 'no_contact', 'psychology_today'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Asks "what is no contact?" and reads the Psychology Today definition: a deliberate ' +
          'cut-off of all communication and interaction, usually with a family member, often ' +
          'preceded by a declaration and encouraged by a therapist.',
      },
      {
        id: 'reasons_not_abuse_clip',
        timestamp: at(1113.6),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['abuse', 'definition', 'counter_voice'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'A clip concedes that the reasons given for no contact are "very often some kind of ' +
          'disagreement" rather than abuse. The narrator treats the concession as the tell: the ' +
          'speaker needs the category of abuse to stay narrow.',
      },
      {
        id: 'who_defines_abuse',
        timestamp: at(1144.5),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['abuse', 'autonomy', 'rebuttal'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The rebuttal: "Someone else\'s definition of abuse … isn\'t the line anyone needs to ' +
          'worry about here"; the adult making the decision is the one who knows when harm ' +
          'requires a boundary. The clip\'s audience, not its truth, explains why it argues ' +
          'otherwise.',
      },
      {
        id: 'statistics_intro',
        timestamp: at(1218.9),
        significance: 0.6,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['statistics', 'estrangement', 'claims'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The statistics arrive: about 10% of adults 18-39 are estranged from a parent, and a ' +
          'survey claims one third of Americans have cut off a friend or family member. The ' +
          'essay handles the numbers as claims, not as proof.',
      },
      {
        id: 'power_dynamic',
        timestamp: at(1255.9),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['power', 'politics', 'estrangement'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Reads the "inversion" of estrangement as a power complaint: the people the speaker ' +
          'defends "used to cut off their kids for being gay", and now object that the children ' +
          'hold the power to cut them off — "we want that power dynamic back".',
      },
      {
        id: 'oversensitivity_dismissal',
        timestamp: at(1435.6),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['oversensitivity', 'dismissal', 'harm'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The "oversensitivity" move, named and rejected: the clip says people are "too ' +
          'sensitive", skipping what the relative actually said or did. The narrator answers ' +
          'from experience — being called too sensitive taught him to dismiss harm done to him.',
      },
      {
        id: 'sensitivity_as_skill',
        timestamp: at(1490.9),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['sensitivity', 'reframing', 'harm'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Reframes sensitivity: "maybe being extra sensitive just means that you are the one ' +
          'who is aware of what\'s happening", and asks that it be read as a skill rather than ' +
          'a flaw.',
      },
      {
        id: 'mental_health_dismissed',
        timestamp: at(1521.1),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['mental_health', 'selective_concern', 'boundaries'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Notes the selective use of mental health: it is real when used against trans people ' +
          'or to defend Pride-month objections, but "they talk about mental health with an eye ' +
          'roll" when an adult sets a boundary.',
      },
      {
        id: 'boundaries_response',
        timestamp: at(1725.1),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['boundaries', 'no_contact', 'positive_account'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The positive account of no contact: people want supportive parents; when the parents ' +
          'become a source of pain, they set boundaries, and when the boundaries are crossed ' +
          'they step away. "It\'s not about following a social media trend … it\'s about having ' +
          'some self-respect."',
      },
      {
        id: 'social_contagion',
        timestamp: at(1743.3),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['social_contagion', 'tiktok', 'reddit'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Turns to the "social contagion" explanation — the 2020s explosion, TikTok, and a ' +
          'Reddit community up 47% — and grants that social media can make the option visible.',
      },
      {
        id: 'blame_symptoms',
        timestamp: at(1780.5),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['analogy', 'causation', 'social_media'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The cough-syrup analogy: "They continue to blame the symptoms for causing the ' +
          'disease. You aren\'t sick because you have a cough." Social media is the syrup; the ' +
          'toxic family is the illness.',
      },
      {
        id: 'communities_are_cure',
        timestamp: at(1815.7),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['communities', 'cure', 'causation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Concludes the analogy: the communities "exist as part of the cure", not as the ' +
          'problem, and the essay concedes only that some people may go no contact too quickly.',
      },
      {
        id: 'emotional_immaturity_not_reason',
        timestamp: at(1942.1),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['emotional_immaturity', 'standard', 'rebuttal'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Answers the "emotionally immature" charge in both directions: one act of immaturity ' +
          'is not grounds for cutting someone off, and the same standard must be applied to ' +
          'oneself.',
      },
      {
        id: 'emotional_immaturity_epidemic',
        timestamp: at(1972.4),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['emotional_immaturity', 'generations', 'counter_claim'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The counter-claim: "emotional immaturity is the real epidemic here", especially ' +
          'among boomers and Gen X, raised to "suck it up and respect their elders" and now ' +
          'unable to accept correction.',
      },
      {
        id: 'grace_vs_mode',
        timestamp: at(2059.2),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['grace', 'emotional_immaturity', 'distinction'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Distinguishes grace from a permanent posture: everyone needs patience during an ' +
          'internal struggle, but "there is a difference between that and someone living their ' +
          'lives in that mode".',
      },
      {
        id: 'god_association',
        timestamp: at(2084.0),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['religion', 'motive', 'counter_voice'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The clip\'s explanation for estrangement: the child associates the parent with God ' +
          'and wants a world without a moral universe. The narrator calls this a parent ' +
          'inventing a motive rather than hearing the one given.',
      },
      {
        id: 'who_makes_the_world',
        timestamp: at(2130.9),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['religion', 'motive', 'rebuttal'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Turns the charge around: "who is making up a whole world here?" — the adult child ' +
          'who states the reasons, or the parent who replaces them with a story about God and ' +
          'sin?',
      },
      {
        id: 'parents_dont_listen',
        timestamp: at(2166.3),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['listening', 'reasons', 'parents'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The reason the reasons are not heard: "too many parents don\'t actually listen to ' +
          'their children because they don\'t value their opinion". Being told a hundred times ' +
          'is not the same as being listened to.',
      },
      {
        id: 'dismissing_abuse_enables_it',
        timestamp: at(2282.3),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['abuse', 'dismissal', 'rule'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The rule the essay draws from the clip: "The more you dismiss abuse, the more you ' +
          'enable abuse." An adult does not have to prove abuse to a third party before ending ' +
          'a relationship.',
      },
      {
        id: 'sbc_abuse_record',
        timestamp: at(2314.7),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['southern_baptist_convention', 'abuse', 'authority'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Notes who is speaking: a former Southern Baptist Convention president during "one ' +
          'of the biggest abuse scandals, which he helped sweep under the rug", which undercuts ' +
          'his authority to define abuse for others.',
      },
      {
        id: 'continued_harm',
        timestamp: at(2425.6),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['forgiveness', 'no_contact', 'distinction'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Distinguishes forgiveness from no contact: "forgiveness is about past transgressions. ' +
          'Going no contact is about continued harm", usually after attempts at common ground ' +
          'have failed.',
      },
      {
        id: 'she_explained_it',
        timestamp: at(2490.0),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['reasons', 'listening', 'rebuttal'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The essay\'s reading of the "she won\'t tell them why" complaint: she did tell them — ' +
          'she told them what they did wrong — and the parent relabels the explanation as a ' +
          'refusal to explain.',
      },
      {
        id: 'canon_of_memory',
        timestamp: at(2565.6),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['memory', 'identity', 'rebuttal'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Rejects the "canon of memory" claim: parents and children remember different things, ' +
          'and a child may carry a single sentence the parent does not remember saying. The ' +
          'parent\'s memory is not the authoritative record.',
      },
      {
        id: 'lgbtq_estrangement',
        timestamp: at(2624.5),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['lgbtq', 'estrangement', 'statistics'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The LGBTQ case: a study claims half of LGBTQ people are estranged from their ' +
          'families, and the clip assumes the cause is rejection of identity; the narrator says ' +
          'the stated cause is often the parents\' refusal to accept it.',
      },
      {
        id: 'relationship_means_acceptance',
        timestamp: at(2664.2),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['lgbtq', 'relationship', 'acceptance'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Defines a relationship against the clip\'s version: it means using the person\'s ' +
          'name and pronouns, attending the wedding, and accepting who they are — not keeping ' +
          'them close in order to keep telling them they are wrong.',
      },
      {
        id: 'blame_satan',
        timestamp: at(2942.1),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['religion', 'accountability', 'rebuttal'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'After a clip blames Satan for family breakdown, the narrator\'s rebuttal: "there is ' +
          'nothing a Christian loves more than refusing to take accountability and instead just ' +
          'blaming Satan while lecturing people about taking accountability".',
      },
      {
        id: 'honour_taught',
        timestamp: at(2985.5),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['honour', 'commandment', 'reciprocity'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The honour command read as reciprocal in practice: parents are told to teach ' +
          'children to obey and honour them, which makes honour something transmitted, not a ' +
          'debt automatically owed.',
      },
      {
        id: 'honour_earned',
        timestamp: at(3028.1),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['honour', 'parenthood', 'rebuttal'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The narrator\'s own position: he honours his parents because they were good people ' +
          'who tried, but "simply being a parent … does not mean that you are deserving of ' +
          'honor and respect".',
      },
      {
        id: 'ten_commandments_property',
        timestamp: at(3085.9),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['ten_commandments', 'moral_compass', 'rebuttal'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The counter-text: the Ten Commandments also list women and enslaved people as ' +
          'property, so the command to honour parents is not self-authenticating; the essay ' +
          'prefers a moral compass that includes loving oneself and one\'s children.',
      },
      {
        id: 'walk_away_is_honour',
        timestamp: at(3103.3),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['honour', 'walking_away', 'conclusion'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The conclusion of the honour argument: if the parents are causing harm, walking away ' +
          'can be how one honours oneself — and "walking away does not mean that you do not love ' +
          'them".',
      },
      {
        id: 'i_didnt_choose',
        timestamp: at(3129.5),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['obligation', 'birth', 'rebuttal'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Takes up the "I didn\'t choose to be born" script: it is a reply to the parent\'s ' +
          '"I brought you into this world", not a claim that creation creates no duties at all.',
      },
      {
        id: 'no_perfect_parents',
        timestamp: at(3232.9),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['perfection', 'parents', 'rebuttal'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Answers the "no parent is perfect" defence: "nobody is asking for perfect parents. ' +
          'They\'re asking for parents who care enough to stop hurting them, to care enough to ' +
          'make changes".',
      },
      {
        id: 'prodigal_frame',
        timestamp: at(3291.7),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['prodigal', 'religion', 'counter_voice'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The clip\'s prodigal framing — the estrangement is "between them and God", not ' +
          'between the child and the parent — is recorded as the theological move the essay is ' +
          'arguing against: it removes the parent from the account.',
      },
      {
        id: 'cult_of_self',
        timestamp: at(3382.6),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['self', 'religion', 'diagnosis'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The essay\'s closing diagnosis: the clip inverts Jesus\'s "lose yourself" into a ' +
          '"cult of self-affirmation, the worshiping of the God of self", in which finding ' +
          'oneself requires losing others.',
      },
      {
        id: 'adult_decides',
        timestamp: at(3399.0),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['conclusion', 'autonomy', 'harm'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The essay\'s conclusion: it is legitimate to cut people out when they cause more ' +
          'harm than good, and the adult — not a Christian influencer — decides what counts as ' +
          'harm. "That will always be your decision to make."',
      },
      {
        id: 'access_is_the_adults',
        timestamp: at(3429.9),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['conclusion', 'access', 'autonomy'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The final formulation: an adult decides "who is allowed to have access to them, who ' +
          'is allowed to affect their mental state, and who is allowed to affect who they are", ' +
          'and the decision should be made deliberately rather than lightly.',
      },
    ],

    windows: { strategy: 'time_based' },
  },

  metadata: {
    canonicalName: 'Why Evangelicals Side With Estranged Parents',
    description:
      'A 58:14 video essay arguing that the evangelical estrangement wave is downstream of ' +
      'James Dobson and Focus on the Family\'s authoritarian parenting doctrine, and that the ' +
      'current evangelical response blames social media, therapy culture, spiritual attack and ' +
      'the children themselves rather than the household the parents built. The essay reads ' +
      'viral estranged-parent TikToks and clips from Focus on the Family, Allie Beth Stuckey ' +
      'and other counter-voices, and closes on the adult child\'s own authority to decide who ' +
      'has access to them.',
    creators: ['Belief It Or Not'],
    released: new Date('2026-11-20T21:49:14Z'),
    cultural_significance: 0.3,
    significance:
      'A long-form entry in the video-essay genre that connects a present-tense social-media ' +
      'argument to a named institutional history (Dobson and Focus on the Family). Recorded ' +
      'for the structure of its argument and for the people and organisations it analyses, not ' +
      'for influence.',
    tags: [
      'youtube',
      'video-essay',
      'evangelicalism',
      'family-estrangement',
      'james-dobson',
      'focus-on-the-family',
      'no-contact',
    ],
    platform: 'YouTube',
    externalId: 'a1_9jdSHw-c',
    externalIds: { youtubeVideoId: 'a1_9jdSHw-c' },
    durationSeconds: WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_RUNTIME_SECONDS,
    contentType: 'video essay',
    metricsAsOf: '2026-11-29',

    /** From the description: the person the channel credits for the work's making. */
    credits: {
      createdBy: 'Trevor Poelman',
    },

    /**
     * The channel published no chapters. `publishedChapters` is empty, `chapterSource`
     * says the segment list is editorial, and `chapters` carries that editorial list so
     * the segments can be checked against it.
     */
    publishedChapters: [],
    chapterSource: 'editorial',
    chapters: whyEvangelicalsSideWithEstrangedParentsChapters.map((chapter) => ({
      id: chapter.id,
      title: chapter.title,
      startSeconds: chapter.startSeconds,
      endSeconds: chapter.endSeconds,
    })),

    /**
     * The argument, at its own standing. These are readings, not findings: the essay
     * cites clips, a few statistics and its own experience, not a study of its own.
     */
    interpretations: [
      {
        id: 'I-1',
        claim:
          'The evangelical estrangement wave is a downstream effect of the authoritarian ' +
          'parenting doctrine James Dobson and Focus on the Family promoted: parents were ' +
          'told to be dictators and to hit the will out of their children, and the adult ' +
          'children who now keep away are the result. The institutions\' current response ' +
          'treats that result as a social-media contagion rather than a consequence.',
        statedAtSeconds: 74.4,
        standing:
          'The essay\'s thesis. Recorded as the work\'s argument. The support is clips, a ' +
          'personal history and an analogy, not an independent survey or a causal study.',
      },
      {
        id: 'I-2',
        claim:
          'An adult does not need a third party — a therapist, a commentator or a church — to ' +
          'certify that they were abused before ending a relationship. The person experiencing ' +
          'the harm is the one who knows when a boundary is required, and calling them "too ' +
          'sensitive" is itself part of the harm.',
        statedAtSeconds: 1144.5,
        standing:
          'A normative argument about autonomy and evidence, made from the narrator\'s own ' +
          'experience of being dismissed as oversensitive. It is not carried here as a claim ' +
          'about any particular family.',
      },
      {
        id: 'I-3',
        claim:
          'The evangelical vocabularies of martyrdom, spiritual warfare, the prodigal child and ' +
          '"honour your parents" function to remove the parent from the account of the ' +
          'estrangement. Honour, on the essay\'s reading, is transmitted and reciprocal rather ' +
          'than owed for the bare act of creation, so walking away from ongoing harm can be ' +
          'consistent with love.',
        statedAtSeconds: 3028.1,
        standing:
          'The work\'s reading of the clips in its final third. Recorded as an interpretation ' +
          'of those clips and of the proof-texts it cites, not as a settled theological claim.',
      },
    ],

    /**
     * The single track's demonstrable errors. Kept because a garble is a measurement: it
     * bounds how much of the transcript is verbatim and gives a later ASR pass a target.
     */
    captionArtifacts: whyEvangelicalsSideWithEstrangedParentsCaptionArtifacts,

    verification: {
      performed: '2026-11-29',
      instruments: [
        'yt-dlp 2026.11.23 — info.json (videoDetails, timestamp, duration, chapters) and the en-orig auto-caption track',
        'YouTube auto-caption track en-orig (json3): 3,272 raw events, 1,636 carrying text; 10,734 words; first cue 0.4 s, last spoken cue 3,482.229 s, final event ends 3,484.829 s',
        'read_captions.py --confidence: 99.7% coverage of the 3,494 s scope, 28.1 cues/min, one track, ceiling 0.80',
        'Wikipedia REST summary (2026-11-29) for anchor naming years: James Dobson 1936-2025; Focus on the Family founded 1977; Allie Beth Stuckey born 1992',
      ],
      measured: {
        title: 'Why Evangelicals Side With Estranged Parents',
        channel: 'Belief It Or Not',
        handle: '@BeliefItOrNot',
        published: '2026-11-20T21:49:14Z',
        durationSeconds: WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_RUNTIME_SECONDS,
        viewCountAtVerification: 188437,
        likeCountAtVerification: 4775,
        chapterCount: 0,
        captionTrackCount: 1,
      },
      scope: {
        startSeconds: 0,
        endSeconds: WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_RUNTIME_SECONDS,
      },
      confidence: 0.8,
      secondAttempt: {
        recommended: true,
        why:
          'Single caption track — no cross-check. The secondary English track (en) returned ' +
          'HTTP 429 during acquisition, so the transcript has one rendering and the proper ' +
          'nouns and quoted lines have nothing to check them against.',
        what:
          'Acquire the secondary English track (en or en-US) and diff it against en-orig; if ' +
          'none exists, ASR the quoted spans (especially the Stuckey clips and the ' +
          '"Po Bodies Nerf Herd" garble) and record the model.',
        attempted: null,
      },
      limits: [
        'The only track is automatic. Word order is reliable; punctuation, speaker marks and quoted lines are the engine\'s.',
        'The `>>` marks localise a change of voice but do not name the speaker, and not every clip boundary carries one. Speaker attribution is therefore unresolved across the many quoted clips.',
        'A cue start is where the engine began a phrase, not where a word begins. Single-track offset certainty is 0.8, not 0.9.',
        'The channel published no chapters. The thirteen phases are editorial, drawn from topic seams after reading the whole track; they are not channel metadata.',
        'The last spoken cue is at 3482.229 s and the final caption event ends at 3484.829 s. The last ~9 s are non-speech tail; the epoch and final segment run to the 3494 s runtime.',
        'The statistics quoted in the video (10% of 18-39s, one third of Americans, one in two, 47%, 37/35/26% by generation) are the work\'s and its clips\' claims, not verified here.',
        'The transcript is a measurement, not a checked text. Where a quoted line matters, the caption rendering is the record and the artifact list says where it fails.',
      ],
    },

    /** The presumption ledger for the anchors above. */
    presumed: whyEvangelicalsSideWithEstrangedParentsPresumedAnchors.map((anchor) => ({
      universeId: anchor.realEventId,
      hydration: anchor.hydration,
      referredBy: WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_UNIVERSE_ID,
      contributesCharge: false,
      revisitIf:
        'Author the person\'s or institution\'s universe, then flip this anchor to ' +
        'hydration: "declared" — the suite fails while a declared id is still marked presumed.',
    })),

    uncertaintyNotes: [
      'One narrator plus many quoted clips. The caption track marks a change of voice with ">>" but does not identify who is speaking; per-line attribution is left unresolved.',
      'The essay says Dobson "died last year". Wikipedia gives 1936-2025, consistent with a 2026 publication, but the record does not derive a death date from the video alone.',
      'Bill Cosby is named once as the source of "I brought you into this world and I can take you out" and is not anchored: the reference is a one-line citation, not a subject of the work.',
      'Psychology Today, the Southern Baptist Convention, Dr. James Dobson\'s Family Institute and Family Talk are named but left unanchored. The REST summaries for Psychology Today and the SBC do not state a naming year, and the Family Institute/Family Talk years were not confirmed; no id was invented to hold them.',
      'The caption spelling "Ally Beth Stucky" is corrected to Allie Beth Stuckey in prose; the caption token is kept as an artifact.',
      'The caption engine renders profanity as "[ __ ]"; the record does not reconstruct the words.',
      'The work is a polemic. Its causal claim about Dobson and its normative claim about no contact are recorded as the work\'s interpretations, with their own standing, not as findings of this record.',
    ],
  },

  connections: {
    natural: {
      parentUniverses: [CommonUniverseIds.US_GOVERNANCE],
    },
  },
} as unknown as Universe;
