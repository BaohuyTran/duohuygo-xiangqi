// Unit i11 (S3.7.d), the check pool: the table rule (i11-test-lib.ts `checkSpot`) on every position in which the learner has to move, one test each.
// Run one with `-t "<item id>"`. The accepted moves are searched 8 plies deep when the items are written (`npx tsx scripts/generate-i11.ts plan --fresh`).
import { describe, expect, it } from 'vitest';
import { checkSpot, pool, spotsOf } from './i11-test-lib';

const spots = pool.flatMap(spotsOf);

describe('i11 tables: check pool', () => {
  it.each(spots.map((s) => [s.name, s] as const))('%s', (_name, s) => checkSpot(s), 300_000);
  it('covers every position', () => expect(spots).toHaveLength(16));
});
