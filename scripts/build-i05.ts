// Dev-time: builds unit i05 (S3.6.a) from its seeds and the legacy lessons u7l1–u7l3: lines, complete decision tables and
// refutations come from the engine. Writes lessons/i05-cannon-mates.json and assessment/i05-check.json, and a facts file
// for the copywriter (ui-check-output/i05/facts.json). Statuses are written as `verified`.
//   npx tsx scripts/build-i05.ts
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { forcedWinMoves, isGeneralAttacked, legalMoves, makeMove, opposite, searchScore, squareName, toFen, type Position } from '../src/engine';
import { positionOf } from '../src/lessons/answers';
import { formatMove } from '../src/notation/format';
import { gain, gives, key, mv, flip } from '../src/content/i04-patterns';
import { blockBecomesScreen, cannonChecks, classicHorse, generalOf, matesIn1, methodOf, openLineNoCheck, palaceSteps, patternOf, sample, type Pattern } from '../src/content/i05-patterns';
import { rowsOf } from './i05-table';

/* eslint-disable @typescript-eslint/no-explicit-any */
const u7 = JSON.parse(readFileSync('src/content/lessons/07-cannon-mates.json', 'utf8'));
const facts: Record<string, unknown> = {};
const P: Record<Pattern, string> = { double: 'double', smothered: 'smothered', horse: 'horse' };
const names = { general: 'General', advisor: 'Advisor', elephant: 'Elephant', horse: 'Horse', chariot: 'Chariot', cannon: 'Cannon', soldier: 'Soldier' };

const say = (p: Position, k: string) => ({ iccs: k, en: formatMove(mv(p, k), p, 'traditional', 'en'), vi: formatMove(mv(p, k), p, 'traditional', 'vi') });
const pieceAt = (p: Position, s: number) => (p.board[s] ? `${p.board[s]!.color} ${names[p.board[s]!.type]} ${squareName(s)}` : squareName(s));
/** Why the mated General cannot move: every palace step with what stops it. */
function mateFacts(z: Position) {
  const k = generalOf(z, z.turn),
    me = opposite(z.turn);
  const steps = palaceSteps(k).map((s) => {
    if (z.board[s]?.color === z.turn) return `${squareName(s)}: own ${names[z.board[s]!.type]}`;
    const board = z.board.slice();
    board[s] = board[k];
    board[k] = null;
    const q = { ...z, board, turn: me };
    const by = [...new Set(legalMoves(q).filter((m) => m.to === s).map((m) => pieceAt(q, m.from)))];
    const facing = !by.length || by.some((b) => b.includes('General'));
    return `${squareName(s)}: covered by ${by.join(', ') || 'the facing General'}${facing && by.length ? ' (facing Generals)' : ''}`;
  });
  return { general: pieceAt(z, k), checks: cannonChecks(z, me).map((c) => `${pieceAt(z, c.cannon)} over ${pieceAt(z, c.screen)}`), steps };
}
const bestReplies = (q: Position) => {
  const scored = legalMoves(q).map((r) => ({ k: key(r), s: searchScore(makeMove(q, r), 3) }));
  const best = Math.min(...scored.map((x) => x.s));
  return scored.filter((x) => x.s === best).map((x) => x.k);
};
function temptFacts(p: Position, move: string) {
  const q = makeMove(p, mv(p, move));
  const mates = matesIn1(q);
  return {
    tempting: say(p, move),
    givesCheck: gives(p, mv(p, move)),
    ...(mates.length ? { thenOpponentMatesWith: mates.map((m) => say(q, m.move)) } : { opponentAnswers: bestReplies(q).slice(0, 3).map((k) => say(q, k)), legalAnswers: legalMoves(q).length, gainAt4Plies: gain(p, mv(p, move), 4) }),
  };
}

const src = (seed: string) => ({ kind: 'generated', generator: 'i05-patterns', generatorVersion: '1', seed });
const sideOf = (p: Position) => p.turn;
const base = (id: string, source: object, p: Position, assist: string, strand: string, nature: string, mis: string[] = [], critical = false) => ({
  id, version: 1, status: 'verified', source, side: sideOf(p), strand, nature, critical, assist, misconceptions: mis,
});
const pos = (seed: string) => {
  const p = sample(seed);
  if (!p) throw new Error(`no position for ${seed}`);
  return p;
};
const sol = (k: string) => ({ from: k.slice(0, 2), to: k.slice(3) });
const fb = (kind: string, id: string, move: string) => ({ purpose: `i05.fb.${kind}.purpose`, keyReply: `i05.fb.${kind}.key`, commonError: `i05.fb.${kind}.error`, temptingAlternative: { move, text: `${id}.tempt` } });
const neutral = (assist: string) => assist === 'G0' || assist === 'TR';

function learn(id: string, seedOrRef: string, highlight?: string[], mis: string[] = []) {
  const legacy = seedOrRef.startsWith('u7');
  const old = legacy ? u7.lessons.find((l: any) => l.id === seedOrRef.slice(0, 4)).exercises[Number(seedOrRef.slice(5))] : null;
  const p = legacy ? positionOf(old) : pos(seedOrRef);
  facts[id] = { type: 'card', fen: toFen(p), highlight, ...(legalMoves(p).length ? { threatsOrMates: [...matesIn1(p), ...(isGeneralAttacked(p.board, p.turn) ? [] : matesIn1(flip(p)).map((m) => ({ ...m, bySideNotToMove: true })))] } : { mate: mateFacts(p) }) };
  return {
    type: 'learn', id, version: 1, status: 'verified', source: legacy ? { kind: 'legacy', legacyRef: seedOrRef } : src(seedOrRef),
    side: legacy ? 'red' : p.turn, misconceptions: mis, ...(legacy ? { pieces: old.pieces, turn: old.turn } : { fen: toFen(p) }), ...(highlight ? { highlight } : {}), text: `${id}.text`,
  };
}

/** A checkmate in one or two moves with `pattern`; `ref` is a seed or a legacy item. */
function attackItem(id: string, ref: string, pattern: Pattern, assist: string, tempt?: string) {
  const legacy = ref.startsWith('u7');
  const old = legacy ? u7.lessons.find((l: any) => l.id === ref.slice(0, 4)).exercises[Number(ref.slice(5))] : null;
  const p = legacy ? positionOf(old) : pos(ref);
  const ones = matesIn1(p);
  const meta = base(id, legacy ? { kind: 'legacy', legacyRef: ref } : src(ref), p, assist, 'TC', 'tactic');
  const place = legacy ? { pieces: old.pieces } : { fen: toFen(p) };
  const f: Record<string, unknown> = { side: p.turn, assist, pattern, fen: toFen(p) };
  let item: any;
  if (ones.length) {
    const k = legacy ? `${old.solution.from}-${old.solution.to}` : ones[0].move;
    const z = makeMove(p, mv(p, k));
    if (patternOf(z) !== pattern) throw new Error(`${id}: ${patternOf(z)}`);
    Object.assign(f, { mateInOne: say(p, k), otherMates: ones.length - 1, final: mateFacts(z) });
    item = { type: 'move', ...meta, ...place, prompt: neutral(assist) ? `i05.n.mate1.${p.turn}` : pattern === 'horse' && !classicHorse(z) ? 'i05.p.horse.screen' : `i05.p.${P[pattern]}.mate1`, goal: { kind: 'checkmate' }, solution: sol(k), explanation: `${id}.x` };
  } else {
    let line: string[];
    if (legacy) line = old.solution.map((m: any) => `${m.from}-${m.to}`);
    else {
      const first = forcedWinMoves(p, 2)[0];
      const a = makeMove(p, first);
      const scored = legalMoves(a).map((r) => ({ r, w: matesIn1(makeMove(a, r)) }));
      const fewest = Math.min(...scored.map((x) => x.w.length));
      const b = scored.find((x) => x.w.length === fewest)!;
      line = [key(first), key(b.r), b.w.find((w) => w.pattern === pattern)!.move];
    }
    const a = makeMove(p, mv(p, line[0])),
      b = makeMove(a, mv(a, line[1])),
      z = makeMove(b, mv(b, line[2]));
    if (patternOf(z) !== pattern) throw new Error(`${id}: ${patternOf(z)}`);
    Object.assign(f, { first: say(p, line[0]), firstGivesCheck: gives(p, mv(p, line[0])), reply: say(a, line[1]), legalReplies: legalMoves(a).length, second: say(b, line[2]), final: mateFacts(z) });
    item = { type: 'combination', ...meta, ...place, prompt: neutral(assist) ? `i03.n.mate.${p.turn}` : `i05.p.${P[pattern]}.mate2`, goal: 'checkmate', moves: 2, solution: line.map(sol), ...(neutral(assist) ? {} : { hints: [`i05.h.${P[pattern]}`] }), explanation: `${id}.x` };
  }
  if (assist !== 'G2') {
    const checks = legalMoves(p).filter((m) => gives(p, m) && !matesIn1(p).some((x) => x.move === key(m)) && !forcedWinMoves(p, 2).some((x) => key(x) === key(m)));
    const t = tempt ?? checks.map(key)[0];
    if (!t || forcedWinMoves(p, 2).some((x) => key(x) === t && !matesIn1(p).length)) throw new Error(`${id}: name a tempting move`);
    f.tempt = temptFacts(p, t);
    item.feedback = fb(P[pattern], id, t);
  }
  facts[id] = f;
  return item;
}

/** "Which move is checkmate?": the mate, a Cannon put on an open line (i05.m1, no check) and a check that is not mate (i05.m3). */
function contrastItem(id: string, seed: string, open: string, check: string, assist = 'G0') {
  const p = pos(seed);
  const mate = matesIn1(p)[0];
  if (!openLineNoCheck(p, mv(p, open)) || !gives(p, mv(p, check)) || !mate.pattern) throw new Error(id);
  facts[id] = { side: p.turn, fen: toFen(p), pattern: mate.pattern, right: say(p, mate.move), final: mateFacts(makeMove(p, mv(p, mate.move))), openLine: say(p, open), check: temptFacts(p, check) };
  return {
    type: 'choice', ...base(id, src(seed), p, assist, 'TC', 'tactic', ['i05.m1', 'i05.m3']), fen: toFen(p), prompt: `i05.n.which.${p.turn}`,
    options: [
      { id: 'a', move: mate.move, correct: true, feedback: `${id}.ok` },
      { id: 'b', move: open, correct: false, feedback: 'i05.o.open', misconception: 'i05.m1' },
      { id: 'c', move: check, correct: false, feedback: `${id}.check`, misconception: 'i05.m3' },
    ],
  };
}

const threatFacts = (p: Position) => (isGeneralAttacked(p.board, p.turn) ? { inCheckFrom: cannonChecks(p, opposite(p.turn)).map((c) => `${pieceAt(p, c.cannon)} over ${pieceAt(p, c.screen)}`) } : { opponentThreatens: matesIn1(flip(p)).map((t) => ({ ...say(flip(p), t.move), pattern: t.pattern, final: mateFacts(makeMove(flip(p), mv(flip(p), t.move))) })) });

/** Goal `defend`: every move that stops the mate in one is also a sound move (checked by the pilot test). */
function defendItem(id: string, seed: string, solution: string, assist: string, tempt?: string) {
  const p = pos(seed);
  const pattern = matesIn1(flip(p))[0].pattern!;
  facts[id] = { side: p.turn, fen: toFen(p), ...threatFacts(p), solution: say(p, solution), allAnswers: legalMoves(p).filter((m) => methodOf(p, m)).map((m) => ({ ...say(p, key(m)), method: methodOf(p, m) })), ...(tempt ? { tempt: temptFacts(p, tempt) } : {}) };
  return {
    type: 'move', ...base(id, src(seed), p, assist, 'DE', legalMoves(p).filter((m) => methodOf(p, m)).every((m) => !gives(p, m) && !p.board[m.to]) ? 'quiet' : 'tactic'), fen: toFen(p), prompt: `i05.p.stop.${P[pattern]}`,
    goal: { kind: 'defend' }, solution: sol(solution), ...(tempt ? { feedback: fb('stop', id, tempt) } : {}), explanation: `${id}.x`,
  };
}

function decisionItem(id: string, seed: string, assist: string, tempt: string, critical = false) {
  const p = pos(seed);
  const rows = rowsOf(p);
  const ok = rows.filter((r) => r.cls === 'target');
  if (rows.some((r) => r.unclear)) throw new Error(`unclear: ${rows.filter((r) => r.unclear).map((r) => r.move)}`);
  const table = rows.map((r) => {
    const tag = r.mate === 1 && r.screen;
    const reason = r.cls === 'target' ? `i05.r.${r.method}` : r.cls === 'dubious' ? 'i05.r.trade' : tag ? 'i05.r.screen' : r.mate === 1 ? 'i05.r.mate' : r.mate === 2 ? 'i05.r.mate2' : 'i05.r.loses';
    return { move: r.move, class: r.cls, source: 'authored', reason, ...(tag ? { misconception: 'i05.m2' } : {}) };
  });
  const quiet = ok.every((r) => !gives(p, mv(p, r.move)) && !p.board[mv(p, r.move).to]);
  const mis = table.some((r) => 'misconception' in r) ? ['i05.m2'] : [];
  facts[id] = { side: p.turn, fen: toFen(p), ...threatFacts(p), accepted: ok.map((r) => ({ ...say(p, r.move), method: r.method })), otherRows: rows.filter((r) => r.cls !== 'target' && r.mate !== 1).map((r) => `${r.move}:${r.cls}:mate${r.mate}:${r.g6}`), tempt: temptFacts(p, tempt) };
  return {
    type: 'decision', ...base(id, src(seed), p, assist, 'DE', quiet ? 'quiet' : 'tactic', mis, critical), fen: toFen(p), prompt: neutral(assist) ? `i05.n.def.${p.turn}` : 'i05.p.stop',
    guard: { h: 3 }, table, ...(ok.length === 1 ? { alternatives: false } : {}), feedback: fb('stop', id, tempt),
    ...(neutral(assist) ? {} : { hints: { idea: 'i05.h.stop', move: ok[0].move } }),
  };
}

/** In check from a Cannon: the right answer, a block whose piece becomes the screen of a mate (i05.m2), and a losing answer. */
function screenChoiceItem(id: string, seed: string, right: string, block: string, other: string, assist: string, critical = false) {
  const p = pos(seed);
  const mate = blockBecomesScreen(p, mv(p, block));
  if (!mate) throw new Error(id);
  const q = makeMove(p, mv(p, block));
  facts[id] = { side: p.turn, fen: toFen(p), ...threatFacts(p), rows: rowsOf(p).map((r) => `${r.move}:${r.cls}:mate${r.mate}:${r.g6}`), right: say(p, right), block: { ...say(p, block), thenMate: say(q, mate), final: mateFacts(makeMove(q, mv(q, mate))) }, other: temptFacts(p, other) };
  return {
    type: 'choice', ...base(id, src(seed), p, assist, 'DE', 'tactic', ['i05.m2', 'b08.m1'], critical), fen: toFen(p), prompt: neutral(assist) ? `i05.n.answer.${p.turn}` : 'i05.p.answer',
    options: [
      { id: 'a', move: right, correct: true, feedback: `${id}.ok` },
      { id: 'b', move: block, correct: false, feedback: `${id}.screen`, misconception: 'i05.m2' },
      { id: 'c', move: other, correct: false, feedback: `${id}.other`, misconception: 'b08.m1' },
    ],
  };
}

const problems: string[] = [];
const tryItem = <A extends unknown[]>(f: (id: string, ...a: A) => any) => (id: string, ...a: A) => {
  try {
    return f(id, ...a);
  } catch (e) {
    problems.push(`${id}: ${(e as Error).message}`);
    return { type: 'learn' };
  }
};
const [attack, contrast, defend, decision, screenChoice] = [tryItem(attackItem), tryItem(contrastItem), tryItem(defendItem), tryItem(decisionItem), tryItem(screenChoiceItem)];

const lessons = [
  { id: 'i05l1', title: 'i05l1.title', exercises: [
    learn('i05l1-01', 'u7l1#0'),
    learn('i05l1-02', '561:dc', ['e2', 'g7'], ['i05.m1', 'i05.m3']),
    attack('i05l1-03', 'u7l1#2', 'double', 'G2'),
    attack('i05l1-04', 'u7l1#1', 'double', 'G2'),
    attack('i05l1-05', 'u7l1#3', 'double', 'G1', 'g5-g9'),
    attack('i05l1-06', 'u7l1#4', 'double', 'G1'),
    attack('i05l1-07', 'u7l1#5', 'double', 'G1'),
    contrast('i05l1-08', '446:dc:black', 'f3-f6', 'b7-b1'),
    attack('i05l1-09', '1539:dc:black', 'double', 'G0'),
  ] },
  { id: 'i05l2', title: 'i05l2.title', exercises: [
    learn('i05l2-01', 'u7l2#0'),
    attack('i05l2-02', 'u7l2#1', 'smothered', 'G2'),
    attack('i05l2-03', 'u7l2#2', 'smothered', 'G2'),
    attack('i05l2-04', 'u7l2#3', 'smothered', 'G1'),
    attack('i05l2-05', 'u7l2#4', 'smothered', 'G1'),
    attack('i05l2-06', 'u7l2#5', 'smothered', 'G1'),
    attack('i05l2-07', '3754:sm:black', 'smothered', 'G0', 'h2-e2'),
    attack('i05l2-08', '3293:sm:black', 'smothered', 'G0', 'a5-a0'),
  ] },
  { id: 'i05l3', title: 'i05l3.title', exercises: [
    learn('i05l3-01', 'u7l3#0'),
    attack('i05l3-02', 'u7l3#1', 'horse', 'G2'),
    attack('i05l3-03', 'u7l3#2', 'horse', 'G2'),
    attack('i05l3-04', 'u7l3#3', 'horse', 'G1', 'f4-f6'),
    attack('i05l3-05', 'u7l3#4', 'horse', 'G1'),
    attack('i05l3-06', 'u7l3#5', 'horse', 'G1', 'e4-d4'),
    attack('i05l3-07', '1897:hc:black', 'horse', 'G0'),
    attack('i05l3-08', '8172:hc:black', 'horse', 'G0'),
  ] },
  { id: 'i05l4', title: 'i05l4.title', exercises: [
    learn('i05l4-01', '2698:dc:def', ['a3', 'b9', 'b6']),
    learn('i05l4-02', '126075:mix:after=f3-e3', ['e3', 'g1', 'f9'], ['i05.m2']),
    defend('i05l4-03', '675:dc:def', 'f8-e8', 'G2'),
    defend('i05l4-04', '341:sm:def', 'e8-f7', 'G2'),
    defend('i05l4-05', '6464:hc:def', 'f5-g7', 'G1', 'f7-e8'),
    screenChoice('i05l4-06', '242231:dc:after=c4-e5', 'g3-e3', 'c9-e7', 'g7-e7', 'G1'),
    decision('i05l4-07', '259:dc:def', 'G1', 'e8-f9'),
    decision('i05l4-08', '981:sm:def', 'G0', 'b6-a4'),
    decision('i05l4-09', '400961:smfull:def', 'TR', 'a6-f6'),
    attack('i05l4-10', '7753:dcfull', 'double', 'G0', 'f7-e7'),
  ] },
];
const checks: any[] = [
  ['i05l1', attack('i05-c01', '847:dc', 'double', 'G0', 'g4-d4')],
  ['i05l1', attack('i05-c02', '5160:dc:black', 'double', 'G0')],
  ['i05l1', contrast('i05-c03', '1359:dc', 'd2-d3', 'h4-h8')],
  ['i05l2', attack('i05-c04', '420:sm', 'smothered', 'G0')],
  ['i05l2', attack('i05-c05', '5624:sm:black', 'smothered', 'G0')],
  ['i05l2', contrast('i05-c06', '5332:sm:black', 'h1-e1', 'b6-e6')],
  ['i05l3', attack('i05-c07', '4843:hcfull:black', 'horse', 'G0')],
  ['i05l3', attack('i05-c08', '775:hc', 'horse', 'G0')],
  ['i05l3', attack('i05-c09', '6199:hc', 'horse', 'G0', 'b6-d6')],
  ['i05l4', decision('i05-c10', '1435:dcfull:def', 'G0', 'e8-d9', true)],
  ['i05l4', decision('i05-c11', '730:sm:def', 'G0', 'c5-c4', true)],
  ['i05l4', decision('i05-c12', '5075:hc:def', 'G0', 'h8-h6', true)],
  ['i05l4', decision('i05-c13', '955:dc:def:black', 'G0', 'e1-f0', true)],
  ['i05l4', decision('i05-c14', '9880:hc:def:black', 'G0', 'd2-e1', true)],
  ['i05l4', screenChoice('i05-c15', '65598:dc:after=d7-e7', 'e8-d7', 'e8-d9', 'e8-f7', 'G0', true)],
  ['i05l4', decision('i05-c16', '60379:dcfull:def', 'G0', 'a6-e6', true)],
];
if (problems.length) throw new Error('\n' + problems.join('\n'));
const pool = checks.map(([objective, e]) => {
  const { type, ...rest } = e;
  return { type, ...rest, unit: 'i05', objective };
});
mkdirSync('ui-check-output/i05', { recursive: true });
writeFileSync('src/content/lessons/i05-cannon-mates.json', JSON.stringify({ id: 'i05', track: 'intermediate', title: 'i05.title', description: 'i05.desc', lessons }, null, 2) + '\n');
writeFileSync('src/content/assessment/i05-check.json', JSON.stringify({ id: 'i05-check', kind: 'check', unit: 'i05', primaryStrand: 'TC', version: 1, items: pool }, null, 2) + '\n');
writeFileSync('ui-check-output/i05/facts.json', JSON.stringify(facts, null, 1));
