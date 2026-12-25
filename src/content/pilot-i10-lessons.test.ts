// Unit i10 (S3.7.c): the table rule and the truth of every row in every position of the lessons and of the tree of i10-g1, one test each, against
// complete endgame tables. One item alone: `npx vitest run src/content/pilot-i10-lessons.test.ts -t "i10l1-05"`.
import { describe, expect, it } from 'vitest';
import { checkSpot, lessonItems, spots } from './i10-test-lib';

describe('i10 lessons: every table', () => {
  const all = lessonItems.flatMap((e) => spots(e).map((s) => [s.name, e, s] as const));
  it('has eight decisions, a line and the task', () =>
    expect([...new Set(all.map(([, e]) => e.id))]).toEqual(['i10l1-05', 'i10l1-07', 'i10l1-09', 'i10l2-05', 'i10l2-06', 'i10l2-07', 'i10l4-03', 'i10l4-04', 'i10l4-07', 'i10-g1']));
  it.each(all)('%s', (_name, e, s) => checkSpot(e, s), 120_000);
});
