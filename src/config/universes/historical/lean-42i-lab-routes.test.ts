import { Universe } from '../../../core/types';
import { isValidUniverseId } from '../../../core/universe-ids';
import { ConfigLoader } from '../../config-loader';
import { UniverseRegistry } from '../../universe-registry';
import { allUniverses } from '../index';
import { LAB_ROUTES } from './lean-42i-lab-routes.data';
import { lean42iLabRouteUniverses } from './lean-42i-lab-routes';

/**
 * Registration and shape invariants for the full route index.
 *
 * The routes are generated from the vendored EXPERIMENTS.md + shas.json, so the
 * failure modes to guard are: a dropped route, a route without its branch@sha, a
 * duplicate slug, and a route that is never registered (#27, #67).
 */

const CONTAINER_ID = 'history:lean_42i_lab:2026';

const parentUniverses = (u: Universe): string[] =>
    ((u as any).connections?.natural?.parentUniverses ?? []) as string[];

describe('42i falsification lab route index', () => {
    test('every route is generated, registered, and retrievable', async () => {
        // 128 exp branches minus the two that bunch experiments (full-argument, assembly).
        expect(lean42iLabRouteUniverses.length).toBe(126);
        expect(lean42iLabRouteUniverses.length).toBe(LAB_ROUTES.length);

        const ids = allUniverses.map((u) => String((u as { universeId?: unknown }).universeId));
        const routeIds = lean42iLabRouteUniverses.map((u) => String(u.universeId));
        for (const id of routeIds) expect(ids).toContain(id);
        expect(new Set(routeIds).size).toBe(routeIds.length);

        const registry = new UniverseRegistry(new ConfigLoader());
        await registry.initialize();
        for (const id of routeIds) expect(registry.getUniverse(id)).toBeDefined();
    });

    test('every route is a documentary member of the lab container', () => {
        for (const universe of lean42iLabRouteUniverses) {
            expect(isValidUniverseId(String(universe.universeId))).toBe(true);
            expect(universe.realityRelation.type).toBe('documentary');
            expect(parentUniverses(universe)).toContain(CONTAINER_ID);
        }
    });

    test('every route pins its hypothesis, result, and branch@sha', () => {
        for (const universe of lean42iLabRouteUniverses) {
            const keyframes = ((universe as any).temporalStructure?.keyframes ?? []) as any[];
            expect(keyframes.length).toBe(1);
            const kf = keyframes[0];
            expect(typeof kf.description).toBe('string');
            expect(kf.description).toMatch(/exp\/[a-z0-9-]+ @ [0-9a-f]{7}/);
            expect(kf.description).toMatch(/Test:/);
            expect((universe as any).metadata.canonicalName.length).toBeGreaterThan(3);
        }
    });

    test('the generated data is complete and collision-free', () => {
        const slugs = LAB_ROUTES.map((route) => route.slug);
        expect(new Set(slugs).size).toBe(slugs.length);
        for (const route of LAB_ROUTES) {
            expect(route.branch).toMatch(/^exp\//);
            expect(route.sha).toMatch(/^[0-9a-f]{40}$/);
            expect(route.hypothesis.length).toBeGreaterThan(0);
            expect(route.result.length).toBeGreaterThan(0);
        }
    });
});
