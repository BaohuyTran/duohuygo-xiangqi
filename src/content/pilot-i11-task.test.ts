// Unit i11 (S3.7.d), the trees of the tasks i11-g1 (Red) and i11-g2 (Black): the table rule (i11-test-lib.ts `checkSpot`) on every position in which the
// learner has to move, one test each, and the scripted replies. Run one with `-t "<task id> <moves>"`. The time limit is long because these positions are full
// boards: up to half a minute each on a free computer, several times that on a busy one.
import { describe, expect, it } from 'vitest';
import { badReplies, checkSpot, nodesOf, spotsOf, tasks } from './i11-test-lib';

describe.each(tasks.map((t) => [t.id!, t] as const))('%s: tables', (id, task) => {
  const spots = spotsOf(task);
  const nodes = new Map(nodesOf(id, task.tree!));
  it.each(spots.map((s) => [s.name, s] as const))('%s', (_name, s) => checkSpot(s), 300_000);
  it.each(spots.filter((s) => nodes.get(s.name)!.next).map((s) => [s.name, s] as const))('replies after %s', (_name, s) => expect(badReplies(s, nodes.get(s.name)!.next)).toEqual([]), 300_000);
  it('covers every position', () => expect(spots.length).toBeGreaterThanOrEqual(12));
});
