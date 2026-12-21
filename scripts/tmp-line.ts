import { legalMoves, makeMove, materialBalance, moveScore, parseFen, searchScore } from '../src/engine';
import { key } from '../src/content/i03-patterns';
const p = parseFen(process.argv[2]);
const first = process.argv[3];
const b0 = materialBalance(p.board, p.turn);
const q = makeMove(p, legalMoves(p).find((m) => key(m) === first)!);
const sc = legalMoves(q).map((r) => ({ r, s: searchScore(makeMove(q, r), 3) }));
const min = Math.min(...sc.map((x) => x.s));
for (const { r } of sc.filter((x) => x.s === min)) {
  const z = makeMove(q, r);
  console.log('reply', key(r), legalMoves(z).map((x) => [key(x), materialBalance(makeMove(z, x).board, p.turn) - b0, moveScore(z, x, 2) - b0]).filter((x) => (x[1] as number) >= 1).map((x) => x.join('/')).join(' '));
}
