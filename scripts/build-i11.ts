// Dev-time: writes unit i11 (S3.7.d): the lessons with the tasks i11-g1 and i11-g2, and the check pool, from scripts/i11-items.ts.
//   npx tsx scripts/build-i11.ts       every item gets status `verified`: this resets approved ones
import { writeFileSync } from 'node:fs';
import { CHECKS, ITEMS, LESSONS } from './i11-items';
import { drafts } from './i11-queue';

const all = await drafts(ITEMS.map((it) => it.id));
for (const [id, d] of all) if (d.problems.length) throw new Error(`${id}: ${d.problems.join('; ')}`);
const lessons = Object.entries(LESSONS).map(([id, items]) => ({ id, title: `${id}.title`, exercises: items.map((it) => all.get(it.id)!.item) }));
const unit = { id: 'i11', track: 'intermediate', title: 'i11.title', description: 'i11.desc', lessons };
const pool = { id: 'i11-check', kind: 'check', unit: 'i11', primaryStrand: 'PA', version: 1, items: CHECKS.map((it) => all.get(it.id)!.item) };
const write = (file: string, content: unknown) => writeFileSync(file, `${JSON.stringify(content, null, 2)}\n`);
write('src/content/lessons/i11-into-the-middlegame.json', unit);
write('src/content/assessment/i11-check.json', pool);
console.log(`i11: ${lessons.length} lessons, ${pool.items.length} check items`);
