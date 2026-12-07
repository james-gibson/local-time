import { KeyframeType, TimePrecision, Universe, UniverseType } from '../../../core/types';
import { CommonUniverseIds } from '../../../core/common-universe-ids';
import { createSeriesUniverseId } from '../../../core/universe-ids';
import { dateToNanoseconds } from '../../../utils/temporal-conversion';

/**
 * They’ve Been Building Christian Nationalist Power for 50 Years | Unholy Ground — Lincoln Square (2026).
 *
 * A 40:59 video essay. The work-is-the-unit record; every keyframe is
 * addressed on the video's own clock at publication + offset. The argument is the
 * work's interpretation, not a finding.
 *
 * ID: `series:unholy_ground_christian_nationalist_power_50_years:2026`, produced by
 * `createSeriesUniverseId` and guarded by `isSeriesUniverseId`, not merely
 * `isValidUniverseId`. Containment: `CommonUniverseIds.US_GOVERNANCE`.
 *
 * TIME BASE. `info.json` timestamp 1796605207 = 2026-12-07T01:00:07Z;
 * `videoDetails.lengthSeconds` 2459 (40:59); 13 published chapters, gapless.
 * Caption tracks `en-orig` + `en` were acquired; they are byte-identical in this
 * fetch, so effective source is single-track. `certainty` on claims starts at 0.8;
 * metadata-derived instants are 1.0. Verification confidence is 0.8, not
 * the acquisition-reported 0.9; independent wording checks are noted in verification.
 */
export const UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_UNIVERSE_ID =
  createSeriesUniverseId('series', 'unholy_ground_christian_nationalist_power_50_years', 2026);

/** Publication instant from `info.json` timestamp 1796605207. */
export const UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_PUBLISHED =
  dateToNanoseconds(new Date('2026-12-07T01:00:07Z'));

/** YouTube `videoDetails.lengthSeconds`. 2,459 s = 40:59. */
export const UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_RUNTIME_SECONDS = 2459;

/** A runtime offset on the video's own clock: publication instant + seconds. */
const at = (seconds: number): bigint =>
  UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_PUBLISHED +
  BigInt(Math.round(seconds * 1000)) * 1_000_000n;

/**
 * The thirteen chapters the channel publishes, in order and gapless.
 * Read from info.json `chapters`, not re-parsed from the description; exported so
 * segments and test read one list.
 */
export const unholyGroundChristianNationalistPower50YearsChapters = [
  { id: "andra_watkins_s_warning_from_the_1970s", title: "Andra Watkins’s warning from the 1970s", startSeconds: 0, endSeconds: 20 },
  { id: "welcome_to_unholy_ground", title: "Welcome to Unholy Ground", startSeconds: 20, endSeconds: 139 },
  { id: "why_revisit_the_basics", title: "Why revisit the basics", startSeconds: 139, endSeconds: 258 },
  { id: "what_white_christian_nationalism_is", title: "What white Christian nationalism is", startSeconds: 258, endSeconds: 699 },
  { id: "how_the_movement_built_power_over_decades", title: "How the movement built power over decades", startSeconds: 699, endSeconds: 1138 },
  { id: "a_new_generation_of_leaders", title: "A new generation of leaders", startSeconds: 1138, endSeconds: 1399 },
  { id: "the_movement_s_goal_control", title: "The movement’s goal: control", startSeconds: 1399, endSeconds: 1604 },
  { id: "who_funds_the_project", title: "Who funds the project", startSeconds: 1604, endSeconds: 1698 },
  { id: "what_conquer_or_die_means", title: "What “Conquer or Die” means", startSeconds: 1698, endSeconds: 1880 },
  { id: "how_these_ideas_reach_everyday_life", title: "How these ideas reach everyday life", startSeconds: 1880, endSeconds: 1977 },
  { id: "the_12_million_american_ascent_project", title: "The $12 million American Ascent project", startSeconds: 1977, endSeconds: 2211 },
  { id: "what_people_can_do", title: "What people can do", startSeconds: 2211, endSeconds: 2295 },
  { id: "more_from_unholy_ground", title: "More from Unholy Ground", startSeconds: 2295, endSeconds: 2459 },
] as const;

export const unholyGroundChristianNationalistPower50YearsUniverse = {
  universeId: UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_UNIVERSE_ID,
  type: UniverseType.SERIES,

  identifiers: {
    primary: UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_UNIVERSE_ID,
    aliases: [
      'They’ve Been Building Christian Nationalist Power for 50 Years | Unholy Ground',
      'Unholy Ground',
      'youtube:O2GP_1DJGm8',
      'https://www.youtube.com/watch?v=O2GP_1DJGm8',
    ],
  },

  realityRelation: {
    type: 'interpretation',
    fictionalizationDegree: 0.0,
    realityAnchors: [], // Anchors for works, people, events read are in metadata.presumed, not hydrated
  },

  attribution: {
    public_domain: false,
    copyright: {
      holders: ['Lincoln Square (YouTube channel)'],
      year: 2026,
      status: 'active',
    },
    sources: [
      'YouTube O2GP_1DJGm8 — public metadata via info.json, read 2026-12-07 (timestamp 1796605207, duration 2459, thirteen chapters)',
      'Video title: They’ve Been Building Christian Nationalist Power for 50 Years | Unholy Ground',
      'Auto-caption track en-orig (json3): 924 events; first cue 0.2 s, last cue 2398.6 s; coverage 97.6%',
      'Auto-caption track en (json3): acquired; byte-identical to en-orig in this fetch',
      'Video description and published chapters',
    ],
    citations_required: true,
    usage_restrictions: [
      'Do not reproduce the audio or video. This module stores metadata, offsets and short quotations.',
      'Quotations are caption renderings, not a checked transcript.',
      'The essay’s argument and characterisations are recorded as interpretations, not findings.',
    ],
  },

  layers: [
    {
      layerId: 'primary_layer',
      type: 'primary',
      epochs: {
        runtime: {
          epochId: 'youtube:unholy_ground_christian_nationalist_power_50_years:runtime',
          startTime: UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_PUBLISHED,
          endTime: at(UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_RUNTIME_SECONDS),
          precision: TimePrecision.SECOND,
          description:
            'The 2,459 s runtime, from measured upload instant. Offsets are cue starts; ' +
            'last event 2,398.6 s; track tail 2,400.657 s; file ends 2,459 s.',
        },
      },
    },
  ],

  epochs: {},

  temporalStructure: {
    segments: unholyGroundChristianNationalistPower50YearsChapters.map((chapter) => ({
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
          'Upload instant measured from metadata: 2026-12-07T01:00:07Z. Runtime 2,459 s; thirteen chapters.',
      },
      {
        id: "opening_1970s_kill_fellow_americans",
        timestamp: at(1.9),
        significance: 1.0,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["opening", "1970s", "testimony", "violence", "christian_nationalism"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Opening testimony recalls a Christian nationalist church in the 1970s; a pastor said someday listeners might take up arms and kill fellow Americans for the right to worship Jesus. The words are recorded as testimony inside the work, not as an independent finding.",
      },
      {
        id: "show_intro",
        timestamp: at(20.4),
        significance: 0.55,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["intro", "unholy_ground", "speakers"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Hosts introduce Sam [caption rendering Sam Asterhout; video description Sam Osterhout], Andra Watkins, and the series Unholy Ground.",
      },
      {
        id: "basic_terms_reset",
        timestamp: at(124.7),
        significance: 0.65,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["basic_terms", "primer", "reset"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Sam says the episode is a kind of reset; vocabulary words and baseline concepts discussed on Unholy Ground are being restated for new listeners.",
      },
      {
        id: "why_revisit_the_basics",
        timestamp: at(139.5),
        significance: 0.55,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["basics", "chapter"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Andra says the episode will reset to basic terms; new listeners and watchers are being given what Unholy Ground says it is all about.",
      },
      {
        id: "blue_tsunami_american_ascent",
        timestamp: at(176.8),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["blue_tsunami", "american_ascent", "election"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Andra says a blue tsunami followed six days later by a former Heritage Foundation chief named Ryan New House launching American Ascent; it says the election went poorly for them and it is time to mobilize. Caption renderings are preserved.",
      },
      {
        id: "american_ascent_12_million",
        timestamp: at(196.2),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["american_ascent", "funding", "12_million"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Andra says Thomas [caption Klinganstein] has committed $12 million to start American Ascent; she calls it a snowball effect; website language says cold civil war and permanent achievement for next century.",
      },
      {
        id: "what_white_christian_nationalism_is",
        timestamp: at(265.8),
        significance: 1.0,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["definition", "chapter", "white_christian_nationalism"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Andra answers what white Christian nationalism is; the name is recorded as the essay’s subject.",
      },
      {
        id: "political_power_system_cult",
        timestamp: at(267.8),
        significance: 1.0,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["definition", "political_power", "cult"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Andra says white Christian nationalism is a political power system and, in her view, a cult; she says it uses Christianity for political-power accumulation.",
      },
      {
        id: "us_founded_christian_white_nation",
        timestamp: at(290.5),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["founding", "america", "christianity", "whiteness"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says white Christian nationalists teach the United States was founded as a Christian, white Christian nation; Pilgrims and European settlers fleeing persecution were all white; spoken claim not adjudicated.",
      },
      {
        id: "survey_23_percent_dominion",
        timestamp: at(436.8),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["survey", "23_percent", "dominion"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker cites surveys: 23% of Americans agreed God has called Christians to exercise dominion over all areas of American society; source not independently checked in this transcription.",
      },
      {
        id: "survey_67_percent_white_evangelicals",
        timestamp: at(456.0),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["survey", "67_percent", "white_evangelicals"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker cites 67% according to some studies of white evangelicals holding or leaning toward these views; speaker says Black and Hispanic Protestants score high too; not independently checked.",
      },
      {
        id: "history_not_trump_1973_rush_doneyi",
        timestamp: at(646.6),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["history", "1973", "rendered_proper_noun"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says white Christian nationalism did not start with Trump; in 73, rendered “RJ Rush Doneyi,” published a book arguing for rebuilding society under biblical law; rendering unchecked.",
      },
      {
        id: "moral_majority_1979",
        timestamp: at(681.9),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["moral_majority", "1979", "history"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says in 79 rendered Fwell and Paul Hayri founded the Moral Majority; rendered “in 2023” appears in a later cue but conflicts; preserve rendering; not independently verified.",
      },
      {
        id: "project_2025_reference",
        timestamp: at(687.8),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["project_2025", "history"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says Substack Project 2025 came out; speaker attribute rendered “Russell Vote” wrote its chapter on presidency; rendering unchecked.",
      },
      {
        id: "how_movement_built_power_over_decades",
        timestamp: at(699.3),
        significance: 1.0,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["history", "power", "chapter"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Chapter begins asking how long this movement has been building steam, where it takes marching orders from, and how it got here.",
      },
      {
        id: "1970s_catalyst",
        timestamp: at(753.2),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["1970s", "1960s", "history"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says 1970s were a catalyst, but earlier 1960s voting rights, civil rights, feminist movement, and shifts in hierarchical society spearheaded what started in the 1970s.",
      },
      {
        id: "bob_jones_university_tax_exempt",
        timestamp: at(799.8),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["bob_jones_university", "tax_exemption", "segregation", "1970s"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Andra says pastor in South Carolina segregationist school was upset IRS took away Bob Jones University tax-exempt status because it refused black admission; says mid-1970s; spoken claim.",
      },
      {
        id: "paul_weyrich_heritage_foundation",
        timestamp: at(852.1),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["paul_weyrich", "heritage_foundation", "1973", "rendering"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker renders Paul Wayri and says Heritage Foundation was founded in 1973; rendering of name unchecked.",
      },
      {
        id: "mandate_for_leadership_project_2025",
        timestamp: at(862.5),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["mandate_for_leadership", "project_2025", "1979"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says first version of Project 2025, rendered Mandate for Leadership, was published in 1979; Reagan administration adopted over 60%; claim recorded not adjudicated.",
      },
      {
        id: "incremental_goalposts_five_decades",
        timestamp: at(905.8),
        significance: 1.0,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["incrementalism", "five_decades", "goalposts", "theocracy"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says every conservative president received 50%+ and goalposts moved right toward a rendered theocratic/theonomic white Christian nationalist nation over close to five decades.",
      },
      {
        id: "call_it_a_cult",
        timestamp: at(1141.5),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["cult", "characterization"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Andra and Sam both respond affirmatively when Sam says call it a cult; it is what it is.",
      },
      {
        id: "a_new_generation_of_leaders",
        timestamp: at(1145.1),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["leaders", "new_generation", "chapter"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker asks who these people are currently; earlier 1970/73/79 figures have produced progeny and new members.",
      },
      {
        id: "doug_wilson_christ_church_moscow_idaho",
        timestamp: at(1159.1),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["doug_wilson", "christ_church", "moscow_idaho", "washington_dc", "pentagon"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says Doug Wilson leads Christ Church in Moscow, Idaho; church opened Washington DC branch last year; Pete [rendered Hexath] attended; Wilson preached at Pentagon; not independently verified.",
      },
      {
        id: "joel_webbin_georgetown_texas",
        timestamp: at(1176.9),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["joel_webbin", "georgetown", "texas", "rendering"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says Joel Webbin leads a church in Georgetown, Texas; rendered surname differs in later cues as Webbon/Webb; not independently checked.",
      },
      {
        id: "nick_fuentes_19th_amendment",
        timestamp: at(1185.1),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["nick_fuentes", "19th_amendment", "repeal", "rendering"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says rendered Joel Webbin hosted Nick Fuentes at a conference and said the 19th amendment needs to be repealed; spoken claim and name rendering recorded.",
      },
      {
        id: "more_radicalized_each_generation",
        timestamp: at(1221.8),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["radicalization", "generational", "extremism"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Andra says each new generation in the movement is more radicalized, extreme, fanatical; people who remained may have become highly radicalized religious extremists.",
      },
      {
        id: "christian_laws_old_testament_punishments",
        timestamp: at(1340.7),
        significance: 0.95,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["christian_laws", "old_testament", "punishments", "stoning", "amputation"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says only Christian laws should apply; Old Testament interpretations and biblical punishments including stoning people to death in public and cutting off a hand for stealing should apply. Recorded as speaker claim, not endorsement/finding.",
      },
      {
        id: "american_ascent_all_members_christian_nationalists",
        timestamp: at(1385.6),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["american_ascent", "christian_nationalism", "membership"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says every person listed on American Ascent’s website as involved is a white Christian nationalist.",
      },
      {
        id: "fuentes_end_goal_prelude",
        timestamp: at(1400.6),
        significance: 0.65,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["nick_fuentes", "control", "chapter"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker begins recalling Nick Fuentes as interesting because the end goal must be considered.",
      },
      {
        id: "thesis_movement_goal_control",
        timestamp: at(1407.0),
        significance: 1.0,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["thesis", "control", "domination", "interpretation"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Andra says the end goal is not just Christianity but control; it is domination of life. This is the essay’s argument recorded as interpretation, not a finding.",
      },
      {
        id: "separation_church_state_reframed",
        timestamp: at(1471.8),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["separation_of_church_and_state", "founding", "interpretation"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says separation of church/state protects church from state, not state from church or a church religion; says white Christian nationalists teach this; not adjudicated.",
      },
      {
        id: "no_fault_divorce_women_cant_leave",
        timestamp: at(1550.6),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["no_fault_divorce", "women", "marriage"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says rendered “end no fault divorce” means women cannot leave marriage; speaker claim recorded.",
      },
      {
        id: "food_strings_conditions",
        timestamp: at(1561.0),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["food", "strings", "recruitment", "conditions"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says if poor, food may be given with strings/conditions; speaker suggests one condition may be committing to being a Christian nationalist.",
      },
      {
        id: "who_funds_the_project",
        timestamp: at(1605.7),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["funding", "chapter", "money"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Chapter asks about rendered Leonard Leo, Tim Dunn, Klinganstein, what money buys, and why.",
      },
      {
        id: "leonard_leo_tim_dunn_klinganstein",
        timestamp: at(1625.8),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["leonard_leo", "tim_dunn", "klinganstein", "funders", "rendering"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker lists rendered Leonard Leo, Tim Dunn, Klinganstein among funders; rendered names preserved; not independently verified.",
      },
      {
        id: "klinganstein_uline",
        timestamp: at(1665.7),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["klinganstein", "uline", "wisconsin", "funding"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker renders Klinganstein; says Uline family owns Uline office products in Wisconsin and is a huge funder; rendering + claim not independently checked.",
      },
      {
        id: "claremont_institute_american_ascent",
        timestamp: at(1688.6),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["claremont_institute", "american_ascent", "1970s", "affiliation"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says Claremont Institute has existed since 1970s and is affiliated with American Ascent; calls American Ascent brand new.",
      },
      {
        id: "american_ascent_formed_six_days_after_election",
        timestamp: at(1699.0),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["american_ascent", "six_days", "election", "mobilization"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says American Ascent formed six days after election when election went poorly; response was mobilization.",
      },
      {
        id: "nate_fiser_sacr_society_american_civic_renewal",
        timestamp: at(1718.2),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["nate_fiser", "sacr", "society_american_civic_renewal", "rendering"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says listed partner was co-founded by Nate Fiser, who led Dallas chapter of SACR, Society for American Civic Renewal; rendered name preserved.",
      },
      {
        id: "conquer_or_die_1775_militia_flag",
        timestamp: at(1745.0),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["conquer_or_die", "1775_militia_flag", "rendering"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says American Ascent uses Conquer or Die, trying to derive phrase from 1775 militia flag; rendered phrase `not not hatred of our fellow citizens` appears; accuracy not independently checked.",
      },
      {
        id: "conquer_or_die_question",
        timestamp: at(1779.1),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["conquer_or_die", "meaning"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker asks what Conquer or Die actually implies.",
      },
      {
        id: "american_way_of_life_defined",
        timestamp: at(1803.8),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["american_way_of_life", "white_christian_nationalism", "male_dominated"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says heritage-American and America-founded claims mean white Christian nationalist male-dominated way of life; America founded as white Christian nation; God intended that society.",
      },
      {
        id: "american_ascent_thanksgiving_painting",
        timestamp: at(1827.9),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["american_ascent", "thanksgiving", "painting", "imagery"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker reads Thanksgiving painting on American Ascent website: no people of color at table; few indigenous in background; prominent white pilgrim praying; prominently featured female white woman tending children; not independently checked.",
      },
      {
        id: "how_these_ideas_reach_everyday_life",
        timestamp: at(1880.8),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["everyday_life", "call_to_action", "chapter"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says primer needs to show how ideas seep into everyday life, not only point at others; warnings about communities.",
      },
      {
        id: "moms_gov_anti_abortion_hotline",
        timestamp: at(1910.0),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["moms_gov", "anti_abortion", "government"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says government launched moms.gov in May; first resource link goes to anti-abortion groups’ hotline.",
      },
      {
        id: "texas_nebraska_republican_platforms_no_fault_divorce",
        timestamp: at(1915.4),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["texas", "nebraska", "republican", "no_fault_divorce", "rendering"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says rendered Texas Nebraska Republican platforms target no-fault divorce; rendered location unchecked.",
      },
      {
        id: "dale_partridge_repeal_19th_within_10_years",
        timestamp: at(1922.1),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["dale_partridge", "19th_amendment", "repeal", "10_years"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says Dale Partridge said in February: repeal the 19th amendment within 10 years.",
      },
      {
        id: "heritage_report_fewer_babies",
        timestamp: at(1929.5),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["heritage", "report", "pill", "no_fault_divorce", "fewer_babies"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says Heritage January report blames pill, no-fault divorce, longer schooling for later marriage and fewer babies.",
      },
      {
        id: "women_voting_and_choice",
        timestamp: at(1944.0),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["women", "voting", "choice"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says report did not say anything about women voting; women have too many choices; one choice targeted is who to elect.",
      },
      {
        id: "american_ascent_12_million_project",
        timestamp: at(1977.0),
        significance: 1.0,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["american_ascent", "12_million", "chapter", "project"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "American Ascent $12 million project begins; speaker attributes $12 million to rendered Klingenstein.",
      },
      {
        id: "fellowships_young_white_men_under_45",
        timestamp: at(1984.8),
        significance: 1.0,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["fellowships", "young_white_men", "under_45", "indoctrination", "recruitment"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says $12 million funds fellowships for young white men under 45 in an indoctrination program hosted in DC and online; fully funded; spoken claim.",
      },
      {
        id: "town_halls_25_27_in_2027",
        timestamp: at(2007.2),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["town_halls", "25_to_27", "2027", "united_states"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says first class will lead 25 to 27 town halls across United States throughout 2027; applications happening through February/mid-February; locations not said.",
      },
      {
        id: "infiltrate_and_leak_fellows",
        timestamp: at(2027.7),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["infiltration", "fellows", "leak", "suggestion"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker suggests infiltrating American Ascent, getting people selected as fellows, and leaking operating tactics; recorded as suggestion.",
      },
      {
        id: "find_local_town_hall_evidence",
        timestamp: at(2045.0),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["local", "town_halls", "event_space", "permits", "community"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker suggests watching local evidence, event permits, applications, church/university/group advertising, and local venue rentals.",
      },
      {
        id: "recruitment_radicalized_extremist_men",
        timestamp: at(2112.6),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["recruitment", "radicalization", "extremism", "men"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says town halls will use radicalized extremist men indoctrinated as fellows to recruit more white men under 45; spoken characterization.",
      },
      {
        id: "spiritual_warfare_muscular_christianity",
        timestamp: at(2160.2),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["spiritual_warfare", "muscular_christianity", "violence", "interpretation"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says Conquer or Die connects spiritual warfare, spiritual battles, muscular Christianity, willingness to fight to death; recorded as work’s interpretation.",
      },
      {
        id: "original_1970s_pastor_warning_repeated",
        timestamp: at(2179.0),
        significance: 0.95,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["1970s", "pastor", "kill_fellow_americans", "worship_jesus", "recall"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker repeats original warning from a white Christian nationalist church in 1970s; pastor said someday take up arms, fight, kill fellow Americans for right to worship Jesus; people listening five decades may be willing.",
      },
      {
        id: "what_people_can_do",
        timestamp: at(2211.2),
        significance: 0.9,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["action", "chapter", "community"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Chapter begins distilling what people can do.",
      },
      {
        id: "legally_throw_sand_in_the_gears",
        timestamp: at(2225.9),
        significance: 1.0,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["throw_sand", "legal", "gears", "action"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speakers say legally throw sand in the gears; within a legal framework, disrupt; do everything possible; make voice heard.",
      },
      {
        id: "voice_and_refusal",
        timestamp: at(2232.2),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["voice", "refusal", "action"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speakers say make voice heard; this is not their life; they do not want it; not helpless.",
      },
      {
        id: "disrupt_alternative_vision",
        timestamp: at(2237.8),
        significance: 0.8,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["disrupt", "alternatives", "young_white_men", "community"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker mentions Disrupt, rendered Jenzer, as group that can come to an area and offer young white men a different vision for community involvement.",
      },
      {
        id: "offer_alternatives_to_recruitment",
        timestamp: at(2259.0),
        significance: 0.85,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["alternatives", "recruitment", "indoctrination", "radicalization"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speaker says offer alternatives to people being recruited, indoctrinated, radicalized.",
      },
      {
        id: "more_from_unholy_ground",
        timestamp: at(2295.2),
        significance: 0.65,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["promo", "chapter"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Promo for more Unholy Ground begins.",
      },
      {
        id: "weekly_youtube_apple_spotify",
        timestamp: at(2297.2),
        significance: 0.65,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["youtube", "apple_podcast", "spotify", "subscribe"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speakers promote weekly YouTube, Apple Podcast, Spotify; ask follow/share.",
      },
      {
        id: "big_tent_usa_live_event_details",
        timestamp: at(2317.9),
        significance: 0.75,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["big_tent_usa", "live", "event", "rendering"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Promo says Big Tent USA Monday December; Monday at noon Substack live; rendered event name from the cradle to the capital; pronatalism + white Christian nationalism + war on women; rendered Verina Winder + Bonnie Fuller + Courier Newsroom; rendering + chronology not verified.",
      },
      {
        id: "lincoln_square",
        timestamp: at(2360.0),
        significance: 0.7,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["lincoln_square", "substack", "youtube"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speakers say show comes from Lincoln Square; ask subscribe on Substack + YouTube.",
      },
      {
        id: "comments_readers",
        timestamp: at(2366.9),
        significance: 0.65,
        certainty: 0.8,
        precision: TimePrecision.SECOND,
        tags: ["comments", "community"],
        type: KeyframeType.PUBLIC_STATEMENT,
        description: "Speakers ask comments where listeners have seen this in own towns; say comments are read.",
      },
    ],

    windows: { strategy: 'time_based' as const },
  },

  metadata: {
    canonicalName: 'They’ve Been Building Christian Nationalist Power for 50 Years | Unholy Ground',
    creators: ['Lincoln Square'],
    cultural_significance: 0.7,

    verification: {
      performed: '2026-12-07',
      instruments: [
        'kb-lab video_queue.py (yt-dlp 2026.11.23) — info.json (videoDetails, chapters) + caption tracks',
        'Auto-caption track en-orig (json3): 924 events; first event 0.2 s; last event 2398.637 s; last spoken 2387.68 s; track tail 2400.657 s; 6,123 words',
        'Auto-caption track en (json3): acquired; byte-identical (cmp) to en-orig',
        'read_captions.py; raw JSON3 inspection; yt-dlp --list-subs; cue-start + chapter + id checks',
      ],
      measured: {
        title: 'They’ve Been Building Christian Nationalist Power for 50 Years | Unholy Ground',
        channel: 'Lincoln Square',
        handle: '@lincolnsquaremedia',
        published: '2026-12-07T01:00:07Z',
        durationSeconds: UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_RUNTIME_SECONDS,
        viewCountAtVerification: 3629,
        likeCountAtVerification: 246,
        chapterCount: 13,
        captionTracksAcquired: 2,
        captionTracksIndependent: 1,   // en + en-orig are byte-identical here
        captionTracksByteIdentical: true,
        lastCueSeconds: 2398.637,
        lastSpokenCueSeconds: 2387.68,
        coverage: 0.976,
        words: 6123,
        cues: 924,
        firstEventCueSeconds: 0.2,
        lastEventCueSeconds: 2398.637,
        trackTailSeconds: 2400.657,
      },
      scope: { startSeconds: 0, endSeconds: UNHOLY_GROUND_CHRISTIAN_NATIONALIST_POWER_50_YEARS_RUNTIME_SECONDS },
      confidence: 0.8,
      secondAttempt: {
        recommended: true,
        why: 'two acquired renderings are byte-identical; no independent cross-check',
        what: 'no other English rendering was listed; use ASR on quoted spans or a published transcript for wording-critical claims, or record single-source',
        attempted: 'acquired en + en-orig; cmp identical; yt-dlp --list-subs lists only those English renderings',
      },
      limits: [
        'One effective rendering: `en-orig` + `en` are byte-identical in this fetch; acquisition-printed two-track confidence 0.89/0.895/0.90 is not independent verification.',
        'Transcript confidence scores transcription quality; per-keyframe `certainty` scores offset resolution; `certainty` does not score truth of claims.',
        'Cue starts resolve to about a third of a second; offset certainty 0.8; metadata-derived publication + chapter boundaries 1.0 where used; no keyframe without a cue.',
        'Single rendering; no checked second ASR; proper nouns, numbers, quotations, wording-critical claims, speaker boundaries, rendered chronology need separate checks.',
        'Two speakers + rendered `>>` markers are not reliable diarisation; attributions use description/introduction where verified; disputed boundaries remain unresolved.',
        'Caption renderings are not silently corrected; `metadata.captionArtifacts` lists verified rendering conflicts + apparent conflicts; no artifact invented merely because `en` == `en-orig`.',
        'Spoken claims about people, organizations, elections, laws, funding, events, punishments, violence, or history are recorded as claims/interpretations, not independently adjudicated findings.',
        'Contested political/moral content preserves negation, tone, order-dependence, hyper-specific words, disclaimers, irony if rendered; no summary re-sorting.',
        'Last event `[music]`; last spoken cue 2387.68 s; last event 2398.637 s; track tail 2400.657 s; runtime 2459 s; last chapter outro/music; no padding.',
        'Scope whole work; no segment; no re-zero; keyframes in [0, 2459); chapters clipped none; no captions enter repo; only measurements + short quotations.',
        'No archived media; volatility not captured; not in `archive-sources.json`; no `archive` block; no claim source preserved.',
        'No independent external verification of Sam Osterhout / Andra Watkins claims; no presumed anchors hydrated; no invented ids/years.',
      ],
    },

    captionArtifacts: [
  {
    "atSeconds": 20.4,
    "enOrig": "Sam Asterhout",
    "en": "Sam Asterhout",
    "renderedSourceDescription": "Sam Osterhout",
    "note": "Caption renders Sam’s surname as Asterhout; video description spells Sam Osterhout. No independent audio check; don't silently pick."
  },
  {
    "atSeconds": 992.5,
    "enOrig": "Sam Auster",
    "en": "Sam Auster",
    "note": "Caption renders Sam as Sam Auster; other renderings in track include Sam Asterhout and Sam Austster; source rendering preserved."
  },
  {
    "atSeconds": 993.3,
    "enOrig": "Andrew Watkins",
    "en": "Andrew Watkins",
    "renderedSourceDescription": "Andra Watkins",
    "note": "Caption renders Andra Watkins as Andrew Watkins in a later self-reference; description + earlier introduction say Andra; don't silently rename."
  },
  {
    "atSeconds": 646.6,
    "enOrig": "RJ Rush Doneyi",
    "en": "RJ Rush Doneyi",
    "note": "Caption rendering of proper noun; not silently corrected; no independent rendering."
  },
  {
    "atSeconds": 681.9,
    "enOrig": "Fwell and Paul Hayri",
    "en": "Fwell and Paul Hayri",
    "note": "Caption rendering of names; Fwell/Paul Hayri rendering not silently corrected; no independent rendering."
  },
  {
    "atSeconds": 681.9,
    "enOrig": "founded the moral majority. in 2023.",
    "en": "founded the moral majority. in 2023.",
    "note": "Cue order/apparent chronology conflict in rendered captions; preserved; keyframe notes conflict rather than normalising."
  },
  {
    "atSeconds": 852.1,
    "enOrig": "Paul Wayri",
    "en": "Paul Wayri",
    "note": "Caption rendering of name; not silently corrected."
  },
  {
    "atSeconds": 1431.8,
    "enOrig": "Russell vote",
    "en": "Russell vote",
    "note": "Caption rendering of name; not silently corrected."
  },
  {
    "atSeconds": 1901.4,
    "enOrig": "Texas Nebraska",
    "en": "Texas Nebraska",
    "note": "Rendered location/name; not silently corrected."
  },
  {
    "atSeconds": 2217.1,
    "enOrig": "TLDDR",
    "en": "TLDDR",
    "note": "Rendered shorthand for TLDR; recorded as rendering; not silently normalised."
  }
],
    interpretations: [
  {
    "id": "I-1",
    "claim": "White Christian nationalism is presented as a political power system/cult that uses Christianity for control and domination, not simply as Christianity.",
    "statedAtSeconds": 267.8,
    "standing": "Essay’s own argument; recorded as interpretation, not independently verified fact."
  },
  {
    "id": "I-2",
    "claim": "The movement’s roots extend before Trump; 1970s Christian-nationalist organizing is linked to earlier civil-rights-era shifts and a patient fifty-year buildup.",
    "statedAtSeconds": 753.2,
    "standing": "Speaker’s historical synthesis; named institutions/claims not independently adjudicated."
  },
  {
    "id": "I-3",
    "claim": "Project 2025 / Mandate for Leadership, Heritage Foundation, Moral Majority, Claremont, and rendered funders are part of a recurring conservative infrastructure.",
    "statedAtSeconds": 862.5,
    "standing": "Speaker’s claims; rendered proper nouns preserved; not checked against external sources in this transcription."
  },
  {
    "id": "I-4",
    "claim": "Successive generations are presented as more radicalized; named pastors, church leaders, politicians, and commentators are read as a wider culture of Christian nationalism.",
    "statedAtSeconds": 1221.8,
    "standing": "Speaker’s characterizations of named people, recorded not as adjudicated fact."
  },
  {
    "id": "I-5",
    "claim": "Separation of church and state is reframed as protecting church from state rather than protecting state from church; no-fault divorce, voting, family, and women’s choices are treated as contested fronts.",
    "statedAtSeconds": 1467.8,
    "standing": "Essay’s reading of law, politics and family; not legal advice or verification."
  },
  {
    "id": "I-6",
    "claim": "American Ascent is presented as a $12 million effort to recruit, fellowship, indoctrinate, and deploy young white Christian nationalist men under 45, including town halls in 2027.",
    "statedAtSeconds": 1995.4,
    "standing": "Speaker’s account of organizing; details checked only against spoken claims in this video."
  },
  {
    "id": "I-7",
    "claim": "Conquer or Die is read as a slogan linking spiritual warfare, muscular Christianity, recruitment, control, and fighting to the death for a white Christian nationalist America.",
    "statedAtSeconds": 2162.0,
    "standing": "Essay’s interpretation of slogan and imagery; origin/rendering details not externally settled."
  },
  {
    "id": "I-8",
    "claim": "Recommended response is legal disruption, blocking event permits/space, making voices heard, offering alternatives, organizing locally, and sharing accurate information.",
    "statedAtSeconds": 2219.6,
    "standing": "Speaker’s proposals; not instructions endorsed beyond reporting what work says."
  }
],
    presumed: [
  {
    "universeId": "biography:doug_wilson:1953-present",
    "hydration": "presumed",
    "referredBy": "series:unholy_ground_christian_nationalist_power_50_years:2026",
    "contributesCharge": false,
    "revisitIf": "Author Doug Wilson universe, verify source-supported id, flip hydration to declared.",
    "evidence": [
      "Doug Wilson named; birth-year id shape reused only as presumed address; year verified in sibling local-time record, not this video."
    ]
  },
  {
    "universeId": "history:heritage_foundation:1973",
    "hydration": "presumed",
    "referredBy": "series:unholy_ground_christian_nationalist_power_50_years:2026",
    "contributesCharge": false,
    "revisitIf": "Author Heritage Foundation universe, verify id, flip hydration.",
    "evidence": [
      "Speaker says Heritage Foundation founded in 1973."
    ]
  },
  {
    "universeId": "history:moral_majority:1979",
    "hydration": "presumed",
    "referredBy": "series:unholy_ground_christian_nationalist_power_50_years:2026",
    "contributesCharge": false,
    "revisitIf": "Author Moral Majority universe, verify id, flip hydration.",
    "evidence": [
      "Speaker says rendered Fwell/Paul Hayri founded Moral Majority in 79; rendered names unchecked; year source inside video."
    ]
  },
  {
    "universeId": "history:american_ascent:2026",
    "hydration": "presumed",
    "referredBy": "series:unholy_ground_christian_nationalist_power_50_years:2026",
    "contributesCharge": false,
    "revisitIf": "Author American Ascent universe, verify id, flip hydration.",
    "evidence": [
      "Speaker says American Ascent formed in 2026 six days after election."
    ]
  }
],
    uncertaintyNotes: [
      'Sam Osterhout (description) vs rendered Sam Asterhout / Sam Auster / Sam Austster; Andra Watkins vs rendered Andrew Watkins; no independent check.',
      'Rendered RJ Rush Doneyi, Fwell + Paul Hayri, Paul Wayri, Pete Hexath / Pete Hagsth / Hexath, Klinganstein / Klingenstein, Joel Webbin / Webbon / Webb, Russell Vote, Mr. Fist and Run, TLDDR, Texas Nebraska, Jenzer, Disrupt details preserved where relevant; not silently corrected.',
      'Rendered chronology conflicts: speaker says Moral Majority founded in 79 while a caption says in 2023; speaker says Project 2025 first version published 1979 as Mandate for Leadership; Project 2025 name later; no external check.',
      'American Ascent $12 million, fellowships, town halls, slogans, event promos, platform promos recorded as spoken claims; no invented verification; unanchored references not given ids.',
      'Presumed ids are naming anchors only, contributesCharge=false; year fields come only from in-video/source-supported statements or verified sibling checks; uncertain ids omitted.',
      'No disputed speaker boundary silently resolved; no `[music]`, `[laughter]`, `[clears throat]`, `[snorts]`, `[Applause]` dropped; no auto-correct of rendered wording.',
    ],
  },

  connections: {
    natural: { parentUniverses: [CommonUniverseIds.US_GOVERNANCE] },
    references: [],
  },
} as unknown as Universe;
