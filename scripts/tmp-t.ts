import { legalMoves, makeMove, materialBalance, parseFen, searchScore, squareName } from '../src/engine';
import { searchMove } from '../src/analysis/search';
import { formatMove } from '../src/notation/format';
import { key, gain } from '../src/content/i03-patterns';
const [fen, ...moves] = process.argv.slice(2);
let p = parseFen(fen);
const p0 = p;
for (const k of moves) {
  const m = legalMoves(p).find((x) => key(x) === k)!;
  console.log(k, formatMove(m, p, 'traditional', 'en'), '|', formatMove(m, p, 'traditional', 'vi'), p.board[m.from]?.type, 'x', p.board[m.to]?.type ?? '-');
  p = makeMove(p, m);
}
const m1 = legalMoves(p0).find((x) => key(x) === moves[0])!;
console.log('g4', gain(p0, m1), 'g6', searchMove(p0, m1, { depth: 6, maxNodes: 4e8 }).score - materialBalance(p0.board, p0.turn));
void searchScore; void squareName;
