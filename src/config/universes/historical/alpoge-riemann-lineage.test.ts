import { CommonUniverseIds } from '../../../core/common-universe-ids';
import { KeyframeType, Universe } from '../../../core/types';
import { isValidUniverseId } from '../../../core/universe-ids';
import { ConfigLoader } from '../../config-loader';
import { UniverseRegistry } from '../../universe-registry';
import { allUniverses } from '../index';
import { ALPOGE_ZERO_TIME, alpogeRiemannProofUniverses } from './alpoge-riemann';
import {
    alpogeRiemannLineageUniverses,
    riemannHypothesisLineageAncestors,
    riemannHypothesisLineageContainer,
} from './alpoge-riemann-lineage';

/**
 * Registration and shape invariants for the Riemann hypothesis lineage.
 *
 * The lineage is a container plus dated ancestor nodes hung off the landed
 * `history:alpoge_riemann_proof:2026` universe. The failure modes to guard are
 * the ones this corpus repeats: a module that is written and never registered
 * (#27, #67), a cast that hides a shape error (#200), an edge to an unlanded id
 * that reads as a dangling graph node, and a restated zero instant (#202).
 */

const CONTAINER_ID = 'history:riemann_hypothesis_lineage:1859-2026';

const parentUniverses = (u: Universe): string[] =>
    ((u as any).connections?.natural?.parentUniverses ?? []) as string[];

const references = (
    u: Universe,
): Array<{ targetUniverseId: string; type: string; description?: string }> =>
    ((u as any).connections?.references ?? []) as Array<{
        targetUniverseId: string;
        type: string;
        description?: string;
    }>;

describe('Riemann hypothesis lineage (history:riemann_hypothesis_lineage:1859-2026)', () => {
    test('the container and every ancestor are registered and retrievable', async () => {
        const ids = allUniverses.map((u) => String((u as { universeId?: unknown }).universeId));
        const lineageIds = alpogeRiemannLineageUniverses.map((u) => String(u.universeId));

        // One container plus 29 ancestors.
        expect(lineageIds).toContain(CONTAINER_ID);
        expect(riemannHypothesisLineageAncestors).toHaveLength(29);
        expect(alpogeRiemannLineageUniverses).toHaveLength(30);

        // Every id is in `allUniverses`, and no id appears twice.
        for (const id of lineageIds) expect(ids).toContain(id);
        expect(new Set(lineageIds).size).toBe(lineageIds.length);

        // Being in `allUniverses` is not sufficient; `initialize()` is the real path.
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
        for (const id of lineageIds) expect(registry.getUniverse(id)).toBeDefined();
        expect(warnings.filter((args) => String(args[0]).includes(CONTAINER_ID))).toEqual([]);
    });

    test('every ancestor is a documentary member of the lineage container', () => {
        for (const universe of riemannHypothesisLineageAncestors) {
            expect(isValidUniverseId(String(universe.universeId))).toBe(true);
            expect(universe.realityRelation.type).toBe('documentary');
            expect(parentUniverses(universe)).toContain(
                CommonUniverseIds.RIEMANN_HYPOTHESIS_LINEAGE,
            );
        }
    });

    test('the container owns the shared context and hangs off WORLD_HISTORY', () => {
        expect(riemannHypothesisLineageContainer.universeId).toBe(CONTAINER_ID);
        expect(parentUniverses(riemannHypothesisLineageContainer)).toContain(
            CommonUniverseIds.WORLD_HISTORY,
        );
        // The container is the proof's ancestry, not a re-keyframe of the proof.
        expect(references(riemannHypothesisLineageContainer).map((r) => r.targetUniverseId)).toContain(
            'history:alpoge_riemann_proof:2026',
        );
    });

    test('every descent edge names a registered or declared id, never a dangling one', () => {
        const registered = new Set(
            alpogeRiemannLineageUniverses
                .concat(alpogeRiemannProofUniverses)
                .map((u) => String(u.universeId)),
        );
        for (const universe of alpogeRiemannLineageUniverses) {
            for (const reference of references(universe)) {
                if (reference.type === 'descends_from') {
                    expect(registered.has(reference.targetUniverseId)).toBe(true);
                }
            }
        }
    });

    test('the trunk carries the descent chain, and the root has no parent', () => {
        const byId = new Map(riemannHypothesisLineageAncestors.map((u) => [String(u.universeId), u]));
        const descend = (id: string) =>
            references(byId.get(id) as Universe).map((r) => r.targetUniverseId);

        // The root has no ancestor.
        expect(references(byId.get('history:riemann_hypothesis:1859') as Universe)).toHaveLength(0);

        // Weil's finite-field RH descends from the hypothesis; Stepanov and Deligne descend from it.
        expect(descend('history:finite_field_riemann_hypothesis:1940')).toContain(
            'history:riemann_hypothesis:1859',
        );
        expect(descend('history:stepanov_method:1969')).toContain(
            'history:finite_field_riemann_hypothesis:1940',
        );
        expect(descend('history:deligne_weil_conjectures:1974')).toContain(
            'history:weil_conjectures:1949',
        );

        // A few ingredients descend from each other where the sources say so —
        // the main conjecture is of Iwasawa theory, Zhang proves the GGP case.
        expect(descend('history:mazur_wiles_main_conjecture:1984')).toContain(
            'history:iwasawa_theory:1959',
        );
        expect(descend('history:zhang_ggp_unitary:2014')).toContain(
            'history:gan_gross_prasad_conjecture:2012',
        );
    });

    test('every keyframe type is a KeyframeType member, and open conjectures read as posed', () => {
        const members = new Set<string>(Object.values(KeyframeType));
        const byId = new Map(riemannHypothesisLineageAncestors.map((u) => [String(u.universeId), u]));
        for (const universe of riemannHypothesisLineageAncestors) {
            const keyframes = ((universe as any).temporalStructure?.keyframes ?? []) as any[];
            expect(keyframes.length).toBeGreaterThan(0);
            for (const kf of keyframes) {
                expect(typeof kf.description).toBe('string');
                expect(kf.description.length).toBeGreaterThan(20);
                if (kf.type !== undefined) expect(members.has(kf.type)).toBe(true);
            }
        }
        // Unestablished (open conjecture) vs established (proved): Vandiver is posed, Stepanov is a milestone.
        const vandiver = byId.get('history:vandiver_conjecture:1849') as any;
        const stepanov = byId.get('history:stepanov_method:1969') as any;
        expect(vandiver.temporalStructure.keyframes[0].type).toBe(KeyframeType.ANNOUNCEMENT);
        expect(stepanov.temporalStructure.keyframes[0].type).toBe(KeyframeType.MILESTONE);
    });

    test('held ancestors are recorded as siblings, never as registered ids', () => {
        const held = (riemannHypothesisLineageContainer.metadata as any).threadSiblings as string[];
        expect(held.length).toBeGreaterThanOrEqual(10);
        const registeredIds = new Set(allUniverses.map((u) => String((u as any).universeId)));
        for (const name of held) {
            expect(registeredIds.has(name)).toBe(false);
        }
    });

    test('the zero instant is imported from the proof universe, not restated', () => {
        expect(ALPOGE_ZERO_TIME).toBe('2026-11-20T00:00:00Z');
        const containerRef = references(riemannHypothesisLineageContainer).find(
            (r) => r.targetUniverseId === 'history:alpoge_riemann_proof:2026',
        );
        expect(containerRef?.description ?? '').toContain(ALPOGE_ZERO_TIME);
    });
});
