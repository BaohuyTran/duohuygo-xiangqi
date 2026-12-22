// Dev-time: re-check candidate combinations of generate-i04.ts (stdin: its JSON lines). Re-classifies with the current
// code, then adds the depth-6 / depth-8 gains of the first move and a tempting alternative (the direct capture of the final
// target for material items; for mates the first checking move that fails). One JSON line per kept candidate.
import { readFileSync } from 'node:fs';
import { hasForcedWin, legalMoves, makeMove, type Position } from '../src/engine';
import { searchMove } from '../src/analysis/search';
import { bal, classify, gain, gives, key, mv, sample } from '../src/content/i04-patterns';

const deep = (p: Position, k: string, d: number) => {
  const r = searchMove(p, mv(p, k), { depth: d, maxNodes: 3e8 });
  return r.complete ? r.score - bal(p) : NaN;
};
const lines = readFileSync(0, 'utf8').split('\n').filter(Boolean);
const depth8 = process.argv.includes('--d8');
for (const l of lines) {
  const c = JSON.parse(l);
  const p = sample(c.seed);
  if (!p) continue;
  const t = classify(p, c.goal);
  if (!t) continue;
  const out: Record<string, unknown> = { seed: c.seed, motif: t.motif, goal: t.goal, first: t.first, reply: t.reply, second: t.second, piece: t.piece, guarded: t.guarded, accepted: t.accepted, pieces: c.pieces, fen: c.fen };
  if (t.goal === 'win-material') {
    const g6 = deep(p, t.first, 6);
    out.g6 = g6;
    if (depth8) out.g8 = deep(p, t.first, 8);
    if (!(g6 >= 2) || Math.abs(g6) > 1000) continue;
    const target = t.second.split('-')[1];
    const direct = legalMoves(p).filter((m) => key(m).endsWith('-' + target) && !t.accepted.includes(key(m)));
    out.tempt = direct.map((m) => ({ move: key(m), g4: gain(p, m, 4), g6: deep(p, key(m), 6) }));
  } else {
    if (hasForcedWin(p, 1)) continue;
    const checks = legalMoves(p).filter((m) => gives(p, m) && !t.accepted.includes(key(m)));
    out.tempt = checks.slice(0, 4).map((m) => ({ move: key(m), g4: gain(p, m, 4), takes: legalMoves(makeMove(p, m)).some((r) => r.to === m.to) }));
  }
  console.log(JSON.stringify(out));
}
