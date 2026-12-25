// Unit i10 (S3.7.c): the table rule and the truth of every row in every decision of the check pool, one test each, against complete endgame tables.
import { describe, expect, it } from 'vitest';
import { checkSpot, pool, resultsOf, spots } from './i10-test-lib';

describe('i10 check pool: every table', () => {
  const all = pool.flatMap((e) => spots(e).map((s) => [s.name, e, s] as const));
  it('has seven decisions', () => expect(all).toHaveLength(7));
  it.each(all)('%s', (_name, e, s) => checkSpot(e, s), 120_000);
  it('"play the best move" has one answer: no refused move of a check decision still wins or still holds', () => {
    for (const [name, , s] of all) {
      const right = s.table.filter((r) => r.class === 'target').map((r) => resultsOf(s.p).get(r.move)!);
      for (const r of s.table.filter((x) => x.class !== 'target')) expect(resultsOf(s.p).get(r.move)! <= 0 && resultsOf(s.p).get(r.move)! < Math.min(...right), `${name} ${r.move}`).toBe(true);
    }
  });
});
