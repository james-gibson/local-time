import { CommonUniverseIds } from '../../../core/common-universe-ids';
import { KeyframeType, Universe } from '../../../core/types';
import { isValidUniverseId } from '../../../core/universe-ids';
import { ConfigLoader } from '../../config-loader';
import { UniverseRegistry } from '../../universe-registry';
import { allUniverses } from '../index';
import {
    lean42iLedgerCommitUniverses,
    lean42iLedgerUniverse,
    lean42iLedgerUniverses,
} from './lean-42i-ledger';

/**
 * Registration and shape invariants for the 42i ledger step record.
 *
 * The failure modes to guard: a family that is written and never registered
 * (#27, #67), a citation that drops its branch@sha, and — specific to this
 * record — ledger work attributed to the falsification lab.
 */

const CONTAINER_ID = 'history:lean_42i_ledger:2026';
const LAB_CONTAINER_ID = 'history:lean_42i_lab:2026';

const parentUniverses = (u: Universe): string[] =>
    ((u as any).connections?.natural?.parentUniverses ?? []) as string[];

describe('42i ledger (history:lean_42i_ledger:2026)', () => {
    test('the container and eleven commit nodes are registered and retrievable', async () => {
        const ids = allUniverses.map((u) => String((u as { universeId?: unknown }).universeId));
        const ledgerIds = lean42iLedgerUniverses.map((u) => String(u.universeId));

        expect(lean42iLedgerCommitUniverses).toHaveLength(11);
        expect(lean42iLedgerUniverses).toHaveLength(12);
        for (const id of ledgerIds) expect(ids).toContain(id);
        expect(new Set(ledgerIds).size).toBe(ledgerIds.length);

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
        for (const id of ledgerIds) expect(registry.getUniverse(id)).toBeDefined();
        expect(warnings.filter((args) => String(args[0]).includes(CONTAINER_ID))).toEqual([]);
    });

    test('every commit is a documentary member of the ledger container', () => {
        for (const universe of lean42iLedgerCommitUniverses) {
            expect(isValidUniverseId(String(universe.universeId))).toBe(true);
            expect(universe.realityRelation.type).toBe('documentary');
            expect(parentUniverses(universe)).toContain(CONTAINER_ID);
        }
        expect(parentUniverses(lean42iLedgerUniverse)).toContain(CommonUniverseIds.WORLD_HISTORY);
    });

    test('the ledger is not the lab: no node is attributed to the lab container', () => {
        for (const universe of lean42iLedgerUniverses) {
            expect(parentUniverses(universe)).not.toContain(LAB_CONTAINER_ID);
            expect(String(universe.universeId)).not.toMatch(/lean_42i_lab/);
        }
    });

    test('every keyframe carries an item name and its branch@sha', () => {
        const members = new Set<string>(Object.values(KeyframeType));
        for (const universe of lean42iLedgerCommitUniverses) {
            const keyframes = ((universe as any).temporalStructure?.keyframes ?? []) as any[];
            expect(keyframes.length).toBeGreaterThan(0);
            for (const kf of keyframes) {
                expect(typeof kf.description).toBe('string');
                expect(kf.description).toMatch(/42i-prep @ [0-9a-f]{7}/);
                if (kf.type !== undefined) expect(members.has(kf.type)).toBe(true);
            }
        }
    });

    test('the record declares its own boundary: transcription, not verification', () => {
        const provenance = (lean42iLedgerUniverse as any).metadata.provenance as string;
        expect(provenance).toMatch(/faithful transcription/);
        expect(provenance).toMatch(/not re-derived/);
        expect(provenance).toMatch(/no Lean build is run here/);
    });
});
