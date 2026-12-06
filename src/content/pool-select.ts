// Pool selection helpers (no JSON): which pools and items the app may serve. Split from pools.ts (S3.3b) so the app
// bundle imports no pool file eagerly: the app loads pools per level (src/content/served.ts); tests and scripts use
// the eager loader in pools.ts, which re-exports these.

import { levelOfId, type ReleaseState } from './release';
import type { AssessmentItem, AssessmentPool, PoolKind, Track } from './types';

/** `./assessment/b09-check.json` -> `b09-check`. */
export const poolFileId = (path: string): string => path.replace(/^.*\//, '').replace(/\.json$/, '');

/** The level a pool belongs to: its `level`, else the level prefix of its unit. */
export function poolLevel(pool: Pick<AssessmentPool, 'level' | 'unit'>): Track | undefined {
  if (pool.level) return pool.level;
  return pool.unit ? levelOfId(pool.unit) : undefined;
}

/** An item may be served: `published`, or `reviewed` in the course preview. Drafts and unreviewed items never are. */
export const isServable = (item: Pick<AssessmentItem, 'status'>, preview: boolean): boolean =>
  item.status === 'published' || (preview && item.status === 'reviewed');

export interface ServeOptions {
  preview: boolean;
  state: ReleaseState;
}

/**
 * The pools as the app may use them: only servable items, and only pools of a level the path shows (published
 * levels; every level in the course preview). Pools left with no item are dropped.
 */
export function servablePools(pools: readonly AssessmentPool[], { preview, state }: ServeOptions): AssessmentPool[] {
  const published = new Set(state.published);
  const out: AssessmentPool[] = [];
  for (const pool of pools) {
    const level = poolLevel(pool);
    if (!level || (!preview && !published.has(level))) continue;
    const items = (Array.isArray(pool.items) ? pool.items : []).filter((item) => isServable(item, preview));
    if (items.length > 0) out.push({ ...pool, items });
  }
  return out;
}

/** The pools of one kind (and level / unit, when given). */
export function poolsOf(pools: readonly AssessmentPool[], kind: PoolKind, where: { level?: Track; unit?: string } = {}): AssessmentPool[] {
  return pools.filter(
    (p) => p.kind === kind && (where.level === undefined || poolLevel(p) === where.level) && (where.unit === undefined || p.unit === where.unit),
  );
}
