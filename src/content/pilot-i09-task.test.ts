// Unit i09 (S3.7.b), the tree of the task i09-g1: the table rule (i09-test-lib.ts `checkSpot`) on every position in which the learner has to move, one test each.
// Run one with `-t "<item id>"`. The accepted moves are also checked 8 plies deep by `npx tsx scripts/generate-i09.ts deep` (minutes of search).
import { describe, expect, it } from 'vitest';
import { badReplies, checkSpot, nodesOf, spotsOf, task } from './i09-test-lib';

const spots = spotsOf(task);

describe('i09 tables: task', () => {
  it.each(spots.map((s) => [s.name, s] as const))('%s', (_name, s) => checkSpot(s), 120_000);
  const nodes = new Map(nodesOf('i09-g1', task.tree!));
  it.each(spots.filter((s) => nodes.get(s.name)!.next).map((s) => [s.name, s] as const))('replies of Red after %s', (_name, s) => expect(badReplies(s, nodes.get(s.name)!.next)).toEqual([]), 120_000);
  it('covers every position', () => expect(spots).toHaveLength(29));
});
