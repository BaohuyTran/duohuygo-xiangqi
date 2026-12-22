// Dev-time seed search of unit i05 (S3.6.a). One JSON line per match.
//   npx tsx scripts/generate-i05.ts mate <profile> <1|2> <pattern> [--from N] [--count M]   Red mates in 1 / 2 with the pattern
//   npx tsx scripts/generate-i05.ts defend <profile> [--from N] [--count M]                  the defender to move, a pattern mate threatened
//   npx tsx scripts/generate-i05.ts incheck <profile> [--from N] [--count M]                 the same after a Cannon check (needs an answer)
//   npx tsx scripts/generate-i05.ts selfplay [--from N] [--count M]                          defences in seeded self-play games (i03 `game`)
import { forcedWinMoves, hasForcedWin, isGeneralAttacked, legalMoves, makeMove, toFen, type Position } from '../src/engine';
import { flip, gain, gives, key } from '../src/content/i04-patterns';
import { game } from '../src/content/i03-patterns';
import { blockBecomesScreen, cannonChecks, matesIn1, openLineNoCheck, sample } from '../src/content/i05-patterns';
import { rowsOf } from './i05-table';

const args = process.argv.slice(2);
const opt = (name: string, d: number) => (args.includes(`--${name}`) ? Number(args[args.indexOf(`--${name}`) + 1]) : d);
const [mode, profile, movesArg, pattern] = args;
const from = opt('from', 1),
  count = opt('count', 5000);
let found = 0;
const t0 = Date.now();
const out = (o: object) => {
  found++;
  console.log(JSON.stringify(o));
};

function defence(seed: string, p: Position) {
  if (isGeneralAttacked(p.board, p.turn)) return;
  const threats = matesIn1(flip(p));
  if (!threats.length || threats.length > 2 || threats.some((t) => !t.pattern)) return;
  const ms = legalMoves(p);
  if (ms.length < 12) return;
  const free = ms.filter((m) => !hasForcedWin(makeMove(p, m), 1));
  if (!free.length || free.length * 2 > ms.length) return;
  if (hasForcedWin(p, 1) || hasForcedWin(p, 2) || ms.some((m) => gain(p, m, 2) >= 2)) return;
  const rows = rowsOf(p);
  const ok = rows.filter((r) => r.cls === 'target');
  if (rows.some((r) => r.unclear)) return;
  if (!ok.length || ok.length * 3 > rows.length || rows.some((r) => r.cls === 'dubious' && r.g6 >= 0)) return;
  out({ seed, fen: toFen(p), pieces: p.board.filter(Boolean).length, legal: ms.length, threats, ok: ok.map((r) => `${r.move}:${r.method}`), dubious: rows.filter((r) => r.cls === 'dubious').map((r) => r.move), stopsMate: free.map(key), screens: rows.filter((r) => r.screen).map((r) => r.move) });
}

if (mode === 'selfplay') {
  for (let n = from; n < from + count; n++) for (const s of game(n, 18)) defence(`${n}@${s.seq.split(' ').length}`, s.p);
} else
  for (let n = from; n < from + count; n++) {
    const seed = `${n}:${profile}${mode === 'defend' ? ':def' : ''}`;
    const p = sample(seed);
    if (!p) continue;
    if (mode === 'incheck') {
      // i05.m2: a Cannon checks (no mate); a legal block supplies the screen of a mate in one, another answer holds
      for (const c of legalMoves(p)) {
        const q = makeMove(p, c);
        if (!isGeneralAttacked(q.board, q.turn) || !cannonChecks(q, p.turn).length) continue;
        const replies = legalMoves(q);
        if (replies.length < 3) continue;
        const bad = replies.filter((m) => !q.board[m.to] && blockBecomesScreen(q, m));
        if (!bad.length || hasForcedWin(q, 1)) continue;
        const rows = rowsOf(q);
        const ok = rows.filter((r) => r.cls === 'target');
        if (!ok.length || ok.length * 2 > rows.length) continue;
        out({ seed: `${n}:${profile}:after=${key(c)}`, fen: toFen(q), pieces: q.board.filter(Boolean).length, legal: replies.length, m2: bad.map((m) => `${key(m)}>${blockBecomesScreen(q, m)}`), ok: ok.map((r) => `${r.move}:${r.method}`), rows: rows.map((r) => `${r.move}:${r.cls}:${r.mate}`).join(' ') });
      }
      continue;
    }
    if (mode === 'defend') {
      defence(seed, p);
      continue;
    }
    const moves = Number(movesArg);
    const m1 = matesIn1(p);
    if (moves === 1) {
      if (m1.length !== 1 || m1[0].pattern !== pattern) continue;
      const checks = legalMoves(p).filter((m) => gives(p, m) && key(m) !== m1[0].move);
      if (!checks.length || legalMoves(p).some((m) => { const q = makeMove(p, m); return !legalMoves(q).length && !isGeneralAttacked(q.board, q.turn); })) continue;
      out({ seed, fen: toFen(p), pieces: p.board.filter(Boolean).length, mate: m1[0].move, checks: checks.map(key), open: legalMoves(p).filter((m) => openLineNoCheck(p, m)).map(key) });
    } else {
      if (m1.length) continue;
      const wins = forcedWinMoves(p, 2);
      if (wins.length !== 1) continue;
      const a = makeMove(p, wins[0]);
      const scored = legalMoves(a).map((r) => ({ r, w: matesIn1(makeMove(a, r)) }));
      const fewest = Math.min(...scored.map((x) => x.w.length));
      const best = scored.filter((x) => x.w.length === fewest);
      // every best defence is answered by the pattern
      if (!best.length || !best.every((x) => x.w.some((w) => w.pattern === pattern))) continue;
      const line = best[0];
      out({ seed, fen: toFen(p), pieces: p.board.filter(Boolean).length, first: key(wins[0]), check: gives(p, wins[0]), capture: !!p.board[wins[0].to], reply: key(line.r), second: line.w.find((w) => w.pattern === pattern)!.move, all: scored.map((x) => x.w.map((w) => w.pattern)).flat().join(), checks: legalMoves(p).filter((m) => gives(p, m) && key(m) !== key(wins[0])).map(key) });
    }
  }
console.error(`found ${found}, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
