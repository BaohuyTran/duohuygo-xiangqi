import { describe, expect, it } from 'vitest';
import { allUnits } from '../content';
import { allPools, servablePools } from '../content/pools';
import { coursePath, CURRENT_RELEASE, RELEASE_STATES } from '../content/release';
import { createLearningRepository, createMemoryStore } from '../storage';
import { checkOffer, checkRun, placementOffer, placementRun, unitBefore, type RunContext } from './assessmentRuns';

const state = RELEASE_STATES[CURRENT_RELEASE];

function previewContext(): RunContext {
  return {
    units: coursePath(allUnits, { preview: true, state }),
    pools: servablePools(allPools, { preview: true, state }),
    learning: createLearningRepository(createMemoryStore()),
    completed: () => [],
    markDone: () => {},
    now: () => new Date('2026-11-11T10:00:00'),
    seed: 20261111,
    regime: 'fallback',
  };
}

describe('unitBefore (course order: level rank, then unit number)', () => {
  it('orders new-course units by level, then number', () => {
    expect(unitBefore('b08', 'a03')).toBe(true);
    expect(unitBefore('i01', 'a03')).toBe(true);
    expect(unitBefore('a02', 'a03')).toBe(true);
    expect(unitBefore('a03', 'a03')).toBe(false);
    expect(unitBefore('a04', 'a03')).toBe(false);
    expect(unitBefore('e01', 'a03')).toBe(false);
    expect(unitBefore('b10', 'b09')).toBe(false);
  });
  it('never orders legacy ids', () => {
    expect(unitBefore('u7', 'a03')).toBe(false);
    expect(unitBefore('b08', 'u7')).toBe(false);
  });
});

describe('checkRun with the shipped preview pools (S2.19 W1)', () => {
  it('the preview path contains the interleaving units i01 (reviewed in S3.5.a), i02 (S3.5.b), i03 (S3.5.c), i04 (S3.5.d), i05 (S3.6.a), i06 (S3.6.b), i07 (S3.6.c), i08 (S3.7.a), i09 (S3.7.b), i10 (S3.7.c), i11 (S3.7.d) and b08 (S3.3.a)', () => {
    const ids = previewContext().units.map((u) => u.id);
    expect(ids).toContain('a03');
    expect(ids).toContain('b08');
    expect(ids).toContain('i01');
    expect(ids).toContain('i02');
    expect(ids).toContain('i03');
    expect(ids).toContain('i04');
    expect(ids).toContain('i05');
    expect(ids).toContain('i06');
    expect(ids).toContain('i07');
    expect(ids).toContain('i08');
    expect(ids).toContain('i09');
    expect(ids).toContain('i10');
    expect(ids).toContain('i11');
  });

  it('builds an a03 check form with 2 interleaved items from units earlier in course order (path or not)', () => {
    const ctx = previewContext();
    const run = checkRun(ctx, 'a03');
    expect(run).not.toBeNull();
    const items = run!.items as { id: string; unit?: string }[];
    expect(items).toHaveLength(8);
    const interleaved = items.filter((i) => i.unit !== 'a03');
    expect(interleaved).toHaveLength(2);
    // Since S3.2 the reviewed b01–b07 check pools are eligible too; any earlier unit qualifies (03 §4.1).
    for (const i of interleaved) expect(unitBefore(i.unit!, 'a03')).toBe(true);
    expect(items.filter((i) => i.unit === 'a03')).toHaveLength(6);
  });

  it('Home offers the a03 check (not "unavailable") to a learner who completed the a03 lessons', () => {
    const ctx = previewContext();
    const a03 = ctx.units.find((u) => u.id === 'a03')!;
    const offer = checkOffer(ctx, a03, []);
    expect(offer.kind).not.toBe('unavailable');
    expect(offer.kind).not.toBe('none');
  });
});

describe('J2 top-up with the shipped preview pools (O1, D17)', () => {
  it('a first J2 over a03 uses the 10 pa items; once they are exposed, a retake takes 5 of them + 5 fresh a03 check items', () => {
    const ctx = previewContext();
    const target = { kind: 'J2', target: 'a07l4' } as const;
    const first = placementRun(ctx, target);
    expect(first).not.toBeNull();
    const firstIds = first!.items.map((i) => i.id!);
    expect(firstIds).toHaveLength(10);
    expect(firstIds.every((id) => id.startsWith('pa-'))).toBe(true);
    ctx.learning.markExposed(firstIds);
    expect(placementOffer(ctx, target, [])).toMatchObject({ available: true, questions: 10 });
    const retake = placementRun(ctx, target)!.items.map((i) => i.id!);
    expect(retake.filter((id) => id.startsWith('pa-'))).toHaveLength(5);
    const topUp = retake.filter((id) => id.startsWith('a03-c'));
    expect(topUp).toHaveLength(5);
    // The run annotates topped-up answers like any other (strand, unit, form id); App marks them exposed on record.
    const run = placementRun(ctx, target)!;
    const annotated = run.annotate!({ itemId: topUp[0], credit: 1, at: '2026-11-11T10:00:00.000Z', mode: 'placement' } as never);
    expect(annotated).toMatchObject({ unit: 'a03', formId: run.id });
  });
});

describe('J1 / J2 over Basic with the pb / pb-g pools (S3.4.a; served once reviewed)', () => {
  /** The preview context with pb / pb-g served as if their review had approved them (they are `verified` until then). */
  function reviewedPbContext(): RunContext {
    const asReviewed = allPools.map((p) => (p.id === 'pb' || p.id === 'pb-g' ? { ...p, items: p.items.map((i) => ({ ...i, status: 'reviewed' as const })) } : p));
    return { ...previewContext(), pools: servablePools(asReviewed, { preview: true, state }) };
  }

  it('pb and pb-g are served in the preview once reviewed (approving records in reviews/pb.json)', () => {
    const ids = previewContext().pools.map((p) => p.id);
    expect(ids).toContain('pb');
    expect(ids).toContain('pb-g');
  });

  it('J2: every locked Basic lesson offers a test-out (6 pb items per skipped unit, topped up from its check pool)', () => {
    const ctx = reviewedPbContext();
    const basics = ctx.units.filter((u) => u.track === 'basics');
    for (const unit of basics.slice(1)) {
      const target = unit.lessons[0].id;
      const offer = placementOffer(ctx, { kind: 'J2', target }, []);
      expect(offer.available, target).toBe(true);
      const run = placementRun(ctx, { kind: 'J2', target })!;
      const skipped = basics.indexOf(unit);
      expect(run.items.filter((i) => i.id!.startsWith('pb-')).length, target).toBe(skipped === 1 ? 6 : Math.max(10, Math.min(20, 4 * skipped)));
    }
    // Skipping b01 only: 6 b01 placement items + 4 fresh b01 check items.
    const one = placementRun(ctx, { kind: 'J2', target: 'b02l1' })!.items.map((i) => i.id!);
    expect(one.filter((id) => id.startsWith('pb-'))).toHaveLength(6);
    expect(one.filter((id) => id.startsWith('b01-c'))).toHaveLength(4);
  });

  it('J1 into Intermediate builds: 20 pb items (4 per strand) + a pb-g placement game', () => {
    const ctx = reviewedPbContext();
    const offer = placementOffer(ctx, { kind: 'J1', target: 'intermediate' }, []);
    expect(offer).toMatchObject({ available: true, questions: 21, practical: true });
    const run = placementRun(ctx, { kind: 'J1', target: 'intermediate' })!;
    expect(run.items.filter((i) => i.id!.startsWith('pb-') && !i.id!.startsWith('pb-g'))).toHaveLength(20);
    expect(run.items.filter((i) => /^pb-g\d$/.test(i.id!))).toHaveLength(1);
  });
});
