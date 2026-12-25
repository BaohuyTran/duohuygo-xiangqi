// Dev-time: facts and problems of the i11 items (scripts/i11-items.ts). Writes nothing into the repository.
//   npx tsx scripts/generate-i11.ts plan [ids…] [--fresh]        every item; unchanged positions come from the cache (--fresh: search all again)
//   npx tsx scripts/generate-i11.ts try <goal> "<moves>" […]     the accepted and the wrong moves for a goal (check, weak, second, third, plan) in any position
//   `worker` is the child process of i11-queue.ts.  `--budget N`: stop after N seconds, the next run goes on
/* eslint-disable @typescript-eslint/no-explicit-any */
import { formatMove } from '../src/notation/format';
import { mv, play } from './i08-items';
import { draft, ITEMS, replyProblems, rowOf, wins, type Goal } from './i11-items';
import { answers, drafts, judged, questionsOf, Unfinished, type Question } from './i11-queue';

const answer = (q: Question): unknown =>
  q.ask === 'row' ? rowOf(q.rule, play(q.seq), q.k, q.goal) : q.ask === 'wins' ? wins(play(q.seq), q.depth) : q.ask === 'reply' ? replyProblems(q.id, play(q.seq), q.k) : draft(ITEMS.find((it) => it.id === q.id)!);
const [cmd, ...args] = process.argv.slice(2);
const budget = args.includes('--budget') ? Number(args[args.indexOf('--budget') + 1]) : Infinity;
const named = args.filter((x, i) => !x.startsWith('--') && args[i - 1] !== '--budget');
if (cmd === 'worker') process.on('message', (q: Question) => process.send!({ value: answer(q) }));
else {
  try {
    if (cmd === 'try') await attempt(named[0] as Goal, named.slice(1));
    else await plan(named.length ? named : ITEMS.map((it) => it.id));
  } catch (e) {
    if (!(e instanceof Unfinished)) throw e;
    console.log(e.message);
    process.exitCode = 3;
  }
}
async function plan(list: string[]) {
  let bad = 0;
  for (const [id, d] of await drafts(list, { fresh: args.includes('--fresh'), budget })) {
    bad += d.problems.length;
    console.log(`${d.problems.length ? 'BAD' : 'ok '} ${id} ${d.item.type}\n${[...d.problems.map((x) => `  !! ${x}`), ...d.facts.map((x) => `  ${x}`)].join('\n')}`);
  }
  console.log(`${list.length} items, ${bad} problems`);
  if (bad) process.exitCode = 1;
}
async function attempt(goal: Goal, seqs: string[]) {
  const spots = seqs.map((seq) => ({ seq, qs: questionsOf({ id: 'i11l1-01', kind: 'decision' }, seq, goal) }));
  const all = spots.flatMap((s) => s.qs);
  const got = await answers(all, { budget });
  const value = new Map(all.map((q, i) => [q, got[i]]));
  for (const { seq, qs } of spots) {
    const p = play(seq);
    const { table, problems } = judged(qs, (q) => value.get(q));
    const list = (cls: string) => table.filter((r) => r.class === cls && r.source === 'authored').map((r) => `${r.move}(${formatMove(mv(p, r.move), p, 'traditional', 'en')}):${r.reason.split('.').at(-1)}`).join(' ');
    const pass = table.filter((r) => r.class !== 'error').length;
    const good = table.filter((r) => ['target', 'sound'].includes(r.class)).length;
    console.log(`\n${seq} (${p.turn}, ${goal}): ${good} of ${pass}${good * 3 > pass || !good ? ' NOT SELECTIVE' : ''}${problems.length ? ` !! ${problems.join('; ')}` : ''}\n  good ${list('target')}${list('sound') ? ` · ${list('sound')}` : ''}\n  wrong ${list('error')}\n  dubious ${list('dubious')}`);
  }
}
