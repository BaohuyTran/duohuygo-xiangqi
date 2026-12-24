// Dev-time (S3.6.c): seed search of unit i07, one JSON line per match, and the re-proof of its plan. Run at most 6 processes at once on a shared computer.
//   npx tsx scripts/generate-i07.ts plan [--print] [--keys] [--part K/N]                   re-proves the planned items (i07-items.ts): their rows must stand in
//        docs/curriculum-upgrade/i07-plan.md, the move lines in its notes are replayed on the board, and the drafts must pass the validators;
//        keys = the text keys still to write; part = every Nth item, from K (0…N−1; part 0 also replays the move lines of the whole document)
//   npx tsx scripts/generate-i07.ts defend <family> <profile> [--from N] [--seconds S] [--kind mate1|mate2|capture|fork] [--ways a,b] [--late N] [--slow N] [--clean] [--trade] [--black]
//        the learner stops a threat; ways = every accepted move works in one of these ways; late / slow = at least N wrong moves of i07.m1 / i07.m2;
//        clean = every move that is not mated within two is accepted (a `move` item with goal `defend`, depth 2);
//        trade = some even trade is wrong (i07.m3)
//   npx tsx scripts/generate-i07.ts faster <family> <profile> [--from N] [--seconds S]     threatened with mate, the learner mates first by checks
//   npx tsx scripts/generate-i07.ts show <seed> ...                                        board and facts of single positions
//   npx tsx scripts/generate-i07.ts deep [--part K/N]                                      the accepted moves ten plies deep (DECISIONS D20 no. 10; which ones: plan §7): nothing is lost,
//        but for one Soldier in the places the script lists. About 18 minutes of CPU, so run the parts 0/8 … 7/8 at the same time (about 4 minutes)
// <family>: arena | fork | i06. Seeds are described in src/content/i07-patterns.ts.
import { readdirSync, readFileSync } from 'node:fs';
import type { Unit } from '../src/content/types';
import { validateItem, validateUnits } from '../src/content/validate';
import { validatePools } from '../src/content/validate-pools';
import { hasForcedWin, isGeneralAttacked, legalMoves, makeMove, toFen, type Move, type Position } from '../src/engine';
import { bal, flip, gives, key, mv } from '../src/content/i04-patterns';
import { matesIn1, type Row } from '../src/content/i06-patterns';
import { factsOf, fasterOf, isLate, isSlow, isWrongTrade, sample, wayOf, type Defence } from '../src/content/i07-patterns';
import { searchAtLeast } from '../src/content/proof-search';
import { build, draft, ITEMS, nodesOf, positionFrom, rowText, TREES, type Draft, type Item } from './i07-items';

const args = process.argv.slice(2);
const opt = (name: string, d: number) => (args.includes(`--${name}`) ? Number(args[args.indexOf(`--${name}`) + 1]) : d);
const text = (name: string) => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : undefined);
const [mode, family, profile] = args;
/** `--part K/N`: every Nth item from K on (0…N−1); without it, every item. A typing error must not look like a clean run. */
function part(): [number, number] {
  const [, k, n] = /^(\d+)\/([1-9]\d*)$/.exec(text('part') ?? '0/1') ?? [];
  if (n === undefined || Number(k) >= Number(n)) throw new Error('--part K/N needs two whole numbers with K < N, for example 0/8');
  return [Number(k), Number(n)];
}

const LETTER = { general: 'k', advisor: 'a', elephant: 'e', horse: 'h', chariot: 'r', cannon: 'c', soldier: 'p' } as const;
const size = (p: Position) => p.board.filter(Boolean).length;
const board = (p: Position) =>
  [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
    .map((r) => `${r} ${[...'abcdefghi'].map((_, f) => { const x = p.board[r * 9 + f]; return !x ? '.' : x.color === 'red' ? LETTER[x.type].toUpperCase() : LETTER[x.type]; }).join(' ')}`)
    .join('\n') + '\n  a b c d e f g h i';

const ways = (p: Position, d: Defence) => d.accepted.map((k) => ({ move: k, way: wayOf(p, mv(p, k), d.threat) }));
/** The facts of a defence position on one line. */
function facts(seed: string, p: Position, d: Defence) {
  const list = (rows: readonly Row[]) => rows.map((r) => `${r.move}${gives(p, mv(p, r.move)) ? '+' : ''}${r.mate ? `#${r.mate}` : ''}`).join(' ');
  return {
    seed, n: size(p), bal: bal(p), side: p.turn, threat: `${d.threat.kind} ${d.threat.moves.join(' ')}${d.threat.targets.length ? ` (${d.threat.targets.join(' ')})` : ''}`, legal: d.facts.length,
    ok: ways(p, d).map((w) => `${w.move}:${w.way}`).join(' '), late: list(d.facts.filter(isLate)), slow: list(d.facts.filter(isSlow)), trade: list(d.facts.filter((r) => isWrongTrade(p, r))), dub: list(d.facts.filter((r) => r.cls === 'dubious')), nodes: d.nodes, fen: toFen(p),
  };
}

function search() {
  const t0 = Date.now(),
    limit = opt('seconds', 55) * 1000;
  const wanted = text('ways')?.split(','),
    kind = text('kind');
  let n = opt('from', 1),
    found = 0;
  const seedOf = (k: number) => (family === 'i06' ? `i06:${k}:${profile}:def` : `${family}:${k}:${profile}`) + (args.includes('--black') ? ':black' : '');
  for (; Date.now() - t0 < limit; n++) {
    const seed = seedOf(n);
    const p = sample(seed);
    if (!p || isGeneralAttacked(p.board, p.turn)) continue;
    if (mode === 'faster') {
      const f = fasterOf(p);
      if (f) {
        found++;
        console.log(JSON.stringify({ seed, n: size(p), bal: bal(p), side: p.turn, ...f, fen: toFen(p) }));
      }
      continue;
    }
    const ones = matesIn1(flip(p)).length;
    if (ones > 1 || (kind === 'mate1' && !ones) || (ones && kind && kind !== 'mate1')) continue;
    if (ones) {
      const free = legalMoves(p).filter((m) => !hasForcedWin(makeMove(p, m), 1));
      if (!free.length || free.length * 2 > legalMoves(p).length + 6) continue;
    }
    const d = factsOf(p);
    if (!d || (kind && d.threat.kind !== kind)) continue;
    if (wanted && !ways(p, d).every((w) => wanted.includes(String(w.way)))) continue;
    if (args.includes('--clean') && d.facts.some((r) => !r.mate && r.cls !== 'target')) continue;
    if (args.includes('--trade') && !d.facts.some((r) => isWrongTrade(p, r))) continue;
    if (d.facts.filter(isLate).length < opt('late', 0) || d.facts.filter(isSlow).length < opt('slow', 0)) continue;
    found++;
    console.log(JSON.stringify(facts(seed, p, d)));
  }
  console.error(`${mode} ${family} ${profile}: seeds ${opt('from', 1)}-${n - 1}, ${found} found`);
}

function show() {
  for (const seed of args.slice(1)) {
    const p = sample(seed);
    if (!p) { console.log(`${seed}: no position`); continue; }
    console.log(`\n${seed}\n${board(p)}`);
    const f = fasterOf(p);
    if (f) console.log(JSON.stringify(f));
    const d = f ? null : factsOf(p);
    if (d) for (const [k, v] of Object.entries(facts(seed, p, d))) console.log(`  ${k}: ${v}`);
  }
}

/**
 * The move lines in backticks of a table row start from the position of its item (or old row): every move is legal, and `+` / `#` stand exactly
 * where it checks / mates. A line may start with the move the opponent threatens. Returns the number of lines.
 */
function replay(row: string, problem: (text: string) => void): number {
  const id = /^\| `?([\w#-]+)`? \|/.exec(row)?.[1] ?? '';
  const it = ITEMS.find((x) => x.id === id);
  if (!it && !/^u\d+l\d+#\d+$/.test(id)) return 0;
  const start = it ? positionFrom(it.from, it.edit) : positionFrom(id);
  const lines = [...row.matchAll(/`([a-i]\d-[a-i]\d[+#]?(?: [a-i]\d-[a-i]\d[+#]?)*)`/g)].map((m) => m[1]);
  for (const line of lines) {
    let p = legalMoves(start).some((m) => key(m) === line.slice(0, 5)) ? start : flip(start);
    for (const step of line.split(' ')) {
      const m = legalMoves(p).find((x) => key(x) === step.slice(0, 5));
      if (m) p = makeMove(p, m);
      const mark = !m ? 'not legal' : !isGeneralAttacked(p.board, p.turn) ? '' : legalMoves(p).length ? '+' : '#';
      if (step.slice(5) === mark) continue;
      problem(`${id}: "${line}": ${step} is ${mark || 'no check'}`);
      break;
    }
  }
  return lines.length;
}

/** Re-proves the planned items: facts, plan rows, the move lines of the plan, and the content validators on the drafts (only the texts may be missing). */
function plan() {
  const t0 = Date.now();
  const doc = readFileSync('docs/curriculum-upgrade/i07-plan.md', 'utf8');
  const [k, n] = part();
  const drafts = new Map<string, Draft>(),
    keys = new Set<string>();
  let bad = 0;
  const problem = (what: string) => {
    const missing = /key "([^"]+)" is missing from/.exec(what)?.[1];
    if (missing) return void keys.add(missing);
    bad++;
    console.log(`!! ${what}`);
  };
  ITEMS.forEach((it, i) => {
    if (i % n !== k) return;
    try {
      const d = draft(it),
        row = rowText(it, d);
      drafts.set(it.id, d);
      if (args.includes('--print')) console.log(row);
      if (!doc.includes(row)) problem(`${it.id}: this row is not in the plan:\n   ${row}`);
      // a part checks its items one by one; the whole run validates the unit and the pool (a pool item's `objective` is a lesson id)
      if (n > 1 && it.kind !== 'card' && it.kind !== 'play') for (const p of validateItem({ ...d.item, objective: undefined })) problem(`${it.id}: ${p}`);
    } catch (e) {
      problem((e as Error).message);
    }
  });
  if (n === 1 && drafts.size === ITEMS.length) {
    const { unit, pool } = build(drafts);
    const units = readdirSync('src/content/lessons').map((f) => JSON.parse(readFileSync(`src/content/lessons/${f}`, 'utf8')) as Unit).filter((u) => u.id !== 'i07');
    for (const p of validateUnits([unit])) problem(p);
    for (const p of validatePools({ 'i07-check': pool }, [...units, unit as unknown as Unit])) problem(p);
  }
  const lines = k === 0 ? doc.split(/\r?\n/).reduce((sum, row) => sum + replay(row, problem), 0) : 0;
  if (args.includes('--keys')) console.log([...keys].sort().join('\n'));
  console.log(`${drafts.size} items, ${lines} move lines replayed, ${keys.size} text keys to write, ${bad} problems, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  if (bad) process.exitCode = 1;
}

/** Accepted moves that lose one Soldier within ten plies. No text says more about them than "no immediate loss". */
const ONE_SOLDIER: Readonly<Record<string, readonly string[]>> = { 'i07l1-08': ['g5-e4'], 'i07l1-09': ['e9-d9'], 'i07l2-01': ['g9-g8'] };
/** The accepted moves of an item with their positions. A faster attack has none, and the two cards from the old lessons show positions that are lost in the long run. */
function acceptedOf(it: Item): { p: Position; move: string }[] {
  if (it.kind === 'race' || (it.kind === 'card' && it.from.includes('#'))) return [];
  const p = positionFrom(it.from, it.edit);
  if (it.kind === 'line' || it.kind === 'play') return nodesOf(TREES[it.id], p).flatMap((n) => Object.keys(n.branches).map((move) => ({ p: n.p, move })));
  const stops = (m: Move) => !hasForcedWin(makeMove(p, m), 1) && !hasForcedWin(makeMove(p, m), 2);
  return (it.kind === 'defend' ? legalMoves(p).filter(stops).map(key) : factsOf(p, 400_000)!.accepted).map((move) => ({ p, move }));
}
/** Can the opponent win more than `lost` points within ten plies, the learner's `move` included? Points count from before that move. */
function loses(p: Position, move: string, lost: number): boolean {
  const r = searchAtLeast(makeMove(p, mv(p, move)), lost + 0.25 - bal(p), { depth: 9, maxNodes: 60_000_000 });
  if (!r.complete) throw new Error(`${move}: the search stopped at its node limit`);
  return r.value;
}
/** The verdicts of the unit look six to eight plies ahead; here nothing may be lost after any accepted move within ten, but for the Soldiers listed above. */
function deep() {
  const t0 = Date.now(),
    [k, n] = part();
  let bad = 0,
    moves = 0;
  const problem = (what: string) => {
    bad++;
    console.log(`!! ${what}`);
  };
  ITEMS.forEach((it, i) => {
    if (i % n !== k) return;
    const accepted = acceptedOf(it),
      listed = ONE_SOLDIER[it.id] ?? [];
    for (const move of listed) if (!accepted.some((x) => x.move === move)) problem(`${it.id} ${move}: listed, but not an accepted move`);
    for (const { p, move } of accepted) {
      moves++;
      const some = loses(p, move, 0);
      if (some && !listed.includes(move)) problem(`${it.id} ${move}: the opponent wins material within ten plies`);
      if (!some && listed.includes(move)) problem(`${it.id} ${move}: listed, but nothing is lost`);
      if (some && loses(p, move, 1)) problem(`${it.id} ${move}: the opponent wins more than one point within ten plies`);
    }
  });
  console.log(`deep: ${moves} accepted moves (part ${k}/${n}), ${bad} problems, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  if (bad) process.exitCode = 1;
}

if (mode === 'show') show();
else if (mode === 'plan') plan();
else if (mode === 'deep') deep();
else search();
