// Unit i08 (S3.7.a), the check pool: the table rule (i08-test-lib.ts `checkSpot`) on every position in which the learner has to move, one test each.
// Run one with `-t "<item id>"`. The accepted moves are also checked 8 plies deep by `npx tsx scripts/generate-i08.ts deep` (not a test: minutes of search).
import { describe, expect, it } from 'vitest';
import { checkSpot, pool, spotsOf } from './i08-test-lib';

const spots = pool.flatMap(spotsOf);

describe('i08 tables: check pool', () => {
  it.each(spots.map((s) => [s.name, s] as const))('%s', (_name, s) => checkSpot(s), 120_000);
  it('covers every position', () => expect(spots).toHaveLength(20));
});
