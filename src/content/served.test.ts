import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { describe, expect, it } from 'vitest';
import { allUnits } from './index';
import { allPools, poolLevel, servablePools } from './pools';
import { coursePath, isNewCourseUnitId, RELEASE_STATES, trackOf } from './release';
import { loadServedContent, poolFileLevel, servedContentNow, servedFiles, servedLevels, unitFileLevel } from './served';

// S3.3b: the app bundles legacy units only; new-course units and pools load per level (src/content/served.ts). These
// tests prove that the lazy loader serves exactly what the eager loaders (tests, scripts) give, and that the app's
// static import graph reaches no eager loader of new-course content, so the main chunk holds no new-course JSON
// (`npm run offline:check` also checks the built entry chunk for new-course item ids).

const eagerUnits = import.meta.glob<{ id: string }>('./lessons/*.json', { eager: true, import: 'default' });
const eagerPools = import.meta.glob('./assessment/*.json');

describe('served content (S3.3b lazy loading)', () => {
  it('the bundled legacy files and the lazy unit files partition ./lessons; every pool file is lazy', () => {
    const { legacy, units, pools } = servedFiles;
    expect([...legacy, ...units].sort()).toEqual(Object.keys(eagerUnits).sort());
    expect(legacy.filter((p) => units.includes(p))).toEqual([]);
    expect(pools.sort()).toEqual(Object.keys(eagerPools).sort());
    for (const p of legacy) expect(isNewCourseUnitId(eagerUnits[p].id), p).toBe(false);
    for (const p of units) expect(isNewCourseUnitId(eagerUnits[p].id), p).toBe(true);
  });

  it('file names give each unit and pool its level', () => {
    for (const path of servedFiles.units) {
      const unit = allUnits.find((u) => path.includes(`/${u.id}-`));
      expect(unit, path).toBeDefined();
      expect(unitFileLevel(path), path).toBe(trackOf(unit!));
    }
    for (const path of servedFiles.pools) {
      const pool = allPools.find((p) => path.endsWith(`/${p.id}.json`))!;
      expect(poolFileLevel(path), path).toBe(poolLevel(pool));
    }
  });

  for (const preview of [false, true]) {
    for (const state of Object.values(RELEASE_STATES)) {
      it(`${state.id}${preview ? ' preview' : ''}: the lazy loader serves exactly the eager path and pools`, async () => {
        const opts = { preview, state };
        const served = await loadServedContent(opts);
        expect(served.units.map((u) => u.id)).toEqual(coursePath(allUnits, opts).map((u) => u.id));
        expect(served.units).toEqual(coursePath(allUnits, opts));
        expect(served.pools).toEqual(servablePools(allPools, opts));
        // Nothing to load (the default build in REL-0 / REL-P): served at once, no loading state.
        const now = servedContentNow(opts);
        expect(now === null).toBe(servedLevels(opts).length > 0);
        if (now) expect(now).toEqual(served);
      });
    }
  }

  it('the default build (REL-0 / REL-P, no preview) loads no level', () => {
    expect(servedLevels({ preview: false, state: RELEASE_STATES['REL-P'] })).toEqual([]);
    expect(servedLevels({ preview: false, state: RELEASE_STATES['REL-1'] })).toEqual(['basics']);
  });
});

describe('the app bundle reaches no eager loader of new-course content', () => {
  const src = resolve(import.meta.dirname, '..');
  /** Static (non-type, non-dynamic) relative imports of a source file. */
  const staticImports = (code: string): string[] => {
    const out: string[] = [];
    const noComments = code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    for (const m of noComments.matchAll(/^\s*(?:import|export)\s+(type\s+)?(?:[^'";]*?\sfrom\s+)?['"]([^'"]+)['"]/gm)) {
      if (!m[1] && m[2].startsWith('.')) out.push(m[2]);
    }
    return out;
  };
  const resolveFile = (from: string, spec: string): string | null => {
    const base = resolve(dirname(from), spec);
    for (const c of [base, `${base}.ts`, `${base}.tsx`, join(base, 'index.ts'), join(base, 'index.tsx')]) if (existsSync(c) && !c.endsWith('/') && /\.(tsx?|json|css)$/.test(c)) return c;
    return null;
  };
  const reached = new Set<string>();
  const walk = (file: string) => {
    if (reached.has(file)) return;
    reached.add(file);
    if (!/\.tsx?$/.test(file)) return;
    for (const spec of staticImports(readFileSync(file, 'utf8'))) {
      const target = resolveFile(file, spec);
      if (target) walk(target);
    }
  };
  walk(join(src, 'main.tsx'));
  /** Path below src/ with `/` separators on every platform, so the checks below also bite on Windows. */
  const below = (file: string) => file.slice(src.length + 1).split(sep).join('/');
  const rel = [...reached].map(below);

  it('walks the app (main.tsx → App → Home …)', () => {
    expect(rel).toEqual(expect.arrayContaining(['App.tsx', 'components/Home.tsx', 'components/assessmentRuns.ts', 'content/served.ts', 'content/pool-select.ts']));
  });

  it('never imports the eager loaders, the review records or the validators', () => {
    expect(rel.filter((f) => /^content\/(index|pools|validate[^/]*|reviews\/index)\.ts$/.test(f))).toEqual([]);
    expect(rel.filter((f) => /^content\/(lessons|assessment)\//.test(f))).toEqual([]);
  });

  it('its only eager globs are the legacy units and the puzzles', () => {
    const eager: string[] = [];
    for (const f of reached) {
      if (!/\.tsx?$/.test(f)) continue;
      for (const m of readFileSync(f, 'utf8').matchAll(/import\.meta\.glob(?:<[^>]*>)?\(\s*(\[[^\]]*\]|'[^']*')\s*,\s*\{[^}]*eager:\s*true/g)) eager.push(`${below(f)}: ${m[1]}`);
    }
    expect(eager.sort()).toEqual(["content/served.ts: './lessons/[0-9]*.json'", "puzzles/catalog.ts: '../content/puzzles/*.json'"]);
  });
});
