// Dev-time: writes the new lessons i08l1, i08l2, i08l4 and the check pool of unit i08 (S3.7.a) from scripts/i08-items.ts. The pilot
// lesson i08l3 with the task i08-g1 (S2.15, reviewed) stays exactly as it is in the unit file.
//   npx tsx scripts/build-i08.ts       new items get status `verified`: this resets approved ones
import { readFileSync, writeFileSync } from 'node:fs';
import { CHECKS, ITEMS, LESSONS } from './i08-items';
import { drafts } from './i08-queue';

const UNIT = 'src/content/lessons/i08-central-cannon.json';
const all = await drafts(ITEMS.map((it) => it.id));
for (const [id, d] of all) if (d.problems.length) throw new Error(`${id}: ${d.problems.join('; ')}`);
const unit = JSON.parse(readFileSync(UNIT, 'utf8'));
const pilot = unit.lessons.find((l: { id: string }) => l.id === 'i08l3');
const lesson = (id: string) => ({ id, title: `${id}.title`, exercises: LESSONS[id].map((it) => all.get(it.id)!.item) });
unit.lessons = [lesson('i08l1'), lesson('i08l2'), pilot, lesson('i08l4')];
const pool = { id: 'i08-check', kind: 'check', unit: 'i08', primaryStrand: 'OD', version: 1, items: CHECKS.map((it) => all.get(it.id)!.item) };
const write = (file: string, content: unknown) => writeFileSync(file, `${JSON.stringify(content, null, 2)}\n`);
write(UNIT, unit);
write('src/content/assessment/i08-check.json', pool);
console.log(`i08: ${unit.lessons.length} lessons, ${pool.items.length} check items`);
