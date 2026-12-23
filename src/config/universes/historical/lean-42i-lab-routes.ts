import { KeyframeType, TimePrecision, Universe } from '../../../core/types';
import { createHistoricalBuilder } from '../../../core/universe-builder';
import { LAB_ROUTES, type LabRoute } from './lean-42i-lab-routes.data';

/**
 * The 42i falsification lab — the full route index, one universe per route.
 *
 * `EXPERIMENTS.md` in `james-gibson/lean-42i-lab` records 143 falsifiable routes:
 * each is a hypothesis, a falsifiable test, and a verdict (holds / negative /
 * obstructed / stub / half-proved / partial / lossy …). This module turns that
 * index into one universe per route, so every hypothesis is addressable and
 * pinned to its branch and commit.
 *
 * Generated from `scripts/lean-42i-lab/EXPERIMENTS.md` +
 * `scripts/lean-42i-lab/shas.json` by `scripts/gen-lean-42i-lab-routes.mjs`.
 * The claim sheet (`lean-42i-lab.ts`) is the distilled subset; this is the whole
 * route log, including the negative and obstructed results — the no-go and
 * can't-go halves of the search.
 */

const at = (iso: string): bigint => BigInt(new Date(iso).getTime()) * 1_000_000n;

const ROUTES_DATE = '2026-12-14T00:00:00Z';
const CONTAINER_ID = 'history:lean_42i_lab:2026';

const EVIDENCE = [
    'james-gibson/lean-42i-lab, EXPERIMENTS.md (route index)',
    'Per-branch commits, pinned by sha in scripts/lean-42i-lab/shas.json',
];

function buildRoute(route: LabRoute): Universe {
    const universeId = `history:lean_42i_lab_route_${route.slug}:2026`;
    return createHistoricalBuilder()
        .historical(`lean_42i_lab_route_${route.slug}`, 2026)
        .withCanonicalName(route.hypothesis)
        .withDescription(
            `Hypothesis: ${route.hypothesis}. Result: ${route.result} ` +
                `(${route.branch} @ ${route.sha.slice(0, 7)}).`,
        )
        .withCulturalSignificance(
            0.3,
            'A falsifiable route in the lab index; derived pass, not an independent work.',
        )
        .withRealityRelation('documentary', 0.0, [
            {
                realEventId: universeId,
                relationshipType: 'documents',
                confidence: 0.8,
                evidence: [`${route.branch} @ ${route.sha}`, ...EVIDENCE],
            },
        ])
        .withSources(EVIDENCE)
        .withWindowing('phase_based')
        .addLayer({
            layerId: 'route',
            type: 'primary',
            epochs: {
                route: {
                    epochId: `lean_42i_lab_route_${route.slug}`,
                    startTime: at(ROUTES_DATE),
                    precision: TimePrecision.DAY,
                },
            },
        })
        .addDateSegment(
            ROUTES_DATE,
            '2026-12-14T23:59:59Z',
            'route',
            'phase',
            'active',
            undefined,
            route.result,
        )
        .addDateKeyframe(ROUTES_DATE, route.slug, 0.3, ['lab', 'route', 'falsifiable'], {
            certainty: 0.8,
            type: KeyframeType.MILESTONE,
            description:
                `${route.result}. Test: ${route.test}. ` +
                `(${route.branch} @ ${route.sha.slice(0, 7)}).`,
        })
        .addParent(CONTAINER_ID)
        .build();
}

/** One universe per falsifiable route in the lab index. */
export const lean42iLabRouteUniverses: Universe[] = LAB_ROUTES.map(buildRoute);
