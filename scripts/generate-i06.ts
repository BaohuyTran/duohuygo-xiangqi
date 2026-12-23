// Dev-time seed search of unit i06 (S3.6.b). One JSON line per match; at most 6 processes at once on the shared computer.
//   npx tsx scripts/generate-i06.ts legacy                                         the 22 rows of u8l1-u8l4 read by the classifier
//   npx tsx scripts/generate-i06.ts attack <pattern> [--from N] [--count M] [--full]             the side to move mates in 1 or 2
//   npx tsx scripts/generate-i06.ts quiet <pattern> [--from N] [--count M] [--full] [--lean]     mate in 2 by a quiet move (i06.m1)
//   npx tsx scripts/generate-i06.ts defend <pattern> [--from N] [--count M] [--full] [--depth D] [--plain] [--budget NODES]
//                                                                                the defender to move, one mate threatened; plain = no accepted check
//   npx tsx scripts/generate-i06.ts defend cannon --profile <i05 profile> [...]    the same with an i05 Cannon mate threatened (mixed transfer)
//   npx tsx scripts/generate-i06.ts incheck <pattern> [--from N] [--count M]       the defender in check, a General step is mated (i06.m2)
//   npx tsx scripts/generate-i06.ts selfplay [--from N] [--count M] [--min P]      defences in seeded self-play games (i03 `game`)
//   npx tsx scripts/generate-i06.ts show <seed|i05:seed|u8 row|fen> ...             board and facts of single positions
//   npx tsx scripts/generate-i06.ts plan [--spares] [--print] [--keys] [--times] [--shard K/N]
//                                                                                re-proves the planned items (i06-items.ts) or the spares: their rows
//                                                                                must stand in the plan, the drafts must pass the validators, and the
//                                                                                move lines in the plan's tables must be legal and marked correctly
//   npx tsx scripts/generate-i06.ts slower [--shard K/N]                           attack items whose prompt states no number of moves: is a rejected first
//                                                                                move a forced mate all the same, only later (within SLOWER more moves)?
// <pattern>: trough | chariots | chariot-horse | general. Seeds are described in src/content/i06-patterns.ts.
import { readdirSync, readFileSync } from 'node:fs';
import { hasForcedWin, isGeneralAttacked, legalMoves, makeMove, MATE_SCORE, parseFen, squareName, toFen, type Position } from '../src/engine';
import { positionOf } from '../src/lessons/answers';
import { bestCombinationReplies } from '../src/lessons/combination';
import { bal, flip, gives, key, mv } from '../src/content/i04-patterns';
import { game } from '../src/content/i03-patterns';
import { sample as sampleI05 } from '../src/content/i05-patterns';
import {
  anatomy,
  attackOf,
  cast,
  defenceOf,
  inCheckOf,
  matesIn1,
  PATTERNS,
  patternsOf,
  PROFILE_OF,
  sample,
  SLOWER,
  TABLE_NODES,
  takeBack,
  type Pattern,
} from '../src/content/i06-patterns';
import { searchAtLeast } from '../src/content/proof-search';
import { validateItem, validateUnits } from '../src/content/validate';
import { validatePools } from '../src/content/validate-pools';
import type { Unit } from '../src/content/types';
import { build, draft, ITEMS, positionFrom, rowText, SPARES, spareText, type Draft } from './i06-items';

const args = process.argv.slice(2);
const opt = (name: string, d: number) => (args.includes(`--${name}`) ? Number(args[args.indexOf(`--${name}`) + 1]) : d);
const has = (name: string) => args.includes(`--${name}`);
const [mode, pattern] = args as [string, Pattern | 'cannon'];
const from = opt('from', 1),
  count = opt('count', 5000);
const t0 = Date.now();
let found = 0;

const size = (p: Position) => p.board.filter(Boolean).length;
const LETTER = { general: 'k', advisor: 'a', elephant: 'e', horse: 'h', chariot: 'r', cannon: 'c', soldier: 'p' } as const;
const board = (p: Position) =>
  [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
    .map((r) => `${r} ${[...'abcdefghi'].map((_, f) => { const x = p.board[r * 9 + f]; return !x ? '.' : x.color === 'red' ? LETTER[x.type].toUpperCase() : LETTER[x.type]; }).join(' ')}`)
    .join('\n') + '\n  a b c d e f g h i';

/** One line about a finished mate: patterns, checkers, needed pieces, and who holds each exit. */
function mateText(p: Position): string {
  const a = anatomy(p);
  if (!a) return 'no checkmate';
  const exits = a.exits.map((x) => `${squareName(x.at)}:${x.own ? 'own piece' : cast(p, x.by)}`).join(', ');
  return `[${patternsOf(p).join(' + ') || 'none'}] check ${cast(p, a.checkers)} | needed ${cast(p, a.needed)} | exits ${exits}`;
}

const attackFacts = (seed: string, p: Position, x: Pattern) => {
  const a = attackOf(p, x);
  if (!a) return null;
  const { final, ...rest } = a;
  return { seed, pattern: x, fen: toFen(p), pieces: size(p), bal: bal(p), ...rest, mate: mateText(final) };
};

const defenceFacts = (seed: string, p: Position, x?: Pattern) => {
  const t = Date.now();
  const d = defenceOf(p, x, opt('budget', TABLE_NODES), has('plain'));
  if (!d) return null;
  const by = (cls: string) => d.rows.filter((r) => r.cls === cls && !r.mate).map((r) => r.move);
  return {
    seed, fen: toFen(p), pieces: size(p), bal: bal(p), depth: d.depth, threat: d.threat, patterns: d.patterns, cannon: d.cannon, legal: d.rows.length,
    ok: d.accepted.map((a) => `${a.move}:${a.method}`), steps: d.steps, loses: by('error'), dubious: by('dubious'), nodes: d.nodes, ms: Date.now() - t,
  };
};

const inCheckFacts = (seed: string, p: Position) => {
  const t = Date.now();
  const c = inCheckOf(p);
  if (!c) return null;
  return {
    seed, fen: toFen(p), pieces: size(p), bal: bal(p), legal: c.rows.length, hold: c.hold.map((h) => `${h.move}:${h.method}`),
    generalOk: c.rows.filter((r) => r.general && r.cls === 'target').map((r) => r.move), steps: c.steps, loses: c.loses, nodes: c.nodes, ms: Date.now() - t,
  };
};

const out = (o: object | null) => {
  if (!o) return;
  found++;
  console.log(JSON.stringify(o));
};

/** The u8 rows: the finished mate after every best defence, and whether the named helpers are needed from the start. */
function legacy() {
  const u8 = JSON.parse(readFileSync('src/content/lessons/08-horse-and-chariot-mates.json', 'utf8'));
  const named: Record<string, Pattern> = { u8l1: 'trough', u8l2: 'chariots', u8l3: 'chariot-horse', u8l4: 'general' };
  for (const l of u8.lessons)
    l.exercises.forEach((e: any, i: number) => {
      const p = positionOf(e);
      console.log(`\n${l.id}#${i} ${e.type} ${toFen(p)} (named ${named[l.id]})`);
      if (has('boards')) console.log(board(p));
      if (e.type === 'learn') return console.log(`  card   ${mateText(p)}`);
      const stored = e.type === 'move' ? [`${e.solution.from}-${e.solution.to}`] : e.solution.map((s: any) => `${s.from}-${s.to}`);
      const first = mv(p, stored[0]);
      const n = e.type === 'move' ? 1 : 2;
      // is a helper needed for the forced win at all? (the same first move without it)
      const spare = p.board.flatMap((x, s) => {
        if (!x || x.color !== p.turn || s === first.from) return [];
        const q = { ...p, board: p.board.map((y, j) => (j === s ? null : y)) };
        if (isGeneralAttacked(q.board, q.turn) && x.type !== 'general') return [];
        const legal = x.type === 'general' || legalMoves(q).some((m) => key(m) === stored[0]);
        return legal && forces(q, first, n) ? [s] : [];
      });
      console.log(`  first  ${stored[0]} ${p.board[first.to] ? 'capture ' : ''}${gives(p, first) ? 'check' : 'no check'}; pieces the forced win does not need: ${cast(p, spare) || 'none'}`);
      if (n === 1) return console.log(`  mate   ${mateText(makeMove(p, first))}`);
      const a = makeMove(p, first);
      const best = bestCombinationReplies(e, a, 1).map(key);
      const replies = legalMoves(a);
      const finals = new Map<string, string[]>();
      for (const r of replies) {
        if (!best.includes(key(r))) continue;
        const b = makeMove(a, r);
        for (const m of matesIn1(b)) {
          const text = `${m.move} ${mateText(makeMove(b, mv(b, m.move)))}`;
          finals.set(text, [...(finals.get(text) ?? []), `${key(r)}${key(r) === stored[1] && m.move === stored[2] ? '*' : ''}`]);
        }
      }
      console.log(`  replies ${replies.length}, best ${best.length} (* = stored line)`);
      for (const [text, rs] of finals) console.log(`  after ${rs.join(' ')}: ${text}`);
    });
}
/** Does `first` still force the end of the game within `n` moves of the attacker? */
const forces = (p: Position, first: { from: number; to: number }, n: number) => {
  const q = makeMove(p, first);
  const replies = legalMoves(q);
  return replies.every((r) => n > 1 && hasForcedWin(makeMove(q, r), n - 1));
};

/** The move lines in backticks of a table row start from the row's position: every move is legal, `+` / `#` stand exactly where it checks / mates. */
function replay(row: string, problem: (text: string) => void): number {
  const ticks = [...row.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
  const from = ticks.find((t) => /^(u8l\d#\d|(i05:)?\d+:[a-z]+\S*)$/.test(t));
  const lines = from ? ticks.filter((t) => /^[a-i]\d-[a-i]\d[+#]?( [a-i]\d-[a-i]\d[+#]?)*$/.test(t)) : [];
  for (const line of lines) {
    let p = positionFrom(from!);
    // a line may start with the move the opponent threatens
    if (!legalMoves(p).some((m) => key(m) === line.slice(0, 5))) p = flip(p);
    for (const step of line.split(' ')) {
      const m = legalMoves(p).find((x) => key(x) === step.slice(0, 5));
      if (m) p = makeMove(p, m);
      const mark = !m ? 'not legal' : !isGeneralAttacked(p.board, p.turn) ? '' : legalMoves(p).length ? '+' : '#';
      if (step.slice(5) === mark) continue;
      problem(`${from}: "${line}": ${step} is ${mark || 'no check'}`);
      break;
    }
  }
  return lines.length;
}

const shard = () => (has('shard') ? args[args.indexOf('--shard') + 1].split('/').map(Number) : [0, 1]);

/**
 * The check pool and the transfer items ask for "the best move". A first move that also mates by force, only later, would be marked wrong
 * there without a reason, so none may exist. Every legal move is searched; the tests repeat it for the options and the tempting moves.
 */
function slower() {
  const [k, n] = shard();
  const jobs = ITEMS.filter((it) => it.kind === 'mate' && (it.objective || it.assist === 'TR')).flatMap((it) => {
    const p = positionFrom(it.from);
    const right = PATTERNS.map((x) => attackOf(p, x)).find(Boolean)!.first;
    return legalMoves(p).filter((m) => key(m) !== right).map((m) => ({ id: it.id, p, m }));
  });
  let bad = 0;
  jobs.forEach(({ id, p, m }, i) => {
    if (i % n !== k) return;
    const r = searchAtLeast(makeMove(p, m), -MATE_SCORE / 2, { depth: 2 * SLOWER, maxNodes: 5_000_000 });
    if (r.complete && r.value) return;
    bad++;
    console.log(`!! ${id} ${key(m)}: ${r.complete ? `mates by force too, within ${SLOWER} more moves` : 'the search hits the node limit'}`);
  });
  console.log(`slower: ${jobs.length} rejected first moves of ${new Set(jobs.map((j) => j.id)).size} items (part ${k + 1} of ${n}), ${bad} problems, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  if (bad) process.exitCode = 1;
}

/** Re-proves the planned items: facts, plan rows, and the content validators on the drafts (only the texts may be missing). */
function plan() {
  const doc = readFileSync('docs/curriculum-upgrade/i06-plan.md', 'utf8');
  const [k, n] = shard();
  const drafts = new Map<string, Draft>();
  const keys = new Set<string>();
  let nodes = 0,
    bad = 0;
  const problem = (text: string) => {
    const key = /key "([^"]+)" is missing from/.exec(text)?.[1];
    if (key) return void keys.add(key);
    bad++;
    console.log(`!! ${text}`);
  };
  const inPlan = (name: string, row: string) => {
    if (has('print')) console.log(row);
    if (!doc.includes(row)) problem(`${name}: this row is not in the plan:\n   ${row}`);
  };
  if (has('spares'))
    Object.values(SPARES).flat().forEach((seed, i) => {
      if (i % n !== k) return;
      try {
        const s = spareText(seed);
        nodes += s.nodes;
        inPlan(seed, s.row);
      } catch (e) {
        problem((e as Error).message);
      }
    });
  else ITEMS.forEach((it, i) => {
    if (i % n !== k) return;
    const t = Date.now();
    try {
      const d = draft(it);
      drafts.set(it.id, d);
      nodes += d.nodes;
      inPlan(it.id, rowText(it, d));
      // a part checks its items one by one; the whole run validates the unit and the pool (their `objective` is the lesson id)
      if (it.kind !== 'card' && n > 1) for (const p of validateItem({ ...d.item, objective: undefined })) problem(`${it.id}: ${p}`);
    } catch (e) {
      problem((e as Error).message);
    }
    if (has('times')) console.error(`${it.id} ${Date.now() - t} ms`);
  });
  const lines = k === 0 ? doc.split('\n').filter((l) => l.startsWith('|')).reduce((sum, row) => sum + replay(row, problem), 0) : 0;
  if (n === 1 && drafts.size === ITEMS.length) {
    const { unit, pool } = build(drafts);
    const units = readdirSync('src/content/lessons').map((f) => JSON.parse(readFileSync(`src/content/lessons/${f}`, 'utf8')) as Unit);
    for (const p of validateUnits([unit])) problem(p);
    for (const p of validatePools({ 'i06-check': pool }, [...units, unit as unknown as Unit])) problem(p);
  }
  if (has('keys')) console.log([...keys].sort().join('\n'));
  console.log(`${has('spares') ? 'spares' : `${drafts.size} items, ${keys.size} text keys to write`}, ${lines} move lines of the plan replayed, ${bad} problems, ${nodes} search nodes, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  if (bad) process.exitCode = 1;
}

if (mode === 'legacy') legacy();
else if (mode === 'plan') plan();
else if (mode === 'slower') slower();
else if (mode === 'show')
  for (const s of args.slice(1)) {
    const p = s.includes('/') ? parseFen(s) : positionFrom(s);
    console.log(`\n${s}\n${toFen(p)}\n${board(p)}`);
    if (isGeneralAttacked(p.board, p.turn)) console.log(JSON.stringify(inCheckFacts(s, p) ?? 'in check, no i06.m2 item'));
    else {
      const items = [...PATTERNS.map((x) => attackFacts(s, p, x)), defenceFacts(s, p)].filter(Boolean);
      console.log(items.length ? items.map((x) => JSON.stringify(x)).join('\n') : 'no item');
    }
  }
else if (mode === 'selfplay')
  for (let n = from; n < from + count; n++)
    for (const s of game(n, opt('min', 18))) {
      if (Math.abs(bal(s.p)) > 2) continue;
      out(defenceFacts(`${n}@${s.seq.split(' ').length}`, s.p));
    }
else if (mode === 'defend' && pattern === 'cannon') {
  const profile = args[args.indexOf('--profile') + 1];
  for (let n = from; n < from + count; n++) {
    const p = sampleI05(`${n}:${profile}:def`);
    if (!p || Math.abs(bal(p)) > 2 || !matesIn1(flip(p)).some((m) => m.cannon)) continue;
    const d = defenceFacts(`i05:${n}:${profile}:def`, p);
    if (d?.cannon) out(d);
  }
} else if (pattern !== 'cannon') {
  const profile = `${PROFILE_OF[pattern]}${has('full') ? 'full' : has('lean') ? 'lean' : ''}`;
  for (let n = from; n < from + count; n++) {
    const p = sample(`${n}:${profile}`);
    if (!p) continue;
    if (mode === 'attack') {
      const a = attackFacts(`${n}:${profile}`, p, pattern);
      if (a) out(a);
    } else if (mode === 'quiet') {
      // every reply is already mated in one: put one attacker back, so that its quiet move is the only way to that position
      if (!matesIn1(p).length || !legalMoves(flip(p)).every((r) => hasForcedWin(makeMove(flip(p), r), 1))) continue;
      const items = p.board.flatMap((x, to) =>
        x?.color !== p.turn ? [] : p.board.flatMap((_, o) => {
          const q = takeBack(p, o, to);
          const move = `${squareName(o)}-${squareName(to)}`;
          const a = q && attackFacts(`${n}:${profile}:back=${move}`, q, pattern);
          return a && a.kind === 'quiet' && a.first === move && a.loose.some((l) => l.byGeneral) ? [a] : [];
        }),
      );
      // one item per position: the one with the most checks that let the General go
      out(items.sort((a, b) => b.loose.length - a.loose.length)[0] ?? null);
    } else if (mode === 'defend') {
      if (Math.abs(bal(p)) > 2) continue;
      const d = defenceFacts(`${n}:${profile}:def`, flip(p), pattern);
      if (d && (!has('depth') || d.depth === opt('depth', 1))) out(d);
    } else if (mode === 'incheck') {
      for (const c of legalMoves(p)) {
        if (!gives(p, c)) continue;
        const q = makeMove(p, c);
        if (Math.abs(bal(q)) > 2) continue;
        const x = inCheckFacts(`${n}:${profile}:after=${key(c)}`, q);
        if (x && x.steps.some((s) => s.patterns.includes(pattern))) out(x);
      }
    }
  }
}
if (mode !== 'plan' && mode !== 'slower') console.error(`found ${found}, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
