// Dev-time: runs the searches of the i11 items in living child processes, one move of one position each (full-board searches: seconds per move).
// An answer is remembered in the git-ignored ui-check-output/i11/cache under its position, its move and the source of the rules, so that a changed
// item is the only one searched again. `fresh` ignores the remembered answers. A run may stop after `budget` seconds: the next one goes on.
import { fork } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { legalMoves, toFen } from '../src/engine';
import { key, play } from './i08-items';
import { draft, ITEMS, positionsOf, predicateOf, type Draft, type Goal, type Item, type Judged, type Rule } from './i11-items';

const WORKERS = Number(process.env.WORKERS ?? 14);
const DIR = 'ui-check-output/i11/cache';
const SOURCE = readFileSync('scripts/i11-items.ts', 'utf8');
/** The source of the rule itself; what a goal means in a position is part of the question (its predicate). */
const RULES = SOURCE.split('// ---------- Drafts ----------')[1].split('// ---------- Items as JSON ----------')[0];
/** A question about a position given by its moves; `answer` in generate-i11.ts knows them all. */
export type Question =
  | { ask: 'row'; seq: string; k: string; goal: Goal; rule: Rule }
  | { ask: 'wins'; seq: string; depth: number }
  | { ask: 'reply'; seq: string; k: string; id: string }
  | { ask: 'item'; id: string };
const once = <T>(f: (...a: string[]) => T) => {
  const known = new Map<string, T>();
  return (...a: string[]): T => {
    const k = a.join('|');
    if (!known.has(k)) known.set(k, f(...a));
    return known.get(k)!;
  };
};
const board = once((seq) => toFen(play(seq)).split(' ', 2).join(' '));
const predicateAt = once((seq, goal) => JSON.stringify(predicateOf(goal as Goal, play(seq))));
/** Everything the answer depends on. Items of the same level have the same guard, so their ids do not matter. */
const nameOf = (q: Question) =>
  createHash('sha256').update(JSON.stringify(q.ask === 'row' ? [board(q.seq), q.k, q.goal, predicateAt(q.seq, q.goal), !!q.rule.sound?.includes(q.k), q.rule.tempt === q.k ? (q.rule.tag ?? 'tempting') : '', q.rule.own?.includes(q.k) ? q.rule.id : '']
    : q.ask === 'item' ? ITEMS.find((it) => it.id === q.id) : q.ask === 'wins' ? [board(q.seq), q.depth] : [board(q.seq), q.k]) + q.ask + RULES).digest('hex').slice(0, 24);
export class Unfinished extends Error {}
export async function answers(questions: readonly Question[], { fresh = false, budget = Infinity } = {}): Promise<any[]> { // eslint-disable-line @typescript-eslint/no-explicit-any
  mkdirSync(DIR, { recursive: true });
  const known = new Map<string, unknown>();
  const open = new Map<string, Question>();
  const names = questions.map(nameOf);
  names.forEach((n, i) => {
    if (known.has(n) || open.has(n)) return;
    if (!fresh && existsSync(`${DIR}/${n}.json`)) known.set(n, JSON.parse(readFileSync(`${DIR}/${n}.json`, 'utf8')));
    else open.set(n, questions[i]);
  });
  const queue = [...open];
  const until = Date.now() + budget * 1000;
  await Promise.all(Array.from({ length: Math.min(WORKERS, queue.length) }, () => new Promise<void>((ok, fail) => {
    const worker = fork('scripts/generate-i11.ts', ['worker'], { execArgv: ['--import', 'tsx'] });
    let now: [string, Question] | undefined;
    const next = () => {
      now = Date.now() < until ? queue.shift() : undefined;
      if (now) worker.send(now[1]);
      else { worker.disconnect(); ok(); }
    };
    worker.on('message', ({ value }: { value: unknown }) => { known.set(now![0], value); writeFileSync(`${DIR}/${now![0]}.json`, JSON.stringify(value)); next(); });
    worker.on('exit', (code) => { if (code) fail(new Error(`a worker stopped with code ${code} at ${JSON.stringify(now)}`)); });
    next();
  })));
  if (queue.length) throw new Unfinished(`${queue.length} of ${open.size} searches are left: run the command again`);
  return names.map((n) => known.get(n));
}
/** The questions of one position: every legal move, two searches for tactics and, in a tree, the opponent's reply that leads to it. */
export function questionsOf(rule: Rule, seq: string, goal: Goal, inTree = false): Question[] {
  const moves = seq.split(' ');
  return [
    ...[4, 6].map((depth) => ({ ask: 'wins' as const, seq, depth })),
    ...(inTree ? [{ ask: 'reply' as const, seq: moves.slice(0, -1).join(' '), k: moves.at(-1)!, id: rule.id }] : []),
    ...legalMoves(play(seq)).map((m) => ({ ask: 'row' as const, seq, k: key(m), goal, rule })),
  ];
}
/* eslint-disable @typescript-eslint/no-explicit-any */
export function judged(qs: readonly Question[], value: (q: Question) => any): Judged & { reply?: string[] } {
  const reply = qs.find((q) => q.ask === 'reply');
  return {
    table: qs.filter((q) => q.ask === 'row').map(value),
    problems: qs.flatMap((q) => (q.ask === 'wins' && value(q) ? [`a move wins 2 points at ${q.depth} plies`] : [])),
    ...(reply ? { reply: value(reply) } : {}),
  };
}
/** The drafts of the items, in the order of `ids`. */
export async function drafts(ids: readonly string[], how: { fresh?: boolean; budget?: number } = {}): Promise<Map<string, Draft>> {
  const list = ids.map((id) => ITEMS.find((it) => it.id === id) as Item);
  const spots = list.flatMap((it) => [...positionsOf(it)].map(([path, { goal }]) => ({ it, path, qs: questionsOf({ id: it.id, kind: it.kind, sound: it.sound, own: it.own, ...(path ? {} : { tempt: it.tempt, tag: it.tag }) }, [it.seq, path].filter(Boolean).join(' '), goal, !!path) })));
  const single: Question[] = list.filter((it) => !positionsOf(it).size).map((it) => ({ ask: 'item', id: it.id }));
  const all = [...spots.flatMap((s) => s.qs), ...single];
  const got = await answers(all, how);
  const value = new Map(all.map((q, i) => [q, got[i]]));
  return new Map(list.map((it) => {
    const mine = spots.filter((s) => s.it === it);
    return [it.id, mine.length ? draft(it, Object.fromEntries(mine.map((s) => [s.path, judged(s.qs, (q) => value.get(q))]))) : (value.get(single.find((q) => q.ask === 'item' && q.id === it.id)!) as Draft)];
  }));
}
