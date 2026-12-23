// Dev-time: builds unit i06 (S3.6.b) from its planned items (scripts/i06-items.ts): positions from the seeds and the legacy lessons
// u8l1–u8l4, lines and complete decision tables from the engine. Writes lessons/i06-horse-and-chariot-mates.json and
// assessment/i06-check.json. Statuses are written as `verified`: a rebuild resets approved ones.
//   npx tsx scripts/build-i06.ts
import { writeFileSync } from 'node:fs';
import { build, draft, ITEMS } from './i06-items';

const { unit, pool } = build(new Map(ITEMS.map((it) => [it.id, draft(it)])));
const write = (file: string, content: unknown) => writeFileSync(file, `${JSON.stringify(content, null, 2)}\n`);
write('src/content/lessons/i06-horse-and-chariot-mates.json', unit);
write('src/content/assessment/i06-check.json', pool);
console.log(`i06: ${unit.lessons.length} lessons, ${unit.lessons.flatMap((l) => l.exercises).length} lesson items, ${unit.pool.length} pool items, ${pool.items.length} check items`);
