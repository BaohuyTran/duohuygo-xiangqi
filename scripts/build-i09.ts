// Dev-time: writes unit i09 (S3.7.b): the lessons with the task i09-g1 and the check pool, from scripts/i09-items.ts.
//   npx tsx scripts/build-i09.ts       every item gets status `verified`: this resets approved ones
import { writeFileSync } from 'node:fs';
import { CHECKS, ITEMS, LESSONS } from './i09-items';
import { drafts } from './i09-queue';

const all = await drafts(ITEMS.map((it) => it.id));
for (const [id, d] of all) if (d.problems.length) throw new Error(`${id}: ${d.problems.join('; ')}`);
const lessons = Object.entries(LESSONS).map(([id, items]) => ({ id, title: `${id}.title`, exercises: items.map((it) => all.get(it.id)!.item) }));
const unit = { id: 'i09', track: 'intermediate', title: 'i09.title', description: 'i09.desc', lessons };
const pool = { id: 'i09-check', kind: 'check', unit: 'i09', primaryStrand: 'OD', version: 1, items: CHECKS.map((it) => all.get(it.id)!.item) };
const write = (file: string, content: unknown) => writeFileSync(file, `${JSON.stringify(content, null, 2)}\n`);
write('src/content/lessons/i09-screen-horses.json', unit);
write('src/content/assessment/i09-check.json', pool);
console.log(`i09: ${lessons.length} lessons, ${pool.items.length} check items`);
