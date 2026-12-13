import { CommonUniverseIds } from '../../../core/common-universe-ids';
import { KeyframeType, TimePrecision, Universe } from '../../../core/types';
import { createHistoricalBuilder } from '../../../core/universe-builder';
import { ALPOGE_ZERO_TIME } from './alpoge-riemann';

/**
 * The Riemann hypothesis lineage — the dated ancestry of Alpöge's proof.
 *
 * A "genomic path" over the proof of the Riemann hypothesis: the earlier results
 * the proof descends from, who gets credit for each, and how old each piece is.
 * It is a container plus dated ancestor nodes, hung off the landed
 * `history:alpoge_riemann_proof:2026` universe rather than re-keyframing its
 * zero instant.
 *
 * Two edge kinds are kept apart, because conflating them is the failure mode
 * that would make the graph claim Coulomb-tier relationships between, say,
 * Petersson's moment method and the Pólya–Vinogradov inequality:
 *
 * - **Descent** (`references`, `descends_from` "B descends from A") — a citation
 *   edge. Only the trunk carries it; the ingredient tiers are a flat library,
 *   not a chain.
 * - **Cataloguing** (`parentUniverses`, membership in the lineage container) —
 *   containment. One owner, many memberships.
 *
 * The source is a Kagi research session ("Genomic Paths in Alpöge's Proof",
 * model `ki_research`, 2026-12-13) that dated each ancestor against the pinned
 * Wikipedia pages. Ages are 2026 minus the year. No evaluation of the proof's
 * correctness is attempted, and nothing here asserts a fictional or unsourced
 * claim: every date is the year the named source states, and where a year is
 * approximate the node carries a reduced `certainty`.
 *
 * Held, not landed: Bost's slope inequality (year unverified), the Behrend
 * construction (which Behrend unverified), Parseval, Bertini, étale cohomology,
 * Hodge structures, Shimura varieties, p-adic Hodge theory, the Guinand–Weil
 * sign, and Deligne's 1980 generalization. These are recorded in the
 * container's `metadata.threadSiblings` — never as `references` — because an
 * edge to an unlanded id would report as a dangling graph node.
 */

const at = (iso: string): bigint => BigInt(new Date(iso).getTime()) * 1_000_000n;

/** Shared evidence: the digest and the pinned Wikipedia pages it dated against. */
const EVIDENCE = [
  'Kagi research digest, "Genomic Paths in Alpöge\'s Proof" (model ki_research, 2026-12-13)',
  'Wikipedia, "Alpöge\'s proof of the Riemann hypothesis" (pinned revision oldid=1389832381)',
];

/** Ancestors named by the sources but not landable — the year or the precise result is unverified. */
const HELD_ANCESTORS: string[] = [
  "Bost's slope inequality (year unverified)",
  'Behrend construction (which Behrend unverified)',
  'Parseval (undated)',
  'Bertini (undated)',
  'étale cohomology',
  'Hodge structures',
  'Shimura varieties',
  'p-adic Hodge theory',
  'the Guinand–Weil sign',
  "Deligne's 1980 generalization",
];

interface AncestorRow {
  subject: string;
  year: number;
  name: string;
  /** Who is credited, with the year(s). */
  credit: string;
  /** Full id of the ancestor this one descends from, or null for the root. */
  descent: string | null;
  certainty: number;
  keyframeType: KeyframeType;
  significance: number;
  tags: string[];
  /** The one-sentence descent/role claim; the retrieval payload. */
  description: string;
}

const DESCENDS_FROM = 'descends_from';

/**
 * The dated ancestry, in three tiers: the trunk (the founding analogy, with
 * descent edges), the analytic ingredients, and the algebraic/automorphic
 * ingredients (a flat library, no descent among themselves).
 */
const ANCESTORS: AncestorRow[] = [
  // --- Trunk (PR-A): the founding analogy, every date asserted by the sources ---
  {
    subject: 'riemann_hypothesis',
    year: 1859,
    name: 'Riemann hypothesis',
    credit: 'Riemann (1859)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.ANNOUNCEMENT,
    significance: 0.6,
    tags: ['number-theory', 'riemann', 'problem'],
    description:
      'Bernhard Riemann poses the hypothesis in 1859: every non-trivial zero of the zeta function ' +
      'has real part 1/2. The root the whole lineage descends from, still open 167 years later.',
  },
  {
    subject: 'finite_field_riemann_hypothesis',
    year: 1940,
    name: 'Riemann hypothesis for curves over finite fields',
    credit: 'Weil (c. 1940)',
    descent: 'history:riemann_hypothesis:1859',
    certainty: 0.6,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.5,
    tags: ['weil', 'finite-field', 'analogue'],
    description:
      'Weil proves the Riemann hypothesis analogue for curves over finite fields around 1940 — ' +
      'the analogue the proof tries to imitate over the integers.',
  },
  {
    subject: 'weil_conjectures',
    year: 1949,
    name: 'Weil conjectures',
    credit: 'Weil (1949)',
    descent: 'history:finite_field_riemann_hypothesis:1940',
    certainty: 1.0,
    keyframeType: KeyframeType.ANNOUNCEMENT,
    significance: 0.45,
    tags: ['weil', 'conjecture', 'finite-field'],
    description: 'Weil poses the Weil conjectures in 1949, generalising the finite-field picture.',
  },
  {
    subject: 'deligne_weil_conjectures',
    year: 1974,
    name: "Deligne's proof of the Weil conjectures",
    credit: 'Deligne (1974)',
    descent: 'history:weil_conjectures:1949',
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.5,
    tags: ['deligne', 'weil-conjectures', 'proof'],
    description:
      'Deligne proves the Weil conjectures in 1974, including the Riemann-hypothesis analogue; ' +
      'Maynard notes the proof gives a new proof of Deligne\'s Frobenius-eigenvalue bound.',
  },
  {
    subject: 'stepanov_method',
    year: 1969,
    name: "Stepanov's method for point counting",
    credit: 'Stepanov (1969)',
    descent: 'history:finite_field_riemann_hypothesis:1940',
    certainty: 0.9,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.5,
    tags: ['stepanov', 'point-counting', 'method'],
    description:
      "Stepanov counts points on curves by constructing an auxiliary function with many zeros; " +
      "Alpöge calls the proof a 'descendant' of Stepanov's argument, with repeated theta " +
      'correspondences taking the role multiplicity plays there.',
  },

  // --- Analytic tier (PR-B) ---
  {
    subject: 'chebyshev_prime_bounds',
    year: 1852,
    name: "Chebyshev's prime bounds",
    credit: 'Chebyshev (1852)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.4,
    tags: ['chebyshev', 'prime-bounds'],
    description: "Chebyshev's prime bounds, the model for the 'Chebyshev principle' the proof uses.",
  },
  {
    subject: 'prime_number_theorem',
    year: 1896,
    name: 'Prime number theorem',
    credit: 'Hadamard and de la Vallée Poussin (1896)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.45,
    tags: ['pnt', 'analytic-number-theory'],
    description:
      'The prime number theorem, proved independently by Hadamard and de la Vallée Poussin in 1896.',
  },
  {
    subject: 'landau_oscillation_criterion',
    year: 1906,
    name: "Landau's oscillation criterion",
    credit: 'Landau (1906)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.35,
    tags: ['landau', 'zero-free-region'],
    description:
      "Landau's one-sided oscillation criterion, linking a prime bound to a zero-free region.",
  },
  {
    subject: 'polya_vinogradov_inequality',
    year: 1918,
    name: 'Pólya–Vinogradov inequality',
    credit: 'Pólya and Vinogradov (1918)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.35,
    tags: ['polya', 'vinogradov', 'character-sums'],
    description:
      'The Pólya–Vinogradov inequality on character sums, a library result formalized in Lean.',
  },
  {
    subject: 'petersson_second_moment',
    year: 1932,
    name: "Petersson's second-moment method",
    credit: 'Petersson (1932)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.32,
    tags: ['petersson', 'second-moment'],
    description: "Petersson's second-moment method (Theorem B of the proof).",
  },
  {
    subject: 'chowla_selberg_formula',
    year: 1967,
    name: 'Chowla–Selberg formula',
    credit: 'Selberg and Chowla (1967)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.32,
    tags: ['chowla', 'selberg', 'period-formula'],
    description:
      'The Chowla–Selberg period formula — first found by Lerch in 1897, rediscovered by Chowla ' +
      'and Selberg in 1949 and 1967.',
  },
  {
    subject: 'robin_inequality',
    year: 1984,
    name: "Robin's inequality",
    credit: 'Robin (1984)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.32,
    tags: ['robin', 'inequality', 'rh-equivalent'],
    description: "Robin's inequality, a formalized consequence equivalent to the Riemann hypothesis.",
  },
  {
    subject: 'vandiver_conjecture',
    year: 1849,
    name: "Vandiver's conjecture",
    credit: 'Kummer (1849, 1853)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.ANNOUNCEMENT,
    significance: 0.4,
    tags: ['vandiver', 'open-conjecture', 'cyclotomic'],
    description:
      "Vandiver's conjecture (posed via Kummer, 1849) — still open: Kummer checked p < 200 and " +
      'Buhler–Harvey checked p < 163 million. Unestablished; the proof uses only a weakening, and ' +
      "Sernau's compact version removes even the weak form.",
  },

  // --- Algebraic / automorphic tier (PR-C) ---
  {
    subject: 'siegel_weil_formula',
    year: 1951,
    name: 'Siegel–Weil formula',
    credit: 'Siegel (1951–52), Weil (1964–65)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.4,
    tags: ['siegel', 'weil', 'theta'],
    description: 'The Siegel–Weil formula; Theorem C rests on it together with the Rallis formula.',
  },
  {
    subject: 'iwasawa_theory',
    year: 1959,
    name: 'Iwasawa theory',
    credit: 'Iwasawa (1959)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.35,
    tags: ['iwasawa', 'cyclotomic'],
    description: 'Iwasawa theory; the proof transports an Iwasawa tower by analogy.',
  },
  {
    subject: 'arakelov_theory',
    year: 1974,
    name: 'Arakelov theory',
    credit: 'Arakelov (1974–75)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.32,
    tags: ['arakelov', 'arithmetic-geometry'],
    description: 'Arakelov theory, extended by Faltings and by Gillet–Soulé arithmetic Riemann–Roch.',
  },
  {
    subject: 'mazur_wiles_main_conjecture',
    year: 1984,
    name: 'Main conjecture of Iwasawa theory',
    credit: 'Mazur and Wiles (1984)',
    descent: 'history:iwasawa_theory:1959',
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.4,
    tags: ['mazur', 'wiles', 'iwasawa'],
    description: 'Mazur and Wiles prove the main conjecture of Iwasawa theory for ℚ.',
  },
  {
    subject: 'rallis_inner_product',
    year: 1984,
    name: 'Rallis inner product formula',
    credit: 'Rallis (1984)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.32,
    tags: ['rallis', 'inner-product'],
    description: "Rallis's inner product formula; work begun in his 1984 paper.",
  },
  {
    subject: 'kudla_seesaw',
    year: 1984,
    name: 'Kudla seesaw dual pairs',
    credit: 'Kudla (1984)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.32,
    tags: ['kudla', 'seesaw', 'dual-pairs'],
    description: 'Kudla\'s seesaw dual pairs; Theorem A draws on them.',
  },
  {
    subject: 'kudla_rallis_formula',
    year: 1988,
    name: 'Kudla–Rallis regularized Siegel–Weil formula',
    credit: 'Kudla and Rallis (1988)',
    descent: 'history:siegel_weil_formula:1951',
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.32,
    tags: ['kudla', 'rallis', 'siegel-weil'],
    description: 'The regularized Siegel–Weil formula of Kudla–Rallis.',
  },
  {
    subject: 'flicker_kazhdan_trace_formula',
    year: 1988,
    name: 'Simple trace formula',
    credit: 'Flicker and Kazhdan (1988)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.32,
    tags: ['flicker', 'kazhdan', 'trace-formula'],
    description: 'The simple trace formula of Flicker–Kazhdan, a library result in the Lean formalization.',
  },
  {
    subject: 'kolyvagin_euler_systems',
    year: 1990,
    name: 'Euler systems',
    credit: 'Kolyvagin (1990)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.32,
    tags: ['kolyvagin', 'euler-systems'],
    description: "Kolyvagin's Euler systems; Kato's variant uses Beilinson elements.",
  },
  {
    subject: 'ribet_congruence_method',
    year: 1976,
    name: "Ribet's congruence method",
    credit: 'Ribet (1976)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.32,
    tags: ['ribet', 'congruence'],
    description: "Ribet's congruence method; Prasanna's integrality gives its quantitative form.",
  },
  {
    subject: 'katz_theta_divisibility',
    year: 1981,
    name: 'Divisibility of theta derivatives',
    credit: 'Katz (1981/82)',
    descent: null,
    certainty: 0.7,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.32,
    tags: ['katz', 'theta', 'divisibility'],
    description:
      "Katz's divisibility of CM theta-function derivatives by powers of inert primes; Theorem A draws on it.",
  },
  {
    subject: 'prasanna_petersson_integrality',
    year: 2006,
    name: 'Prasanna integrality of Petersson-norm ratios',
    credit: 'Prasanna (2006)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.32,
    tags: ['prasanna', 'petersson', 'integrality'],
    description: "Prasanna's integrality of Petersson-norm ratios — the quantitative form of Ribet's method.",
  },
  {
    subject: 'kisin_modules',
    year: 2006,
    name: 'Kisin modules',
    credit: 'Kisin (2006)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.32,
    tags: ['kisin', 'crystalline'],
    description: "Kisin's crystalline representations, a library result in the Lean formalization.",
  },
  {
    subject: 'gan_gross_prasad_conjecture',
    year: 2012,
    name: 'Gan–Gross–Prasad conjecture',
    credit: 'Gan, Gross and Prasad (2012)',
    descent: null,
    certainty: 1.0,
    keyframeType: KeyframeType.ANNOUNCEMENT,
    significance: 0.35,
    tags: ['ggp', 'conjecture', 'automorphic'],
    description:
      'The Gan–Gross–Prasad conjecture (2012), generalising the earlier Gross–Prasad conjecture.',
  },
  {
    subject: 'zhang_ggp_unitary',
    year: 2014,
    name: 'Zhang GGP unitary Bessel case',
    credit: 'Wei Zhang (2014)',
    descent: 'history:gan_gross_prasad_conjecture:2012',
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.35,
    tags: ['zhang', 'ggp', 'unitary'],
    description:
      'Wei Zhang proves the global Gan–Gross–Prasad conjecture in the unitary Bessel case, under local conditions.',
  },
  {
    subject: 'gan_qiu_takeda_formula',
    year: 2014,
    name: 'Gan–Qiu–Takeda regularized Siegel–Weil formula',
    credit: 'Gan, Qiu and Takeda (2014)',
    descent: 'history:rallis_inner_product:1984',
    certainty: 1.0,
    keyframeType: KeyframeType.MILESTONE,
    significance: 0.32,
    tags: ['gan', 'qiu', 'takeda', 'siegel-weil'],
    description: 'The regularized Siegel–Weil formula of Gan–Qiu–Takeda.',
  },
];

function buildAncestor(row: AncestorRow): Universe {
  const universeId = `history:${row.subject}:${row.year}`;
  const builder = createHistoricalBuilder()
    .historical(row.subject, row.year)
    .withCanonicalName(row.name)
    .withDescription(`${row.credit}. ${row.description}`)
    .withCulturalSignificance(
      row.significance,
      'Derived pass over the lineage digest, not an independently researched work.',
    )
    .withRealityRelation('documentary', 0.0, [
      {
        realEventId: universeId,
        relationshipType: 'documents',
        confidence: row.certainty,
        evidence: EVIDENCE,
      },
    ])
    .withSources(EVIDENCE)
    .withWindowing('phase_based')
    .addLayer({
      layerId: 'publication',
      type: 'primary',
      epochs: {
        publication: {
          epochId: `${row.subject}_${row.year}`,
          startTime: at(`${row.year}-01-01T00:00:00Z`),
          precision: TimePrecision.YEAR,
        },
      },
    })
    .addDateSegment(
      `${row.year}-01-01T00:00:00Z`,
      `${row.year}-12-31T23:59:59Z`,
      'publication',
      'phase',
      'active',
      undefined,
      row.description,
    )
    .addDateKeyframe(
      `${row.year}-01-01T00:00:00Z`,
      `${row.subject}_published`,
      row.significance,
      row.tags,
      {
        certainty: row.certainty,
        type: row.keyframeType,
        description: `${row.credit} — ${row.description}`,
      },
    )
    .addParent(CommonUniverseIds.RIEMANN_HYPOTHESIS_LINEAGE);

  if (row.descent) {
    builder.addReference({
      type: DESCENDS_FROM,
      targetUniverseId: row.descent,
      description: `Descends from ${row.descent}.`,
    });
  }

  return builder.build();
}

/** The container that owns the lineage and its disagreeing accounts. */
export const riemannHypothesisLineageContainer = createHistoricalBuilder()
  .historical('riemann_hypothesis_lineage', 1859, 2026)
  .withAliases(['The genomic path of the Riemann hypothesis proof'])
  .withCanonicalName('The Riemann hypothesis lineage')
  .withDescription(
    'The dated ancestry of Alpöge\'s proof of the Riemann hypothesis (2026): the earlier results ' +
      'it descends from, who gets credit for each, and how old each piece is. The trunk is the ' +
      'founding analogy — Riemann, Weil\'s finite-field RH, Stepanov\'s point-counting, Deligne\'s ' +
      'Weil-conjectures proof — and the two ingredient tiers are the analytic and ' +
      'algebraic/automorphic library the proof draws on. It is a lineage, not an evaluation: ' +
      'nothing here judges whether the proof is correct.',
  )
  .withCulturalSignificance(
    0.5,
    'A dated attribution map of a proof that would settle the oldest open problem in mathematics; ' +
      'significant as a record of intellectual ancestry, not as an independent mathematical work.',
  )
  .withRealityRelation('documentary', 0.0, [
    {
      realEventId: 'history:riemann_hypothesis_lineage:1859-2026',
      relationshipType: 'documents',
      confidence: 0.9,
      evidence: EVIDENCE,
    },
  ])
  .withSources(EVIDENCE)
  .withWindowing('phase_based')
  .addLayer({
    layerId: 'primary_lineage',
    type: 'primary',
    epochs: {
      lineage: {
        epochId: 'riemann_hypothesis_lineage',
        startTime: at('1859-01-01T00:00:00Z'),
        precision: TimePrecision.YEAR,
      },
    },
  })
  // The two accounts of the descent disagree on the ingredient list; a
  // composition that cannot show where it diverges is a merge in costume.
  .addLayer({
    layerId: 'arxiv_exposition_account',
    type: 'recreation',
    epochs: {},
    reality_correspondence: {
      to: 'history:riemann_hypothesis_lineage:1859-2026',
      accuracy: 0.6,
      deviations: [
        'The arXiv exposition does not list Gan–Gross–Prasad or Euler systems as inputs.',
        'Bost (2001) appears there as an analogy for determinant bounds, not as Theorem C\'s core.',
        'Stepanov (1969) and Bombieri (1974) are presented as an analogy, not a formal dependency.',
      ],
    },
  })
  // The Claude-credit claim is a separate account, kept retrievable as a
  // claim-and-refutation pair rather than graded into the descent.
  .addLayer({ layerId: 'claude_credit_claim', type: 'subjective', epochs: {} })
  .addReference({
    type: 'fulfills_promise',
    targetUniverseId: 'history:alpoge_riemann_proof:2026',
    description:
      'The lineage this proof descends from; the zero instant is owned by the proof universe ' +
      `(${ALPOGE_ZERO_TIME}), not restated here.`,
  })
  .addParent(CommonUniverseIds.WORLD_HISTORY)
  .build();

// Held, not landed: these are named by the sources but not landable — the year
// or the precise result is unverified. Recorded as siblings, never as
// `references`, so an unlanded id does not read as a dangling graph edge.
(riemannHypothesisLineageContainer.metadata as unknown as Record<string, unknown>).threadSiblings =
  HELD_ANCESTORS;

/** The dated ancestor universes, one per result. */
export const riemannHypothesisLineageAncestors: Universe[] = ANCESTORS.map(buildAncestor);

/** All universes of the Riemann hypothesis lineage. */
export const alpogeRiemannLineageUniverses: Universe[] = [
  riemannHypothesisLineageContainer,
  ...riemannHypothesisLineageAncestors,
];
