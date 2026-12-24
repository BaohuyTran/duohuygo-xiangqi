// Unit i09 (S3.7.b), the lessons: the table rule (i09-test-lib.ts `checkSpot`) on every position in which the learner has to move, one test each.
// Run one with `-t "<item id>"`. The accepted moves are also checked 8 plies deep by `npx tsx scripts/generate-i09.ts deep` (minutes of search).
import { describe, expect, it } from 'vitest';
import { checkSpot, lessonItems, spotsOf } from './i09-test-lib';

const spots = lessonItems.filter((e) => e.type !== 'play').flatMap(spotsOf);

describe('i09 tables: lessons', () => {
  it.each(spots.map((s) => [s.name, s] as const))('%s', (_name, s) => checkSpot(s), 120_000);
  it('covers every position', () => expect(spots).toHaveLength(25));
});
