// The content the app serves (S3.3b): legacy units are bundled; new-course units and assessment pools are loaded per
// level through dynamic import, so the default build's main chunk holds no new-course lesson or pool JSON (gate
// follow-up, STATUS 2026-11-12). Every lazy file is its own chunk and is precached by the service worker like any
// other (globPatterns in vite.config.ts), so the app still works offline.
//
// Which levels load: every level in the course preview (VITE_COURSE_PREVIEW=1), else the published levels of the
// release state (none in REL-0 / REL-P, so the default build loads nothing and needs no loading state). The result is
// exactly what the eager loaders give (`units` of src/content/index.ts, `servablePools(allPools)`), because the path
// and the served pools only ever contain units / pools of those levels (src/content/served.test.ts proves it).
//
// The app imports this file, never src/content/index.ts or src/content/pools.ts (their eager globs would put every
// unit and pool back into the main chunk; served.test.ts walks the app's static imports to check).

import { servablePools } from './pool-select';
import { coursePath, levelOfId, orderUnits, TRACK_ORDER, type ReleaseState } from './release';
import type { AssessmentPool, Track, Unit } from './types';

/**
 * Course preview (VITE_COURSE_PREVIEW=1 at build time; off by default and in the deployed build): Home shows the
 * new-course path (published levels plus the reviewed units of unpublished levels) instead of the legacy path.
 */
export const COURSE_PREVIEW = import.meta.env.VITE_COURSE_PREVIEW === '1';

/** Legacy unit files (`01-…` to `15-…`): bundled, the default path shows them. */
const legacyFiles = import.meta.glob<Unit>('./lessons/[0-9]*.json', { eager: true, import: 'default' });
/** New-course unit files (`b01-…`, `i08-…`): one lazy chunk each. */
const unitLoaders = import.meta.glob<Unit>('./lessons/[biaem][0-9][0-9]-*.json', { import: 'default' });
/** Assessment pool files: one lazy chunk each. */
const poolLoaders = import.meta.glob<AssessmentPool>('./assessment/*.json', { import: 'default' });

/** File paths of each kind (for the partition test). */
export const servedFiles = { legacy: Object.keys(legacyFiles), units: Object.keys(unitLoaders), pools: Object.keys(poolLoaders) };

const fileName = (path: string) => path.replace(/^.*\//, '').replace(/\.json$/, '');

/** The level of a new-course unit file (`./lessons/b05-check-and-results.json` → basics). */
export const unitFileLevel = (path: string): Track | undefined => levelOfId(fileName(path));

/**
 * The level of a pool file from its name: `b09-check` (unit check), `pb` / `pb-g` (placement), `xb` (exam). Unknown
 * names give undefined and are loaded with every level (servablePools then decides from the content).
 */
export function poolFileLevel(path: string): Track | undefined {
  const id = fileName(path);
  const check = /^([biaem])\d\d-/.exec(id);
  if (check) return levelOfId(`${check[1]}00`);
  const other = /^[px]([biaem])(-g)?$/.exec(id);
  return other ? levelOfId(`${other[1]}00`) : undefined;
}

export interface ServedOptions {
  preview: boolean;
  state: ReleaseState;
}

/** The levels whose units and pools the app loads. */
export function servedLevels({ preview, state }: ServedOptions): Track[] {
  return TRACK_ORDER.filter((level) => (preview ? Object.keys(unitLoaders).some((p) => unitFileLevel(p) === level) || Object.keys(poolLoaders).some((p) => poolFileLevel(p) === level) : state.published.includes(level)));
}

export interface ServedContent {
  /** The units Home shows (the path of the release state, or the course preview). */
  units: Unit[];
  /** The servable pools (published items; reviewed in the preview) of the levels the path shows. */
  pools: AssessmentPool[];
}

const assemble = (units: Record<string, Unit>, pools: Record<string, AssessmentPool>, opts: ServedOptions): ServedContent => ({
  units: coursePath(orderUnits({ ...legacyFiles, ...units }), opts),
  pools: servablePools(
    // Same order as the eager loader (src/content/pools.ts): by file path, so `pb-g.json` comes before `pb.json`.
    Object.keys(pools)
      .sort()
      .map((p) => pools[p]),
    opts,
  ),
});

/** The served content without loading anything, when no level needs loading (the default build in REL-0 / REL-P). */
export function servedContentNow(opts: ServedOptions): ServedContent | null {
  return servedLevels(opts).length === 0 ? assemble({}, {}, opts) : null;
}

const levelCache = new Map<Track, Promise<{ units: Record<string, Unit>; pools: Record<string, AssessmentPool> }>>();

/** Loads one level's unit and pool files (cached; a failed load is forgotten so a retry loads again). */
export function loadLevel(level: Track): Promise<{ units: Record<string, Unit>; pools: Record<string, AssessmentPool> }> {
  let p = levelCache.get(level);
  if (!p) {
    const load = async <T>(loaders: Record<string, () => Promise<T>>, levelOf: (path: string) => Track | undefined) =>
      Object.fromEntries(await Promise.all(Object.keys(loaders).filter((path) => (levelOf(path) ?? level) === level).map(async (path) => [path, await loaders[path]()] as const)));
    p = Promise.all([load(unitLoaders, unitFileLevel), load(poolLoaders, poolFileLevel)]).then(([units, pools]) => ({ units, pools }));
    p.catch(() => levelCache.delete(level));
    levelCache.set(level, p);
  }
  return p;
}

/** Loads every served level and returns the served content. */
export async function loadServedContent(opts: ServedOptions): Promise<ServedContent> {
  const levels = await Promise.all(servedLevels(opts).map(loadLevel));
  return assemble(Object.assign({}, ...levels.map((l) => l.units)), Object.assign({}, ...levels.map((l) => l.pools)), opts);
}
