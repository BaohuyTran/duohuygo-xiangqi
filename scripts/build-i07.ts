// Dev-time: builds unit i07 (S3.6.c) from its planned items (scripts/i07-items.ts): positions from the seeds and the old lessons
// u9l3 and u11l3, complete decision tables, the line and the practical task from the engine. Writes lessons/i07-tactical-defence.json
// and assessment/i07-check.json with status `verified`.
//   npx tsx scripts/build-i07.ts                     all items (about two minutes); resets approved statuses
//   npx tsx scripts/build-i07.ts i07l1-02 i07-c04    only these items; the others stay as they are in the two files
import { readFileSync, writeFileSync } from 'node:fs';
import { build, draft, ITEMS, type Draft } from './i07-items';

const UNIT = 'src/content/lessons/i07-tactical-defence.json',
  POOL = 'src/content/assessment/i07-check.json';
const only = process.argv.slice(2);
const kept = new Map<string, Draft>();
if (only.length) {
  const u = JSON.parse(readFileSync(UNIT, 'utf8')),
    c = JSON.parse(readFileSync(POOL, 'utf8'));
  for (const item of [...u.lessons.flatMap((l: { exercises: unknown[] }) => l.exercises), ...u.pool, ...c.items]) if (!only.includes(item.id)) kept.set(item.id, { item, facts: '', nodes: 0 });
}
const { unit, pool } = build(new Map(ITEMS.map((it) => [it.id, kept.get(it.id) ?? draft(it)])));
const write = (file: string, content: unknown) => writeFileSync(file, `${JSON.stringify(content, null, 2)}\n`);
write(UNIT, unit);
write(POOL, pool);
console.log(`i07: ${ITEMS.length - kept.size} items built, ${unit.lessons.length} lessons, ${unit.lessons.flatMap((l) => l.exercises).length} lesson items, ${unit.pool.length} pool items, ${pool.items.length} check items`);
