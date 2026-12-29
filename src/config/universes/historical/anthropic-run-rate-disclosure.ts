import {
  Universe,
  UniverseType,
  TimePrecision,
  KeyframeType,
  UsageRestriction,
} from '../../../core/types';

/**
 * Anthropic Run-Rate Disclosures and the Zitron Critique (Feb–Nov 2026)
 *
 * Anthropic moved from a $14B annualised run rate in February 2026 to "$30B+"
 * on 6 April, and $47B by late May, while its first recognised quarterly
 * revenue figures (released with the autumn 2026 IPO filing) grew from $4.73B
 * in Q1 to $11.56B in Q2. Ed Zitron challenged the March–April jump as
 * "weird and suspicious" in "AI Is Really Weird" (8 April 2026), arguing the
 * $19B → $30B rise came from annualising cherry-picked four-week API windows
 * inflated by model launches, token-heavy usage and the 1M-token context
 * default. He returned to it in "Am I Meant To Be Impressed?" (May 2026) and
 * again in November 2026 over Q2 profitability.
 *
 * Epistemic status: this is a dispute about the *meaning* of company-disclosed
 * metrics, not about a settled fact. Run rates are self-reported and
 * unverified; recognised quarterly revenue from the IPO filing is unaudited.
 * Confidence per keyframe reflects source type (sworn filing > company claim >
 * third-party estimate > commentary).
 *
 * Market conditions: the run-rate dispute did not happen in a vacuum. The
 * financing environment (a $65B Series H at a $965B valuation, then the IPO
 * filing), the compute market (a Google/Broadcom deal, and Zitron's claim that
 * Q2 profit leaned on discounted SpaceX compute while compute costs outpaced
 * revenue into Q3), and the spending culture ("tokenmaxxing", notably at Meta)
 * are the conditions that make the run-rate figures mean what they do. They
 * are recorded in `metadata.marketConditions` as sourced prose, and the Series
 * H as a keyframe; the compute deal and the IPO steps are kept out of the
 * keyframe list because their exact dates are less firmly dated than the
 * run-rate announcements.
 *
 * Cultural Significance: 0.42 - Notable episode in the 2026 AI-financing
 * debate, but a niche analysis dispute rather than a domain-shaping event.
 * Reality Relation: documentary with 0.0 fictionalization
 *
 * Research Sources:
 * - Ed Zitron, "AI Is Really Weird", Where's Your Ed At, 8 April 2026
 * - Ed Zitron, "Am I Meant To Be Impressed?", Where's Your Ed At, May 2026
 * - Ed Zitron, "Running Dry", Where's Your Ed At, November 2026
 * - Anthropic CFO Krishna Rao sworn declaration, 9 March 2026 (Anthropic v. Dept. of War)
 * - SemiAnalysis run-rate estimate, c. 30 April 2026 (as dated by Zitron)
 * - Anthropic IPO filing revenue disclosures, autumn 2026 (unaudited)
 * - Anthropic company run-rate announcements (Mar 3, Apr 6, May 28 2026)
 * - Anthropic Series H announcement (28 May 2026)
 *
 * Key Facts: see keyframes. Dates are day-precision; times of day are
 * placeholders (12:00 UTC) and are not evidenced.
 *
 * Hierarchical Context: no parentUniverses are declared. Candidate containers
 * (an Anthropic organisation module, an AI-industry timeline) were not verified
 * to exist, so no edge is claimed (see #92, dangling edges).
 */

/** Nanoseconds-since-epoch for a UTC calendar date, noon placeholder. */
const utc = (year: number, month1: number, day: number, hour = 12): bigint =>
  BigInt(Date.UTC(year, month1 - 1, day, hour)) * 1_000_000n;

export const ANTHROPIC_RUN_RATE_UNIVERSE_ID = 'history:anthropic_run_rate_disclosure:2026';

export const anthropicRunRateDisclosureUniverse: Universe = {
  universeId: ANTHROPIC_RUN_RATE_UNIVERSE_ID,
  type: UniverseType.HISTORICAL_EVENT,
  identifiers: {
    primary: ANTHROPIC_RUN_RATE_UNIVERSE_ID,
    aliases: ['anthropic-run-rate-2026', 'zitron-anthropic-run-rate-critique'],
  },
  // No parentUniverses declared — see header. Object form, never the builder array.
  connections: {
    natural: { parentUniverses: [] },
    references: [],
  },
  realityRelation: {
    type: 'documentary',
    fictionalizationDegree: 0.0,
    realityAnchors: [
      {
        realEventId: ANTHROPIC_RUN_RATE_UNIVERSE_ID,
        relationshipType: 'documents',
        confidence: 0.9,
        evidence: [
          'Anthropic company announcements of annualised run rate (Feb 12, Mar 3, Apr 6, May 28 2026)',
          'CFO Krishna Rao sworn declaration, 9 March 2026',
          'Anthropic IPO filing revenue disclosures, autumn 2026 (unaudited)',
        ],
      },
    ],
  },
  attribution: {
    // Compiled analysis: no copyright is owned, so the block is omitted (#205).
    public_domain: false,
    citations_required: true,
    usage_restrictions: [UsageRestriction.INTERNAL_ANALYSIS_ONLY],
    sources: [
      'Zitron, "AI Is Really Weird" (wheresyoured.at, 8 Apr 2026)',
      'Zitron, "Am I Meant To Be Impressed?" (wheresyoured.at, May 2026)',
      'Zitron, "Running Dry" (wheresyoured.at, Nov 2026)',
      'Anthropic CFO sworn declaration (9 Mar 2026)',
      'Anthropic IPO filing revenue disclosures (autumn 2026, unaudited)',
      'Anthropic Series H announcement (28 May 2026)',
    ],
  },
  layers: [
    {
      layerId: 'primary_layer',
      type: 'primary',
      epochs: {
        disclosure_period: {
          epochId: 'anthropic_run_rate:2026:disclosure_period',
          startTime: utc(2026, 2, 5, 0),
          endTime: utc(2026, 12, 29, 0),
          precision: TimePrecision.DAY,
          description:
            'From the Opus 4.6 launch (5 Feb 2026) through the period covered by this record.',
        },
      },
    },
  ],
  temporalStructure: {
    segments: [
      {
        id: 'run_rate_climb',
        start: utc(2026, 2, 5, 0),
        end: utc(2026, 5, 29, 0),
        type: 'phase',
        status: 'active',
      },
      {
        id: 'filing_reckoning',
        start: utc(2026, 5, 29, 0),
        end: utc(2026, 12, 29, 0),
        type: 'phase',
        status: 'active',
      },
    ],
    keyframes: [
      {
        id: 'opus_4_6_launch',
        timestamp: utc(2026, 2, 5),
        significance: 0.5,
        tags: ['product', 'model-release'],
        certainty: 0.85,
        type: KeyframeType.RELEASE,
        description: 'Claude Opus 4.6 launches; Zitron cites it as a driver of higher token use.',
      },
      {
        id: 'run_rate_14b',
        timestamp: utc(2026, 2, 12),
        significance: 0.4,
        tags: ['company-claim', 'run-rate'],
        certainty: 0.7,
        type: KeyframeType.MARKET_EVENT,
        description: 'Anthropic announces a $14B annualised run rate.',
      },
      {
        id: 'sonnet_4_6_launch',
        timestamp: utc(2026, 2, 17),
        significance: 0.45,
        tags: ['product', 'model-release'],
        certainty: 0.85,
        type: KeyframeType.RELEASE,
        description: 'Claude Sonnet 4.6 launches, the second model Zitron links to token growth.',
      },
      {
        id: 'run_rate_19b',
        timestamp: utc(2026, 3, 3),
        significance: 0.55,
        tags: ['company-claim', 'run-rate', 'disputed-metric'],
        certainty: 0.7,
        type: KeyframeType.MARKET_EVENT,
        description: 'Run rate put at $19B, attributed to CEO Dario Amodei; Zitron converts it to ~$1.58B a month.',
      },
      {
        id: 'rao_sworn_declaration',
        timestamp: utc(2026, 3, 9),
        significance: 0.7,
        tags: ['litigation', 'sworn-filing', 'revenue-floor'],
        certainty: 0.95,
        type: KeyframeType.PUBLIC_STATEMENT,
        description:
          'CFO Krishna Rao declares revenue "exceeding $5 billion to date" in Anthropic v. Department of War; the filing also warns of multi-billion 2026 downside.',
      },
      {
        id: 'million_token_context_ga',
        timestamp: utc(2026, 3, 13),
        significance: 0.55,
        tags: ['product', 'pricing', 'context-window'],
        certainty: 0.8,
        type: KeyframeType.RELEASE,
        description:
          '1M-token context becomes generally available with the long-context surcharge removed — potentially more tokens per request but cheaper per token above 200K.',
      },
      {
        id: 'run_rate_30b',
        timestamp: utc(2026, 4, 6),
        significance: 0.8,
        tags: ['company-claim', 'run-rate', 'disputed-metric'],
        certainty: 0.7,
        type: KeyframeType.MARKET_EVENT,
        description:
          'Run rate reported above $30B, up from ~$9B at end-2025; 1,000+ customers spend over $1M a year (500+ in February).',
      },
      {
        id: 'zitron_ai_is_really_weird',
        timestamp: utc(2026, 4, 8),
        significance: 0.75,
        tags: ['critique', 'publication', 'disputed-metric'],
        certainty: 0.95,
        type: KeyframeType.PUBLICATION,
        description:
          'Zitron calls the March–April jump "weird and suspicious": four-week API annualisation ×13, launch-timed windows, tokenmaxxing.',
      },
      {
        id: 'semianalysis_44b_estimate',
        timestamp: utc(2026, 4, 30),
        significance: 0.45,
        tags: ['third-party-estimate', 'run-rate'],
        certainty: 0.55,
        type: KeyframeType.ANNOUNCEMENT,
        description:
          'SemiAnalysis estimate of a $44B run rate, dated to end-April by Zitron; Zitron reads it as implying ~$4.5–5.6B earned in under two months.',
      },
      {
        id: 'run_rate_47b',
        timestamp: utc(2026, 5, 28),
        significance: 0.6,
        tags: ['company-claim', 'run-rate'],
        certainty: 0.65,
        type: KeyframeType.MARKET_EVENT,
        description: 'Run rate reported crossing $47B.',
      },
      {
        id: 'series_h_65b',
        timestamp: utc(2026, 5, 28),
        significance: 0.55,
        tags: ['financing', 'valuation', 'market-condition'],
        certainty: 0.85,
        type: KeyframeType.MARKET_EVENT,
        description:
          'Anthropic raises a $65B Series H at a $965B valuation — the financing context behind the run-rate climb.',
      },
      {
        id: 'zitron_q2_profit_critique',
        timestamp: utc(2026, 11, 3),
        significance: 0.5,
        tags: ['critique', 'publication', 'unit-economics'],
        certainty: 0.7,
        type: KeyframeType.PUBLICATION,
        description:
          'Zitron argues Q2 profitability leaned on discounted SpaceX compute, and that compute costs grew faster than revenue into Q3.',
      },
    ],
    // avgWindowSize omitted deliberately: only meaningful for time/phase
    // strategies and its unit convention was not verified this session.
    windows: { strategy: 'phase_based' },
  },
  metadata: {
    canonicalName: 'Anthropic run-rate disclosures and the Zitron critique (2026)',
    creators: ['Anthropic', 'Ed Zitron'],
    released: new Date(Date.UTC(2026, 1, 5)),
    cultural_significance: 0.42,

    // Unadjudicated dispute record — not an edge. See checklist (#92).
    contestedClaims: [
      {
        claim: 'Run rate rose from $19B (Mar 3) to $30B+ (Apr 6)',
        assertedBy: 'Anthropic',
        challengedBy: 'Zitron (8 Apr 2026): annualisation of cherry-picked four-week API windows',
        confidence: 0.7,
      },
      {
        claim: '"Exceeding $5 billion" lifetime revenue to 9 Mar 2026',
        assertedBy: 'Krishna Rao sworn declaration',
        challengedBy: 'Zitron (May 2026): implies ~$4.5–5.6B earned in under two months; also called 2025 source figures fabrications',
        confidence: 0.85,
      },
      {
        claim: 'Run rate "$44B" at end-April 2026',
        assertedBy: 'SemiAnalysis',
        challengedBy: 'Zitron: possible day-of-count subscriber or prepaid-credit gaming (posed as possibilities)',
        confidence: 0.55,
      },
    ],

    // Recognised (unaudited) revenue from the autumn 2026 IPO filing.
    // Q1 derived as H1 ($16.3B) minus Q2 ($11.56B); mark as derived.
    recognizedRevenueUsdB: [
      { quarter: 'Q4 2025', revenue: 2.04, derived: false, confidence: 0.7 },
      { quarter: 'Q1 2026', revenue: 4.73, derived: true, confidence: 0.65 },
      { quarter: 'Q2 2026', revenue: 11.56, derived: false, confidence: 0.75 },
      { quarter: 'Q3 2026', revenue: 16.96, derived: false, confidence: 0.65 },
    ],

    // The economic conditions around the run-rate dispute, as sourced prose.
    // Kept out of the keyframe list where the exact date is less firm.
    marketConditions: {
      compute: {
        note: 'Zitron (Running Dry, Nov 2026) argued Q2 profit leaned on discounted SpaceX compute, and that compute costs grew much faster than revenue from Q2 to Q3.',
        source: 'Zitron, "Running Dry" (wheresyoured.at, Nov 2026)',
      },
      financing: {
        note: 'A $65B Series H at a $965B valuation (28 May 2026), then the October 2026 Nasdaq IPO filing — the financing context in which the run-rate figures were asserted.',
        source: 'Anthropic Series H announcement (28 May 2026); Anthropic S-1/A filing (Oct 2026)',
      },
      competition: {
        note: 'Zitron flagged "tokenmaxxing" — employees competing to use as many tokens as possible, notably at Meta — as a possible and possibly unsustainable revenue driver.',
        source: 'Zitron, "AI Is Really Weird" (8 Apr 2026)',
      },
    },

    // What the filing does and does not settle. Run-rate claims annualise
    // short windows; quarterly totals cannot confirm a specific early-April
    // figure, but a $30B run rate (~$2.5B/month) is consistent with Q2's
    // ~$3.85B/month average.
    assessmentNotes:
      'Q2/Q1 = ~2.4x, supporting a steep spring rise; Q1+2025 (~$9.3B) suggests the "$5B+" floor was loose. Zitron\'s 2025 total dispute does not hold on the filing.',

    // Anthropic-as-organisation and the AI-financing thread were not verified
    // to exist as modules; recorded here rather than as dangling edges.
    threadSiblingsNote:
      'No sibling module ids recorded: none were confirmed registered, and threadSiblings entries must not be registered.',
  },
} as unknown as Universe;

/** Collection spread into `historical/index.ts`, itself spread into allUniverses. */
export const anthropicRunRateUniverses: Universe[] = [anthropicRunRateDisclosureUniverse];
