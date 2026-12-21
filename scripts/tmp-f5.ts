import { readFileSync } from 'node:fs';
import { legalMoves, makeMove, materialBalance, parseFen, toFen } from '../src/engine';
import { searchMove } from '../src/analysis/search';
import { checkers, discoveries, gain, key, netWinFailure, sample } from '../src/content/i03-patterns';
const dir = process.argv[2];
const files = process.argv.slice(3);
const g = (p: any, m: any, d: number) => searchMove(p, m, { depth: d, maxNodes: 4e8 }).score - materialBalance(p.board, p.turn);
for (const f of files)
  for (const line of readFileSync(dir + '/' + f, 'utf8').split('\n')) {
    if (!line.startsWith('{')) continue;
    const r = JSON.parse(line);
    const p = sample(r.source)!;
    const first = legalMoves(p).find((m) => key(m) === r.first)!;
    const wrongs = legalMoves(p).filter(
      (m) => p.board[m.from]?.type === 'horse' && m.from === first.from && key(m) !== r.first && discoveries(p, key(m)).some((d) => d.kind === 'chariot') && !discoveries(p, key(m)).some((d) => d.kind === 'cannon-in'),
    );
    const info = wrongs.map((m) => [key(m), gain(p, m), g(p, m, 6), g(p, m, 8), checkers(makeMove(p, m)).map((s) => s === m.to).join()].join('/'));
    console.log(r.source, r.first, 'six', r.six, 'eight', r.eight, 'pieces', p.board.filter(Boolean).length, 'wrongs', info.join(' '));
  }
