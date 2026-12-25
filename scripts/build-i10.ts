// Dev-time: writes unit i10 (S3.7.c): the lessons with the task i10-g1 and the check pool, from scripts/i10-items.ts (about half a minute).
//   npx tsx scripts/build-i10.ts       every item gets status `verified`: this resets approved ones
import { writeFileSync } from 'node:fs';
import { CHECKS, draft, LESSONS, type Item } from './i10-items';

const build = (it: Item) => {
  const d = draft(it);
  if (d.problems.length) throw new Error(`${it.id}: ${d.problems.join('; ')}`);
  return d.item;
};
const lessons = Object.entries(LESSONS).map(([id, items]) => ({ id, title: `${id}.title`, exercises: items.map(build) }));
const unit = { id: 'i10', track: 'intermediate', title: 'i10.title', description: 'i10.desc', lessons };
const pool = { id: 'i10-check', kind: 'check', unit: 'i10', primaryStrand: 'DE', version: 1, items: CHECKS.map(build) };
const write = (file: string, content: unknown) => writeFileSync(file, `${JSON.stringify(content, null, 2)}\n`);
write('src/content/lessons/i10-elementary-endgames.json', unit);
write('src/content/assessment/i10-check.json', pool);
console.log(`i10: ${lessons.length} lessons, ${pool.items.length} check items`);
