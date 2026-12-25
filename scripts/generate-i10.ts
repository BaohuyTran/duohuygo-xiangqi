// Dev-time: facts and problems of the i10 items (scripts/i10-items.ts). Writes nothing into the repository. Positions are written as in
// src/content/i10-endgames.ts: "Kf1 Pc7 kd8" = Red General f1, Red Soldier c7, Black General d8, Red to move; a last "b" = Black to move.
//   npx tsx scripts/generate-i10.ts plan [ids…]          every table of docs/curriculum-upgrade/i10-plan.md again, from complete endgame tables (about half a minute)
//   npx tsx scripts/generate-i10.ts prove [k/N]          checks every position of the tables behind the items against the positions after its moves; `k/N` (k from 0)
//                                                        takes every N-th position, for parallel runs
//   npx tsx scripts/generate-i10.ts show "<pieces>" …    the exact result of every move of a position: +n wins in n moves, -n loses in n, 0 neither side can force a win
//   npx tsx scripts/generate-i10.ts list "<pieces>" [n]  every position with these pieces where exactly one move wins fastest, in n moves (default 3); one line each
import { isInCheck, legalMoves } from '../src/engine';
import { key, position, resultsFrom } from '../src/content/i10-endgames';
import { contradictions, solveEndgame } from '../src/content/endgame-table';
import { draft, ITEMS, seedOf } from './i10-items';

const [cmd, ...args] = process.argv.slice(2);
const signed = (n: number) => (n > 0 ? `+${n}` : String(n));

if (cmd === 'show') {
  for (const seed of args) {
    const p = position(seed);
    console.log(`${seed}: ${[...resultsFrom([p]).moves(p)].map(([k, n]) => `${k} ${signed(n)}`).join(', ')}`);
  }
} else if (cmd === 'prove') {
  const [part, parts] = (args[0] ?? '0/1').split('/').map(Number);
  if (!Number.isInteger(part) || !Number.isInteger(parts) || part < 0 || part >= parts) throw new Error('prove k/N: k runs from 0 to N - 1');
  let checked = 0;
  let wrong = 0;
  for (const t of resultsFrom(ITEMS.map((it) => position(seedOf(it)))).tables()) {
    checked += Math.ceil((t.size - part) / parts);
    wrong += contradictions(t, parts, part).length;
  }
  console.log(`${checked} positions checked, ${wrong} wrong`);
  if (!checked || wrong) process.exitCode = 1;
} else if (cmd === 'list') {
  const root = position(args[0]);
  const n = Number(args[1] ?? 3);
  const letters = { general: 'k', advisor: 'a', elephant: 'b', horse: 'n', chariot: 'r', cannon: 'c', soldier: 'p' } as const;
  const pieces = root.board.filter(Boolean).length;
  const table = solveEndgame([root]);
  for (const p of table.positions()) {
    if (p.turn !== root.turn || p.board.filter(Boolean).length !== pieces || isInCheck(p)) continue;
    const o = table.outcome(p);
    if (o.kind !== 'win' || o.moves !== n) continue;
    const best = table.moves(p).filter((m) => m.outcome.kind === 'win' && m.outcome.moves === n);
    if (best.length !== 1) continue;
    const words = new Map<string, string[]>();
    p.board.forEach((x, s) => {
      if (!x) return;
      const w = x.color === 'red' ? letters[x.type].toUpperCase() : letters[x.type];
      words.set(w, [...(words.get(w) ?? []), key({ from: s, to: s }).slice(0, 2)]);
    });
    console.log(`${[...words].map(([w, at]) => w + at.join(',')).join(' ')}${p.turn === 'black' ? ' b' : ''}: ${key(best[0].move)} (${legalMoves(p).length} moves)`);
  }
} else if (cmd === 'plan') {
  const list = args.length ? ITEMS.filter((it) => args.includes(it.id)) : ITEMS;
  let bad = 0;
  for (const it of list) {
    const d = draft(it);
    bad += d.problems.length;
    const tables: string[] = [];
    // Every table of the item, with the moves that lead to it.
    const walk = (n: any, path: string[]) => { // eslint-disable-line @typescript-eslint/no-explicit-any
      if (n?.table) tables.push(`  ${path.length ? `after ${path.join(' ')}: ` : ''}${n.table.map((r: any) => `${r.move} ${r.class}${r.class === 'target' ? '' : ` (${r.reason.slice(6)})`}${r.misconception ? ` ${r.misconception}` : ''}`).join(', ')}`); // eslint-disable-line @typescript-eslint/no-explicit-any
      for (const [k, x] of Object.entries<any>(n?.next ?? {})) for (const r of x.replies ?? []) walk(r.next, [...path, k, r.move]); // eslint-disable-line @typescript-eslint/no-explicit-any
    };
    walk(d.item.root ?? d.item.tree ?? d.item, []);
    if (d.item.options) tables.push(`  ${d.item.options.map((o: any) => `${o.move} ${o.correct ? 'right' : o.misconception}`).join(', ')}`); // eslint-disable-line @typescript-eslint/no-explicit-any
    console.log(`${d.problems.length ? 'BAD' : 'ok '} ${it.id} ${d.item.type} [${seedOf(it)}]${d.line.length ? ` main line ${d.line.join(' ')}` : ''}\n${[...d.problems.map((x) => `  !! ${x}`), ...tables].join('\n')}`);
  }
  console.log(`${list.length} items, ${bad} problems`);
  if (bad) process.exitCode = 1;
} else console.log('usage: plan [ids…] | prove [k/N] | show "<pieces>" … | list "<pieces>" [n]');
