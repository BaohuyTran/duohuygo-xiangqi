// Unit i10 (S3.7.c): what the bilingual texts say. Every move a text names is listed here as part of a line from the exercise's position, and every claim
// the texts make about it ("the only move", "no legal move", "checkmate", "just one point", "the win can no longer be forced", "in four moves" …) is a mark in
// that line. The test proves each mark on the board or in the complete endgame tables, and finds each phrase in both languages: a claim without a mark
// fails, and so does a mark without its phrase. Claims that name no move are proven one by one in SAYS.
import { describe, expect, it } from 'vitest';
import { gameStatus, isGeneralAttacked, legalMoves, opposite, parseSquare, pseudoLegalTargets, squareName, type Color, type Position } from '../engine';
import { positionOf } from '../lessons/answers';
import { flightPoints } from '../lessons/flight';
import { formatMove } from '../notation/format';
import { languages, texts } from './i08-test-lib';
import { after, byId, captures, fastest, flights, i10, isCheck, keyOf, mv, own, pool, resultsOf, spots, typeOf } from './i10-test-lib';
import type { ChoiceExercise, CombinationExercise, DecisionExercise, Exercise, LearnExercise, LineExercise, LineNode, PlayExercise } from './types';

type Lang = 'en' | 'vi';
const text = (ref: string, l: Lang) => texts[ref]?.[l] ?? '';
/** Everything that is written like a move. */
const MOVE = { en: /[+-]?\b[KAERHCP](?:[1-9])?[=+-][1-9]\b/g, vi: /(?:Tg|[XMPSTB])[1-9st][.\-/][1-9]/g };
const named = (ref: string, l: Lang) => [...new Set(text(ref, l).match(MOVE[l]) ?? [])].sort();

/**
 * The lines a text relies on, from the exercise's position. `~` = played, not named in the text. Marks after a move (or alone: about the position itself):
 * `!` the only legal move · `*` the only move that wins · `#` checkmate · `=` no legal move and no check · `^` the game is over · `+` check · `o` no check ·
 * `&` every reply is answered by the next move of the line · `?` after it nobody can force a win · `<` its player wins by force · `>n` it wins in n moves
 * (`>` alone: it wins, but slower) · `|n` the fastest win takes n · `:n` / `@n` the General of the opponent / of the player can go to n points after it.
 */
const LINES: Record<string, string[]> = {
  'i10l1-01.text': ['d8-d9! d6-d7='],
  'i10l1-02.text': ['h7-g7* f9-e9 g7-f7'],
  'i10l1-10.text': ['d1-d0 c2-d2=', 'd2-e1?'],
  'i10l1-04.x': ['f1-e1:1 d8-d9! c7-c8='],
  'i10l1-05.hint': [':0'],
  'i10l1-05.key': ['~f0-e0='],
  'i10l1-05.tempt': ['d7-c7>'],
  'i10l1-06.hint': ['~f2-f1+ ~e1-f1', '~f2-e2+ ~e1-e2', '~d9-d8o'],
  'i10l1-06.purpose': ['d9-d8'],
  'i10l1-06.key': ['~d9-d8 e1-e0! f2-f1='],
  'i10l1-06.tempt': ['f2-f1 e1-f1?'],
  'i10l1-07.p': ['~e0-f0*'],
  'i10l1-07.key': ['~e0-f0 f8-e8 g7-f7'],
  'i10l1-07.tempt': ['g7-f7+ f8-f7?'],
  'i10l1-08.purpose': ['f9-f8:0 ~f0-e1!'],
  'i10l1-08.key': ['~f9-f8 f0-e1! f8-e8 e0-f0 d1-e1^'],
  'i10l1-08.tempt': ['d1-e1+ e0-d0?'],
  'i10l1-09.purpose': ['e8-e7?'],
  'i10l1-09.key': ['~e8-e7 f1-f2?'],
  'i10l1-09.tempt': ['e8-e9 c8-d8<'],
  'i10l2-01.text': ['=o'],
  'i10l2-02.text': ['c8-c9?', 'c8-d8>2'],
  'i10l2-03.x': ['i8-h8& ~f8-f9 h8-g8=', 'i8-h8& ~f8-f7 h8-g8='],
  'i10l2-04.x': ['e3-e2 d1-d0! e2-e1='],
  'i10l2-05.key': ['~b7-c7& e9-f9 c7-d7', '~b7-c7& e9-e8 c7-d7'],
  'i10l2-05.tempt': ['b7-b8>6', '|4'],
  'i10l2-05.done': ['~b7-c7 ~e9-f9 ~c7-d7 ~f9-e9 ~d7-d8 ~e9-f9 ~d8-e8='],
  'i10l2-06.p': ['~f2-e2*'],
  'i10l2-06.purpose': ['f2-e2:0'],
  'i10l2-06.key': ['~f2-e2 d0-e1! e2-e1+'],
  'i10l2-06.tempt': ['f2-f1 d1-d2?'],
  'i10l2-07.purpose': ['~e1-f0@2'],
  'i10l2-07.key': ['~e1-f0 e9-f9?'],
  'i10l2-07.tempt': ['d0-d1 e2-e1+& ~d1-d0 e9-e8='],
  'i10l2-08.purpose': ['~b1-c1 ~e1-f0 ~b0-c0#'],
  'i10l2-08.key': ['~b1-c1 d0-e0 c1-d1', '~b1-c1 ~e1-f0 b0-c0#', '~b1-c1 ~e1-f2 b0-c0#', '~b1-c1 ~e1-d2 b0-c0#'],
  'i10l2-08.tempt': ['~b0-c0+ d0-e0?'],
  'i10l3-01.text': ['#+'],
  'i10l3-02.text': ['e7-d7+ ~d8-d7', 'e7-e8+ ~d8-e8', 'f1-e1:1>3'],
  'i10l3-03.x': ['b5-f5 f8-f9! f5-f7#'],
  'i10l3-04.p': ['~c1-c3o'],
  'i10l3-04.hint': ['~c1-d1+ ~d2-d1'],
  'i10l3-04.x': ['c1-c3& ~c4-e2 c3-d3#+'],
  'i10l3-05.key': ['~d7-e7 e9-d9! e7-e8='],
  'i10l3-05.tempt': ['d7-d9+ e8-d9?'],
  'i10l3-06.a': ['d8-e8& ~c4-e2 c3-f3#'],
  'i10l3-06.b': ['c3-f3+>4 f2-e2'],
  'i10l3-06.c': ['c3-c4>4 f2-e2'],
  'i10l3-06.d': ['c3-c0>5'],
  'i10l3-07.purpose': ['e8-d8'],
  'i10l3-07.key': ['~e8-d8 d1-d0! g1-e1='],
  'i10l3-07.tempt': ['g1-e1 d2-e1?'],
  'i10l3-08.purpose': ['f0-e0 e9-d9!'],
  'i10l3-08.key': ['~f0-e0 e9-d9 f3-d3+ e8-d7 d3-d7#'],
  'i10l3-08.tempt': ['f3-f9+ e8-f9?'],
  'i10l4-01.text': ['d6-d7+:3?', 'f0-e0o:1>2'],
  'i10l4-02.text': ['d7-d8o:0>3', 'd7-e7+>5', 'd7-d9+ e9-d9'],
  'i10l4-03.p': ['~f0-e0:1', '~b9-c9:1'],
  'i10l4-03.purpose': ['~f0-e0:1', '~b9-c9:1'],
  'i10l4-03.key': ['f0-e0 d8-d9! c7-c8=', '~b9-c9 ~d8-e8!'],
  'i10l4-03.tempt': ['c7-d7+ d8-d7?'],
  'i10l4-04.p': ['~b2-b1:0'],
  'i10l4-04.purpose': ['b2-b1'],
  'i10l4-04.key': ['~b2-b1 e2-g0 b1-b3 f2-f1 b3-f3#'],
  'i10l4-04.tempt': ['b2-e2+ c0-e2?'],
  'i10l4-05.a': ['d1-e1:0'],
  'i10l4-05.b': ['c8-d8+ d9-e9?'],
  'i10l4-05.c': ['c8-c9+ d9-e9?'],
  'i10l4-05.d': ['b8-b9 d9-e9?'],
  'i10l4-06.hint': ['~f8-e8 ~a2-c0 ~e9-d9+:0'],
  'i10l4-06.purpose': ['f8-e8 ~a2-c0 ~e9-d9+'],
  'i10l4-06.key': ['~f8-e8& ~a2-c0 e9-d9#'],
  'i10l4-06.tempt': ['e9-e0+ d0-e0?'],
  'i10l4-07.p': ['~c2-c1:0', '~c2-d2:0'],
  'i10l4-07.purpose': ['c2-c1', 'c2-d2'],
  'i10l4-07.key': ['c2-d2 f0-e1! b0-c0', '~c2-c1 ~f0-e1!'],
  'i10l4-07.tempt': ['b0-c0+ d0-d1?'],
  'i10l4-08.purpose': ['~f7-e7+:1'],
  'i10l4-08.key': ['~f7-e7 d7-d8! e7-e8+'],
  'i10l4-08.tempt': ['e0-e1 d7-d8?'],
};

/** The words of every mark. A text has the words exactly when one of its lines has the mark. */
const PHRASES: [mark: string, en: RegExp, vi: RegExp][] = [
  ['!', /only (legal )?move\b|only one legal move|can only play|must (play|move)/, /nước duy nhất của|chỉ có một nước đi|chỉ có thể đi|buộc phải đi/],
  ['*', /only winning move|only one move still wins/i, /nước duy nhất thắng|nước thắng duy nhất|chỉ còn một nước thắng/i],
  ['#', /checkmate|give mate/, /chiếu bí/],
  ['=', /no legal move/, /hết nước đi/],
  ['+', /(?<!no |giving |isn’t in )\bcheck(?!mate)/i, /(?<!không |không cần |không bị )chiếu(?! bí)/i],
  ['o', /no check|without giving check|isn’t in check|quiet/, /không chiếu|không cần chiếu|không bị chiếu|mà không chiếu/],
  ['&', /whatever|whichever|either way/i, /(^|\s)dù\s/i],
  ['?', /can no longer be forced|can’t force a win/, /không còn cách nào ép thắng|không thể ép thắng/],
  ['<', /can force a win/, /có thể ép thắng/],
  [':0', /no point to go to/, /không còn điểm nào/],
  [':1', /just one point/, /chỉ còn một điểm|chỉ để lại một điểm/],
  ['@2', /two points to go to/, /vẫn còn hai điểm/],
  [':3', /all three marked points/, /cả ba điểm được đánh dấu/],
];
const NUMBERS: Record<string, number> = { two: 2, three: 3, four: 4, five: 5, six: 6, hai: 2, ba: 3, bốn: 4, năm: 5, sáu: 6, 12: 12 };
/** The numbers of moves a text names. */
const counts = (s: string, l: Lang): number[] => {
  const found = l === 'en' ? s.matchAll(/\b(two|three|four|five|six|12) moves|instead of (\w+)/gi) : s.matchAll(/(?:^|\s)(hai|ba|bốn|năm|sáu|12) nước|thay vì (\S+?)[.,]/gi);
  return [...new Set([...found].map((m) => NUMBERS[(m[1] ?? m[2]).toLowerCase()]))].sort((a, b) => a - b);
};

interface Ply {
  p: Position;
  k: string;
  named: boolean;
  marks: string[];
}
/** The plies of a line; a token without a move is about the position itself. */
function plies(ref: string, line: string): Ply[] {
  let p = positionOf(byId(ref.split('.')[0]));
  return line.split(' ').map((s) => {
    const [, tilde, k, rest] = s.match(/^(~?)((?:[a-i]\d-[a-i]\d)?)(.*)$/)!;
    const ply = { p, k, named: !!k && !tilde, marks: rest.match(/[:@|]\d|>\d*|\D/g) ?? [] };
    if (k) p = after(p, k);
    return ply;
  });
}
const over = (p: Position) => gameStatus(p).kind;
/** How many points the General of `c` can go to. */
const room = (p: Position, c: Color) => flightPoints(p, c).length;

/** Is a mark true? `next` = the next move of the learner in the line. */
function holds({ p, k, marks }: Ply, mark: string, next?: Ply): boolean {
  const q = k ? after(p, k) : p;
  const n = Number(mark.slice(1));
  const result = k ? resultsOf(p).get(k)! : undefined;
  switch (mark[0]) {
    case '!':
      return legalMoves(p).length === 1;
    case '*':
      return [...resultsOf(p)].filter(([, x]) => x > 0).map(([m]) => m).join() === k;
    case '#':
      return over(q) === 'checkmate';
    case '=':
      return over(q) === 'stalemate';
    case '^':
      return ['checkmate', 'stalemate'].includes(over(q));
    case '+':
      return isGeneralAttacked(q.board, q.turn);
    case 'o':
      return !isGeneralAttacked(q.board, q.turn);
    case '&':
      return legalMoves(q).every((r) => {
        const s = after(q, keyOf(r));
        const end = next!.marks.find((m) => m === '#' || m === '=');
        if (!legalMoves(s).some((m) => keyOf(m) === next!.k)) return false;
        return end ? over(after(s, next!.k)) === (end === '#' ? 'checkmate' : 'stalemate') : resultsOf(s).get(next!.k) === fastest(s);
      });
    case '?':
      return result === 0;
    case '<':
      return result! > 0;
    case '>':
      return n ? result === n : result! > fastest(p);
    case '|':
      return fastest(p) === n;
    case ':':
      return room(q, opposite(p.turn)) === n;
    case '@':
      return room(q, p.turn) === n;
    default:
      throw new Error(`${marks} ${mark}`);
  }
}
/** Everything wrong with what a text says about its lines. */
function problems(ref: string, say: (l: Lang) => string, lines: string[]): string[] {
  const bad: string[] = [];
  const all = lines.map((x) => plies(ref, x));
  for (const line of all) line.forEach((s, i) => s.marks.forEach((m) => !holds(s, m, line[i + 2]) && bad.push(`${ref} ${s.k}: ${m} is not true`)));
  const marks = all.flat().flatMap((s) => s.marks);
  for (const l of languages) {
    const t = say(l);
    const want = [...new Set(all.flat().filter((s) => s.named).map((s) => formatMove(mv(s.p, s.k), s.p, 'traditional', l)))].sort();
    const has = [...new Set(t.match(MOVE[l]) ?? [])].sort();
    if (has.join() !== want.join()) bad.push(`${ref} (${l}): the text names ${has}, the lines ${want}`);
    for (const [mark, en, vi] of PHRASES) {
      const phrase = (l === 'en' ? en : vi).test(t.normalize('NFC'));
      if (phrase !== marks.includes(mark)) bad.push(`${ref} (${l}): ${phrase ? 'the text claims' : 'the text does not say'} ${mark}`);
    }
    const numbers = [...new Set(marks.filter((m) => /^[>|]\d/.test(m)).map((m) => Number(m.slice(1))))].sort((a, b) => a - b);
    if (counts(t, l).join() !== numbers.join()) bad.push(`${ref} (${l}): the text counts ${counts(t, l)} moves, the lines ${numbers}`);
  }
  return bad;
}

const used = new Set<string>();
const collect = (x: unknown): void => {
  if (typeof x === 'string') {
    if (x.startsWith('i10') && x.includes('.') && !/^i10\.m\d$/.test(x)) used.add(x);
  } else if (x && typeof x === 'object') Object.values(x).forEach(collect);
};
collect(i10);
collect(pool);
const mine = [...used];
/** Texts of one exercise; the others are shared (`i10.n.*` prompts, `i10.r.*` reasons: proven in checkSpot, `i10.fb.*` general advice). */
const special = mine.filter((k) => /^i10(l\d-\d\d|-g1)\./.test(k));

const at = (id: string, ...ks: string[]) => after(positionOf(byId(id)), ...ks);
const points = (p: Position, c: Color) => flightPoints(p, c).map(squareName).sort().join(' ');
const type = (p: Position, s: string) => p.board[parseSquare(s)]?.type;
/** The squares of the pieces that can move, the side to move given. */
const movers = (p: Position, turn: Color = p.turn) => [...new Set(legalMoves({ ...p, turn }).map((m) => squareName(m.from)))].sort().join(' ');
/** The piece on `s` may not move, because its General would be attacked. */
const pinned = (p: Position, s: string) => {
  const from = parseSquare(s);
  const { color } = p.board[from]!;
  return pseudoLegalTargets(p.board, from).length > 0 && !movers(p, color).includes(s);
};
const gone = (p: Position, s: string): Position => ({ ...p, board: p.board.map((x, i) => (squareName(i) === s ? null : x)) });
/** Can `color`, to move, take the piece on `s`? */
const takes = (p: Position, color: Color, s: string) => legalMoves({ ...p, turn: color }).some((m) => squareName(m.to) === s);
const right = (id: string) => [...resultsOf(at(id))].filter(([, n]) => n === fastest(at(id))).map(([k]) => k);

/** Claims that name no move, or say more than the marks of a line. */
const SAYS: Record<string, () => boolean[]> = {
  // Black has no forced win yet, only the Soldier can take the Advisor, and on e1 it no longer can
  'i10l1-10.text': () => {
    const p = at('i10l1-10');
    return [Math.max(...resultsOf(p).values()) === 0, captures(at('i10l1-10', 'd1-d0'), 'c2-d2') && type(p, 'c2') === 'soldier' && type(p, 'd2') === 'advisor', !takes(after(p, 'd2-e1'), 'black', 'e1')];
  },
  // the Soldier covers one side, on the other the Generals would face each other
  'i10l1-03.x': () => {
    const p = at('i10l1-03');
    return [points(p, 'black') === 'e7 e9', points(gone(p, 'g8'), 'black') === 'e7 e9 f8', points(gone(p, 'd1'), 'black').includes('d8')];
  },
  'i10l1-04.p': () => [typeOf(at('i10l1-04'), right('i10l1-04')[0]) === 'general'],
  // K must be kept off the middle file
  'i10l1-04.hint': () => [points(at('i10l1-04'), 'black') !== points(at('i10l1-04', 'f1-e1'), 'black'), points(at('i10l1-04', 'f1-e1'), 'black') === 'd9'],
  'i10l1-05.p': () => [takes(at('i10l1-05'), 'black', 'd7'), fastest(at('i10l1-05')) === 1],
  'i10l1-05.hint': () => [movers({ ...at('i10l1-05'), turn: 'black' }) === 'e8'],
  'i10l1-05.purpose': () => [pinned(at('i10l1-05', 'f0-e0'), 'e8'), movers(at('i10l1-05', 'f0-e0')) === ''],
  'i10l1-05.tempt': () => [!takes(at('i10l1-05', 'd7-c7'), 'black', 'c7')],
  // on the same file, still in the way of Red's General
  'i10l1-06.purpose': () => [!points(at('i10l1-06', 'd9-d8'), 'red').includes('d'), points(gone(at('i10l1-06', 'd9-d8'), 'd8'), 'red').includes('d')],
  'i10l1-07.purpose': () => {
    const q = at('i10l1-07', 'e0-f0');
    return [pinned(q, 'f7'), !takes({ ...after(q, 'f8-e8', 'g7-f7') }, 'black', 'f7'), !takes({ ...after(q, 'f8-f9', 'g7-f7') }, 'black', 'f7')];
  },
  'i10l1-08.purpose': () => [room(at('i10l1-08'), 'red') === 0, type(at('i10l1-08', 'f9-f8'), 'f0') === 'advisor'],
  'i10l1-08.key': () => [pinned(at('i10l1-08', 'f9-f8', 'f0-e1', 'f8-e8'), 'e1')],
  'i10l1-09.tempt': () => [room(at('i10l1-09', 'e8-e9', 'c8-d8'), 'black') < room(at('i10l1-09'), 'black')],
  'i10l2-02.text': () => [at('i10l2-02', 'c8-c9')].map((q) => legalMoves({ ...q, turn: 'red' }).filter((m) => squareName(m.from) === 'c9').every((m) => squareName(m.to)[1] === '9')),
  'i10l2-03.hint': () => [right('i10l2-03').join() === 'i8-h8'],
  // the Soldier d3 takes the point in front of the General, the other one does not
  'i10l2-04.hint': () => {
    const p = at('i10l2-04');
    return [points(p, 'red') === 'd0 e1', points(gone(p, 'd3'), 'red') === 'd0 d2 e1', points(gone(p, 'e3'), 'red') === 'd0 e1', right('i10l2-04').join() === 'e3-e2'];
  },
  // a reply after each of the first three moves, none after the fourth
  'i10l2-05.p': () => {
    const depths = (n: LineNode, d: number): number[] => (n.kind === 'leaf' ? [d] : n.kind === 'learner' ? Object.values(n.next ?? {}).flatMap((x) => depths(x, d + 1)) : n.replies.flatMap((r) => depths(r.next, d)));
    return [new Set(depths((byId('i10l2-05') as LineExercise).root, 0)).size === 1, depths((byId('i10l2-05') as LineExercise).root, 0)[0] === 4];
  },
  'i10l2-05.purpose': () => [right('i10l2-05').join() === 'b7-c7'],
  'i10l2-05.done': () => {
    const ends = (n: LineNode, p: Position): Position[] =>
      n.kind === 'leaf' ? [p] : n.kind === 'learner' ? Object.entries(n.next ?? {}).flatMap(([k, x]) => ends(x, after(p, k))) : n.replies.flatMap((r) => ends(r.next, after(p, r.move)));
    const all = ends((byId('i10l2-05') as LineExercise).root, at('i10l2-05'));
    return [all.length > 1, ...all.map((p) => over(p) === 'stalemate')];
  },
  'i10l2-06.purpose': () => [movers(at('i10l2-06', 'f2-e2')) === 'd0'],
  'i10l2-06.key': () => [captures(at('i10l2-06', 'f2-e2', 'd0-e1'), 'e2-e1')],
  'i10l2-07.purpose': () => [right('i10l2-07').length === 0, takes(at('i10l2-07'), 'black', 'e1'), !takes(at('i10l2-07', 'e1-f0'), 'black', 'f0')],
  // only the General can move then, forward or back
  'i10l2-07.tempt': () => [at('i10l2-07', 'd0-d1', 'e2-e1')].flatMap((q) => [movers(q) === 'd1', points(q, 'red') === 'd0 d2', type(at('i10l2-07'), 'e1') === 'advisor']),
  'i10l2-08.purpose': () => [type(at('i10l2-08'), 'b0') === 'soldier', type(at('i10l2-08'), 'b1') === 'soldier'],
  // the Elephant cannot step between, the General takes the middle file; the rest: pilot-i10-unit "i10 cards"
  'i10l3-01.text': () => [movers(at('i10l3-01')) === '', pseudoLegalTargets(at('i10l3-01').board, parseSquare('a7')).length > 0, points(gone(at('i10l3-01'), 'e0'), 'black').includes('e8')],
  'i10l3-03.p': () => [pinned(at('i10l3-03', 'b5-f5'), 'f7')],
  'i10l3-03.hint': () => [type(at('i10l3-03'), 'f8') === 'general' && type(at('i10l3-03'), 'f7') === 'advisor'],
  'i10l3-03.x': () => [pinned(at('i10l3-03', 'b5-f5'), 'f7')],
  'i10l3-04.p': () => [typeOf(at('i10l3-04'), 'c1-c3') === 'chariot'],
  'i10l3-04.x': () => [!takes(at('i10l3-04', 'c1-c3', 'c4-e2', 'c3-d3'), 'red', 'd3')],
  'i10l3-05.hint': () => [takes(at('i10l3-05'), 'black', 'd7')],
  'i10l3-05.purpose': () => [pinned(at('i10l3-05', 'd7-e7'), 'e8'), !takes(at('i10l3-05', 'd7-e7'), 'black', 'e7')],
  'i10l3-05.key': () => [captures(at('i10l3-05', 'd7-e7', 'e9-d9'), 'e7-e8')],
  'i10l3-06.p': () => {
    const e = byId('i10l3-06') as ChoiceExercise;
    const all = e.options.map((o) => resultsOf(at('i10l3-06')).get(o.move!)!);
    return [e.options.length === 4, all.every((n) => n > 0), all.filter((n) => n === 2).length === 1];
  },
  'i10l3-06.a': () => [points(at('i10l3-06'), 'red').includes('e2'), !points(at('i10l3-06', 'd8-e8'), 'red').includes('e')],
  'i10l3-06.c': () => [type(at('i10l3-06'), 'c4') === 'elephant'],
  'i10l3-06.d': () => [type(at('i10l3-06'), 'c0') === 'elephant'],
  // one Advisor between the Generals (its pin counts when the Chariot takes the other one), the other between the Chariot and the General
  'i10l3-07.purpose': () => {
    const q = at('i10l3-07', 'e8-d8');
    const end = after(q, 'd1-d0', 'g1-e1');
    return [pinned(q, 'e1'), !pinned(gone(q, 'g1'), 'e1'), pinned(end, 'd2'), takes(gone(end, 'd8'), 'red', 'e1')];
  },
  'i10l3-07.key': () => [type(at('i10l3-07'), 'e1') === 'advisor'],
  'i10l3-08.purpose': () => [pinned(at('i10l3-08', 'f0-e0'), 'e8')],
  'i10l3-08.key': () => [type(at('i10l3-08', 'f0-e0', 'e9-d9', 'f3-d3', 'e8-d7'), 'd7') === 'advisor'],
  'i10l3-08.tempt': () => [type(at('i10l3-08'), 'f9') === 'advisor'],
  'i10l4-01.text': () => [takes(at('i10l4-01', 'd6-d7'), 'black', 'd7')],
  'i10l4-03.hint': () => [points(at('i10l4-03'), 'black') !== points(at('i10l4-03', 'f0-e0'), 'black')],
  'i10l4-03.purpose': () => ['f0-e0', 'b9-c9'].map((k) => legalMoves(at('i10l4-03', k)).length === 1),
  // one rank is open, the one behind the General
  'i10l4-04.hint': () => [points(at('i10l4-04'), 'red') === 'f1'],
  'i10l4-04.purpose': () => [movers(at('i10l4-04', 'b2-b1')) === 'e2'],
  'i10l4-05.a': () => [movers(at('i10l4-05', 'd1-e1')) === 'd7' && type(at('i10l4-05'), 'd7') === 'advisor'],
  // the General takes over the middle file from the Chariot, which is then free to check
  'i10l4-06.purpose': () => [points(at('i10l4-06', 'e9-d9'), 'red').includes('e'), !points(at('i10l4-06', 'f8-e8', 'a2-c0', 'e9-d9'), 'red').includes('e'), !points(at('i10l4-06', 'f8-e8'), 'red').includes('e')],
  'i10l4-07.purpose': () => [right('i10l4-07').sort().join() === 'c2-c1,c2-d2', type(at('i10l4-07'), 'f0') === 'advisor', ...['c2-c1', 'c2-d2'].map((k) => movers(at('i10l4-07', k)) === 'f0')],
  'i10l4-08.key': () => [captures(at('i10l4-08', 'f7-e7', 'd7-d8'), 'e7-e8') && type(at('i10l4-08'), 'e8') === 'advisor'],
  // the Elephant attacks the Chariot; twelve moves
  'i10-g1.p': () => [takes(at('i10-g1'), 'black', 'a7'), (byId('i10-g1') as PlayExercise).cap === 12],
};
/** Texts that only ask or advise, without a claim about the board. */
const PLAIN = ['i10l1-03.p', 'i10l1-06.p', 'i10l1-07.hint', 'i10l2-03.p', 'i10l2-04.p', 'i10l2-05.hint', 'i10l2-06.hint', 'i10l3-05.p', 'i10l4-06.p'];

describe('the texts of i10', () => {
  it('exist in both languages, and none is left over', () => {
    expect(mine.length).toBeGreaterThan(120);
    expect([...mine, 'combination.wrong.win', 'lesson.flightPoints'].filter((k) => !texts[k]?.en.trim() || !texts[k]?.vi.trim())).toEqual([]);
    expect(Object.keys(texts).filter((k) => k.startsWith('i10') && !used.has(k))).toEqual([]);
  });

  it('use the notation of the learner: no internal square name, no placeholder; they claim no draw', () => {
    for (const k of mine)
      for (const l of languages) {
        expect(text(k, l), `${k} ${l}`).not.toMatch(/\b[a-i][0-9]\b/);
        expect(text(k, l), `${k} ${l}`).not.toMatch(/TODO|[{}]/);
        expect(text(k, l), `${k} ${l}`).not.toMatch(/\bdraw|\bhòa\b|\bhoà\b/i);
      }
    for (const l of languages) expect(text('lesson.flightPoints', l).match(/\{\w+\}/g)).toEqual(['{n}']);
  });

  it('every text of an exercise has its proof: lines, a claim of its own, or no claim at all', () => {
    expect(special.filter((k) => !LINES[k] && !SAYS[k] && !PLAIN.includes(k))).toEqual([]);
    expect([...Object.keys(LINES), ...Object.keys(SAYS), ...PLAIN].filter((k) => !used.has(k))).toEqual([]);
    expect(PLAIN.filter((k) => LINES[k] || SAYS[k])).toEqual([]);
  });

  it('every move, every claim and every number of moves is the one on the board, in both languages', () => {
    // prompts name the number of moves of the exercise, and the task its cap and both ways to win: see below
    const bad = special.filter((k) => !k.endsWith('.p') || LINES[k]).flatMap((ref) => problems(ref, (l) => (ref.endsWith('.p') ? text(ref, l).replace(/\b(two|three|four) moves|(hai|ba|bốn) nước/gi, '') : text(ref, l)), LINES[ref] ?? []));
    expect(bad).toEqual([]);
  });

  it('claims without a move are true', () => {
    for (const [ref, facts] of Object.entries(SAYS)) expect(facts().map((x, i) => (x ? 'true' : `${ref} #${i} is false`)).filter((x) => x !== 'true')).toEqual([]);
  });

  it('the proof has teeth: a wrong claim in a text or in a line is found', () => {
    const en = (s: string) => (l: Lang) => (l === 'en' ? s : text('i10l1-04.x', 'vi'));
    const line = LINES['i10l1-04.x'];
    const good = text('i10l1-04.x', 'en');
    expect(problems('i10l1-04.x', en(good), line)).toEqual([]);
    expect(problems('i10l1-04.x', en(good.replace('K4-1', 'K4=5')), line)).toHaveLength(1);
    expect(problems('i10l1-04.x', en(good.replace('has no legal move', 'is in checkmate')), line)).toHaveLength(2);
    expect(problems('i10l1-04.x', en(good.replace('just one point', 'no point')), line)).toHaveLength(2);
    expect(problems('i10l1-04.x', en(`${good} The win can no longer be forced.`), line)).toHaveLength(1);
    expect(problems('i10l1-04.x', en(`${good} It takes four moves.`), line)).toHaveLength(1);
    expect(problems('i10l1-04.x', en(good), ['f1-e1:2 d8-d9! c7-c8#'])).toHaveLength(8);
  });

  it('prompts name the right number of moves, and the graded job', () => {
    const wrong: string[] = [];
    for (const e of own.filter((x) => x.type !== 'learn')) {
      // the neutral prompt of a check item names none (pilot-i10-unit.test.ts says when)
      const n = (e as { prompt: string }).prompt.startsWith('a03.n.') ? undefined : e.type === 'combination' ? (e as CombinationExercise).moves : e.type === 'line' ? fastest(positionOf(e)) : e.type === 'play' ? (e as PlayExercise).cap : undefined;
      // "all four moves win": the options; the line: Black answers all moves but the last
      const want = e.id === 'i10l3-06' ? [2, (e as ChoiceExercise).options.length] : n === undefined ? [] : e.type === 'line' ? [n - 1, n] : [n];
      for (const l of languages) if (counts(text((e as { prompt: string }).prompt, l), l).join() !== want.join()) wrong.push(`${e.id} ${l}`);
    }
    expect(wrong).toEqual([]);
    expect(own.filter((e) => (e as DecisionExercise).objective && typeof (e as DecisionExercise).objective === 'object').map((e) => [e.id, (e as DecisionExercise).objective])).toEqual([
      ['i10l4-03', { kind: 'restricts', target: 'd8', max: 1 }],
      ['i10l4-04', { kind: 'restricts', target: 'f2', max: 0 }],
      ['i10l4-07', { kind: 'restricts', target: 'd0', max: 0 }],
    ]);
    expect([text('i10-g1.p', 'en'), text('i10-g1.p', 'vi')].map((s) => [/checkmate|chiếu bí/.test(s), /no legal move|hết nước đi/.test(s)])).toEqual([[true, true], [true, true]]);
  });

  it('a suggested line is best play: the learner plays a fastest win, does the job that is graded or keeps the game, and the reply after "their best reply" lasts longest', () => {
    const bad: string[] = [];
    for (const [ref, lines] of Object.entries(LINES)) {
      if (!/\.(key|purpose|x|a|done)$/.test(ref)) continue;
      const e = byId(ref.split('.')[0]);
      const graded = e.type === 'decision' ? e.table.filter((r) => r.class === 'target').map((r) => r.move) : [];
      for (const line of lines) {
        const all = plies(ref, line);
        all.forEach((s, i) => {
          if (!s.k) return;
          const results = resultsOf(s.p);
          const n = results.get(s.k)!;
          const best = s.p.turn === e.side ? (i === 0 && graded.length ? graded.includes(s.k) : [...results.values()].some((x) => x > 0) ? n === fastest(s.p) : n === 0) : n === Math.min(...results.values()) || n === 0;
          // the reply that is shown only as the other case ("if Red moves the Advisor instead") may lose faster
          const aside = ref.startsWith('i10l2-08') && i === 1 && s.k !== 'd0-e0';
          if (!best && !aside) bad.push(`${ref}: ${s.k} (${n})`);
        });
      }
    }
    expect(bad).toEqual([]);
  });

  it('a text about a wrong move is about a move the exercise refuses, and names the reply that refutes it', () => {
    const bad: string[] = [];
    for (const [ref, lines] of Object.entries(LINES)) {
      const e = byId(ref.split('.')[0]);
      const wrongOption = e.type === 'choice' && (e as ChoiceExercise).options.some((o) => !o.correct && o.feedback === ref);
      if (!ref.endsWith('.tempt') && !wrongOption) continue;
      const first = wrongOption ? (e as ChoiceExercise).options.find((o) => o.feedback === ref)!.move! : (e as DecisionExercise).feedback!.temptingAlternative.move;
      for (const line of lines.map((x) => plies(ref, x)).filter((x) => x[0].k)) {
        const [a, b] = line;
        const results = resultsOf(a.p);
        if (a.k !== first) bad.push(`${ref}: ${a.k} is not the move of the exercise (${first})`);
        if (results.get(a.k)! > 0 ? results.get(a.k)! <= fastest(a.p) : !b) bad.push(`${ref}: ${a.k} is not shown to be wrong`);
        // the reply keeps what the wrong move gave away: nobody can force a win any more, or the learner now loses by force
        if (b && results.get(a.k)! <= 0 && Math.sign(resultsOf(b.p).get(b.k)!) !== Math.sign(-results.get(a.k)!)) bad.push(`${ref}: ${b.k} does not refute it`);
      }
    }
    expect(bad).toEqual([]);
  });

  it('hints and common errors name no move, and tempting texts no right one', () => {
    for (const k of mine.filter((x) => /\.hint|\.error$/.test(x) || x.startsWith('i10.r.') || x.startsWith('i10.n.') || x.endsWith('.p'))) for (const l of languages) expect(named(k, l), k).toEqual([]);
    const leaks = (id: string, ref: string, l: Lang) => {
      const p = at(id);
      const accepted = spots(byId(id)).length ? spots(byId(id))[0].table.filter((r) => r.class === 'target').map((r) => r.move) : right(id);
      // a reply of the opponent may be written like the right move (each side counts its own files)
      const theirs = (LINES[ref] ?? []).flatMap((x) => plies(ref, x)).filter((s) => s.k && s.p.turn !== p.turn).map((s) => formatMove(mv(s.p, s.k), s.p, 'traditional', l));
      return accepted.map((k) => formatMove(mv(p, k), p, 'traditional', l)).filter((m) => named(ref, l).includes(m) && !theirs.includes(m));
    };
    for (const k of special.filter((x) => x.endsWith('.tempt'))) for (const l of languages) expect(leaks(k.split('.')[0], k, l), `${k} ${l}`).toEqual([]);
    // the check itself finds a leak: the purpose of an item names its right move
    expect(leaks('i10l1-06', 'i10l1-06.purpose', 'en')).toEqual(['K4+1']);
  });

  it('prompts of independent items (G0 and the pool) name no threat, danger or idea; only the item graded by a predicate names its job', () => {
    const job = (e: Exercise) => typeof (e as DecisionExercise).objective === 'object';
    expect(own.filter((x) => x.assist === 'G0' && job(x)).map((x) => x.id)).toEqual(['i10l4-07']);
    for (const e of own.filter((x) => x.type !== 'learn' && x.assist === 'G0' && !job(x)))
      for (const l of languages) expect(text((e as { prompt: string }).prompt, l), e.id).toMatch(l === 'en' ? /^(Red|Black) to move\. (Play the best move\.|Which move is best\?|Win in (two|three) moves\.)$/ : /^(Đến lượt (Đỏ|Đen)|Đỏ đi|Đen đi)\. (Hãy đi nước tốt nhất\.|Nước nào là tốt nhất\?|Thắng trong (hai|ba) nước\.)$/);
  });

  it('cards show the points and moves they talk about from Red’s side', () => {
    for (const e of own.filter((x): x is LearnExercise => x.type === 'learn')) expect(e.side ?? 'red', e.id).toBe('red');
    expect(flights(at('i10l4-01'), 'd6-d7')).toBe(3);
    expect(isCheck(at('i10l4-02'), 'd7-d8')).toBe(false);
  });
});
