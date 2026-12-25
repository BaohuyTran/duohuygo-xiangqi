// Unit i09 (S3.7.b): what the bilingual texts must say. Every move a text names is listed here as part of a line from the exercise's position, and nothing
// else may look like a move: the lines are played on the board and searched. A text shown before a retry never names a right move.
import { describe, expect, it } from 'vitest';
import { materialBalance, parseFen, START_FEN, type Position } from '../engine';
import { positionOf } from '../lessons/answers';
import { formatMove } from '../notation/format';
import { accepted, after, keeps, languages, mv, texts } from './i08-test-lib';
import { byId, i09, own, pool, spotsOf } from './i09-test-lib';
import { searchAtLeast } from './proof-search';
import type { ChoiceExercise, DecisionExercise, LineExercise } from './types';

const text = (ref: string, l: 'en' | 'vi') => texts[ref]?.[l] ?? '';
/** Everything that is written like a move. */
const MOVE = { en: /\b[KAERHCP][1-9][=+-][1-9]\b/g, vi: /(?:Tg|[XMPSTB])[1-9][.\-/][1-9]/g };
const named = (ref: string, l: 'en' | 'vi') => [...new Set(text(ref, l).match(MOVE[l]) ?? [])].sort();

/** A line each text relies on, from the exercise's position (`start:` from the start position); `~` = played, not named. */
const LINES: Record<string, string[]> = {
  'i09l1-02.text': ['start: ~h2-e2 ~h9-g7 ~b0-c2 ~b9-c7 ~c3-c4 g6-g5'],
  'i09l1-05.key': ['~h9-g7 e2-g2 g6-g5 g2-g5 g7-f5'],
  'i09l1-05.tempt': ['a9-b9 b2-b9'],
  'i09l1-06.key': ['~b9-c7 g0-i2 a6-a5'],
  'i09l1-06.tempt': ['i9-h9 e2-e6'],
  'i09l2-01.text': ['start: ~h2-e2 ~h9-g7 ~h0-g2 i9-h9'],
  'i09l2-02.text': ['start: ~h2-e2 ~h9-g7 ~h0-g2 ~i9-h9 ~i0-h0 ~b9-c7 ~b0-c2 g9-e7'],
  'i09l2-03.c3c4': ['~i9-h9 c3-c4'],
  'i09l2-03.g3g4': ['~i9-h9 g3-g4'],
  'i09l2-03.key': ['i9-h9 b2-b9 a9-b9'],
  'i09l2-03.tempt': ['a9-a8 b2-b9'],
  'i09l2-04.key': ['~c9-e7 h0-h6 i6-i5'],
  'i09l2-04.tempt': ['a9-b9 b2-b9'],
  'i09l2-05.key': ['~g6-g5 b0-c2 a6-a5'],
  'i09l2-05.tempt': ['h7-i7 h0-h9 g7-h9 e2-e6'],
  'i09l2-06.key': ['h7-h3 b2-c2 h3-c3'],
  'i09l2-06.tempt': ['h7-h4 g2-h4'],
  'i09l2-07.key': ['a9-a8 c0-a2 a6-a5'],
  'i09l2-07.tempt': ['a9-b9 b2-b9'],
  'i09l3-01.text': ['start: ~h2-e2 ~h9-g7 ~h0-g2 ~i9-h9 ~i0-h0 ~b9-c7 ~b0-c2 ~g6-g5 ~h0-h6 h7-i7'],
  'i09l3-02.text': ['start: ~h2-e2 ~h9-g7 ~h0-g2 ~i9-h9 ~i0-h0 ~b9-c7 ~b0-c2 g6-g5 ~a0-a1 g7-f5'],
  'i09l3-03.a': ['~g7-f5 h0-h3 f5-g7'],
  'i09l3-03.b': ['~h9-i9 h0-h7'],
  'i09l3-03.c': ['a9-b9 b2-b9'],
  'i09l3-04.h0h5': ['~g7-f5 h0-h5'],
  'i09l3-04.h0h6': ['~g7-f5 h0-h6'],
  'i09l3-04.key': ['~g7-f5 b2-b3 f5-g7'],
  'i09l3-04.tempt': ['g7-h5 h0-h5'],
  'i09l3-05.key': ['~h7-i7 h6-g6 c7-b9 e2-e6 g7-e6'],
  'i09l3-05.tempt': ['g5-g4 g3-g4'],
  'i09l3-06.key': ['c7-d5 b2-b5 d5-c3'],
  'i09l3-06.tempt': ['g7-f5 f1-f5'],
  'i09l3-07.key': ['h7-i7 h6-h9 g7-h9'],
  'i09l3-07.tempt': ['h9-i9 h6-h7'],
  'i09l4-01.text': ['start: ~h2-e2 ~h9-g7 ~h0-g2 ~i9-h9 ~i0-h0 ~g6-g5 ~b2-c2 b9-a7'],
  'i09l4-02.text': ['start: ~h2-e2 ~h9-g7 ~h0-g2 ~b9-c7 i0-i1 i9-h9'],
  'i09l4-03.key': ['~b9-c7 e2-g2 g6-g5 g2-g5 g7-h5'],
  'i09l4-03.tempt': ['a9-a8 b2-b9'],
  'i09l4-04.key': ['~b9-a7 h0-h6 b7-c7'],
  'i09l4-04.tempt': ['b9-c7 c2-c6'],
  'i09l4-05.key': ['~c9-e7 b0-c2 a6-a5'],
  'i09l4-05.tempt': ['e6-e5 e4-e5'],
  'i09l4-06.h0g2': ['~h9-g7 h0-g2'],
  'i09l4-06.b0c2': ['~h9-g7 b0-c2'],
  'i09l4-06.key': ['~h9-g7 e2-c2 c6-c5'],
  'i09l4-06.tempt': ['a9-b9 b5-b9'],
  'i09l4-07.key': ['~g6-g5 i1-i0 a6-a5'],
  'i09l4-07.tempt': ['c6-c5 c4-c5'],
  'i09-c02.key': ['~b9-c7 c0-a2 a6-a5'],
  'i09-c02.tempt': ['b9-a7 b2-b6 a6-a5 b6-g6'],
  'i09-c04.key': ['~g7-e6 a0-a1 a6-a5'],
  'i09-c04.tempt': ['i9-h9 e6-a6'],
  'i09-c05.i0i1': ['~h9-g7 i0-i1'],
  'i09-c05.h0g2': ['~h9-g7 h0-g2'],
  'i09-c05.key': ['~h9-g7 d0-e1 a6-a5'],
  'i09-c05.tempt': ['a9-b9 b2-b9'],
  'i09-c06.key': ['~c6-c5 b0-a2 a6-a5'],
  'i09-c06.tempt': ['g6-g5 g4-g5'],
  'i09-c07.key': ['a9-a8 a0-a1 a6-a5'],
  'i09-c07.tempt': ['a9-b9 b2-b9'],
  'i09-c08.key': ['~c9-e7 a0-a1 a6-a5'],
  'i09-c08.tempt': ['e6-e5 e2-e5'],
  'i09-c09.h0h6': ['~c7-d5 h0-h6'],
  'i09-c09.b2b6': ['~c7-d5 b2-b6'],
  'i09-c09.key': ['~c7-d5 h0-h6'],
  'i09-c09.tempt': ['c7-b5 b2-b7'],
  'i09-c10.key': ['h9-h8 g6-g5 h8-h3 a0-a1 i7-i3'],
  'i09-c10.tempt': ['h9-h2 e2-h2'],
  'i09-c11.key': ['f5-g3 e2-f2 d9-e8'],
  'i09-c11.tempt': ['d9-e8 f6-f5'],
  'i09-c12.a': ['c6-c5'],
  'i09-c12.b': ['g7-f5 f1-f5'],
  'i09-c12.c': ['h9-i9 h0-h7'],
  'i09-c13.key': ['h7-h5 a0-b0 b7-e7'],
  'i09-c13.tempt': ['h7-i7 h0-h9 g7-h9 e2-e6'],
  'i09-c14.h0g2': ['~c6-c5 h0-g2'],
  'i09-c14.b0c2': ['~c6-c5 b0-c2'],
  'i09-c14.key': ['~c6-c5 c0-a2 a6-a5'],
  'i09-c14.tempt': ['c9-e7 d6-c6'],
  'i09-c15.key': ['h7-i7', 'i9-h9'],
  'i09-c15.tempt': ['g6-g5 h0-h7'],
  'i09-c16.b': ['~c9-e7 h6-i6'],
  'i09-c16.c': ['~a9-a8 b2-b9'],
  'i09l1-07.a': ['h9-g7'],
  'i09l1-07.b': ['~c9-e7 e2-e6 d9-e8 e6-a6'],
  'i09l1-07.c': ['~i9-i8 e2-e6'],
};

/** The loss shows only after more plies. */
const SLOW = ['i09-c02.tempt'];

interface Ply {
  p: Position;
  k: string;
  named: boolean;
}
function plies(ref: string, line: string): Ply[] {
  const start = 'start: ';
  let p = line.startsWith(start) ? parseFen(START_FEN) : positionOf(byId(ref.split('.')[0]));
  return line.replace(start, '').split(' ').map((s) => {
    const ply = { p, k: s.replace('~', ''), named: !s.startsWith('~') };
    p = after(p, ply.k);
    return ply;
  });
}

const used = new Set<string>();
const collect = (x: unknown): void => {
  if (typeof x === 'string') {
    if (x.startsWith('i09') && x.includes('.') && !/^i09\.m\d$/.test(x)) used.add(x);
  } else if (x && typeof x === 'object') Object.values(x).forEach(collect);
};
collect(i09);
collect(pool);
const mine = [...used];
/** Texts about a wrong move: the last named move is what makes it wrong. */
const wrong = (ref: string) => ref.endsWith('.tempt') || (byId(ref.split('.')[0]) as ChoiceExercise | undefined)?.options?.some((o) => o.move && !o.correct && o.feedback === ref);

describe('the texts of i09', () => {
  it('exist in both languages, and none is left over', () => {
    expect([...used].filter((k) => !texts[k]?.en.trim() || !texts[k]?.vi.trim())).toEqual([]);
    expect(Object.keys(texts).filter((k) => k.startsWith('i09') && !used.has(k))).toEqual([]);
  });

  it('use the notation of the learner: no internal square name, no placeholder', () => {
    for (const k of mine)
      for (const l of languages) {
        expect(text(k, l), `${k} ${l}`).not.toMatch(/\b[a-i][0-9]\b/);
        expect(text(k, l), `${k} ${l}`).not.toMatch(/TODO|[{}]/);
      }
  });

  it('every move a text names is listed, in both languages', () => {
    expect(mine.filter((k) => named(k, 'en').length + named(k, 'vi').length > 0 && !LINES[k] && !k.startsWith('i09.r.'))).toEqual([]);
    const bad: string[] = [];
    for (const [ref, lines] of Object.entries(LINES))
      for (const l of languages) {
        const want = [...new Set(lines.flatMap((x) => plies(ref, x).filter((s) => s.named).map((s) => formatMove(mv(s.p, s.k), s.p, 'traditional', l))))].sort();
        if (named(ref, l).join() !== want.join()) bad.push(`${ref} (${l}): the text has ${named(ref, l)}, the line ${want}`);
      }
    expect(bad).toEqual([]);
  });

  it('a suggested continuation holds: Black stays less than a Soldier down on the position of the exercise, and Red gives nothing away', () => {
    const bad: string[] = [];
    for (const [ref, lines] of Object.entries(LINES)) {
      if (!/\.(key|purpose|early|a)$/.test(ref)) continue;
      for (const line of lines) {
        const all = plies(ref, line);
        const red = materialBalance(all[0].p.board, 'red');
        for (const s of all) {
          const ok = s.p.turn === 'red' ? keeps(s.p, s.k, 4, 1.5) : !searchAtLeast(after(s.p, s.k), red + 1, { depth: 3 }).value;
          if (!ok) bad.push(`${ref}: ${s.k}`);
        }
      }
    }
    expect(bad).toEqual([]);
  }, 120_000);

  it('a text about a wrong move names the reply that wins at least a Soldier, and its line shows the capture', () => {
    const bad: string[] = [];
    for (const [ref, lines] of Object.entries(LINES)) {
      if (!wrong(ref)) continue;
      const slow = SLOW.includes(ref);
      for (const line of lines) {
        const all = plies(ref, line);
        const [first, reply] = all;
        if (!slow && [4, 6].some((depth) => keeps(first.p, first.k, depth))) bad.push(`${ref}: ${first.k} loses nothing`);
        if (!all.some((s) => s.p.turn === 'red' && s.p.board[mv(s.p, s.k).to])) bad.push(`${ref}: no capture of Red`);
        // it is this reply that wins: Black stays a Soldier or more down after it
        const before = materialBalance(first.p.board, 'black');
        if (searchAtLeast(after(reply.p, reply.k), before - 1 + 1e-6, { depth: slow ? 6 : 4 }).value) bad.push(`${ref}: ${reply.k} does not win`);
      }
    }
    expect(bad).toEqual([]);
  }, 120_000);

  /** The right moves of `right` that a text names, unless the opponent's reply in its line is written the same way. */
  const leaks = (shown: string[], lines: Ply[], right: { p: Position; k: string }[], l: 'en' | 'vi') => {
    const theirs = lines.filter((s) => s.p.turn === 'red').map((s) => formatMove(mv(s.p, s.k), s.p, 'traditional', l));
    return right.map(({ p, k }) => formatMove(mv(p, k), p, 'traditional', l)).filter((w) => shown.includes(w) && !theirs.includes(w));
  };
  it('hints and common errors name no right move, and tempting texts only the wrong one', () => {
    for (const e of own) {
      const all = spotsOf(e).map((s) => accepted(s.table).map((k) => ({ p: s.p, k })));
      const f = (e as DecisionExercise | LineExercise).feedback;
      const refs = [...mine.filter((k) => k.startsWith(`${e.id}.hint`)), ...(f ? [f.commonError, f.temptingAlternative.text] : [])];
      // a tempting text is about the first position; the same move may be right after a reply of Red
      for (const ref of refs) for (const l of languages) expect(leaks(named(ref, l), (LINES[ref] ?? []).flatMap((x) => plies(ref, x)), ref.endsWith('.tempt') ? all[0] : all.flat(), l), `${ref} (${l})`).toEqual([]);
    }
    // the check itself finds a leak: the key text of an item names its right move
    const s = spotsOf(byId('i09l2-07'))[0];
    expect(leaks(named('i09l2-07.key', 'en'), plies('i09l2-07.key', LINES['i09l2-07.key'][0]), accepted(s.table).map((k) => ({ p: s.p, k })), 'en')).toEqual(['R1+1']);
  });

  it('prompts of independent items (G0 and the pool) name no threat or danger', () => {
    for (const e of own.filter((x) => x.type !== 'learn' && x.assist === 'G0'))
      for (const l of languages) {
        const ref = (e as { prompt: string }).prompt;
        if (e.type === 'choice') continue;
        expect(text(ref, l), ref).not.toMatch(/threat|attack|hang|dọa|tấn công/i);
      }
  });
});
