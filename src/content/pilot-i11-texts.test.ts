// Unit i11 (S3.7.d): what the bilingual texts say. Every move a text names is listed here as part of a line from the exercise's position, and nothing else may
// look like a move: the lines are played on the board and searched. Claims that name no move are proven one by one in SAYS; texts in PLAIN claim nothing about
// a board. Shared texts (`i11.r.*`) are proven for every row that uses them in i11-test-lib.ts (`CLAIM`).
import { describe, expect, it } from 'vitest';
import { isInCheck, legalMoves, materialBalance, squareName, type Position } from '../engine';
import { positionOf } from '../lessons/answers';
import { formatMove } from '../notation/format';
import { accepted, after, keeps, languages, mv, texts } from './i08-test-lib';
import { attackers, byId, guards, i11, openPoints, own, pool, spotsOf, typeAt } from './i11-test-lib';
import { searchAtLeast } from './proof-search';
import type { ChoiceExercise, DecisionExercise, LineExercise, PlayExercise } from './types';

type Lang = 'en' | 'vi';
const text = (ref: string, l: Lang) => texts[ref]?.[l] ?? '';
/** Everything that is written like a move. */
const MOVE = { en: /[+-]?\b[KAERHCP](?:[1-9])?[=+-][1-9]\b/g, vi: /(?:Tg|[XMPSTB])[1-9st][.\-/][1-9]/g };
const named = (ref: string, l: Lang) => [...new Set(text(ref, l).match(MOVE[l]) ?? [])].sort();

/** The lines a text relies on, from the exercise's position; `~` = played, not named; `black:` = with Black to move first (cards show Red to move). */
const LINES: Record<string, string[]> = {
  'i11l1-02.text': ['e2-e6 c7-e6', 'h6-e6 c7-e6'],
  'i11l1-05.purpose': ['a0-a1'],
  'i11l1-05.key': ['~a0-a1 c7-d5 h0-h6'],
  'i11l1-05.tempt': ['a0-b0 b7-b0 c2-b0'],
  'i11l1-06.key': ['~c9-e7 c0-a2 a6-a5'],
  'i11l1-06.tempt': ['a8-b8 b2-b8'],
  'i11l1-07.purpose': ['b9-c7', 'b9-d8'],
  'i11l1-07.key': ['~b9-c7 c0-a2 a6-a5'],
  'i11l1-07.tempt': ['a8-d8 b2-b9'],
  'i11l2-01.text': ['c2-d4'],
  'i11l2-02.text': ['g2-f4 d5-f5'],
  'i11l2-05.purpose': ['c2-d4'],
  'i11l2-05.key': ['~c2-d4 c6-c5 c4-c5'],
  'i11l2-05.tempt': ['c4-c5 c6-c5'],
  'i11l2-06.purpose': ['h7-h3'],
  'i11l2-06.key': ['~h7-h3 e2-e6 g7-e6'],
  'i11l2-06.tempt': ['g7-f5 b6-e6'],
  'i11l2-07.purpose': ['b7-b3'],
  'i11l2-07.key': ['~b7-b3 h0-h9 g7-h9'],
  'i11l2-07.tempt': ['c6-c5 h0-h9 g7-h9 c4-c5'],
  'i11l3-01.text': ['d1-d6', 'c2-d4'],
  // the move Black has just played is written H7+6 too
  'i11l3-02.text': ['c2-d4 f5-d4', 'h0-h6', 'b2-b6'],
  'i11l3-03.purpose': ['h0-h6', 'b2-b6', 'c2-d4'],
  'i11l3-03.key': ['b2-b6 a8-d8 h0-h6'],
  'i11l3-03.tempt': ['e2-e6 c7-e6'],
  'i11l3-04.a': ['c2-d4 b3-g3 d4-c6'],
  'i11l3-04.b': ['h0-h6 b3-g3'],
  'i11l3-04.c': ['e2-e6 c7-e6'],
  'i11l3-05.purpose': ['c2-d4'],
  'i11l3-05.key': ['~c2-d4 h9-h0 g2-h0'],
  'i11l3-05.tempt': ['h0-h6 h9-h6'],
  'i11l3-06.purpose': ['h0-h6'],
  'i11l3-06.key': ['~h0-h6 c5-c4 h6-i6'],
  'i11l3-06.tempt': ['c2-d4 c5-c4 a1-c1 c4-d4'],
  'i11l3-07.purpose': ['b2-b6', 'c2-d4'],
  'i11l3-07.key': ['b2-b6 f5-g3 e2-e6'],
  'i11l3-07.tempt': ['d1-d6 f5-d6'],
  'i11l4-01.text': ['b7-b3', 'h7-h3'],
  'i11l4-02.text': ['f5-e3', 'h7-h3', 'a9-a8'],
  'i11l4-03.purpose': ['b7-b3', 'h7-h3'],
  'i11l4-03.key': ['b7-b3 c2-b4 h7-h3', 'h7-h3 b2-b6 a9-a8'],
  'i11l4-03.tempt': ['g5-g4 g3-g4'],
  'i11l4-04.a': ['b7-b3'],
  'i11l4-04.b': ['h7-g7 h6-h9'],
  'i11l4-04.c': ['f5-e3 c2-e3'],
  'i11l4-05.purpose': ['h7-h3'],
  'i11l4-05.key': ['~h7-h3 b6-b3 h3-h4'],
  'i11l4-05.tempt': ['g5-g4 g3-g4'],
  'i11l4-06.purpose': ['b7-c7'],
  'i11l4-06.key': ['~b7-c7 c2-d4 c7-c4'],
  'i11l4-06.tempt': ['g7-h5 e2-e6 e7-g9 h6-h5'],
  'i11l4-07.purpose': ['g5-g4'],
  'i11l4-07.key': ['~g5-g4 h6-f6 g4-g3'],
  'i11l4-07.tempt': ['h7-g7 h6-h9'],
};
const at = (id: string): Position => positionOf(byId(id));
/** The pieces of `c` on `s`-attack after the moves from the exercise's position. */
const hit = (id: string, c: 'red' | 'black', s: string, ...ks: string[]) => attackers(after(at(id), ...ks), c, s).join(' ');
/** Who guards the piece on `s` after the moves. */
const cover = (id: string, s: string, ...ks: string[]) => guards(after(at(id), ...ks), s).map((x) => `${typeAt(after(at(id), ...ks), x)} ${x}`).join(' ');
const open = (id: string, c: 'red' | 'black') => openPoints(at(id), c).join(' ');
const is = (id: string, s: string, type: string) => typeAt(at(id), s) === type;
const check = (id: string, ...ks: string[]) => isInCheck(after(at(id), ...ks));
/** The Soldiers of `c` that nothing guards. */
const loose = (id: string, c: 'red' | 'black') => at(id).board.flatMap((x, i) => (x?.type === 'soldier' && x.color === c && !guards(at(id), squareName(i)).length ? [squareName(i)] : [])).join(' ');
/** Claims that name no move, or say more than the line shows. */
const SAYS: Record<string, () => boolean[]> = {
  'i11l1-01.text': () => [open('i11l1-01', 'red') === '', is('i11l1-01', 'e1', 'advisor')],
  'i11l1-02.text': () => [open('i11l1-02', 'red') === 'chariot a0 general'],
  'i11l1-03.a.t': () => [open('i11l1-03', 'red') === 'horse b0'],
  'i11l1-03.a': () => [open('i11l1-03', 'red') === 'horse b0', is('i11l1-03', 'e1', 'advisor')],
  'i11l1-03.b.t': () => [['d1', 'h0'].every((s) => is('i11l1-03', s, 'chariot')) && is('i11l1-03', 'g2', 'horse')],
  'i11l1-03.b': () => [is('i11l1-03', 'b0', 'horse')],
  'i11l1-03.c.t': () => [!open('i11l1-03', 'red').includes('chariot')],
  'i11l1-03.c': () => [!open('i11l1-03', 'red').includes('chariot')],
  'i11l1-04.a.t': () => [open('i11l1-04', 'black') === ''],
  'i11l1-04.a': () => [open('i11l1-04', 'black') === '', is('i11l1-04', 'e7', 'elephant')],
  // wrong: the Cannons have not moved, and the checklist is settled
  'i11l1-04.b.t': () => [is('i11l1-04', 'b7', 'cannon') && is('i11l1-04', 'h7', 'cannon'), open('i11l1-04', 'black') === ''],
  'i11l1-05.hint': () => [open('i11l1-05', 'red') === 'chariot a0', hit('i11l1-05', 'black', 'b0', 'a0-b0') === 'b7'],
  'i11l1-05.purpose': () => [hit('i11l1-05', 'black', 'a1', 'a0-a1') === '', openPoints(after(at('i11l1-05'), 'a0-a1'), 'red').length === 0],
  'i11l1-06.hint': () => [open('i11l1-06', 'black') === 'general'],
  'i11l1-06.purpose': () => [['c9-e7', 'd9-e8', 'f9-e8', 'g9-e7'].every((k) => accepted((byId('i11l1-06') as DecisionExercise).table).includes(k) && openPoints(after(at('i11l1-06'), k), 'black').length === 0)],
  'i11l1-07.purpose': () => [hit('i11l1-07', 'red', 'b9') === 'b2', hit('i11l1-07', 'red', 'c7', 'b9-c7') === '', hit('i11l1-07', 'red', 'd8', 'b9-d8') === '', open('i11l1-07', 'black') === 'horse b9'],
  'i11l1-07.tempt': () => [check('i11l1-07', 'a8-d8', 'b2-b9')],
  'i11l2-01.text': () => [cover('i11l2-01', 'c6') === '', hit('i11l2-01', 'red', 'c6', 'c2-d4') === 'd4', hit('i11l2-01', 'red', 'c6', 'c2-d4', 'a6-a5', 'e2-c2') === 'c2 d4'],
  'i11l2-02.text': () => [hit('i11l2-02', 'red', 'd5', 'g2-f4') === 'f4', hit('i11l2-02', 'black', 'f4', 'g2-f4', 'd5-f5') === 'f5', !keeps(after(at('i11l2-02'), 'g2-f4', 'd5-f5'), 'a0-a1', 4)],
  'i11l2-03.a.t': () => [is('i11l2-03', 'c6', 'soldier')],
  'i11l2-03.a': () => [cover('i11l2-03', 'c6') === ''],
  'i11l2-03.b.t': () => [is('i11l2-03', 'g5', 'soldier')],
  'i11l2-03.b': () => [cover('i11l2-03', 'g5') === 'elephant e7'],
  'i11l2-03.c.t': () => [is('i11l2-03', 'h9', 'chariot')],
  'i11l2-03.c': () => [is('i11l2-03', 'h9', 'chariot')],
  'i11l2-04.x': () => [loose('i11l2-04', 'black') === 'g6', cover('i11l2-04', 'a6') === 'chariot a9', cover('i11l2-04', 'c5') === 'elephant e7', cover('i11l2-04', 'e6') === 'horse c7 horse g7', cover('i11l2-04', 'i6') === 'horse g7'],
  'i11l2-05.hint': () => [loose('i11l2-05', 'black') === 'c6'],
  'i11l2-05.purpose': () => [loose('i11l2-05', 'black') === 'c6', hit('i11l2-05', 'red', 'c6', 'c2-d4') === 'd4'],
  // the Soldier on c5 cannot be taken back
  'i11l2-05.tempt': () => [hit('i11l2-05', 'red', 'c5', 'c4-c5', 'c6-c5') === ''],
  'i11l2-06.hint': () => [hit('i11l2-06', 'black', 'e3') === 'e7'],
  'i11l2-06.purpose': () => [hit('i11l2-06', 'black', 'e3', 'h7-h3') === 'e7 h3', cover('i11l2-06', 'e3') === 'horse g2'],
  'i11l2-06.key': () => [check('i11l2-06', 'h7-h3', 'e2-e6')],
  'i11l2-06.tempt': () => [check('i11l2-06', 'g7-f5', 'b6-e6')],
  'i11l2-07.purpose': () => [hit('i11l2-07', 'black', 'g3', 'b7-b3') === 'b3', cover('i11l2-07', 'g3', 'b7-b3') === ''],
  'i11l3-01.text': () => [hit('i11l3-01', 'red', 'e6') === 'e2', cover('i11l3-01', 'e6') === 'horse c7 horse g7', hit('i11l3-01', 'red', 'e6', 'd1-d6') === 'd6 e2', hit('i11l3-01', 'red', 'e6', 'c2-d4') === 'd4 e2'],
  'i11l3-02.text': () => [is('i11l3-02', 'f5', 'horse'), hit('i11l3-02', 'red', 'e6', 'h0-h6') === 'e2 h6', hit('i11l3-02', 'red', 'e6', 'b2-b6') === 'b6 e2'],
  'i11l3-03.hint': () => [hit('i11l3-03', 'red', 'e6') === 'e2'],
  'i11l3-03.purpose': () => [hit('i11l3-03', 'red', 'e6', 'h0-h6') === 'e2 h6', hit('i11l3-03', 'red', 'e6', 'b2-b6') === 'b6 e2', hit('i11l3-03', 'red', 'e6', 'c2-d4') === 'd4 e2'],
  // one piece can join as the third, another one after each reply
  'i11l3-03.key': () => [['h0-h6 g7-f5', 'b2-b6'], ['h0-h6 b7-b3', 'c2-d4'], ['b2-b6 a8-d8', 'h0-h6'], ['c2-d4 c6-c5', 'h0-h6']].map(([path, k]) => accepted(spotsOf(byId('i11l3-03')).find((s) => s.name === `i11l3-03 ${path}`)!.table).join() === k),
  'i11l3-03.done': () => [hit('i11l3-03', 'red', 'e6', 'h0-h6', 'g7-f5', 'b2-b6') === 'b6 e2 h6', hit('i11l3-03', 'red', 'e6', 'h0-h6', 'b7-b3', 'c2-d4') === 'd4 e2 h6', hit('i11l3-03', 'red', 'e6', 'b2-b6', 'a8-d8', 'h0-h6') === 'b6 e2 h6', hit('i11l3-03', 'red', 'e6', 'c2-d4', 'c6-c5', 'h0-h6') === 'd4 e2 h6'],
  'i11l3-04.p': () => [is('i11l3-04', 'b3', 'cannon'), hit('i11l3-04', 'red', 'e6') === 'e2', is('i11l3-04', 'e2', 'cannon')],
  'i11l3-04.a': () => [hit('i11l3-04', 'red', 'e6', 'c2-d4') === 'd4 e2'],
  // a Soldier down after the exchange of the Chariots
  'i11l3-04.b': () => [materialBalance(after(at('i11l3-04'), 'h0-h6', 'b3-g3', 'g0-i2', 'h7-i7', 'h6-h9', 'g7-h9').board, 'red') === materialBalance(at('i11l3-04').board, 'red') - 1],
  'i11l3-05.hint': () => [hit('i11l3-05', 'black', 'h0') === 'h9'],
  'i11l3-05.purpose': () => [hit('i11l3-05', 'red', 'e6', 'c2-d4') === 'd4 e2'],
  'i11l3-06.hint': () => [hit('i11l3-06', 'black', 'c4') === 'c5'],
  'i11l3-06.purpose': () => [hit('i11l3-06', 'red', 'e6', 'h0-h6') === 'e2 h6', hit('i11l3-06', 'red', 'i6', 'h0-h6') === 'h6'],
  'i11l3-07.purpose': () => [cover('i11l3-07', 'e6') === 'horse c7', hit('i11l3-07', 'red', 'e6', 'b2-b6') === 'b6 e2', hit('i11l3-07', 'red', 'e6', 'c2-d4') === 'd4 e2'],
  'i11l4-01.text': () => [hit('i11l4-01', 'black', 'g3') === 'f5', hit('i11l4-01', 'black', 'e3') === 'f5', hit('i11l4-01', 'black', 'g3', 'b7-b3') === 'b3 f5', hit('i11l4-01', 'black', 'e3', 'h7-h3') === 'f5 h3'],
  'i11l4-02.text': () => [cover('i11l4-02', 'e3') === 'horse c2 horse g2', is('i11l4-02', 'a9', 'chariot'), hit('i11l4-02', 'black', 'e3', 'h7-h3') === 'f5 h3'],
  'i11l4-03.p': () => [hit('i11l4-03', 'black', 'g3') === 'f5', hit('i11l4-03', 'black', 'e3') === 'f5'],
  'i11l4-03.purpose': () => [hit('i11l4-03', 'black', 'g3', 'b7-b3') === 'b3 f5', hit('i11l4-03', 'black', 'e3', 'h7-h3') === 'f5 h3'],
  // every end: two pieces on one target, and a piece that had not joined before
  'i11l4-03.done': () => [
    hit('i11l4-03', 'black', 'g3', 'b7-b3', 'c2-b4', 'h7-h3') === 'b3 f5',
    hit('i11l4-03', 'black', 'g3', 'b7-b3', 'c2-b4', 'a9-a8') === 'b3 f5',
    ...['a9-a8', 'a9-a7'].map((k) => hit('i11l4-03', 'black', 'e3', 'h7-h3', 'b2-b6', k) === 'f5 h3'),
  ],
  'i11l4-04.p': () => [is('i11l4-04', 'h6', 'chariot'), is('i11l4-04', 'f5', 'horse'), ['e3', 'g3'].every((s) => is('i11l4-04', s, 'soldier') && hit('i11l4-04', 'black', s) === 'f5')],
  'i11l4-04.a': () => [hit('i11l4-04', 'black', 'e3', 'b7-b3') === 'b3 f5'],
  // it joins the attack on the Soldier, and nothing stands between the Chariots any more
  'i11l4-04.b': () => [hit('i11l4-04', 'black', 'g3', 'h7-g7') === 'f5 g7', hit('i11l4-04', 'red', 'h9', 'h7-g7') === 'h6'],
  'i11l4-05.hint': () => [is('i11l4-05', 'b6', 'cannon') && is('i11l4-05', 'b7', 'cannon'), !legalMoves(at('i11l4-05')).some((m) => squareName(m.from) === 'b7' && Number(squareName(m.to)[1]) < 7)],
  'i11l4-05.purpose': () => [hit('i11l4-05', 'black', 'e3', 'h7-h3') === 'f5 h3'],
  'i11l4-06.hint': () => [hit('i11l4-06', 'black', 'c4') === 'c5'],
  'i11l4-06.purpose': () => [hit('i11l4-06', 'black', 'c4', 'b7-c7') === 'c5 c7'],
  'i11l4-06.tempt': () => [check('i11l4-06', 'g7-h5', 'e2-e6')],
  'i11l4-07.purpose': () => [hit('i11l4-07', 'black', 'g3', 'g5-g4') === 'f5 g4'],
  'i11l4-07.tempt': () => [check('i11l4-07', 'h7-g7', 'h6-h9')],
  'i11-c01.a.t': () => [open('i11-c01', 'black') === ''],
  // wrong: the Advisor covers the General already
  'i11-c01.b.t': () => [is('i11-c01', 'c9', 'elephant') && is('i11-c01', 'g9', 'elephant'), is('i11-c01', 'e8', 'advisor')],
  'i11-c05.a.t': () => [is('i11-c05', 'g6', 'soldier') && cover('i11-c05', 'g6') === ''],
  'i11-c05.b.t': () => [cover('i11-c05', 'e6') === 'horse c7 horse g7'],
  'i11-c05.c.t': () => [is('i11-c05', 'b9', 'chariot')],
  'i11l3-03.b7b3': () => [is('i11l3-03', 'b7', 'cannon')],
  // file 4 of Black has no piece between the Chariot and Red's Advisor
  'i11l3-03.a8d8': () => [is('i11l3-03', 'a8', 'chariot'), ['d7', 'd6', 'd5', 'd4', 'd3', 'd2', 'd1'].every((s) => typeAt(at('i11l3-03'), s) === undefined)],
  'i11l3-03.c6c5': () => [is('i11l3-03', 'c6', 'soldier') && is('i11l3-03', 'c4', 'soldier'), hit('i11l3-03', 'black', 'c4', 'c2-d4', 'c6-c5') === 'c5'],
  'i11l3-03.g7f5': () => [is('i11l3-03', 'g7', 'horse')],
  'i11l4-03.b2b6': () => [is('i11l4-03', 'b2', 'cannon')],
  'i11l4-03.c2b4': () => [is('i11l4-03', 'c2', 'horse')],
  'i11-g1.p': () => [(byId('i11-g1') as PlayExercise).cap === 8],
  'i11-g2.p': () => [(byId('i11-g2') as PlayExercise).cap === 8],
};
/** Texts without a claim about the board: titles, tasks, and what a check never shows. */
const PLAIN: string[] = [
  'i11l1-03.p', 'i11l1-04.p', 'i11l1-04.b', 'i11l1-04.c.t', 'i11l1-04.c',
  'i11l2-03.p', 'i11l2-04.p', 'i11l3-03.p', 'i11l3-03.hint2', 'i11l4-03.hint', 'i11l4-03.hint2',
  'i11-c01.p', 'i11-c01.c.t', 'i11-c05.p',
];

interface Ply { p: Position; k: string; named: boolean }
function plies(ref: string, line: string): Ply[] {
  const start = positionOf(byId(ref.split('.')[0]));
  let p: Position = line.startsWith('black: ') ? { ...start, turn: 'black' } : start;
  return line.replace('black: ', '').split(' ').map((s) => {
    const ply = { p, k: s.replace('~', ''), named: !s.startsWith('~') };
    p = after(p, ply.k);
    return ply;
  });
}
const used = new Set<string>();
const collect = (x: unknown): void => {
  if (typeof x === 'string') {
    if (x.startsWith('i11') && x.includes('.') && !/^i11\.m\d$/.test(x)) used.add(x);
  } else if (x && typeof x === 'object') Object.values(x).forEach(collect);
};
collect(i11);
collect(pool);
const mine = [...used];
/** Texts of one exercise; the others are shared (`i11.…`) or titles. */
const special = mine.filter((k) => /^i11(l\d-\d\d|-c\d\d|-g\d)\./.test(k));
const optionOf = (ref: string) => (byId(ref.split('.')[0]) as ChoiceExercise | undefined)?.options?.find((o) => o.feedback === ref);
/** Texts about a wrong move: its line starts with that move, and the reply is what makes it wrong. */
const wrong = (ref: string) => ref.endsWith('.tempt') || !!(optionOf(ref)?.move && !optionOf(ref)!.correct);

describe('the texts of i11', () => {
  it('exist in both languages, and none is left over', () => {
    expect(mine.filter((k) => !texts[k]?.en.trim() || !texts[k]?.vi.trim())).toEqual([]);
    expect(Object.keys(texts).filter((k) => k.startsWith('i11') && !used.has(k))).toEqual([]);
  });

  it('use the notation of the learner: no internal square name, no placeholder; cards are short enough for a phone', () => {
    for (const k of mine)
      for (const l of languages) {
        expect(text(k, l), `${k} ${l}`).not.toMatch(/\b[a-i][0-9]\b/);
        expect(text(k, l), `${k} ${l}`).not.toMatch(/TODO|[{}]/);
        if (k.endsWith('.text')) expect(text(k, l).length, `${k} ${l}`).toBeLessThanOrEqual(270);
      }
  });

  it('every text of an exercise has its proof: lines, a claim of its own, or no claim at all', () => {
    expect(special.filter((k) => !LINES[k] && !SAYS[k] && !PLAIN.includes(k))).toEqual([]);
    expect([...Object.keys(LINES), ...Object.keys(SAYS), ...PLAIN].filter((k) => !used.has(k))).toEqual([]);
    expect(PLAIN.filter((k) => LINES[k] || SAYS[k])).toEqual([]);
    for (const [ref, facts] of Object.entries(SAYS)) expect(facts().map((x, i) => (x ? 'true' : `${ref} #${i} is false`)).filter((x) => x !== 'true')).toEqual([]);
  });

  it('every move a text names is on the board, in both languages', () => {
    expect(mine.filter((k) => named(k, 'en').length + named(k, 'vi').length > 0 && !LINES[k])).toEqual([]);
    const bad: string[] = [];
    for (const [ref, lines] of Object.entries(LINES))
      for (const l of languages) {
        const want = [...new Set(lines.flatMap((x) => plies(ref, x).filter((s) => s.named).map((s) => formatMove(mv(s.p, s.k), s.p, 'traditional', l))))].sort();
        if (named(ref, l).join() !== want.join()) bad.push(`${ref} (${l}): the text has ${named(ref, l)}, the line ${want}`);
      }
    expect(bad).toEqual([]);
  });

  it('a suggested continuation holds: within four or six plies the learner is less than a Soldier down, and the opponent gives nothing away', () => {
    const bad: string[] = [];
    for (const [ref, lines] of Object.entries(LINES)) {
      if (!/\.(key|purpose|early|done|a|x)$/.test(ref)) continue;
      for (const line of lines) {
        const all = plies(ref, line);
        const me = all[0].p.turn;
        const start = materialBalance(all[0].p.board, me);
        for (const s of all) {
          const ok = s.p.turn !== me ? keeps(s.p, s.k, 4, 1.5) : [3, 5].some((depth) => !searchAtLeast(after(s.p, s.k), 1 - start, { depth }).value);
          if (!ok) bad.push(`${ref}: ${s.k}`);
        }
      }
    }
    expect(bad).toEqual([]);
  }, 120_000);

  it('a text about a wrong move is about the move of the exercise and names the reply that wins at least a Soldier', () => {
    const bad: string[] = [];
    for (const ref of mine.filter(wrong)) {
      const e = byId(ref.split('.')[0]);
      const first = optionOf(ref)?.move ?? (e as DecisionExercise).feedback!.temptingAlternative.move;
      for (const line of LINES[ref] ?? []) {
        const [a, b] = plies(ref, line);
        if (a.k !== first) bad.push(`${ref}: ${a.k} is not the move of the exercise (${first})`);
        if ([4, 6].some((depth) => keeps(a.p, a.k, depth))) bad.push(`${ref}: ${a.k} loses nothing`);
        if (!b) { bad.push(`${ref}: no reply`); continue; }
        // it is this reply that wins: the learner stays a Soldier or more down after it
        const before = materialBalance(a.p.board, a.p.turn);
        if (searchAtLeast(after(b.p, b.k), before - 1 + 1e-6, { depth: 4 }).value) bad.push(`${ref}: ${b.k} does not win`);
      }
      if (!LINES[ref]) bad.push(`${ref}: no line`);
    }
    expect(bad).toEqual([]);
  }, 120_000);

  /** The right moves of `right` that a text names, unless the opponent's reply in its line is written the same way. */
  const leaks = (shown: string[], lines: Ply[], right: { p: Position; k: string }[], l: Lang) => {
    const theirs = lines.filter((s) => right.length && s.p.turn !== right[0].p.turn).map((s) => formatMove(mv(s.p, s.k), s.p, 'traditional', l));
    return right.map(({ p, k }) => formatMove(mv(p, k), p, 'traditional', l)).filter((w) => shown.includes(w) && !theirs.includes(w));
  };
  it('hints and common errors name no move, and tempting texts no right one', () => {
    for (const k of mine.filter((x) => /\.hint2?$|\.error$|\.p$/.test(x) || /^i11\.(r|p|fb)\./.test(x))) for (const l of languages) expect(named(k, l), k).toEqual([]);
    for (const e of own) {
      const s = spotsOf(e)[0];
      const f = (e as DecisionExercise | LineExercise).feedback;
      if (!s || !f) continue;
      const right = accepted(s.table).map((k) => ({ p: s.p, k }));
      const ref = f.temptingAlternative.text;
      for (const l of languages) expect(leaks(named(ref, l), (LINES[ref] ?? []).flatMap((x) => plies(ref, x)), right, l), `${ref} (${l})`).toEqual([]);
    }
  });

  it('prompts of independent items (G0 and the pool) name the job, never a danger', () => {
    for (const e of own.filter((x) => x.type !== 'learn' && x.assist === 'G0'))
      for (const l of languages) expect(text((e as { prompt: string }).prompt, l), (e as { prompt: string }).prompt).not.toMatch(/threat|danger|careful|trap|dọa|nguy hiểm|cẩn thận|bẫy/i);
  });

  it('a choice with marked pieces names each of them, for a learner who cannot see the marks', () => {
    const NAMES: Record<string, Record<Lang, RegExp>> = {
      chariot: { en: /\bChariots?\b/g, vi: /Xe\b/g }, horse: { en: /\bHorses?\b/g, vi: /Mã/g }, cannon: { en: /\bCannons?\b/g, vi: /Pháo/g }, soldier: { en: /\bSoldiers?\b/g, vi: /Tốt/g },
      advisor: { en: /Advisor|cover for the General/g, vi: /Sĩ|che (?:chắn )?cho Tướng/g }, elephant: { en: /Elephant|cover for the General/g, vi: /Tượng|che (?:chắn )?cho Tướng/g },
    };
    const marked = own.filter((e): e is ChoiceExercise => e.type === 'choice' && !!e.highlight);
    expect(marked.map((e) => e.id)).toEqual(['i11l1-03', 'i11l1-04', 'i11l2-03', 'i11l3-04', 'i11l4-04']);
    for (const e of marked) for (const l of languages) {
      const said = [e.prompt, ...e.options.flatMap((o) => (o.text ? [o.text] : []))].map((k) => text(k, l)).join(' ');
      const p = positionOf(e);
      const kinds = new Set(e.highlight!.map((s) => { const x = p.board[p.board.findIndex((_, i) => squareName(i) === s)]!; return `${x.type} ${x.color}`; }));
      // a piece of each side: the word stands there twice
      for (const type of new Set([...kinds].map((k) => k.split(' ')[0]))) expect(said.match(NAMES[type][l])?.length ?? 0, `${e.id} (${l}): ${type}`).toBeGreaterThanOrEqual([...kinds].filter((k) => k.startsWith(type)).length);
    }
  });

  it('the practice games say what the partner does after the prepared moves (ruling D)', () => {
    for (const id of ['i11-g1', 'i11-g2']) {
      expect(text(`${id}.p`, 'en')).toContain('After the prepared moves, your partner only avoids losing material: it adds no pressure of its own.');
      expect(text(`${id}.p`, 'vi')).toContain('Sau các nước đã chuẩn bị, bạn tập chỉ tránh mất quân: nó không tự tạo thêm sức ép.');
    }
  });
});
