// Assessment pools (03-assessment.md §4.3, §6, §7; backlog S2.13): unit check, placement, placement practical and
// exam pools, one JSON file each in ./assessment (never ./drafts). This EAGER loader is for tests and scripts only
// (S3.3b): the app loads pools per level through src/content/served.ts and must never import this file (checked by
// src/content/served.test.ts). The validator is src/content/validate-pools.ts (tests and scripts only, like validate.ts).
//
// - A pool file is an `AssessmentPool` (src/content/types.ts); its `id` is the file name.
// - Serving (03 §4.2 rule 9: "draft or unreviewed items are never served"): an item is served only when its status
//   is `published`, or `reviewed` in the course preview, and only for a level the path shows (a published level, or
//   any level in the preview). The release test (src/content/release.test.ts) also requires an approving review
//   record for every served item; the loader does not filter by records (they are never bundled).
// - No pool content exists yet (pilot slices come with S2.16): with no files every function returns nothing, and the
//   app behaves exactly as before.

import { poolFileId } from './pool-select';
import type { AssessmentPool } from './types';

export { isServable, poolFileId, poolLevel, poolsOf, servablePools, type ServeOptions } from './pool-select';

const files = import.meta.glob<AssessmentPool>('./assessment/*.json', { eager: true, import: 'default' });

/** Every loaded pool, keyed by file name (validated by src/content/validate-pools.ts). */
export const poolFiles: Readonly<Record<string, AssessmentPool>> = Object.fromEntries(
  Object.keys(files)
    .sort()
    .map((path) => [poolFileId(path), files[path]]),
);

/** Every loaded pool, sorted by id. */
export const allPools: AssessmentPool[] = Object.values(poolFiles);

