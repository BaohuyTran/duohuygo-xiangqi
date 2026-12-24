// Dev-time: facts and problems of the i09 items (scripts/i09-items.ts). Writes nothing into the repository.
//   npx tsx scripts/generate-i09.ts plan [ids…]   every item in its own process, a queue of 14; unchanged items come from the cache (--fresh: search all again)
//   npx tsx scripts/generate-i09.ts deep [ids…] [--fresh]   every accepted move 8 plies deep: less than a Soldier down (minutes; one process per move)
//   npx tsx scripts/generate-i09.ts one <id>      one card or choice as JSON on stdout; `judge <id> <path…>` one position of a decision, line or task (both used by i09-queue.ts)
/* eslint-disable @typescript-eslint/no-explicit-any */
import { keeps, play } from './i08-items';
import { draft, ITEMS, judgeAt, positionsOf, replyProblems } from './i09-items';
import { drafts, inQueue, remembered } from './i09-queue';
import { STANDARD } from '../src/content/i09-proofs';

const [cmd, ...ids] = process.argv.slice(2);
if (cmd === 'one') console.log(JSON.stringify(draft(ITEMS.find((it) => it.id === ids[0])!)));
else if (cmd === 'judge') console.log(JSON.stringify(judgeAt(ITEMS.find((it) => it.id === ids[0])!, ids.slice(1).join(' '))));
else if (cmd === 'reply') console.log(JSON.stringify(replyProblems(ITEMS.find((it) => it.id === ids[0])!, ids.slice(1).join(' '))));
else if (cmd === 'deep1') {
  const it = ITEMS.find((x) => x.id === ids[0])!;
  const p = ids.length > 2 || it.kind !== 'choice' ? positionsOf(it).get(ids.slice(2).join(' '))!.p : play(it.seq);
  console.log(JSON.stringify(keeps(p, ids[1], 8)));
} else if (cmd === 'deep') {
  const fresh = ids.includes('--fresh');
  const named = ids.filter((x) => !x.startsWith('--'));
  const list = named.length ? named : ITEMS.map((it) => it.id);
  const jobs = [...(await drafts(list, fresh))].flatMap(([id, d]) => {
    const it = ITEMS.find((x) => x.id === id)!;
    if (it.kind === 'choice') return it.options![0].move ? [[id, it.options![0].move]] : [];
    const at = (n: any, path: string[]): string[][] => [
      ...n.table.filter((r: any) => r.class === 'target' || r.class === 'sound').map((r: any) => [id, r.move, ...path]),
      ...Object.entries<any>(n.next ?? {}).flatMap(([k, x]) => (x.replies ?? []).flatMap((r: any) => at(r.next, [...path, k, r.move]))),
    ];
    return it.kind === 'decision' ? at(d.item, []) : it.kind === 'line' ? at(d.item.root, []) : it.kind === 'play' ? at(d.item.tree, []).filter(([, k, ...path]) => !STANDARD.includes([id, ...path, k].join(' '))) : [];
  });
  let bad = 0;
  await inQueue(jobs, async (job) => {
    const r = await remembered<boolean>(['deep1', ...job], job[0], fresh);
    if (!r.value) bad++;
    console.log(`${r.value ? 'ok   ' : 'LOSES'} ${job.join(' ')} (${r.seconds}s)`);
  }, 12);
  console.log(`${jobs.length} accepted moves, ${bad} lose a Soldier or more within 8 plies`);
  if (bad) process.exitCode = 1;
} else {
  const fresh = ids.includes('--fresh');
  const named = ids.filter((x) => !x.startsWith('--'));
  const list = named.length ? named : ITEMS.map((it) => it.id);
  let bad = 0;
  for (const [id, d] of await drafts(list, fresh)) {
    bad += d.problems.length;
    console.log(`${d.problems.length ? 'BAD' : 'ok '} ${id} ${d.item.type} (${d.seconds}s)\n${[...d.problems.map((x) => `  !! ${x}`), ...d.facts.map((x) => `  ${x}`)].join('\n')}`);
  }
  console.log(`${list.length} items, ${bad} problems`);
  if (bad) process.exitCode = 1;
}
