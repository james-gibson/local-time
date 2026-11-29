import { KeyframeType, TimePrecision, Universe, UniverseType } from '../../../core/types';
import { CommonUniverseIds } from '../../../core/common-universe-ids';
import { dateToNanoseconds } from '../../../utils/temporal-conversion';

/**
 * Hegseth Just F**KED HIS LIFE — Jack Cocchiarella (2026).
 *
 * An 18:11 collaboration video. Jack Cocchiarella opens, hands the episode to guest host
 * Mike Nellis, and Nellis spends the rest of the runtime arguing that the "MAGA wives" are
 * as corrupt as their husbands. The episode is built as a sequence of cases: Christine
 * Blanche's supplement business and her seat on a federal health advisory board; Jennifer
 * Hegseth's role inside the Pentagon; Katie Miller's cancelled podcast; Natalie Harp's
 * proximity to the president; and Melania Trump's Amazon docuseries. The through-line is a
 * claim about accountability: the spouses are not private family members but participants
 * in the same grift, so scrutiny of them is not "lawfare". The closing section turns that
 * reading into a demand for ethics and campaign-finance reform.
 *
 * THE WORK IS THE UNIT. Every keyframe is addressed on the video's own clock, at
 * publication + offset, and every description is what the work says at that point. The
 * argument is recorded as the work's interpretation (`metadata.interpretations`), not
 * asserted here as a finding about the people it names.
 *
 * TIME BASE. `timestamp` is 1795193378 (= 2026-11-20T16:49:38Z) and
 * `videoDetails.lengthSeconds` is 1091 (18:11). The channel publishes NO chapters: the
 * nine phases exported below are EDITORIAL, derived from the transcript, and are marked as
 * such in the header and in `metadata.chapterSource`. The auto-caption track `en-orig`
 * carries 611 text events and 4,073 words; its first cue is at 0.1 s and its last at
 * 1,090.602 s (18:10.6). No second English track was acquired — the fetch ended with HTTP
 * 429 on `en` — so this is a single-source transcript: `certainty` is 0.8 on cue-derived
 * offsets (about a third of a second) and 1.0 on the metadata-derived publication instant.
 * `metadata.verification.confidence` is 0.8 for the same reason, and `secondAttempt` is a
 * recorded recommendation rather than a completed check.
 *
 * ID: `series:hegseth_just_fked_his_life:2026`. `series:` is the namespace the other
 * YouTube works use, because `UniverseType` has no video-essay member; the id is produced
 * by `createSeriesUniverseId` in the test and guarded by `isSeriesUniverseId`, not merely
 * by `isValidUniverseId`.
 *
 * PRESUMED ANCHORS. The people and publications the work relies on are referenced and
 * declared nowhere in this corpus: Pete Hegseth, Todd Blanche, Stephen Miller and Melania
 * Trump; The New Republic and The Guardian; and the Amazon series it reviews. Their ids are
 * kept visible with `hydration: 'presumed'` and `metadata.presumed` is the ledger of the
 * same ids; the test pins that each is still unregistered. References whose naming year
 * could not be defended are left out and named in `uncertaintyNotes` rather than invented.
 *
 * CONTAINMENT. One owner: the work is a member of the US governance container because its
 * subject is the current presidential administration, its appointees and their families.
 *
 * Sources: the video's public metadata and `en-orig` auto-caption track
 * (`youtube:pWLnOYCEqO0`), read 2026-11-29; Wikipedia only to confirm the naming years in
 * the anchors. See `metadata.verification` for the instruments and their limits.
 */

export const HEGSETH_JUST_FKED_HIS_LIFE_UNIVERSE_ID =
  'series:hegseth_just_fked_his_life:2026';

/** Publication instant from `info.json` timestamp 1795193378. */
export const HEGSETH_JUST_FKED_HIS_LIFE_PUBLISHED = dateToNanoseconds(
  new Date('2026-11-20T16:49:38Z'),
);

/** YouTube `videoDetails.lengthSeconds`. 1,091 s = 18:11. */
export const HEGSETH_JUST_FKED_HIS_LIFE_RUNTIME_SECONDS = 1091;

/** A runtime offset on the video's own clock: publication instant + mm:ss. */
const at = (seconds: number): bigint =>
  HEGSETH_JUST_FKED_HIS_LIFE_PUBLISHED + BigInt(Math.round(seconds * 1000)) * 1_000_000n;

/**
 * The nine EDITORIAL phases, in order and gapless.
 *
 * The channel published no chapters (`info.json` has an empty `chapters` list), so these
 * boundaries were derived from the transcript's own seams: the handoff between the two
 * hosts, and each time the guest host turns to a new case. Every boundary is a cue start,
 * and the ends are the next phase's start; the last end is the runtime. Do not read this
 * list as a chapter list the channel published.
 */
export const hegsethJustFkedHisLifeChapters = [
  {
    id: 'cold_open',
    title: 'Cold open: the MAGA wives',
    startSeconds: 0,
    endSeconds: 78.6,
  },
  {
    id: 'inverse_thesis',
    title: 'The inverse thesis and the scope',
    startSeconds: 78.6,
    endSeconds: 159.1,
  },
  {
    id: 'blanche_dispensary',
    title: 'Christine Blanche and the dispensary',
    startSeconds: 159.1,
    endSeconds: 330.4,
  },
  {
    id: 'jennifer_hegseth_pentagon',
    title: 'Jennifer Hegseth and the Pentagon',
    startSeconds: 330.4,
    endSeconds: 517.0,
  },
  {
    id: 'makeup_studios_and_leaks',
    title: 'Makeup studios, money and the leaked text thread',
    startSeconds: 517.0,
    endSeconds: 651.9,
  },
  {
    id: 'katie_miller',
    title: 'Katie Miller and the cancelled podcast',
    startSeconds: 651.9,
    endSeconds: 805.1,
  },
  {
    id: 'natalie_harp',
    title: 'Natalie Harp and Trump\'s permission',
    startSeconds: 805.1,
    endSeconds: 856.3,
  },
  {
    id: 'melania_series',
    title: 'Melania and the Amazon series',
    startSeconds: 856.3,
    endSeconds: 1019.5,
  },
  {
    id: 'unprecedented_grift',
    title: 'The unprecedented grift and the demand for reform',
    startSeconds: 1019.5,
    endSeconds: 1091,
  },
] as const;

/**
 * The people and publications the work relies on, all referenced and none declared yet.
 *
 * The year in each id is the naming anchor — a birth year for a person, a founding year
 * for a publication, the release year for a series — and never a keyframe. Each year was
 * checked against Wikipedia before the id was written (see `metadata.verification`).
 * Hydrating one means authoring its universe, not editing this file.
 */
export const hegsethJustFkedHisLifePresumedAnchors = [
  {
    realEventId: 'biography:pete_hegseth:1980-present',
    relationshipType: 'documents' as const,
    confidence: 0.95,
    hydration: 'presumed' as const,
    evidence: [
      'The title subject and the episode\'s central case: the Secretary of Defense whose wife is described as "basically running the Pentagon along with him"',
    ],
  },
  {
    realEventId: 'biography:todd_blanche:1974-present',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'Named as the Attorney General whose wife Christine is the first case in the episode: selling supplements from "Dr. Blanche\'s Dispensary" while sitting on a federal health advisory board',
    ],
  },
  {
    realEventId: 'biography:stephen_miller:1985-present',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'Named as the chief of staff whose wife Katie Miller is the episode\'s third case, and as the official a former defence official says "will cut Pete\'s throat"',
    ],
  },
  {
    realEventId: 'biography:melania_trump:1970-present',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'The closing case: the First Lady whom the host says has not spent a night in the White House this year, and whose Amazon docuseries the episode reviews',
    ],
  },
  {
    realEventId: 'series:the_new_republic:1914',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'Cited twice as the source for the Christine Blanche story and for the makeup-studio reporting',
    ],
  },
  {
    realEventId: 'series:the_guardian:1821',
    relationshipType: 'documents' as const,
    confidence: 0.9,
    hydration: 'presumed' as const,
    evidence: [
      'The Guardian investigation, published Thursday, is the documented basis for the supplement-selling claims',
    ],
  },
  {
    realEventId: 'series:melania_the_series:2026',
    relationshipType: 'documents' as const,
    confidence: 0.85,
    hydration: 'presumed' as const,
    evidence: [
      'The work being reviewed: the two-part Prime Video docuseries released Friday 20 November 2026 as the second part of a $40 million Amazon MGM deal',
    ],
  },
];

/**
 * Places where the single caption track is demonstrably wrong. Kept as artifacts because a
 * corrected token is a claim about the audio that a reader should be able to check, and
 * because the errors bound how much of the transcript is verbatim.
 *
 * There is no second track to compare against: `en` returned HTTP 429. `en` is null here to
 * say that, rather than to imply agreement.
 */
export const hegsethJustFkedHisLifeCaptionArtifacts = [
  {
    atSeconds: 142.8,
    enOrig: 'is Mike Nallis. I\'m filling in for my',
    en: null,
    reading: 'is Mike Nellis. I\'m filling in for my',
    note:
      'The guest host\'s surname is rendered two ways in one track: "Mike Nellis" at 63.9 s ' +
      'and "Mike Nallis" at 142.8 s. The channel\'s own introduction and the guest\'s social ' +
      'presence use "Nellis"; the record uses it throughout.',
  },
  {
    atSeconds: 242.5,
    enOrig: 'disease as Epstein with the i and the e',
    en: null,
    reading: 'disease as Epstien with the i and the e',
    note:
      'The video is describing a misspelling on Blanche\'s site: the letters i and e in ' +
      '"Epstein" transposed, i.e. "Epstien". The caption track silently normalises the ' +
      'misspelling back to the correct spelling, so the very error the segment is about is ' +
      'absent from the transcript. The corrected reading restores the described form.',
  },
  {
    atSeconds: 570.3,
    enOrig: 'just thought that was crazy. Yellot',
    en: null,
    reading: 'just thought that was crazy. Ullyot',
    note:
      'The former Hegseth spokesperson is rendered "Yellot" here and again at 571.9 s ' +
      '("Yellot toyed the podcast", i.e. "Ullyot told the podcast"). The role and the ' +
      'published spelling identify John Ullyot; the track has no second source to check.',
  },
  {
    atSeconds: 847.6,
    enOrig: 'going to talk about Cash Patel abusing',
    en: null,
    reading: 'going to talk about Kash Patel abusing',
    note:
      'The same person is "Kash Patel" at 121.4 s and "Cash Patel" here. The record uses ' +
      '"Kash Patel"; the homophone is the engine\'s, not the speaker\'s.',
  },
  {
    atSeconds: 1013.7,
    enOrig: 'and Palantirs of progressive company.',
    en: null,
    reading: 'and Palantir\'s a progressive company.',
    note:
      'A possessive contraction collapsed into a plural-looking proper noun. The sentence is ' +
      'about tech figures claiming they were always progressive; "Palantir\'s a progressive ' +
      'company" is the reading the syntax supports.',
  },
];

export const hegsethJustFkedHisLifeUniverse = {
  universeId: HEGSETH_JUST_FKED_HIS_LIFE_UNIVERSE_ID,
  type: UniverseType.SERIES,

  identifiers: {
    primary: HEGSETH_JUST_FKED_HIS_LIFE_UNIVERSE_ID,
    aliases: [
      'Hegseth Just F**KED HIS LIFE',
      'Jack Cocchiarella Hegseth video',
      'Mike Nellis MAGA wives',
      'youtube:pWLnOYCEqO0',
    ],
  },

  realityRelation: {
    type: 'interpretation',
    fictionalizationDegree: 0.0,
    realityAnchors: hegsethJustFkedHisLifePresumedAnchors,
  },

  attribution: {
    public_domain: false,
    copyright: {
      holders: ['Jack Cocchiarella (YouTube channel)'],
      year: 2026,
      status: 'active',
    },
    sources: [
      'YouTube pWLnOYCEqO0 — public metadata read 2026-11-29 (info.json and watch page)',
      'Auto-caption track en-orig (json3): 611 text events, 4,073 words; first cue 0.1 s, last cue 1,090.602 s; coverage 1.0 of the 1,091 s runtime',
      'No manual caption track; the secondary en track returned HTTP 429 and was not acquired',
      'Wikipedia (read 2026-11-29) only to confirm naming years: Pete Hegseth (born 1980), Todd Blanche (born 1974), Stephen Miller (born 1985), Melania Trump (born 1970), The New Republic (founded 1914), The Guardian (founded 1821)',
      'Episode metadata: no published chapters; the nine phases in this record are editorial',
    ],
    citations_required: true,
    usage_restrictions: [
      'Do not reproduce the audio or video. This module stores metadata, offsets and short quotations.',
      'Quotations are caption renderings, not a checked transcript. Proper nouns and numbers inside them are the ASR\'s.',
      'The work is political commentary. Its factual claims about named people are recorded as the work\'s interpretations and are not read back here as findings.',
      'The clips the episode plays (a Sean Hannity/Katie Miller exchange, a Judy Kurtz report for The Hill, a USA Today passage, a Trump clip) are re-quotations of the caption track, not checked against the originals.',
    ],
  },

  layers: [
    {
      layerId: 'primary_layer',
      type: 'primary',
      epochs: {
        runtime: {
          epochId: 'youtube:hegseth_just_fked_his_life:runtime',
          startTime: HEGSETH_JUST_FKED_HIS_LIFE_PUBLISHED,
          endTime: at(HEGSETH_JUST_FKED_HIS_LIFE_RUNTIME_SECONDS),
          precision: TimePrecision.SECOND,
          description:
            'The 1,091 s runtime, from the measured upload instant. Offsets are cue starts ' +
            'on the en-orig auto-caption track; the first cue is at 0.1 s and the last at ' +
            '1,090.602 s. The channel published no chapters; the nine phases are editorial.',
        },
      },
    },
  ],

  epochs: {},

  temporalStructure: {
    segments: hegsethJustFkedHisLifeChapters.map((chapter) => ({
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
          'Upload instant measured from the video\'s own metadata: 2026-11-20T16:49:38Z. ' +
          'Runtime 1,091 s, one caption track, no published chapters.',
      },
      {
        id: 'cold_open_premise',
        timestamp: at(0.1),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['cold_open', 'premise', 'maga_wives'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Jack Cocchiarella opens on the premise: the men of MAGA are "corrupt criminals" ' +
          'and "completely crazy", but "let\'s not forget about the MAGA wives". The episode ' +
          'is framed as a correction to a story that stops at the husbands.',
      },
      {
        id: 'handoff_greater_woman',
        timestamp: at(78.6),
        significance: 0.65,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['handoff', 'setup'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Guest host Mike Nellis takes over and sets up the proverb he will invert: ' +
          '"behind every great man is an even greater woman standing behind their man to ' +
          'provide them with support and encouragement and wisdom".',
      },
      {
        id: 'thesis_inverse',
        timestamp: at(103.4),
        significance: 1.0,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['thesis', 'maga_wives', 'corruption'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The thesis, stated: "I think the inverse though must be true because I\'ve ' +
          'studied the women of Donald Trump\'s administration." The episode will argue the ' +
          'wives are as corrupt as the husbands, not merely adjacent to them.',
      },
      {
        id: 'blanche_breaking_story',
        timestamp: at(109.7),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['christine_blanche', 'lead_case', 'supplements'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Introduces the lead case: "the attorney general Todd Blanche\'s wife being caught ' +
          'selling fake miracle cures, fake medicine". The story is the episode\'s first ' +
          'documented example.',
      },
      {
        id: 'same_corruption_scope',
        timestamp: at(119.6),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['scope', 'maga_wives', 'corruption'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Names the set the episode will cover — Pete Hegseth\'s wife, Todd Blanche\'s wife, ' +
          'Kash Patel\'s girlfriend, Natalie Harp and Melania Trump — and claims that reading ' +
          'about them shows they are "just as corrupt and craven and disturbed as their ' +
          'powerful husbands".',
      },
      {
        id: 'lift_their_men',
        timestamp: at(132.5),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['thesis', 'mechanism', 'taxpayer_money'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The mechanism claimed: the spouses are "the ones lifting up their men so that they ' +
          'can abuse the power of the federal government to put money in their back pocket at ' +
          'your expense". This is the work\'s causal claim, not a documented finding.',
      },
      {
        id: 'guest_host_intro',
        timestamp: at(142.8),
        significance: 0.5,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['handoff', 'introduction', 'artifact'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The guest host introduces himself: "my name is Mike Nellis. I\'m filling in for my ' +
          'buddy Jack Cocchiarella", and asks viewers to subscribe to both channels. The ' +
          'caption track renders his surname "Nallis" (see the artifact at this offset).',
      },
      {
        id: 'new_republic_report',
        timestamp: at(159.1),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['christine_blanche', 'the_new_republic', 'reporting'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Turns to the sourcing: "this great reporting from our friends at The New Republic ' +
          'talking about the wife of Attorney General Todd Blanche". The episode\'s method is ' +
          'to read a published report and react to it.',
      },
      {
        id: 'ncich_appointment',
        timestamp: at(193.8),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['christine_blanche', 'conflict_of_interest', 'ncich'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The conflict-of-interest core: Christine Blanche "was appointed in April to an ' +
          'advisory board for the National Center for Complementary and Integrative Health", ' +
          'tasked with supporting research on alternative medicines, while profiting from ' +
          'unproven supplements.',
      },
      {
        id: 'every_con_has_a_con',
        timestamp: at(207.7),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['general_rule', 'grift'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'States the general rule the cases are meant to illustrate: "Every con has a con, ' +
          'every grift has a grift." The host says the administration sees taxpayer dollars ' +
          '"as an opportunity to steal from you".',
      },
      {
        id: 'guardian_investigation',
        timestamp: at(228.9),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['christine_blanche', 'the_guardian', 'supplements'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Cites "a Guardian investigation published Thursday" reporting that Christine ' +
          'Blanche sold herbal compounds on "Dr. Blanche\'s Dispensary", including products ' +
          'claiming to treat Epstein-Barr virus and HPV.',
      },
      {
        id: 'epstien_misspelling',
        timestamp: at(242.5),
        significance: 0.65,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['christine_blanche', 'artifact', 'epstein_barr'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The segment\'s aside: Blanche misspelled the disease "as Epstein with the i and the ' +
          'e flipped" — the caption track normalises the misspelling away (see the artifact at ' +
          'this offset). The host reads the error as evidence of carelessness.',
      },
      {
        id: 'prices_and_budget',
        timestamp: at(276.9),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['christine_blanche', 'numbers', 'budget'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The numbers: HPV products at about $63 a bottle, a testosterone product at $595, ' +
          'and, as a member of the health board, Christine Blanche overseeing "a $170 million ' +
          'annual budget". Numbers read from one track; see `limits`.',
      },
      {
        id: 'blanches_defence',
        timestamp: at(287.0),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['christine_blanche', 'response', 'guardian'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Gives Blanche\'s response to the Guardian: she says she has "a PhD and an MD ' +
          'degree", complies with mandatory FDA guidelines, and calls any contrary ' +
          'publication "false and defamatory".',
      },
      {
        id: 'never_licensed',
        timestamp: at(303.9),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['christine_blanche', 'credentials'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The credential caveat: her medical degree is from Montserrat and her prior work ' +
          'was as a physician\'s assistant, and "she\'s never actually been a licensed ' +
          'physician in the US".',
      },
      {
        id: 'pass_new_laws',
        timestamp: at(308.0),
        significance: 0.65,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['christine_blanche', 'accountability'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The demand that closes the case: "If this is not criminal, we need to pass new laws ' +
          'to make it criminal."',
      },
      {
        id: 'jennifer_running_pentagon',
        timestamp: at(330.4),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['jennifer_hegseth', 'pentagon', 'case'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Moves to the second case: Pete Hegseth\'s wife Jennifer, "who\'s basically running ' +
          'the Pentagon along with him". The claim is that an unelected spouse is exercising ' +
          'official power.',
      },
      {
        id: 'profiteering_spouses',
        timestamp: at(339.3),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['accountability', 'scope', 'profiteering'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The political demand: "Democrats have to go after these significant others because ' +
          'they\'re profiteering off of the government as well." The host anticipates a ' +
          '"lawfare" defence and rejects it in advance.',
      },
      {
        id: 'no_sacred_cows',
        timestamp: at(357.5),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['accountability', 'scope'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Extends the scope explicitly: "There is no sacred cows in this moment. We need to ' +
          'go after everybody. Wives, kids, staff, cousins, nephews, nieces".',
      },
      {
        id: 'jennifer_divined',
        timestamp: at(388.5),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['jennifer_hegseth', 'succession', 'claim'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The episode\'s most specific claim: Jennifer is "secretly trying to encourage him ' +
          'to run for president", believing Hegseth was "divined by God to be Donald Trump\'s ' +
          'successor".',
      },
      {
        id: 'hegseth_on_the_ropes',
        timestamp: at(398.6),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['hegseth', 'job_security'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Says Hegseth is "right now on the ropes and possibly maybe being fired", and that ' +
          'his wife\'s constant presence is part of the reason.',
      },
      {
        id: 'sobriety_watch',
        timestamp: at(409.9),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['jennifer_hegseth', 'pentagon', 'sobriety'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The stated official reason for her presence: she attends briefings to make sure he ' +
          '"doesn\'t drink too much on the job or imbibe in any other substances". The host ' +
          'treats that explanation as an indictment rather than a reassurance.',
      },
      {
        id: 'vanity_fair_reality_show',
        timestamp: at(425.7),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['vanity_fair', 'pentagon', 'reporting'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Reads Vanity Fair: "Amid real conflict in Iran", the Secretary of Defense has ' +
          'turned to "his own personal battle for career survival", relying on two former Fox ' +
          'News producers, including his wife, "to run the Pentagon like a reality show".',
      },
      {
        id: 'miller_cut_throat',
        timestamp: at(444.3),
        significance: 0.65,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['vanity_fair', 'stephen_miller', 'quotation'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Quotes a former defence official: "at any moment, Stephen Miller will cut Pete\'s ' +
          'throat". The host says he hopes Miller does.',
      },
      {
        id: 'lockheed_contracts',
        timestamp: at(457.2),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['jennifer_hegseth', 'defense_contractors', 'lockheed_martin'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The financial link: Jennifer works "for a PR agency that has contracts with ' +
          'Lockheed Martin". The host calls the arrangement "very inappropriate".',
      },
      {
        id: 'mass_exodus',
        timestamp: at(479.3),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['administration', 'accountability'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Points to "an epic mass exodus" from the White House, reading it as people leaving ' +
          'because they know they are "caught up in crimes" or complicit in them.',
      },
      {
        id: 'hegseth_taxpayer_money',
        timestamp: at(517.0),
        significance: 0.6,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['hegseth', 'money', 'case'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Opens the third Hegseth strand: "all these different stories about the way that ' +
          'Hegseth has abused taxpayer resources", beginning with a bank account that went ' +
          'from about $0 to $1 million.',
      },
      {
        id: 'makeup_studio_pitch',
        timestamp: at(557.2),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['hegseth', 'makeup_studio', 'pentagon'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The makeup-studio story: "it was Jennifer\'s friend who first pitched the concept ' +
          'of adding a makeup studio to Hegseth\'s headquarters". The former spokesperson ' +
          'quoted calls the request "kind of weird".',
      },
      {
        id: 'former_spokesperson',
        timestamp: at(570.3),
        significance: 0.6,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['hegseth', 'ullyot', 'makeup_studio'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The former Hegseth spokesperson\'s account: the request for a makeup studio was ' +
          '"kind of weird" and he had "never known a Secretary of Defense to install a makeup ' +
          'studio". The caption track renders the name "Yellot" (see the artifact at this ' +
          'offset); the role identifies John Ullyot.',
      },
      {
        id: 'makeup_studio_verdict',
        timestamp: at(571.9),
        significance: 0.65,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['hegseth', 'makeup_studio', 'taxpayer_money'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The host\'s verdict on the studio: he is not opposed to men wearing makeup on ' +
          'television, but "you don\'t need a whole makeup studio" and a personal makeup ' +
          'handler at public expense.',
      },
      {
        id: 'waste_of_taxpayer_dollars',
        timestamp: at(590.1),
        significance: 0.65,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['hegseth', 'taxpayer_money', 'transition'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Closes the studio point — "it\'s a waste of taxpayer dollars" — and pivots: "it\'s ' +
          'worse than that", because Jennifer was on the text thread at the centre of the ' +
          'classified-material leak.',
      },
      {
        id: 'classified_text_thread',
        timestamp: at(593.4),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['jennifer_hegseth', 'classified_leak', 'security'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The security claim: Hegseth\'s wife "was on that text thread that Pete Hegseth ' +
          'accidentally leaked classified materials to a journalist too, endangering American ' +
          'military soldiers".',
      },
      {
        id: 'no_clearance',
        timestamp: at(612.7),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['jennifer_hegseth', 'clearance', 'accountability'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The accountability gap: "She\'s not a government employee. She doesn\'t have a ' +
          'security clearance." Foreign governments have withheld information because she is ' +
          'in the room.',
      },
      {
        id: 'nothing_changed',
        timestamp: at(627.0),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['election', 'transition', 'accountability'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Says that "despite the results of the election two weeks ago, nothing seems to have ' +
          'changed in Washington": the wives still get documentaries, businesses and access. ' +
          'The election date is the work\'s account, not verified here.',
      },
      {
        id: 'hegseth_unqualified',
        timestamp: at(644.1),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['hegseth', 'qualification'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The blanket judgement: "Pete Hegseth should not be Defense Secretary. I wouldn\'t ' +
          'let him run a local sheriff\'s department."',
      },
      {
        id: 'katie_miller_intro',
        timestamp: at(659.4),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['katie_miller', 'case', 'fox_news'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Opens the third case: Katie Miller, "the wife of Stephen Miller", and "one of the ' +
          'worst pundits out there".',
      },
      {
        id: 'podcast_cancelled',
        timestamp: at(664.6),
        significance: 0.65,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['katie_miller', 'podcast'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The trigger: "She just had to cancel her podcast due to low viewership", which the ' +
          'host says the establishment keeps trying to paper over.',
      },
      {
        id: 'hannity_clip',
        timestamp: at(671.8),
        significance: 0.55,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['katie_miller', 'clip', 'fox_news'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Introduces a Fox News clip: "Here is Sean Hannity ... talking about how sad he is ' +
          'that Katie Miller\'s not carrying on with her podcast anymore." The exchange that ' +
          'follows is a quoted clip, not the narrator.',
      },
      {
        id: 'failed_pundit',
        timestamp: at(704.0),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['katie_miller', 'reading'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The host\'s reading of the cancellation: "Katie Miller did not end her podcast ' +
          'because she wanted to go be supportive of her husband ... She ended it because her ' +
          'numbers sucked."',
      },
      {
        id: 'musk_doge_faa',
        timestamp: at(744.3),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['katie_miller', 'elon_musk', 'doge'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Ties Katie Miller to Elon Musk: she worked for him and "was a huge part of the doge ' +
          'cuts", which the host links to the FAA staffing cuts and the airport disruption of ' +
          'the past week.',
      },
      {
        id: 'nothing_to_do_with_you',
        timestamp: at(782.3),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['thesis', 'accountability', 'audience'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The audience claim: "Nothing that happens in Washington right now has anything to ' +
          'do with you." The host says none of these people wake up thinking about improving ' +
          'the viewer\'s life.',
      },
      {
        id: 'these_people_just_suck',
        timestamp: at(803.5),
        significance: 0.65,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['closing_case', 'partisan_frame'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Closes the case in non-partisan terms: "Forget partisan politics, forget left ' +
          'versus right ... These people just suck."',
      },
      {
        id: 'trump_allows_it',
        timestamp: at(805.1),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['trump', 'permission', 'natalie_harp'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The permission structure: "all of this is going on because Donald Trump allows it", ' +
          'because he would rather spend his time with Natalie Harp, travel the country and ' +
          'post online.',
      },
      {
        id: 'human_printer',
        timestamp: at(822.4),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['natalie_harp', 'trump', 'clip'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Describes Natalie Harp as "this human printer" and "his human binky", there "to make ' +
          'him feel big and special and powerful"; the host calls the relationship "incredibly ' +
          'inappropriate".',
      },
      {
        id: 'kash_patel_jets',
        timestamp: at(847.6),
        significance: 0.65,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['kash_patel', 'taxpayer_money', 'artifact'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Adds Kash Patel to the list: accused of using taxpayer money for private jets "to ' +
          'follow his country music star girlfriend". The track renders the name "Cash Patel" ' +
          '(see the artifact at this offset).',
      },
      {
        id: 'melania_absent',
        timestamp: at(856.3),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['melania', 'case', 'marriage'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Opens the final case: Melania Trump "has not spent one single night at the White ' +
          'House this year"; the host says she is "pretending to be married to the president" ' +
          'and that the two "absolutely hate each other".',
      },
      {
        id: 'bezos_bribe',
        timestamp: at(898.1),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['melania', 'jeff_bezos', 'amazon'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Calls the Amazon deal "nothing more than a bribe from Jeff Bezos to Donald Trump ' +
          'and Melania Trump for God knows what, government contracts, regulatory changes"; ' +
          'suggests Bezos may want a pardon.',
      },
      {
        id: 'michelle_obama_comparison',
        timestamp: at(917.7),
        significance: 0.6,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['melania', 'comparison', 'usa_today'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Uses the role-reversal test — "Could you imagine if Michelle Obama did this?" — and ' +
          'then reads USA Today on what distinguishes the series from the earlier film.',
      },
      {
        id: 'forty_million_deal',
        timestamp: at(944.3),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['melania', 'amazon', 'numbers'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The deal: the series is "the second part of a $40 million deal with Amazon MGM ' +
          'Studios" after the January film, with the two-part series streaming from Friday 20 ' +
          'November.',
      },
      {
        id: 'return_to_white_house',
        timestamp: at(959.2),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['melania', 'series', 'claim'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Rejects the series\' premise: "What return to the White House? She doesn\'t live ' +
          'there. She\'s never there." The host says the documentary is covering a return that ' +
          'did not happen.',
      },
      {
        id: 'palantir_slip',
        timestamp: at(1013.7),
        significance: 0.55,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['tech_bros', 'aside', 'artifact'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The closing aside on tech figures who now claim they were always progressive — the ' +
          'caption track turns "Palantir\'s a progressive company" into "Palantirs of ' +
          'progressive company" (see the artifact). The host says Musk was never a MAGA member.',
      },
      {
        id: 'age_of_grift',
        timestamp: at(1019.5),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['closing', 'thesis', 'grift'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The closing thesis: "We are living in an age of a type of grift that we have never ' +
          'experienced in the history of this country. The corruption and the theft is ' +
          'unprecedented."',
      },
      {
        id: 'unprecedented_solutions',
        timestamp: at(1029.4),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['closing', 'reform', 'accountability'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The remedy: "these solutions to it need to be unprecedented too" — accountability, ' +
          'the truth, getting the money back, and "the most sweeping ethics and campaign ' +
          'finance reform legislation this country has ever seen".',
      },
      {
        id: 'needs_a_democrat',
        timestamp: at(1042.9),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['closing', 'politics', 'reform'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'Says the reform "won\'t happen until we elect a Democratic president", and calls ' +
          'for "a real human being" who will root out the corruption regardless of party or ' +
          'family tie.',
      },
      {
        id: 'what_we_dont_know',
        timestamp: at(1068.5),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ['closing', 'scale', 'unknown'],
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'The last substantive claim: what the episode covered is only what is known — "Think ' +
          'about the mountains of [it] that we simply don\'t know about", from Trump\'s family ' +
          'to cabinet members to their significant others.',
      },
    ],

    windows: { strategy: 'time_based' },
  },

  metadata: {
    canonicalName: 'Hegseth Just F**KED HIS LIFE',
    description:
      'An 18:11 collaboration video in which guest host Mike Nellis argues that the spouses ' +
      'of Trump administration officials are as corrupt as the officials themselves. The ' +
      'episode works through Christine Blanche\'s supplement business and federal health ' +
      'advisory seat, Jennifer Hegseth\'s role inside the Pentagon, Katie Miller\'s cancelled ' +
      'podcast, Natalie Harp\'s proximity to the president, and Melania Trump\'s Amazon ' +
      'docuseries, then closes with a demand for ethics and campaign-finance reform.',
    creators: ['Jack Cocchiarella', 'Mike Nellis'],
    released: new Date('2026-11-20T16:49:38Z'),
    cultural_significance: 0.35,
    significance:
      'A current-events commentary video from an independent political channel with 536,532 ' +
      'views at verification. Recorded for its structure — a spouse-by-spouse case list built ' +
      'to normalise scrutiny of officials\' families — not for original reporting.',
    tags: [
      'youtube',
      'political-commentary',
      'trump-administration',
      'hegseth',
      'corruption',
      'maga',
    ],
    platform: 'YouTube',
    externalId: 'pWLnOYCEqO0',
    externalIds: { youtubeVideoId: 'pWLnOYCEqO0' },
    durationSeconds: HEGSETH_JUST_FKED_HIS_LIFE_RUNTIME_SECONDS,
    contentType: 'political commentary video',
    metricsAsOf: '2026-11-29',

    /** The two voices the work itself distinguishes. Quoted clips are not attributed. */
    speakers: [
      {
        name: 'Jack Cocchiarella',
        role: 'channel host, cold open and handoff',
        startSeconds: 0,
      },
      {
        name: 'Mike Nellis',
        role: 'guest host for the body of the episode',
        startSeconds: 78.6,
      },
    ],

    /**
     * The channel published no chapters. `chapters` is empty on purpose; the phase list is
     * editorial and is exported separately so the distinction survives a field-level read.
     */
    chapters: [],
    chapterSource:
      'editorial — the channel published no chapters; the nine phases are derived from the ' +
      'transcript\'s own seams and every boundary is a caption cue start',
    editorialPhases: hegsethJustFkedHisLifeChapters.map((chapter) => ({
      id: chapter.id,
      title: chapter.title,
      startSeconds: chapter.startSeconds,
      endSeconds: chapter.endSeconds,
    })),

    /**
     * The argument, at its own standing. These are the work's readings, not findings: the
     * episode cites published reporting for the facts it uses but tests none of it, and it
     * presents no counter-case.
     */
    interpretations: [
      {
        id: 'I-1',
        claim:
          'The spouses of Trump administration officials are as corrupt as the officials and ' +
          'should face the same scrutiny; "family" is not a shield from investigation.',
        statedAtSeconds: 103.4,
        standing:
          'The episode\'s thesis. Supported by a case list rather than by an argument about ' +
          'what accountability should cover. Recorded as the work\'s claim, not as a finding.',
      },
      {
        id: 'I-2',
        claim:
          'The pattern is grift at every level: public office is used to convert taxpayer ' +
          'money into private profit, and the spouses are part of the mechanism rather than ' +
          'bystanders.',
        statedAtSeconds: 132.5,
        standing:
          'Argued from the cases the episode reads. The sourcing is published journalism for ' +
          'the individual facts; the generalisation is the host\'s.',
      },
      {
        id: 'I-3',
        claim:
          'The scale of the corruption is unprecedented and needs unprecedented remedies — ' +
          'ethics and campaign-finance reform — which the host says will only arrive with a ' +
          'Democratic president.',
        statedAtSeconds: 1029.4,
        standing:
          'The closing political demand. A prediction and a preference, not a documented ' +
          'claim about what legislation would pass.',
      },
    ],

    /**
     * The single track is demonstrably wrong in named places. Kept because a corrected token
     * is a claim about the audio, and because the errors bound how much is verbatim.
     */
    captionArtifacts: hegsethJustFkedHisLifeCaptionArtifacts,

    verification: {
      performed: '2026-11-29',
      instruments: [
        'yt-dlp 2026.11.23 — info.json (videoDetails) and the en-orig auto-caption track',
        'YouTube auto-caption track en-orig (json3): 611 text events, 4,073 words; first cue 0.1 s, last cue 1,090.602 s, coverage 1.0',
        'YouTube auto-caption track en: requested, HTTP 429; not acquired',
        'read_captions.py confidence readout: 0.80 ceiling, 611 cues, 33.6 cues/min, one track',
        'Wikipedia (read 2026-11-29) only to confirm naming years: Pete Hegseth (born 1980), Todd Blanche (born 1974), Stephen Miller (born 1985), Melania Trump (born 1970), The New Republic (founded 1914), The Guardian (founded 1821)',
      ],
      measured: {
        title: 'Hegseth Just F**KED HIS LIFE',
        channel: 'Jack Cocchiarella',
        handle: '@JackCocchiarellaShow',
        published: '2026-11-20T16:49:38Z',
        durationSeconds: HEGSETH_JUST_FKED_HIS_LIFE_RUNTIME_SECONDS,
        viewCountAtVerification: 536532,
        likeCountAtVerification: 16957,
        chapterCount: 0,
        editorialPhaseCount: hegsethJustFkedHisLifeChapters.length,
        captionTracksAcquired: 1,
        cues: 611,
        words: 4073,
        firstCueSeconds: 0.1,
        lastCueSeconds: 1090.602,
        coverage: 1.0,
      },
      scope: { startSeconds: 0, endSeconds: HEGSETH_JUST_FKED_HIS_LIFE_RUNTIME_SECONDS },
      confidence: 0.8,
      secondAttempt: {
        recommended: true,
        why:
          'Single auto-caption track — no cross-check. yt-dlp exited 1 after writing the ' +
          'track because the secondary en track returned HTTP 429, so no quotation in this ' +
          'record has a second rendering.',
        what:
          'Acquire the en or en-US track when the rate limit clears, or ASR the quoted spans ' +
          'and record the model. Re-check the proper nouns first: Nellis/Nallis, ' +
          'Ullyot/Yellot, Kash/Cash Patel, and the Epstien misspelling.',
        attempted:
          'The queue requested the secondary English track on 2026-11-29; HTTP 429; not ' +
          'acquired. No ASR pass was attempted.',
      },
      limits: [
        'One auto-caption track only (en-orig); the channel publishes no manual track and the secondary en track returned HTTP 429. Confidence is capped at 0.8 and no quotation has a cross-check for wording.',
        'A cue start is where the engine began a phrase, not where a word begins; offset certainty is 0.8, about a third of a second.',
        'The channel published no chapters. The nine segments are editorial phases derived from the transcript, not a chapter list; each boundary is a cue start.',
        'Two hosts and several quoted clips. The track\'s ">>" markers often, but not reliably, mark a change of voice; clip boundaries (Sean Hannity/Katie Miller, Judy Kurtz of The Hill, USA Today, a Trump clip) are left as the episode presents them rather than resolved by diarisation.',
        'Proper nouns are garbled in the single track: "Nellis" becomes "Nallis", "Ullyot" becomes "Yellot", "Kash Patel" becomes "Cash Patel", and a possessive "Palantir\'s" becomes "Palantirs". The record uses the corrected forms and keeps every disagreement as a caption artifact.',
        'The Epstien misspelling the episode is about is normalised to "Epstein" by the caption engine, so the transcript cannot show the error it describes; the artifact restores the described form.',
        'Numbers are single-source: $63, $595, $170 million and $40 million are read from one track and were not checked against the linked articles.',
        'The episode is current-events commentary: the Iran war, the election "two weeks ago", the mass exodus and the FAA disruption are reported as the hosts describe them, not independently verified here.',
        'View and like counts (536,532 / 16,957) are point-in-time reads, not properties of the work.',
        'Vanity Fair, The Hill and USA Today are named in the episode but not anchored: their naming years were not confirmed in the verification pass, so no id was invented for them.',
        'No archive capture: the video is not in archive-sources.json, so no media was preserved and the source remains volatile.',
      ],
    },

    /** The presumption ledger for the anchors above. */
    presumed: hegsethJustFkedHisLifePresumedAnchors.map((anchor) => ({
      universeId: anchor.realEventId,
      hydration: anchor.hydration,
      referredBy: HEGSETH_JUST_FKED_HIS_LIFE_UNIVERSE_ID,
      contributesCharge: false,
      revisitIf:
        'Author the person\'s or publication\'s universe, then flip this anchor to hydration: ' +
        '"declared" — the suite fails while a declared id is still marked presumed.',
    })),

    uncertaintyNotes: [
      'The thesis is a political argument, not a finding. The episode cites published reporting for individual facts but tests none of it and presents no counter-case.',
      'Speaker boundaries are only partly recoverable from one track. The two hosts are distinguished by the handoff and by the ">>" markers; quoted clips are attributed to the person the episode names, not to a diarised voice.',
      'The seven anchors are presumed addresses, not verified links. Each year is a naming anchor (a birth year, a founding year, a release year), checked against Wikipedia where the source permitted it, and never a keyframe.',
      'Melania: The Series is anchored at 2026 because the episode places its release on Friday 20 November 2026, the publication day. It has no Wikipedia page in the verification pass, so the year rests on the video\'s own account.',
      'Vanity Fair, The Hill and USA Today are named but not anchored: their founding years were not confirmed, so they were left out rather than given invented ids.',
      'The episode names people whose birth years were not confirmed (Christine Blanche, Jennifer Hegseth, Katie Miller, Natalie Harp, Kash Patel\'s girlfriend). They are referenced in prose but carry no id.',
      'The title\'s profanity is part of the published title and is reproduced as the channel wrote it.',
      'The transcript is a measurement, not a checked text: it records what the en-orig engine heard at each cue, and a corrected reading in the artifacts is a claim about the audio that a second track or an ASR pass could still overturn.',
    ],
  },

  connections: {
    natural: {
      parentUniverses: [CommonUniverseIds.US_GOVERNANCE],
    },
  },
} as unknown as Universe;
