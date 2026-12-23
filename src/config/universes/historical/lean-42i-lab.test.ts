import { CommonUniverseIds } from '../../../core/common-universe-ids';
import { KeyframeType, Universe } from '../../../core/types';
import { isValidUniverseId } from '../../../core/universe-ids';
import { ConfigLoader } from '../../config-loader';
import { UniverseRegistry } from '../../universe-registry';
import { allUniverses } from '../index';
import {
    lean42iLabCitationUniverses,
    lean42iLabUniverse,
    lean42iLabUniverses,
} from './lean-42i-lab';

/**
 * Registration and shape invariants for the 42i falsification lab claim sheet.
 *
 * The claim sheet's citations are the theorems the lab proved, pinned to their
 * branch and commit. The failure modes to guard are the ones this corpus
 * repeats: a module that is written and never registered (#27, #67), a cast
 * hiding a shape error (#200), and a citation that drops its branch@sha.
 */

const CONTAINER_ID = 'history:lean_42i_lab:2026';

const parentUniverses = (u: Universe): string[] =>
    ((u as any).connections?.natural?.parentUniverses ?? []) as string[];

describe('42i falsification lab (history:lean_42i_lab:2026)', () => {
    test('the container and twenty-one citation nodes are registered and retrievable', async () => {
        const ids = allUniverses.map((u) => String((u as { universeId?: unknown }).universeId));
        const labIds = lean42iLabUniverses.map((u) => String(u.universeId));

        expect(lean42iLabCitationUniverses).toHaveLength(21);
        expect(lean42iLabUniverses).toHaveLength(22);
        for (const id of labIds) expect(ids).toContain(id);
        expect(new Set(labIds).size).toBe(labIds.length);

        const registry = new UniverseRegistry(new ConfigLoader());
        const warnings: unknown[][] = [];
        const warn = jest
            .spyOn(console, 'warn')
            .mockImplementation((...args: unknown[]) => warnings.push(args));
        try {
            await registry.initialize();
        } finally {
            warn.mockRestore();
        }
        for (const id of labIds) expect(registry.getUniverse(id)).toBeDefined();
        expect(warnings.filter((args) => String(args[0]).includes(CONTAINER_ID))).toEqual([]);
    });

    test('every citation is a documentary member of the lab container', () => {
        for (const universe of lean42iLabCitationUniverses) {
            expect(isValidUniverseId(String(universe.universeId))).toBe(true);
            expect(universe.realityRelation.type).toBe('documentary');
            expect(parentUniverses(universe)).toContain(CONTAINER_ID);
        }
        expect(parentUniverses(lean42iLabUniverse)).toContain(CommonUniverseIds.WORLD_HISTORY);
    });

    test('every keyframe carries a theorem name and its branch@sha', () => {
        const members = new Set<string>(Object.values(KeyframeType));
        for (const universe of lean42iLabCitationUniverses) {
            const keyframes = ((universe as any).temporalStructure?.keyframes ?? []) as any[];
            expect(keyframes.length).toBeGreaterThan(0);
            for (const kf of keyframes) {
                expect(typeof kf.description).toBe('string');
                expect(kf.description).toMatch(/exp\/[a-z-]+ @ [0-9a-f]{7}/);
                if (kf.type !== undefined) expect(members.has(kf.type)).toBe(true);
            }
        }
    });

    test('the headline is the lossless reduction', () => {
        const headline = lean42iLabCitationUniverses.find(
            (u) => String(u.universeId) === 'history:lean_42i_lab_bridge_iff_rh:2026',
        );
        expect(headline).toBeDefined();
        const keyframes = ((headline as any).temporalStructure?.keyframes ?? []) as any[];
        const description = keyframes.map((kf: any) => kf.description).join(' ');
        expect(description).toMatch(/bridge_iff_rh/);
        expect(description).toMatch(/e5d8949/);
        expect((lean42iLabUniverse as any).metadata.description).toMatch(/lossless/);
    });

    test('the record declares its own boundary: transcription, not verification', () => {
        const provenance = (lean42iLabUniverse as any).metadata.provenance as string;
        expect(provenance).toMatch(/faithful transcription/);
        expect(provenance).toMatch(/not re-derived/);
        expect(provenance).toMatch(/no Lean build is run here/);
    });
});
