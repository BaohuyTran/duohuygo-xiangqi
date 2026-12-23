// Dev-time seed search of unit i07 (S3.6.c). One JSON line per match; run at most 6 processes at once on the shared computer.
//   npx tsx scripts/generate-i07.ts defend <family> <profile> [--from N] [--seconds S] [--kind mate1|mate2|capture|fork] [--ways a,b] [--late N] [--slow N] [--clean] [--trade] [--black]
//        the learner stops a threat; ways = every accepted move works in one of these ways; late / slow = at least N wrong moves of i07.m1 / i07.m2;
//        clean = every move that is not mated within two is accepted (a `move` item with goal `defend`, depth 2);
//        trade = some even trade is wrong (i07.m3)
//   npx tsx scripts/generate-i07.ts faster <family> <profile> [--from N] [--seconds S]     threatened with mate, the learner mates first by checks
//   npx tsx scripts/generate-i07.ts show <seed> ...                                        board and facts of single positions
// <family>: arena | fork | i06. Seeds are described in src/content/i07-patterns.ts.
import { hasForcedWin, isGeneralAttacked, legalMoves, makeMove, toFen, type Position } from '../src/engine';
import { bal, flip, gives, mv } from '../src/content/i04-patterns';
import { matesIn1, type Row } from '../src/content/i06-patterns';
import { factsOf, fasterOf, isLate, isSlow, isWrongTrade, sample, wayOf, type Defence } from '../src/content/i07-patterns';

const args = process.argv.slice(2);
const opt = (name: string, d: number) => (args.includes(`--${name}`) ? Number(args[args.indexOf(`--${name}`) + 1]) : d);
const text = (name: string) => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : undefined);
const [mode, family, profile] = args;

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

if (mode === 'show') show();
else search();
