// Dev-time search. Example: npx tsx scripts/generate-i03.ts screen:def --from 270519 --count 1
// rook, in, out, piece, screen: win material (append :def for the defending side).
// contrast: a Cannon screen alongside an unprofitable Chariot discovery.
// mate, double: mate in two. answer, answer:decision, block: double-check replies.
// game: random game. transfer: seeded branch from a game (2600007 is the game of the TR item i03l3-08).
// bat:<ch|ci|co>[+][:swap]: battery defences (complete accepted set, `--full` adds the guard count).
// defences [ids…]: report of the stored battery defences (legal / guard-passing counts, accepted moves with method and gains at 4, 6, 8 plies).
// Append :swap to pattern profiles to reverse colours. One JSON line per match.

import { syncSafety } from '../src/lessons/decision-table';
import { legalMoves, toFen, searchScore, isGeneralAttacked, type Position } from '../src/engine';
import { discoveries, flip, game, gain, key, netWinFailure } from '../src/content/i03-patterns';
import { forcedWinMoves, hasForcedWin, makeMove, materialBalance, pseudoLegalTargets, findGeneral, type Move } from '../src/engine';
import { sample, checkers, transfer } from '../src/content/i03-patterns';
import { legalTargetsOf } from '../src/analysis/features';
import { searchMove } from '../src/analysis/search';
import { defset, guardOf, upperBound } from './i03-defset';
import { readFileSync } from 'node:fs';
import { parseFen } from '../src/engine';
import { formatMove } from '../src/notation/format';
import { battery, methodOf } from '../src/content/i03-patterns';

function threat(p: Position) {
  if (isGeneralAttacked(p.board, p.turn)) return;
  const a = flip(p);
  const possible = legalMoves(a).filter((m) => discoveries(a, key(m)).length);
  if (!possible.length || legalMoves(p).some((m) => gain(p, m, 2) >= 2)) return;
  const first = possible.find((m) => gain(a, m) >= 2);
  if (!first) return;
  const d = discoveries(a, key(first))[0];
  const wins = [];
  for (const m of legalMoves(a)) {
    if (gain(a, m) < 2) continue;
    if (!discoveries(a, key(m)).some((x) => x.front === d.front && x.rear === d.rear)) return;
    wins.push(key(m));
  }
  if (legalMoves(p).some((m) => gain(p, m) >= 2)) return;
  const defence = parry(p, wins);
  if (!defence) return;
  const m = defence.move,
    z = makeMove(p, m);
  const method = checkers(z).length
    ? 'counter-check'
    : m.from === d.target && d.rear % 9 === d.target % 9 && m.to % 9 !== d.rear % 9
      ? 'move target'
      : legalTargetsOf(z.board, m.to).includes(d.rear)
        ? 'attack rear'
        : null;
  if (method) return { d, wins, method, accepted: key(m), tempt: defence.tempt };
}

function attack(p: Position, profile: string) {
  const moves = legalMoves(p);
  const mate = ['mate', 'double'].includes(profile);
  const contrast = profile === 'contrast';
  if (hasForcedWin(p, 1)) return;
  if (mate) {
    const candidates = moves.filter((m) => {
      const q = makeMove(p, m);
      const c = checkers(q);
      return (
        c.length === (profile === 'mate' ? 1 : 2) &&
        c.includes(m.to) === (profile === 'double') &&
        p.board[m.from]?.type === 'horse' &&
        discoveries(p, key(m)).some((x) => x.target === findGeneral(q.board, q.turn)) &&
        legalMoves(q).every((r) => hasForcedWin(makeMove(q, r), 1))
      );
    });
    if (candidates.length === 1 && forcedWinMoves(p, 2).length === 1) {
      const q = makeMove(p, candidates[0]);
      if (
        legalMoves(q).some((r) => {
          const z = makeMove(q, r);
          return !forcedWinMoves(z, 1).some((w) => checkers(makeMove(z, w)).length);
        })
      )
        return;
      const tempt = temptation(p);
      if (tempt) return { first: key(candidates[0]), tempt };
    }
    return;
  }
  const ds = moves.filter(
    (m) =>
      !p.board[m.to] &&
      discoveries(p, key(m)).some(
        (d) =>
          (contrast ? d.kind === 'cannon-in' : true) &&
          legalTargetsOf(makeMove(p, m).board, m.to).some((t) => p.board[t]?.color !== p.turn && p.board[t] && t !== d.target),
      ) &&
      checkers(makeMove(p, m)).length < 2,
  );
  if (!ds.length || moves.some((m) => p.board[m.to] && gain(p, m, 2) >= 2)) return;
  const first = ds.find((m) => gain(p, m, 2) < 2 && gain(p, m) >= 2);
  if (!first || hasForcedWin(p, 2)) return;
  const d = discoveries(p, key(first)).find((x) => !contrast || x.kind === 'cannon-in')!;
  const board = p.board.slice();
  board[d.rear] = null;
  if (!contrast && (!legalMoves({ ...p, board }).some((x) => key(x) === key(first)) || gain({ ...p, board }, first) >= 2)) return;
  if (!contrast) {
    const q = makeMove(p, first);
    const scores = legalMoves(q).map((r) => ({ z: makeMove(q, r), score: gain(q, r, 3) }));
    const best = Math.max(...scores.map((x) => x.score));
    if (scores.some(({ z, score }) => score === best && !legalMoves(z).some((m) => z.board[m.to] && gain(z, m, 2) >= 2))) return;
  }
  if (moves.some((m) => m !== first && gain(p, m) >= 2)) return;
  if (netWinFailure(p, key(first))) return;
  const wrong = contrast ? moves.find((m) => discoveries(p, key(m)).some((x) => x.kind === 'chariot') && gain(p, m) <= 0) : undefined;
  if (contrast && (!wrong || !discoveries(p, key(first)).some((x) => x.kind === 'chariot') || checkers(makeMove(p, first)).length !== 1))
    return;
  function score(m: Move, depth: number) {
    const r = searchMove(p, m, { depth, maxNodes: 4e8 });
    return r.complete ? r.score - materialBalance(p.board, p.turn) : NaN;
  }
  const six = score(first, 6);
  if (!(six >= 2 && six < 1000) || (wrong && !(score(wrong, 6) <= 0))) return;
  if (contrast && moves.some((m) => !upperBound(p, m, six + 0.5))) return;
  const tempt = temptation(p, undefined, wrong);
  if (!tempt) return;
  const eight = score(first, 8);
  if (eight >= 2 && eight < 1000) return { first: key(first), d, six, eight, tempt, wrong: wrong && key(wrong) };
}
function answers(p: Position, profile: string) {
  const c = checkers(p),
    king = findGeneral(p.board, p.turn);
  if (c.length !== 2) return;
  const moves = legalMoves(p);
  const blocks = moves.filter((m) => m.from !== king);
  const tries = p.board.flatMap((piece, from) =>
    piece?.color === p.turn && from !== king
      ? pseudoLegalTargets(p.board, from)
          .map((to) => ({ from, to }))
          .filter((m) => {
            const a = checkers(flip(makeMove(p, m)));
            return a.length === 1 && c.includes(a[0]);
          })
      : [],
  );
  const take = tries.find((m) => c.includes(m.to)),
    block = tries.find((m) => !p.board[m.to]);
  if (profile === 'block') return blocks.length ? { blocks: blocks.map(key) } : undefined;
  if (blocks.length || moves.length < 2 || !c.some((s) => p.board[s]?.type === 'horse')) return;
  if (profile.includes('decision')) {
    if (moves.length < 3) return;
    const result = parry(p);
    if (result) return { accepted: key(result.move), tempt: result.tempt };
    return;
  }
  if (moves.length < pseudoLegalTargets(p.board, king).length)
    return {
      n: moves.length,
      points: pseudoLegalTargets(p.board, king).length,
      blocks: blocks.map(key),
      take: take && key(take),
      block: block && key(block),
    };
}

function temptation(p: Position, wins?: string[], skip?: Move) {
  for (const m of legalMoves(p)) {
    if (m === skip || (skip && key(m) === key(skip)) || gain(p, m) > (wins ? -1 : 0)) continue;
    const q = makeMove(p, m);
    const replies = legalMoves(q).map((r) => ({ r, score: searchScore(makeMove(q, r), 3) }));
    const min = Math.min(...replies.map((x) => x.score));
    const best = replies.find((x) => x.score === min && (!wins || (wins.includes(key(x.r)) && discoveries(q, key(x.r)).length)));
    if (best && upperBound(p, m, wins ? -1 : 0)) return { move: key(m), reply: key(best.r) };
  }
}

// Search only the unique-parry subset. For batteries, near-even trades stay outside the accepted set.
function parry(p: Position, wins?: string[]) {
  const moves = legalMoves(p);
  const safe = moves.filter((m) => gain(p, m) >= 0);
  if (!safe.length) return;
  const candidates = safe.filter((m) => !upperBound(p, m, -0.5) && !legalMoves(makeMove(p, m)).some((r) => gain(makeMove(p, m), r) >= 1));
  if (candidates.length !== 1) return;
  const m = candidates[0];
  const guard = (x: Move) => syncSafety()(p, x, { itemId: 'i03', override: { h: 3 } });
  if (!guard(m).safe) return;
  for (const x of moves)
    if (x !== m && guard(x).safe && !upperBound(p, x, -1)) {
      if (!wins || !upperBound(p, x, 0) || (gain(p, x) >= 0 && !upperBound(p, x, -0.5))) return;
    }
  for (const depth of [6, 8]) {
    const r = searchMove(p, m, { depth, maxNodes: 4e8 });
    if (!r.complete || r.score < materialBalance(p.board, p.turn)) return;
  }
  const tempt = temptation(p, wins);
  if (tempt) return { move: m, tempt };
}
// Report of the 13 stored battery defences (or the ids given).
function defencesReport(ids: string[]) {
  const lesson = JSON.parse(readFileSync('src/content/lessons/i03-discovered-attacks.json', 'utf8'));
  const check = JSON.parse(readFileSync('src/content/assessment/i03-check.json', 'utf8'));
  const items = [...lesson.lessons[2].exercises.filter((e: any) => e.type !== 'learn'), ...check.items.filter((e: any) => e.critical)];
  for (const e of items.filter((x: any) => !ids.length || ids.includes(x.id))) {
    const p = parseFen(e.fen);
    const b = battery(p)!;
    const bal = materialBalance(p.board, p.turn);
    const moves = legalMoves(p);
    const accepted: string[] =
      e.type === 'choice' ? [e.options.find((o: any) => o.correct).move] : e.table.filter((r: any) => ['target', 'sound'].includes(r.class)).map((r: any) => r.move);
    const g = (m: Move, d: number) => searchMove(p, m, { depth: d, maxNodes: 4e8 }).score - bal;
    const rows = accepted.map((k) => {
      const m = moves.find((x) => key(x) === k)!;
      return k + ' ' + formatMove(m, p, 'traditional', 'en') + ' ' + methodOf(p, m, b) + ' g4=' + gain(p, m) + ' g6=' + g(m, 6) + ' g8=' + g(m, 8);
    });
    const t = (s: number) => p.board[s]?.type;
    console.log(JSON.stringify({ id: e.id, side: e.side, seed: e.source.seed, kind: b.kind, rear: t(b.rear), front: t(b.front), target: t(b.target), legal: moves.length, guard: moves.filter((m) => guardOf(p, m)).length, accepted: rows }));
  }
}
if (process.argv[2] === 'defences') {
  defencesReport(process.argv.slice(3));
  process.exit(0);
}
const arg = (s: string) => Number(process.argv[process.argv.indexOf(s) + 1]);
const start = arg('--from') || 0;
const end = start + (arg('--count') || 100);
const until = Date.now() + (arg('--secs') || 55) * 1000;
let last = start;
process.on('exit', () => console.error('scanned to', last));
for (let seed = start; seed < end && Date.now() < until; seed++) {
  last = seed;
  const profile = process.argv[2];
  if (profile === 'transfer') {
    const branch = transfer(seed);
    if (!branch || branch.p.board.filter(Boolean).length < 24) continue;
    const t = threat(branch.p);
    if (t) console.log(JSON.stringify({ seed, seq: branch.moves.join(' '), fen: toFen(branch.p), ...t }));
  } else if (profile === 'gamedef') {
    // Transfer item: positions of a seeded random game (20 or more pieces), complete defence sets.
    for (const { p, seq } of game(seed, 20)) {
      if (Date.now() > until) break;
      const d = defset(p, true, true);
      if (d) console.log(JSON.stringify({ seed, seq, fen: toFen(p), ...d }));
    }
  } else if (profile !== 'game') {
    const [name, mode] = profile.split(':');
    const source = seed + ':' + profile.replace(/^mate/, 'rook').replace(':decision', '');
    const p = sample(source);
    if (!p) continue;
    if (name === 'bat') {
      const d = defset(p, process.argv.includes('--full'));
      if (d) console.log(JSON.stringify({ source, fen: toFen(p), ...d }));
      continue;
    }
    const data = mode === 'def' ? threat(p) : ['answer', 'block'].includes(name) ? answers(p, profile) : attack(p, name);
    if (data) console.log(JSON.stringify({ source, fen: toFen(p), ...data }));
  } else
    for (const { p, seq } of game(seed)) {
      if (Date.now() > until) break;
      const t = threat(p);
      if (t) console.log(JSON.stringify({ seed, seq, fen: toFen(p), ...t }));
    }
}
