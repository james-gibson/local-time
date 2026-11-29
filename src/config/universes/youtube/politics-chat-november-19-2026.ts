import { KeyframeType, TimePrecision, Universe, UniverseType } from '../../../core/types';
import { CommonUniverseIds } from '../../../core/common-universe-ids';
import { dateToNanoseconds } from '../../../utils/temporal-conversion';

/**
 * Politics Chat, November 19, 2026 — Heather Cox Richardson (2026).
 *
 * A 49:58 live "politics chat": the historian answers viewer questions in one unbroken
 * take, moving from a three-way meeting in China to Senate procedure, an Army plan to
 * detonate degraded lead explosive in Iowa, a judicial-confirmation exchange, the
 * Democratic oversight letters, the Department of Justice, the post-midterm realignment,
 * the new House leadership, and a closing on the anniversary of the Gettysburg Address.
 *
 * THE WORK IS THE UNIT. Every keyframe is addressed on the video's own clock, at
 * publication + offset, and every description is what the talk says at that point. The
 * talk's arguments are recorded as interpretations (`metadata.interpretations`), not
 * asserted here as facts about the 2026 United States. Several events it describes — the
 * trilateral meeting, the midterm results, the Iowa detonation — are the work's claims and
 * were not independently verified; the anchors below are limited to entities whose
 * existence and naming year a public reference confirms.
 *
 * TIME BASE. `timestamp` is 1795132720 s (= 2026-11-19T23:58:40Z, already UTC) and
 * `videoDetails.lengthSeconds` is 2998 (49:58). The channel publishes ten chapters,
 * gapless from 0 to 2998; they are used verbatim as segments. Offsets are cue starts on
 * the single auto-caption track (`en-orig`), which resolves a line to about a third of a
 * second; `certainty` on each keyframe is 0.8 because one track means a quotation's
 * wording has nothing to check it against (0.9 would need a second track). The first cue
 * is at 3.7 s and the last spoken cue at 2993.424 s; its event ends at 2995.824 s and
 * the file ends at 2998 s, so the epoch runs to the runtime while the speech stops ~4 s
 * before it.
 *
 * ID: `series:politics_chat_november_19_2026:2026`. `series:` is the namespace the other
 * YouTube works use, because `UniverseType` has no video-essay or broadcast-chat member;
 * the id is produced by `createSeriesUniverseId` and guarded by `isSeriesUniverseId` in
 * the test, not merely by `isValidUniverseId`.
 *
 * PRESUMED ANCHORS. The talk names people and public acts the corpus has not declared:
 * Donald Trump, Vladimir Putin, the International Criminal Court, the Gettysburg Address,
 * Citizens United v. FEC, Senator-elect Josh Turek and Alex Karp. Each id carries the
 * verified naming year (birth year for a `biography:`, the founding/decision year for a
 * `history:`) and `hydration: 'presumed'`; `metadata.presumed` is the ledger of the same
 * ids, and the test pins that each is still unregistered. Xi Jinping is discussed but
 * left out: the REST summary does not carry his birth year, so the id could not be
 * defended, and the omission is noted in `uncertaintyNotes`.
 *
 * CAPTION ARTIFACTS. One track only, so every artifact below is a single-track error
 * where the rendering is demonstrably wrong: garbled proper nouns (Murrells Inlet, Josh
 * Turek, Aaron Reitz, Elissa Slotkin, Alex Karp/Palantir) and one number ("two 22.8
 * trillion" for $22.8 trillion). The corrected readings were checked against public
 * reference summaries, not against a second rendering.
 *
 * CONTAINMENT. One owner, many memberships: the chat is a member of the US governance
 * container because its subject is the conduct of the American government.
 *
 * NO ARCHIVE. The video id is not in `projects/scripts/archive-sources.json`, so no media
 * was captured (`metadata.verification.archive` is absent rather than null: there is no
 * capture to describe).
 *
 * Sources: the video's own public metadata and its single auto-caption track
 * (`youtube:uWeo4pRzs6k`), read 2026-11-29 — see `metadata.verification` for the
 * instruments and their limits. No full transcript is stored.
 */

export const POLITICS_CHAT_NOVEMBER_19_2026_UNIVERSE_ID =
  'series:politics_chat_november_19_2026:2026';

/** Publication instant: 2026-11-19T23:58:40Z (epoch 1795132720). */
export const POLITICS_CHAT_NOVEMBER_19_2026_PUBLISHED = dateToNanoseconds(
  new Date('2026-11-19T23:58:40Z'),
);

/** YouTube `videoDetails.lengthSeconds`. 2998 s = 49:58. */
export const POLITICS_CHAT_NOVEMBER_19_2026_RUNTIME_SECONDS = 2998;

/** A runtime offset on the video's own clock: publication instant + mm:ss. */
const at = (seconds: number): bigint =>
  POLITICS_CHAT_NOVEMBER_19_2026_PUBLISHED + BigInt(Math.round(seconds * 1000)) * 1_000_000n;

/**
 * The ten chapters the channel publishes, in order and gapless.
 *
 * Read from the video's `chapters` list (info.json), not re-derived from the prose, and
 * exported so the segments, the metadata copy and the test read one list. Ends are the
 * next chapter's start; the last end is the runtime. The titles are verbatim.
 */
export const politicsChatNovember192026Chapters = [
  { id: 'intro_and_greeting', title: 'Introduction and greeting', startSeconds: 0, endSeconds: 113 },
  { id: 'trilateral_meeting', title: 'Trilateral meeting analysis', startSeconds: 113, endSeconds: 840 },
  { id: 'senatorial_acts', title: 'Senatorial and legislative acts', startSeconds: 840, endSeconds: 963 },
  { id: 'iowa_lead_plume', title: 'The Iowa lead plume issue', startSeconds: 963, endSeconds: 1101 },
  { id: 'judicial_confirmation', title: 'Judicial confirmation process', startSeconds: 1101, endSeconds: 1251 },
  { id: 'oversight', title: 'Oversight and accountability', startSeconds: 1251, endSeconds: 1906 },
  { id: 'legal_battles', title: 'Legal battles and DOJ conduct', startSeconds: 1906, endSeconds: 2285 },
  { id: 'political_shifts', title: 'Political shifts and future', startSeconds: 2285, endSeconds: 2555 },
  { id: 'leadership_and_tech', title: 'Democratic leadership and tech', startSeconds: 2555, endSeconds: 2819 },
  { id: 'final_reflections', title: 'Final reflections', startSeconds: 2819, endSeconds: 2998 },
] as const;

/**
 * The people and public acts the talk names, none declared in this corpus.
 *
 * A `biography:` id carries the birth year and `present` (or the death year); a `history:`
 * id carries the founding or decision year. Each year was checked against the English
 * Wikipedia REST summary on 2026-11-29. The year is an id anchor, not a keyframe and not a
 * claim the talk makes.
 */
export const politicsChatNovember192026PresumedAnchors = [
  {
    realEventId: 'biography:donald_trump:1946-present',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'The talk\'s central figure: the three-way meeting, the oversight letters, the DOJ, and the midterm losses are all organised around him',
    ],
  },
  {
    realEventId: 'biography:vladimir_putin:1952-present',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'Named as the author of the territorial revision the talk says the rules-based order is being replaced with, and as a 2026 meeting participant',
    ],
  },
  {
    realEventId: 'history:international_criminal_court:2002',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'Named as the court that has indicted Putin and that the joint statement reportedly proposes to arraign, with the US not a signatory',
    ],
  },
  {
    realEventId: 'history:gettysburg_address:1863',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'The closing frame: the talk marks the November 19 anniversary and quotes "government of the people, by the people, for the people"',
    ],
  },
  {
    realEventId: 'history:citizens_united_v_fec:2010',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'Named as the decision a Montana referendum is designed to challenge, and as the kind of change the talk says is overdue',
    ],
  },
  {
    realEventId: 'biography:josh_turek:1979-present',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'The Iowa senator-elect who asks the Army to delay the lead-azide detonation; the caption renders the surname "Turck"',
    ],
  },
  {
    realEventId: 'biography:alex_karp:1967-present',
    relationshipType: 'documents' as const,
    confidence: 0.85,
    hydration: 'presumed' as const,
    evidence: [
      'The Palantir chief executive named in the closing passage on technology figures distancing themselves from MAGA; the caption renders both names wrong',
    ],
  },
];

/**
 * Single-track errors kept as artifacts. There is no second rendering to compare, so each
 * record names what the track wrote and the reading the record uses, with the basis for the
 * correction. None of these move a keyframe: they are wording defects at a cue.
 */
export const politicsChatNovember192026CaptionArtifacts = [
  {
    atSeconds: 21.6,
    enOrig: 'Vernia, Oregon.',
    reading: 'Vernonia, Oregon',
    note:
      'The speaker corrects herself four cues later ("No, I got that wrong. Vernonia, ' +
      'Oregon"). The track is faithful; the artifact records that a keyword search for the ' +
      'first rendering finds a town that was never named.',
  },
  {
    atSeconds: 46.0,
    enOrig: 'Murals Inlet, South Carolina.',
    reading: 'Murrells Inlet, South Carolina',
    note:
      'Garbled place name in the roll-call of viewers. Corrected against the English ' +
      'Wikipedia summary for Murrells Inlet, South Carolina; the track has no alternative ' +
      'rendering to cite.',
  },
  {
    atSeconds: 651.6,
    enOrig: 'powerhouse GDP of two 22.8 trillion',
    reading: '$22.8 trillion',
    note:
      'A number, not a noun: the "two" is a false start that the engine kept. The figure is ' +
      'the European Union GDP the talk gives, and its second rendering in the same breath is ' +
      'the clean "$22.8 trillion".',
  },
  {
    atSeconds: 1019.1,
    enOrig: 'Iowa, Josh Turck,',
    reading: 'Josh Turek',
    note:
      'Garbled surname. Corrected against the English Wikipedia summary for Josh Turek, the ' +
      'Iowa senator-elect and former wheelchair-basketball player; the biographical details ' +
      'the talk gives (spina bifida, Agent Orange) agree with that page.',
  },
  {
    atSeconds: 2139.8,
    enOrig: 'Rights, who has just been',
    reading: 'Reitz',
    note:
      'The name is split across two cues: "a guy named Aaron" at 2136.7 s and "Rights" at ' +
      '2139.8 s. Corrected to Aaron Reitz, the United States attorney for the Southern ' +
      'District of Texas, per the English Wikipedia summary; the record keeps the split so ' +
      'the error is locatable.',
  },
  {
    atSeconds: 2278.4,
    enOrig: 'Alyssa Slotkin, she\'s the other one he',
    reading: 'Elissa Slotkin',
    note:
      'Garbled given name. Corrected against the English Wikipedia summary for Elissa ' +
      'Slotkin, the junior senator from Michigan. The talk quotes her verdict that the ' +
      'letters are "auditioning for politics".',
  },
  {
    atSeconds: 2709.7,
    enOrig: 'But Palant, the guy the head of Palantir, um, um, Carp, Alex Carp has',
    reading: 'Palantir … Alex Karp',
    note:
      'Two proper nouns in one passage: the company is rendered "Palant" and then ' +
      '"Palantir", and the chief executive as "Carp". Corrected against the English ' +
      'Wikipedia summary for Alex Karp, co-founder and CEO of Palantir Technologies.',
  },
];

export const politicsChatNovember192026Universe = {
  universeId: POLITICS_CHAT_NOVEMBER_19_2026_UNIVERSE_ID,
  type: UniverseType.SERIES,

  identifiers: {
    primary: POLITICS_CHAT_NOVEMBER_19_2026_UNIVERSE_ID,
    aliases: [
      'Politics Chat, November 19, 2026',
      'Heather Cox Richardson politics chat, November 19 2026',
      'youtube:uWeo4pRzs6k',
    ],
  },

  realityRelation: {
    type: 'interpretation',
    fictionalizationDegree: 0.0,
    realityAnchors: politicsChatNovember192026PresumedAnchors,
  },

  attribution: {
    public_domain: false,
    copyright: {
      holders: ['Heather Cox Richardson (YouTube channel)'],
      year: 2026,
      status: 'active',
    },
    sources: [
      'YouTube uWeo4pRzs6k — public metadata read 2026-11-29 (info.json: title, channel, timestamp, duration, chapters, view and like counts)',
      'Auto-caption track en-orig (json3): 2,528 events, which read_captions.py coalesces to 1,264 cues and 7,883 words; first cue 3.7 s, last spoken cue 2993.424 s, final event ends 2995.824 s',
      'English Wikipedia REST summaries, read 2026-11-29, for the anchor naming years and the caption-artifact corrections',
    ],
    citations_required: true,
    usage_restrictions: [
      'Do not reproduce the audio or video. This module stores metadata, offsets and short quotations.',
      'Quotations are caption renderings from one automatic track, not a checked transcript. Wording inside a quotation is the ASR\'s.',
      'The talk\'s reading of 2026 events is recorded as interpretation, not as a finding about the United States.',
    ],
  },

  layers: [
    {
      layerId: 'primary_layer',
      type: 'primary',
      epochs: {
        runtime: {
          epochId: 'youtube:politics_chat_november_19_2026:runtime',
          startTime: POLITICS_CHAT_NOVEMBER_19_2026_PUBLISHED,
          endTime: at(POLITICS_CHAT_NOVEMBER_19_2026_RUNTIME_SECONDS),
          precision: TimePrecision.SECOND,
          description:
            'The 2998 s runtime, from the measured publication instant. Offsets are cue ' +
            'starts on the single auto-caption track; the first cue is at 3.7 s, the last ' +
            'spoken cue at 2993.424 s, and the file ends at 2998 s.',
        },
      },
    },
  ],

  epochs: {},

  temporalStructure: {
    segments: politicsChatNovember192026Chapters.map((chapter) => ({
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
          'Upload instant measured from the video\'s own metadata: 2026-11-19T23:58:40Z. ' +
          'Runtime 2998 s, ten published chapters. The first spoken cue is at 3.7 s.',
      },
      {
        id: 'greeting_framing',
        timestamp: at(66.3),
        significance: 0.6,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['framing', 'introduction'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Opens with the standing warning and its limit: "I always told you all along that ' +
          'things were going to get worse before they got better even after the election", ' +
          'then admits she expected the news to slow and is "gobsmacked at how many stories ' +
          'are coming at us all the freaking time".',
      },
      {
        id: 'trilateral_intro',
        timestamp: at(113.1),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['trilateral_meeting', 'open_question'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Takes the question most viewers asked: the "historic trilateral meeting between ' +
          'US President Donald Trump, Chinese President Xi Jinping, and Russia\'s President ' +
          'Vladimir Putin" in China, on the edges of another meeting.',
      },
      {
        id: 'thesis_photo_op',
        timestamp: at(136.2),
        significance: 1.0,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['thesis', 'trilateral_meeting', 'photographs'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The thesis: the meeting is "historic, not because it accomplished anything, but ' +
          'because of what the opportunity for photographs said and what it said about the ' +
          'United States and what it said about the US President". The record\'s central ' +
          'claim is that the image, not the agreement, is the event.',
      },
      {
        id: 'rules_based_order',
        timestamp: at(187.4),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['rules_based_order', 'context'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Names what the photograph is measured against: the post-World War II rules-based ' +
          'order, which has "kept the world from World War III" and whose insistence on free ' +
          'seas and free trade "has enabled more than a billion people" out of poverty, and ' +
          'which she says Trump is now "yanking at".',
      },
      {
        id: 'putin_revises_borders',
        timestamp: at(259.2),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['putin', 'sovereignty', 'ukraine'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The alternative on offer: Putin "has rejected that idea that we need to respect ' +
          'territorial boundaries", with the 2014 incursion into Crimea and the 2022 ' +
          'full-scale invasion of Ukraine as the instances, and the claim that Ukraine is ' +
          '"actually Russian land" as the justification.',
      },
      {
        id: 'kerch_bridge_strike',
        timestamp: at(337.1),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['ukraine', 'kerch_bridge', 'symbol'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Reads the Ukrainian strike on the Kerch Strait Bridge, timed "right as Putin was ' +
          'leaving for the trilateral meeting", as a deliberate answer to the photo op: the ' +
          'bridge Russia began in 2014 after taking Crimea and that Putin personally opened ' +
          'is the symbol of the annexation.',
      },
      {
        id: 'spheres_of_influence',
        timestamp: at(397.1),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['spheres_of_influence', 'hemispheres'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The order Putin is said to want instead: the United States, China and Russia ' +
          'dividing the world into hemispheres. She connects it to Trump\'s "Western ' +
          'hemisphere" map post and to pressure on Venezuela, Nicaragua, Argentina, Canada ' +
          'and Greenland.',
      },
      {
        id: 'the_pictures',
        timestamp: at(493.7),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['thesis', 'trilateral_meeting', 'image'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'What the photographs actually show: the United States, "which has been the ' +
          'backstop of liberal democracy since World War II, standing with two authoritarian ' +
          'figures", with Trump "puppy-like" calling Putin a friend while Putin has been ' +
          'indicted by the International Criminal Court.',
      },
      {
        id: 'gdp_comparison',
        timestamp: at(591.4),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['russia', 'gdp', 'evidence'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The economic argument that Putin is not a superpower: her figures put US GDP at ' +
          '$32.6 trillion and China\'s at $21.5 trillion, against Russia\'s $2.8 trillion — ' +
          '"lower per capita GDP than Poland" and than California, Texas or New York.',
      },
      {
        id: 'eu_is_larger',
        timestamp: at(636.1),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['eu', 'gdp', 'alliances'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The comparison that makes the choice costly: the European Union\'s GDP is $22.8 ' +
          'trillion, "about a trillion more than China", so turning from allies toward ' +
          'Russia\'s $2.8 trillion is a $20 trillion difference.',
      },
      {
        id: 'joint_statement',
        timestamp: at(747.2),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['trilateral_meeting', 'united_nations', 'statement'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The part she says will go "down in the history books": the three leaders ' +
          '"released a statement together", the United States signing with Russia and China ' +
          'rather than with Europe or rising democracies, on "removing limits to the power ' +
          'of those three aspiring authoritarians" and reforming the United Nations.',
      },
      {
        id: 'tripartite_document',
        timestamp: at(820.3),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['trilateral_meeting', 'icc', 'symbol'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Closes the chapter on the court: the statement also touches arraignment at the ' +
          'International Criminal Court, of which the US is not a signatory, so that "the ' +
          'United States has become a signatory to a tripartite document with ' +
          'authoritarians" — "symbolically hideously ugly".',
      },
      {
        id: 'baha_act',
        timestamp: at(874.2),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['senate', 'legislation', 'baha_act'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Turns to the bipartisan energy bill she calls the "BAHA Act" — "I can never get ' +
          'this right" — being voted on in the Senate, not passed by the House, and ' +
          '"quite likely" to run into trouble there.',
      },
      {
        id: 'wind_projects_reason',
        timestamp: at(901.3),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['senate', 'offshore_wind', 'explanation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Explains why Democratic senators signed on: they want "the resurrection of the ' +
          'wind projects along the Atlantic coast that Trump killed", and the bill does ' +
          'contain a needed grid upgrade — while saying she is "not keen on that law" herself.',
      },
      {
        id: 'lead_plume_plan',
        timestamp: at(963.4),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['iowa', 'lead_azide', 'army'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The Iowa question: the Army plans to detonate about 10,000 lbs of degraded lead ' +
          'azide on November 20, and she notes the plume is expected to travel 100 miles ' +
          'when "there\'s no safe level of lead, especially in babies".',
      },
      {
        id: 'turek_objection',
        timestamp: at(1028.3),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['iowa', 'turek', 'objection'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The objection she amplifies: Senator-elect Josh Turek asks the Army to delay and ' +
          'explain — "don\'t you spring this on us" — and she gives his standing: born with ' +
          'spina bifida from his father\'s Agent Orange exposure, and elected on cleaning up ' +
          'Iowa\'s environmental crises.',
      },
      {
        id: 'iowa_timing',
        timestamp: at(1074.7),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['iowa', 'timing', 'politics'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The suspicion she raises rather than asserts: Iowa has just elected a Democratic ' +
          'governor and senator, and it "may be that they are rushing this before those two ' +
          'people take office" — "I don\'t know the answer to that for sure".',
      },
      {
        id: 'judicial_2020_question',
        timestamp: at(1118.6),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['judiciary', 'confirmation', 'blumenthal'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The confirmation exchange: Senator Richard Blumenthal asks Trump judicial ' +
          'appointees whether Biden was elected in 2020; "they refuse to answer", and he ' +
          'reads them as not qualified for the position.',
      },
      {
        id: 'refusal_is_the_answer',
        timestamp: at(1140.8),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['judiciary', '2020_election', 'accountability'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Her reading of the refusal: it is not a political question but a factual one — ' +
          '"he lost the election by many, many millions of votes" — and refusing to say so ' +
          'in front of the Senate "says that they are absolutely in Trump\'s pocket".',
      },
      {
        id: 'john_quincy_adams',
        timestamp: at(1156.0),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['history', 'petition', 'analogy'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The historical analogy: Blumenthal asking again and again recalls John Quincy ' +
          'Adams introducing anti-slavery petitions against the "gag law", because the ' +
          'Constitution gives the right "to petition our government" — "you don\'t have to do ' +
          'it. We have the right to ask."',
      },
      {
        id: 'accountability_not_revenge',
        timestamp: at(1296.3),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['oversight', 'accountability', 'thesis'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The frame for the oversight chapter: Democrats demand accountability for "the ' +
          'potential law breaking" of the second Trump administration, and it is "a real ' +
          'mistake" that MAGA spins this as "revenge or retribution" — the officials who ' +
          'investigated him were Republicans enforcing the law, while Trump used the DOJ ' +
          '"to hurt people".',
      },
      {
        id: 'garcia_letters',
        timestamp: at(1439.8),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['oversight', 'garcia', 'records'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The mechanism: Representative Robert Garcia, expected to chair House Oversight, ' +
          'sent letters on November 18 telling people to preserve their records — "really ' +
          'simply saying you\'re on the list" — beginning with Donald Trump Jr., Eric Trump ' +
          'and Jared Kushner on conflicts of interest.',
      },
      {
        id: 'family_conflicts',
        timestamp: at(1485.8),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['oversight', 'kushner', 'conflicts'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Detail on the conflicts: Kushner\'s Affinity Partners took $2 billion from the ' +
          'Saudi sovereign wealth fund over its board\'s objection, updated a disclosure ' +
          'late on November 5, and holds more than $30 million in a defense contractor ' +
          'supplying systems used in the Middle East — while Kushner negotiates for the US ' +
          'as a volunteer.',
      },
      {
        id: 'epstein_letters',
        timestamp: at(1781.7),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['oversight', 'epstein', 'doj'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The fourth bucket: letters over the Epstein files to Vice President J.D. Vance ' +
          'and former chief of staff Susie Wiles about a Situation Room meeting, and to ' +
          'Attorney General Todd Blanche about botched redactions and the unreleased files ' +
          'the Transparency Act required — plus Ghislaine Maxwell\'s move to a minimum-' +
          'security camp after testifying for Trump.',
      },
      {
        id: 'will_not_comply',
        timestamp: at(1926.8),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['oversight', 'resistance', 'courts'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The administration\'s answer: "we\'re not going to let you have any oversight." ' +
          'She expects it to be fought through the courts and reads the strategy as delay.',
      },
      {
        id: 'scharf_memo',
        timestamp: at(1948.3),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['oversight', 'white_house_counsel', 'memo'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The instrument of refusal: White House Counsel William Scharf\'s memo telling ' +
          'departments and agencies they cannot testify in Congress without explicit ' +
          'permission — which she calls a direct obstruction of Congress\'s job.',
      },
      {
        id: 'blanche_doj',
        timestamp: at(2058.9),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['doj', 'blanche', 'institutions'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The DOJ reading: Attorney General Todd Blanche, Trump\'s own criminal lawyer, ' +
          '"has just turned the DOJ into an arm of whatever Trump wants", promising lawyers ' +
          'cover while the department protects Trump and leaves lower-level lawyers exposed ' +
          'to losing their licences.',
      },
      {
        id: 'reitz_letters',
        timestamp: at(2134.6),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['doj', 'reitz', 'letters'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The counter-attack: the US attorney for the Southern District of Texas writes to ' +
          'five congressional leaders — Garcia, Schiff, Warren, Blumenthal and Slotkin — ' +
          'claiming that investigating potential lawbreaking is "unconstitutional and ' +
          'probably illegal".',
      },
      {
        id: 'speech_or_debate',
        timestamp: at(2231.7),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['congress', 'speech_or_debate', 'law'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Why the letters are "laughable": the speech or debate clause protects members for ' +
          'what they say in Congress — "everybody calls it the speech and debate clause. ' +
          'Makes me nuts" — and oversight is their job; she quotes Slotkin\'s verdict that ' +
          'he is "just auditioning for politics".',
      },
      {
        id: 'maga_doubles_down',
        timestamp: at(2287.5),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['maga', 'midterms', 'shift'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The post-midterm pattern: the MAGA movement, "proven to be so incredibly ' +
          'unpopular", is doubling down — more roundups, refusing to rein in Trump over ' +
          'Iran, installing judges who will not say what happened in 2020.',
      },
      {
        id: 'texas_blue',
        timestamp: at(2299.0),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['midterms', 'texas', 'mississippi'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The evidence of the shift: "both Texas went blue and Mississippi elected a ' +
          'Democratic senator", a Black Democratic senator for the first time in ' +
          'Mississippi history — the third Black senator to represent the state, the first ' +
          'two chosen by the legislature.',
      },
      {
        id: 'ron_johnson',
        timestamp: at(2349.3),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['social_security', 'maga'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The remark she treats as revealing: Senator Ron Johnson says Social Security is ' +
          '"a Ponzi scheme" and "there\'s nothing you can do but get rid of it" — which she ' +
          'reads as the post-war settlement the country "just rejected in spades".',
      },
      {
        id: 'restrict_the_vote',
        timestamp: at(2393.5),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['voting_rights', 'maga'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The forward-looking part of the doubling down: talk of "restricting the vote even ' +
          'more before 2028 to try and stay in power, especially in places like Mississippi".',
      },
      {
        id: 'coalition_no_path',
        timestamp: at(2434.4),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['coalition', 'future', 'democrats'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'What is left after MAGA: a "quickly changing coalition" of Democrats, ' +
          'independents and Republicans who have said "we\'re not doing that", with the ' +
          'general aim of restoring the rule of law and making government responsive — but ' +
          '"what that looks like to pull everybody together yet, it\'s not really clear".',
      },
      {
        id: 'house_leadership',
        timestamp: at(2564.0),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['house', 'leadership', 'democrats'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The new Democratic House leadership she lists as "workhorses": Lauren Underwood, ' +
          'Joe Neguse, Ted Lieu, Katherine Clark, Hakeem Jeffries, and — after a search on ' +
          'air — Pete Aguilar as majority whip.',
      },
      {
        id: 'parties_pull_back',
        timestamp: at(2658.9),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['organizing', 'parties', '2026'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The organizing claim: over the next six months the parties will pull back and ' +
          'the texts will stop, but "the organizing that changed the 2026 election" — ' +
          '"people on the ground… people like you and me" — has to be carried forward.',
      },
      {
        id: 'tech_rebrand',
        timestamp: at(2705.0),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['tech', 'maga', 'rebranding'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The passage she finds telling: technology figures suddenly saying "I\'m not MAGA, ' +
          'I\'m progressive" — Alex Karp of Palantir calling himself a Democrat, and Elon ' +
          'Musk now saying he is not MAGA and is embarrassed by his spending.',
      },
      {
        id: 'musk_spending',
        timestamp: at(2746.7),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['musk', 'money', 'midterms'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The reason not to take the rebranding at face value: Musk "put almost $300 ' +
          'million into the 2024 election" and "almost half a billion dollars into the ' +
          'midterm elections", and "might as well have taken all that out and lit it on ' +
          'fire" because the races went against him.',
      },
      {
        id: 'maga_told_us',
        timestamp: at(2822.8),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['closing', 'maga', 'coalition'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The closing diagnosis: "the MAGA Republicans have told us who they are" and will ' +
          '"jump over that cliff with the white nationalists and the Christian ' +
          'nationalists", while everyone else is left to build a coalition around what is ' +
          '"wildly popular" — data centers, education, healthcare.',
      },
      {
        id: 'popular_common_ground',
        timestamp: at(2851.4),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['coalition', 'policy'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The shared agenda she names as popular across parties: "data centers and… ' +
          'education and… healthcare" — "those three things… wildly popular no matter ' +
          'whether you\'re a Republican independent or… Democrat".',
      },
      {
        id: 'dont_think_small',
        timestamp: at(2867.9),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['closing', 'organizing', 'coalition'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The exhortation: "I urge people again not to think small in this period because ' +
          'these coalitions right now are shifting and changing and working to make them big ' +
          'and get stuff done is still absolutely possible."',
      },
      {
        id: 'montana_referendum',
        timestamp: at(2901.7),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['citizens_united', 'montana', 'democracy'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The low-hanging fruit: Republican-dominated Montana passed a referendum, about ' +
          'two-thirds of voters, designed to challenge Citizens United, and its attorney ' +
          'general now says he will not move it forward — which she calls "not… a ' +
          'politically stable situation".',
      },
      {
        id: 'gettysburg_frame',
        timestamp: at(2963.7),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['closing', 'gettysburg_address', 'quotation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Closes on the anniversary: the Gettysburg Address given "in 1863" — "the new ' +
          'birth of freedom", and "government of the people, by the people, for the people ' +
          'shall not perish from the earth" — "here we are all these years later still with ' +
          'skin in the game".',
      },
    ],

    windows: { strategy: 'time_based' },
  },

  metadata: {
    canonicalName: 'Politics Chat, November 19, 2026',
    description:
      'A 49:58 live politics chat in which Heather Cox Richardson answers viewer questions ' +
      'on the November 2026 trilateral meeting in China, the Senate energy bill, the Army\'s ' +
      'planned lead-azide detonation in Iowa, a judicial-confirmation exchange over the 2020 ' +
      'election, the Democratic oversight letters and the DOJ\'s resistance, the post-midterm ' +
      'realignment, the new House leadership, and the tech figures distancing themselves ' +
      'from MAGA — closing on the anniversary of the Gettysburg Address.',
    creators: ['Heather Cox Richardson'],
    released: new Date('2026-11-19T23:58:40Z'),
    cultural_significance: 0.4,
    significance:
      'A dated primary record of one historian\'s reading of American politics in the week ' +
      'after the 2026 midterms. Recorded for its structure — the questions, the claims, the ' +
      'historical frames — and for the entities it names, not for influence.',
    tags: ['youtube', 'politics-chat', 'us-politics', 'oversight', '2026-midterms'],
    platform: 'YouTube',
    externalId: 'uWeo4pRzs6k',
    externalIds: { youtubeVideoId: 'uWeo4pRzs6k' },
    durationSeconds: POLITICS_CHAT_NOVEMBER_19_2026_RUNTIME_SECONDS,
    contentType: 'live politics chat / Q&A',
    metricsAsOf: '2026-11-29',

    /** The ten chapters the channel published, verbatim. */
    chapters: politicsChatNovember192026Chapters.map((chapter) => ({
      id: chapter.id,
      title: chapter.title,
      startSeconds: chapter.startSeconds,
      endSeconds: chapter.endSeconds,
    })),

    /**
     * The talk's arguments, at their own standing. These are readings of 2026 events,
     * offered in answer to viewer questions; they cite no study and are not carried here
     * as facts about the United States.
     */
    interpretations: [
      {
        id: 'I-1',
        claim:
          'The trilateral meeting is historic for what the photographs said about the ' +
          'United States, not for anything it accomplished.',
        statedAtSeconds: 136.2,
        standing:
          'The work\'s opening thesis and the frame for its first chapter. Supported by her ' +
          'reading of the image and of the joint statement, not by an independent account of ' +
          'the meeting.',
      },
      {
        id: 'I-2',
        claim:
          'Putin is replacing the rules-based order with spheres of influence, and the US ' +
          'president is helping him do it; Russia\'s economy is too small to justify the ' +
          'trade.',
        statedAtSeconds: 591.4,
        standing:
          'Argued from GDP figures she reads aloud and from the 2014/2022 invasions. The ' +
          'figures are the work\'s own; they were not re-derived here.',
      },
      {
        id: 'I-3',
        claim:
          'Democratic oversight is accountability, not revenge, and the MAGA framing of it ' +
          'as retribution is deliberately false.',
        statedAtSeconds: 1296.3,
        standing:
          'Argued from the party affiliation of the first-term investigators and from the ' +
          'grand juries that declined to indict. A reading of motive, recorded as such.',
      },
      {
        id: 'I-4',
        claim:
          'The 2026 midterms showed MAGA is unpopular and the country has shifted; tech ' +
          'figures now distancing themselves are evidence of a changed mood, not a changed ' +
          'conviction.',
        statedAtSeconds: 2705.0,
        standing:
          'Argued from the Texas and Mississippi results and from public statements by Karp ' +
          'and Musk. The talk itself says the rebranding should not be taken at face value.',
      },
      {
        id: 'I-5',
        claim:
          'The next two years belong to ordinary organizing rather than the parties, and the ' +
          'coalition should not think small.',
        statedAtSeconds: 2867.9,
        standing:
          'The closing exhortation, offered as a strategy rather than a prediction.',
      },
    ],

    /** Single-track errors kept because the rendering is demonstrably wrong. */
    captionArtifacts: politicsChatNovember192026CaptionArtifacts,

    verification: {
      performed: '2026-11-29',
      instruments: [
        'yt-dlp 2026.11.23 — info.json (videoDetails, timestamp, duration, chapters, view and like counts) and the auto-caption track',
        'YouTube auto-caption track en-orig (json3): 2,528 events, coalesced by read_captions.py to 1,264 cues and 7,883 words; first cue 3.7 s, last spoken cue 2993.424 s, final event ends 2995.824 s',
        'read_captions.py --confidence: coverage 0.998 of the 2998 s scope, 25.3 cues/min, one track, ceiling 0.80',
        'English Wikipedia REST summaries (read 2026-11-29) for the anchor years and the corrected proper nouns',
      ],
      measured: {
        title: 'Politics Chat, November 19, 2026',
        channel: 'Heather Cox Richardson',
        handle: '@heathercoxrichardson',
        published: '2026-11-19T23:58:40Z',
        durationSeconds: POLITICS_CHAT_NOVEMBER_19_2026_RUNTIME_SECONDS,
        viewCountAtVerification: 544664,
        likeCountAtVerification: 17219,
        chapterCount: 10,
        captionTracks: 1,
        cues: 1264,
        words: 7883,
        coverage: 0.998,
      },
      scope: { startSeconds: 0, endSeconds: POLITICS_CHAT_NOVEMBER_19_2026_RUNTIME_SECONDS },
      confidence: 0.8,
      secondAttempt: {
        recommended: true,
        why:
          'Single caption track — no cross-check. The queued acquisition also exited 1 after ' +
          'writing the track: the secondary `en` track returned HTTP 429, so there is no ' +
          'punctuated rendering to compare.',
        what:
          'Retry the secondary English track later (yt-dlp --list-subs); if none exists, ' +
          'ASR the spans whose wording the record quotes and the numeric passages (the GDP ' +
          'figures and the dollar totals).',
        attempted: null,
      },
      limits: [
        'The transcript is a measurement, not a checked text. Both the words and the punctuation are one automatic engine\'s; the record quotes renderings.',
        'Single-source: one track means a quoted phrase has nothing to check it against, which is why every claim keyframe carries certainty 0.8 and the verification confidence is 0.80 rather than the 0.9 a second track would allow.',
        'A cue start is where the engine began a phrase, not where a word begins; offset certainty is about a third of a second.',
        'The json3 carries 2,528 events because auto-captions roll; read_captions.py coalesces them to 1,264 cues. The 2,528 is the file\'s event count, not 2,528 utterances.',
        'The talk is one speaker; the questions it answers are paraphrased by her, so there is no second voice to attribute. Quoted remarks are marked as quotations in her speech, not by the track.',
        'View and like counts are point-in-time reads, not properties of the work.',
        'The 2026 events the talk describes were not independently verified. They are recorded as the work\'s claims; the anchors are limited to entities a public reference confirms.',
        'No archive capture was made: the video id is not in projects/scripts/archive-sources.json, so the record does not claim the source is preserved.',
      ],
    },

    /** The presumption ledger for the anchors above. */
    presumed: politicsChatNovember192026PresumedAnchors.map((anchor) => ({
      universeId: anchor.realEventId,
      hydration: anchor.hydration,
      referredBy: POLITICS_CHAT_NOVEMBER_19_2026_UNIVERSE_ID,
      contributesCharge: false,
      revisitIf:
        'Author the entity\'s universe, then flip this anchor to hydration: "declared" — ' +
        'the suite fails while a declared id is still marked presumed.',
    })),

    uncertaintyNotes: [
      'One narrator, so there is no speaker-attribution problem: every line is the host\'s except the remarks she quotes, which the track does not delimit.',
      'The seven anchors are presumed addresses, not verified links. Each year is an id anchor checked against the English Wikipedia REST summary; the talk makes no claim about those years.',
      'Xi Jinping is named throughout but is not anchored: the REST summary for him does not carry a birth year, so a `biography:` id could not be defended. The reference is left out of the ledger rather than given an invented year.',
      'The trilateral meeting, the midterm results, the Iowa detonation plan and the DOJ developments are the work\'s claims about 2026 and were not independently verified. Keyframe descriptions report what the talk says, not that it happened.',
      'The caption track garbles several proper nouns and one number; the artifacts keep the defective rendering beside the corrected reading, and corrections rest on public reference pages rather than a second rendering.',
      'The channel\'s chapter titles are used verbatim; the segment ids are editorial slugs derived from those titles, not published by the channel.',
    ],
  },

  connections: {
    natural: {
      parentUniverses: [CommonUniverseIds.US_GOVERNANCE],
    },
  },
} as unknown as Universe;
