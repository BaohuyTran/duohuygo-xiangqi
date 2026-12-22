// Dev-time seed search of unit i04 (S3.5.d). One JSON line per match.
//   npx tsx scripts/generate-i04.ts tactic <profile> <win-material|checkmate> [--motif remove|overload|deflect|decoy] [--from N] [--count M]
//     profiles: rd / ov / df (constructed defended targets), mat / mate / full (sparse random)
//   npx tsx scripts/generate-i04.ts unsound <profile> [--from N] [--count M]     "the sacrifice fails" decisions (complete table)
//   npx tsx scripts/generate-i04.ts selfplay [--from N] [--count M]             the same in self-play positions (Black to move)
//   npx tsx scripts/generate-i04.ts table <fen>                                 the table of one position
import { legalMoves, parseFen, toFen, type Position } from '../src/engine';
import { classify, sample, unsound, type Profile } from '../src/content/i04-patterns';
import { game } from '../src/content/i03-patterns';
import { tableOf } from './i04-table';

const args = process.argv.slice(2);
const opt = (name: string, d: number) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? Number(args[i + 1]) : d;
};
const optS = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const mode = args[0];
const profile = args[1] as Profile;
const from = opt('from', 1);
const count = opt('count', 2000);
const motif = optS('motif');
const t0 = Date.now();
let tried = 0;
let found = 0;

function report(seed: string, p: Position) {
  const u = unsound(p);
  if (!u) return;
  const t = tableOf(p, u.sacrifice);
  if (!t) return;
  found++;
  console.log(JSON.stringify({ seed, fen: toFen(p), pieces: p.board.filter(Boolean).length, legal: legalMoves(p).length, ...u, ...t }));
}

if (mode === 'table') {
  const p = parseFen(args.slice(1).join(' '));
  console.log(JSON.stringify(tableOf(p, unsound(p)?.sacrifice ?? '', true), null, 1));
} else if (mode === 'selfplay') {
  for (let n = from; n < from + count; n++) {
    for (const s of game(n, 20)) {
      tried++;
      report(`${n}@${s.seq.split(' ').length}`, s.p);
    }
  }
} else
  for (let n = from; n < from + count; n++) {
    const seed = `${n}:${profile}`;
    const p = sample(seed);
    if (!p) continue;
    tried++;
    if (mode === 'tactic') {
      const goal = args[2] as 'win-material' | 'checkmate';
      const t = classify(p, goal);
      if (!t || (motif && t.motif !== motif)) continue;
      found++;
      console.log(JSON.stringify({ seed, fen: toFen(p), pieces: p.board.filter(Boolean).length, legal: legalMoves(p).length, ...t }));
    } else if (mode === 'unsound') report(seed, p);
  }
console.error(`tried ${tried}, found ${found}, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
