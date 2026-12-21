import { readFileSync } from 'node:fs';
import { legalMoves, makeMove, searchScore } from '../src/engine';
import { discoveries, key, sample, flip } from '../src/content/i03-patterns';
const dir = process.argv[2];
for (const f of process.argv.slice(3))
  for (const line of readFileSync(dir + '/' + f, 'utf8').split('\n')) {
    if (!line.startsWith('{')) continue;
    const r = JSON.parse(line);
    const p = sample(r.source)!;
    const m = legalMoves(p).find((x) => key(x) === r.first)!;
    const t = (s: number) => p.board[s]?.type;
    const q = makeMove(p, m);
    const scored = legalMoves(q).map((x) => ({ x, s: searchScore(makeMove(q, x), 3) }));
    const min = Math.min(...scored.map((x) => x.s));
    const best = scored.filter((x) => x.s === min).map((x) => key(x.x));
    const d = discoveries(p, r.first)[0];
    console.log(r.source, r.first, `${t(d.rear)}-${t(d.front)}→${t(d.target)}`, 'six', r.six, 'eight', r.eight, 'best', best.join(','), 'pcs', p.board.filter(Boolean).length);
  }
void flip;
