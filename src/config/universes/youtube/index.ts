import { Universe } from '../../../core/types';
import {
  beckMailClipUniverse,
  timWhitakerResponseUniverse,
} from './beck-responder-clocks';
import { beckPamphletTranscriptUniverse } from './beck-pamphlet-transcript';
import { beckPamphletReadingUniverse } from './beck-pamphlet-reading';
import { texasPaulTtsuMailersUniverse } from './texas-paul-ttsu-mailers';
import { beckDoublespeakUniverse } from './beck-doublespeak';
import { dreyTheranosUniverse } from './drey-theranos';
import { cartoonPhysicsUniverse } from './cartoon-physics';
import { lizOyerShortsUniverses } from './liz-oyer-shorts';
import { digitalCoupUniverse } from './digital-coup';
import { whiteBoomersUniverse } from './white-boomers';
import { manipulatorMathUniverse } from './manipulator-math';
import { talaricoNationalismUniverse } from './talarico-christian-nationalism';
import { soloBillionDollarUniverse } from './solo-billion-dollar-company';
import { fundamentalistConspiraciesUniverse } from './fundamentalist-conspiracies';
import { startYourOwnBusinessUniverse } from './start-your-own-business';
import { everyWayEvangelicalChristianityUniverse } from './every-way-evangelical-christianity';
import { plcProgramming10LessonsUniverse } from './plc-programming-10-lessons';
import { anchorWatchSeriesUniverse } from './anchor-watch';
import { anchorWatchHegseth20261026Universe } from './anchor-watch-2026-10-26';
import { dougWilsonControlUniverse } from './doug-wilson-control';
import { unholyGroundChristianNationalistPower50YearsUniverse } from './unholy-ground-christian-nationalist-power-50-years';
import { whyEvangelicalsSideWithEstrangedParentsUniverse } from './why-evangelicals-side-with-estranged-parents';
import { hegsethJustFkedHisLifeUniverse } from './hegseth-just-fked-his-life';
import { trumpsWorstCrimeStephenMillerJimJordanUniverse } from './trumps-worst-crime-stephen-miller-jim-jordan';
import { seanDuffysFaaFiascoUniverse } from './sean-duffys-faa-fiasco';
import { americaHasAChristianNationalistProblemUniverse } from './america-has-a-christian-nationalist-problem';
import { politicsChatNovember192026Universe } from './politics-chat-november-19-2026';
import { theTruckStopsAreAwfullyQuietTheseDaysUniverse } from './the-truck-stops-are-awfully-quiet-these-days';
import { generationShipHomecomingUniverse } from './what-if-a-generation-ship-came-home';

/**
 * The `youtube/` namespace barrel.
 *
 * One pair of works that share a clock — a clip, the response video that plays it, and
 * the drift between their runtimes — plus the transcription record for the passage the
 * response replays, a reading-order map of the pamphlet that passage reads aloud, the
 * doublespeak cut of that passage, one publication-anchored video
 * essay whose keyframes are absolute instants inside its own runtime, and seven more works
 * whose chapters and keyframes are measured offsets on their own clocks: a ten-chapter TED
 * talk, an interview clip with eight editorial phases, a market-manipulation explainer
 * with six published chapters and a two-track cross-check, a sermon with eight editorial
 * phases whose only caption rendering is byte-identical under both requested track names,
 * a solopreneurship episode with ten published chapters whose two requested tracks are
 * again byte-identical, a fundamentalist-upbringing testimony with fourteen editorial
 * phases whose single rendering is likewise byte-identical, and a 79-minute developer-to-owner
 * playbook whose 25 published chapters and 94 cue-aligned beats ride the same single rendering.
 * The drift is not a universe either: it is the *relation* between the two clocks, so it
 * lives with them (see `beck-responder-clocks.ts` and `src/utils/clock-drift.ts`), and the
 * transcript hangs off the pair because every line of it is addressed on one or both of
 * those clocks.
 *
 * Spread into `allUniverses` — never nest it (#45, #68). There must be no `youtube.ts`
 * file alongside this directory (#67: a file wins over a directory and silently excludes
 * the whole subtree).
 */
export const youtubeUniverses: Universe[] = [
  beckMailClipUniverse,
  timWhitakerResponseUniverse,
  beckPamphletTranscriptUniverse,
  beckPamphletReadingUniverse,
  beckDoublespeakUniverse,
  dreyTheranosUniverse,
  texasPaulTtsuMailersUniverse,
  cartoonPhysicsUniverse,
  digitalCoupUniverse,
  whiteBoomersUniverse,
  manipulatorMathUniverse,
  talaricoNationalismUniverse,
  soloBillionDollarUniverse,
  fundamentalistConspiraciesUniverse,
  startYourOwnBusinessUniverse,
  everyWayEvangelicalChristianityUniverse,
  plcProgramming10LessonsUniverse,
  anchorWatchSeriesUniverse,
  anchorWatchHegseth20261026Universe,
  ...lizOyerShortsUniverses,
  dougWilsonControlUniverse,
  unholyGroundChristianNationalistPower50YearsUniverse,
  whyEvangelicalsSideWithEstrangedParentsUniverse,
  hegsethJustFkedHisLifeUniverse,
  trumpsWorstCrimeStephenMillerJimJordanUniverse,
  seanDuffysFaaFiascoUniverse,
  americaHasAChristianNationalistProblemUniverse,
  politicsChatNovember192026Universe,
  theTruckStopsAreAwfullyQuietTheseDaysUniverse,
  generationShipHomecomingUniverse,
];

export {
  beckMailClipUniverse,
  timWhitakerResponseUniverse,
  beckResponderAlignedEvents,
  beckResponderDrift,
  clipRuntimeOf,
  responseRuntimeOf,
  CLIP_PUBLICATION_INSTANT,
  RESPONSE_PUBLICATION_INSTANT,
  CLIP_RUNTIME_NS,
  RESPONSE_RUNTIME_NS,
} from './beck-responder-clocks';

export type { AlignedEvent } from './beck-responder-clocks';

export { beckDoublespeakUniverse, beckDoublespeakUniverses } from './beck-doublespeak';

export {
  beckPamphletTranscriptUniverse,
  beckAuditedPassage,
  beckAddressReadings,
  beckSpeakerAttribution,
  beckLaughterMarks,
  beckCaptionArtifacts,
  beckSecondaryFinding,
  deriveResponseSeconds,
} from './beck-pamphlet-transcript';

export type {
  TranscriptSpeaker,
  TranscriptUtterance,
  AddressReading,
} from './beck-pamphlet-transcript';

export {
  beckPamphletReadingUniverse,
  beckPamphletReadingUniverses,
  beckReadingBlocks,
  beckReadingSegments,
  beckReadingKeyframes,
  beckReadingCaptionArtifacts,
  beckReadingCorrections,
  beckReadingClaimInventory,
  BECK_PAMPHLET_READING_UNIVERSE_ID,
  BECK_READING_CLIP_ID,
  BECK_READING_DOCUMENT_ID,
  BECK_READING_EXCERPT_ID,
  BECK_READING_PARENT_ID,
} from './beck-pamphlet-reading';

export type {
  ReadingBlock,
  ReadingSegment,
  ReadingVoice,
  PrintedSlot,
} from './beck-pamphlet-reading';

export {
  dreyTheranosUniverse,
  dreyTheranosPeople,
  DREY_THERANOS_UNIVERSE_ID,
  DREY_THERANOS_PUBLISHED,
  DREY_THERANOS_RUNTIME_SECONDS,
  THESIS_CLAIM_CERTAINTY,
  thesisSignificance,
} from './drey-theranos';

export type { NamedSubject } from './drey-theranos';

export {
  texasPaulTtsuMailersUniverse,
  texasPaulTtsuMailersUniverses,
} from './texas-paul-ttsu-mailers';

export {
  cartoonPhysicsUniverse,
  cartoonPhysicsChapters,
  cartoonPhysicsCaptionArtifacts,
  cartoonPhysicsPresumedAnchors,
  CARTOON_PHYSICS_UNIVERSE_ID,
  CARTOON_PHYSICS_PUBLISHED,
  CARTOON_PHYSICS_RUNTIME_SECONDS,
} from './cartoon-physics';

export {
  digitalCoupUniverse,
  digitalCoupChapters,
  digitalCoupCaptionArtifacts,
  DIGITAL_COUP_UNIVERSE_ID,
  DIGITAL_COUP_PUBLISHED,
  DIGITAL_COUP_RUNTIME_SECONDS,
} from './digital-coup';

export {
  whiteBoomersUniverse,
  whiteBoomersPhases,
  whiteBoomersCaptionArtifacts,
  WHITE_BOOMERS_UNIVERSE_ID,
  WHITE_BOOMERS_PUBLISHED,
  WHITE_BOOMERS_RUNTIME_SECONDS,
} from './white-boomers';

export {
  manipulatorMathUniverse,
  manipulatorMathChapters,
  manipulatorMathCaptionArtifacts,
  MANIPULATOR_MATH_UNIVERSE_ID,
  MANIPULATOR_MATH_PUBLISHED,
  MANIPULATOR_MATH_RUNTIME_SECONDS,
} from './manipulator-math';

export {
  talaricoNationalismUniverse,
  talaricoNationalismPhases,
  talaricoNationalismCaptionArtifacts,
  TALARICO_NATIONALISM_UNIVERSE_ID,
  TALARICO_NATIONALISM_PUBLISHED,
  TALARICO_NATIONALISM_RUNTIME_SECONDS,
} from './talarico-christian-nationalism';

export {
  soloBillionDollarUniverse,
  soloBillionDollarChapters,
  soloBillionDollarCaptionArtifacts,
  SOLO_BILLION_DOLLAR_UNIVERSE_ID,
  SOLO_BILLION_DOLLAR_PUBLISHED,
  SOLO_BILLION_DOLLAR_RUNTIME_SECONDS,
} from './solo-billion-dollar-company';

export {
  fundamentalistConspiraciesUniverse,
  fundamentalistConspiraciesPhases,
  fundamentalistConspiraciesCaptionArtifacts,
  FUNDAMENTALIST_CONSPIRACIES_UNIVERSE_ID,
  FUNDAMENTALIST_CONSPIRACIES_PUBLISHED,
  FUNDAMENTALIST_CONSPIRACIES_RUNTIME_SECONDS,
} from './fundamentalist-conspiracies';

export {
  startYourOwnBusinessUniverse,
  startYourOwnBusinessChapters,
  startYourOwnBusinessCaptionArtifacts,
  START_YOUR_OWN_BUSINESS_UNIVERSE_ID,
  START_YOUR_OWN_BUSINESS_PUBLISHED,
  START_YOUR_OWN_BUSINESS_RUNTIME_SECONDS,
} from './start-your-own-business';

export {
  everyWayEvangelicalChristianityUniverse,
  everyWayEvangelicalChristianityPhases,
  everyWayEvangelicalChristianityCaptionArtifacts,
  EVERY_WAY_EVANGELICAL_CHRISTIANITY_UNIVERSE_ID,
  EVERY_WAY_EVANGELICAL_CHRISTIANITY_PUBLISHED,
  EVERY_WAY_EVANGELICAL_CHRISTIANITY_RUNTIME_SECONDS,
} from './every-way-evangelical-christianity';

export {
  plcProgramming10LessonsUniverse,
  plcProgramming10LessonsChapters,
  plcProgramming10LessonsCaptionArtifacts,
  PLC_PROGRAMMING_10_LESSONS_UNIVERSE_ID,
  PLC_PROGRAMMING_10_LESSONS_PUBLISHED,
  PLC_PROGRAMMING_10_LESSONS_RUNTIME_SECONDS,
} from './plc-programming-10-lessons';

export {
  anchorWatchSeriesUniverse,
  ANCHOR_WATCH_SERIES_ID,
} from './anchor-watch';

export {
  anchorWatchHegseth20261026Universe,
  anchorWatchPresumedAnchors,
  anchorWatchRealityAnchors,
  anchorWatchReferences,
  anchorWatchDiscussionPoints,
  anchorWatchSegments,
  anchorWatchKeyframes,
  ANCHOR_WATCH_EPISODE_ID,
  AIR_START_UTC_NS,
  RUNTIME_SECONDS,
} from './anchor-watch-2026-10-26';

export type { PresumedAnchor } from './anchor-watch-2026-10-26';
export {
  lizOyerLucasUniverse,
  lizOyerWatergateUniverse,
  lizOyerShortsUniverses,
  LIZ_OYER_LUCAS_UNIVERSE_ID,
  LIZ_OYER_WATERGATE_UNIVERSE_ID,
} from './liz-oyer-shorts';

export {
  dougWilsonControlUniverse,
  dougWilsonControlChapters,
  dougWilsonControlCaptionArtifacts,
  dougWilsonControlPresumedAnchors,
  DOUG_WILSON_CONTROL_UNIVERSE_ID,
  DOUG_WILSON_CONTROL_PUBLISHED,
  DOUG_WILSON_CONTROL_RUNTIME_SECONDS,
} from './doug-wilson-control';

export {
  whyEvangelicalsSideWithEstrangedParentsUniverse,
  whyEvangelicalsSideWithEstrangedParentsChapters,
  whyEvangelicalsSideWithEstrangedParentsCaptionArtifacts,
  whyEvangelicalsSideWithEstrangedParentsPresumedAnchors,
  WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_UNIVERSE_ID,
  WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_PUBLISHED,
  WHY_EVANGELICALS_SIDE_WITH_ESTRANGED_PARENTS_RUNTIME_SECONDS,
} from './why-evangelicals-side-with-estranged-parents';

export {
  hegsethJustFkedHisLifeUniverse,
  hegsethJustFkedHisLifeChapters,
  hegsethJustFkedHisLifeCaptionArtifacts,
  hegsethJustFkedHisLifePresumedAnchors,
  HEGSETH_JUST_FKED_HIS_LIFE_UNIVERSE_ID,
  HEGSETH_JUST_FKED_HIS_LIFE_PUBLISHED,
  HEGSETH_JUST_FKED_HIS_LIFE_RUNTIME_SECONDS,
} from './hegseth-just-fked-his-life';

export {
  trumpsWorstCrimeStephenMillerJimJordanUniverse,
  trumpsWorstCrimeStephenMillerJimJordanChapters,
  trumpsWorstCrimeStephenMillerJimJordanCaptionArtifacts,
  trumpsWorstCrimeStephenMillerJimJordanPresumedAnchors,
  TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_UNIVERSE_ID,
  TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_PUBLISHED,
  TRUMPS_WORST_CRIME_STEPHEN_MILLER_JIM_JORDAN_RUNTIME_SECONDS,
} from './trumps-worst-crime-stephen-miller-jim-jordan';

export {
  seanDuffysFaaFiascoUniverse,
  seanDuffysFaaFiascoChapters,
  seanDuffysFaaFiascoCaptionArtifacts,
  seanDuffysFaaFiascoPresumedAnchors,
  SEAN_DUFFYS_FAA_FIASCO_UNIVERSE_ID,
  SEAN_DUFFYS_FAA_FIASCO_PUBLISHED,
  SEAN_DUFFYS_FAA_FIASCO_RUNTIME_SECONDS,
} from './sean-duffys-faa-fiasco';

export {
  americaHasAChristianNationalistProblemUniverse,
  americaHasAChristianNationalistProblemChapters,
  americaHasAChristianNationalistProblemCaptionArtifacts,
  americaHasAChristianNationalistProblemPresumedAnchors,
  AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_UNIVERSE_ID,
  AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_PUBLISHED,
  AMERICA_HAS_A_CHRISTIAN_NATIONALIST_PROBLEM_RUNTIME_SECONDS,
} from './america-has-a-christian-nationalist-problem';

export {
  politicsChatNovember192026Universe,
  politicsChatNovember192026Chapters,
  politicsChatNovember192026CaptionArtifacts,
  politicsChatNovember192026PresumedAnchors,
  POLITICS_CHAT_NOVEMBER_19_2026_UNIVERSE_ID,
  POLITICS_CHAT_NOVEMBER_19_2026_PUBLISHED,
  POLITICS_CHAT_NOVEMBER_19_2026_RUNTIME_SECONDS,
} from './politics-chat-november-19-2026';

export {
  theTruckStopsAreAwfullyQuietTheseDaysUniverse,
  theTruckStopsAreAwfullyQuietTheseDaysChapters,
  theTruckStopsAreAwfullyQuietTheseDaysCaptionArtifacts,
  theTruckStopsAreAwfullyQuietTheseDaysPresumedAnchors,
  THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_UNIVERSE_ID,
  THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_PUBLISHED,
  THE_TRUCK_STOPS_ARE_AWFULLY_QUIET_THESE_DAYS_RUNTIME_SECONDS,
} from './the-truck-stops-are-awfully-quiet-these-days';

export {
  generationShipHomecomingUniverse,
  generationShipHomecomingPhases,
  generationShipHomecomingCaptionArtifacts,
  generationShipHomecomingPresumedAnchors,
  generationShipHomecomingPlaneChallenges,
  planeNotation,
  GENERATION_SHIP_HOMECOMING_UNIVERSE_ID,
  GENERATION_SHIP_HOMECOMING_PUBLISHED,
  GENERATION_SHIP_HOMECOMING_RUNTIME_SECONDS,
} from './what-if-a-generation-ship-came-home';

export type { PlaneSample } from './what-if-a-generation-ship-came-home';
