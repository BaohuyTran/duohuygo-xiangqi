// Dev-time: among vetted material candidates (stdin, i04-vet.ts lines), the ones where the final target's only defender
// is NOT the nearest piece of its side (02 i04.m2), with the learner's captures of the nearer pieces and of the target.
import { readFileSync } from 'node:fs';
import { legalMoves, parseSquare, squareName } from '../src/engine';
import { defendersOfTarget, gain, key, sample } from '../src/content/i04-patterns';

const dist = (a: number, b: number) => Math.abs((a % 9) - (b % 9)) + Math.abs(Math.floor(a / 9) - Math.floor(b / 9));
for (const l of readFileSync(0, 'utf8').split('\n').filter(Boolean)) {
  const c = JSON.parse(l);
  if (c.goal !== 'win-material') continue;
  const p = sample(c.seed)!;
  const t = parseSquare(c.second.split('-')[1]);
  const defs = defendersOfTarget(p, t);
  if (defs.length !== 1) continue;
  const d = defs[0];
  const side = p.board[t]!.color;
  const near = p.board
    .map((x, s) => ({ x, s }))
    .filter(({ x, s }) => x && x.color === side && x.type !== 'general' && s !== t && s !== d && dist(s, t) < dist(d, t));
  if (!near.length) continue;
  const caps = legalMoves(p)
    .filter((m) => p.board[m.to]?.color === side)
    .map((m) => ({ move: key(m), victim: squareName(m.to), g4: gain(p, m, 4) }));
  console.log(
    JSON.stringify({
      seed: c.seed,
      motif: c.motif,
      first: c.first,
      accepted: c.accepted,
      target: squareName(t),
      defender: squareName(d),
      dD: dist(d, t),
      near: near.map(({ x, s }) => `${x!.type}@${squareName(s)}:${dist(s, t)}`),
      caps,
      fen: c.fen,
    }),
  );
}
