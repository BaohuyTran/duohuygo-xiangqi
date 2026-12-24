// Unit i08 (S3.7.a): what the bilingual texts must say. Every move a text names is listed here as part of a line from the exercise's position, and nothing
// else may look like a move: the lines are played on the board and searched. A text shown before a retry never names a right move.
import { describe, expect, it } from 'vitest';
import { materialBalance, parseFen, START_FEN, type Position } from '../engine';
import { positionOf } from '../lessons/answers';
import { formatMove } from '../notation/format';
import { accepted, after, byId, gains, i08, keeps, languages, mv, own, pool, spotsOf, texts } from './i08-test-lib';
import { searchAtLeast, someMoveGains } from './proof-search';
import type { ChoiceExercise, DecisionExercise, LineExercise } from './types';

const text = (ref: string, l: 'en' | 'vi') => texts[ref]?.[l] ?? '';
/** Everything that is written like a move. */
const MOVE = { en: /\b[KAERHCP][1-9][=+-][1-9]\b/g, vi: /(?:Tg|[XMPSTB])[1-9][.\-/][1-9]/g };
const named = (ref: string, l: 'en' | 'vi') => [...new Set(text(ref, l).match(MOVE[l]) ?? [])].sort();

const C5 = 'e2-e6 c7-e6',
  CHARIOT = 'a0-b0 b7-b0';
/** A line each text relies on, from the exercise's position (`start:` from the start position); `~` = played, not named. */
const LINES: Record<string, string[]> = {
  'i08l1-01.text': ['start: ~h2-e2 h9-g7'],
  'i08l1-03.text': ['start: ~h2-e2 ~h9-g7 ~h0-g2 ~b9-c7 e2-e6 g7-e6'],
  'i08l1-05.p': ['e2-e6'],
  'i08l1-05.a': ['~e2-e6 c7-e6'],
  'i08l1-06.purpose': ['e2-e6'],
  'i08l1-06.key': ['~e2-e6 a6-a5 b0-a2'],
  'i08l1-06.tempt': ['b2-b9 a9-b9'],
  'i08l1-07.purpose': ['i0-h0'],
  'i08l1-07.key': ['i0-h0 i9-h9 h0-h6'],
  'i08l1-07.tempt': [C5],
  'i08l1-08.p': ['e2-e6'],
  'i08l2-03.early': ['i0-h0'],
  'i08l2-03.b9c7': ['~i0-h0 b9-c7'],
  'i08l2-03.g6g5': ['~i0-h0 g6-g5'],
  'i08l2-03.purpose': ['i0-h0'],
  'i08l2-03.key': ['~i0-h0 b9-c7 b0-c2', '~i0-h0 g6-g5 b0-c2'],
  'i08l2-03.tempt': ['a0-a1 b7-b0'],
  'i08l2-04.c9e7': ['~a0-a1 c9-e7'],
  'i08l2-04.f9e8': ['~a0-a1 f9-e8'],
  'i08l2-04.purpose': ['a0-a1'],
  'i08l2-04.key': ['~a0-a1 c9-e7 a1-d1', '~a0-a1 f9-e8 a1-f1'],
  'i08l2-04.tempt': [CHARIOT],
  'i08l2-05.r.b0a2': ['b0-a2'],
  'i08l2-05.purpose': ['b0-a2', 'h6-g6'],
  'i08l2-05.key': ['b0-a2 b7-a7 h6-g6'],
  'i08l2-05.tempt': [C5],
  'i08l2-05.r.c3c4': ['c3-c4 ~c5-c4 c2-c7'],
  'i08l2-05.r.h6i6': ['h6-i6'],
  'i08l2-06.i9h9': ['~h0-g2 i9-h9'],
  'i08l2-06.c6c5': ['~h0-g2 c6-c5'],
  'i08l2-06.purpose': ['h0-g2 ~i9-h9 i0-h0'],
  'i08l2-06.key': ['~h0-g2 i9-h9 i0-h0', '~h0-g2 c6-c5 i0-h0'],
  'i08l2-06.tempt': [CHARIOT],
  'i08l2-07.key': ['a0-a1 a6-a5 a1-d1'],
  'i08l2-07.tempt': [CHARIOT],
  'i08l4-02.text': ['start: ~h2-e2 ~h9-g7 ~h0-g2 ~i9-h9 ~i0-h0 ~b9-c7 c3-c4'],
  'i08l4-03.a': ['c3-c4'],
  'i08l4-03.b': ['~e2-e6 c7-e6'],
  'i08l4-03.c': [CHARIOT],
  'i08l4-04.a': ['a1-d1'],
  'i08l4-04.b': ['~e2-e6 c7-e6'],
  'i08l4-04.c': ['~a1-b1 b7-b1'],
  'i08l4-05.purpose': ['a1-d1', 'a1-f1'],
  'i08l4-05.key': ['a1-d1 a6-a5 h0-h4'],
  'i08l4-05.tempt': ['~a1-b1 b7-b1'],
  'i08l4-06.purpose': ['c3-c4'],
  'i08l4-06.key': ['c3-c4 a6-a5 c2-d4'],
  'i08l4-06.tempt': [C5],
  'i08l4-07.c9e7': ['~a1-d1 c9-e7'],
  'i08l4-07.h7h5': ['~a1-d1 h7-h5'],
  'i08l4-07.purpose': ['a1-d1 ~c9-e7 c3-c4'],
  'i08l4-07.key': ['~a1-d1 c9-e7 c3-c4', '~a1-d1 h7-h5 c3-c4'],
  'i08l4-07.tempt': ['~a1-b1 b7-b1'],
  'i08l4-08.r.d1h1': ['d1-h1'],
  'i08l4-08.r.h4h9': ['h4-h9'],
  'i08l4-08.r.h4h2': ['h4-h2 ~h9-h2 ~e2-h2 i7-i3 ~h2-h6 ~i3-h3 ~h6-c6'],
  'i08l4-08.key': ['d1-h1 h9-h4 h1-h4'],
  'i08l4-08.tempt': ['c3-c4 h9-h4'],
  'i08-c01.p': ['e2-e6'],
  'i08-c01.a': ['~e2-e6 c7-e6'],
  'i08-c02.purpose': ['b0-c2'],
  'i08-c02.key': ['b0-c2 a6-a5 a0-a1'],
  'i08-c02.tempt': [C5],
  'i08-c03.p': ['e2-e6'],
  'i08-c03.a': ['e2-e6'],
  'i08-c03.c': ['e2-e6'],
  'i08-c03.b': ['~e2-e6 h5-e5 c0-e2'],
  'i08-c04.purpose': ['e2-e6'],
  'i08-c04.key': ['~e2-e6 h5-i5 g0-i2'],
  'i08-c04.tempt': ['h0-g2 e6-e5'],
  'i08-c05.g9e7': ['~b0-c2 g9-e7'],
  'i08-c05.c9e7': ['~b0-c2 c9-e7'],
  'i08-c05.purpose': ['b0-c2'],
  'i08-c05.key': ['~b0-c2 g9-e7 a0-a1', '~b0-c2 c9-e7 a0-a1'],
  'i08-c05.tempt': [C5],
  'i08-c06.b9c7': ['~h0-g2 b9-c7'],
  'i08-c06.g6g5': ['~h0-g2 g6-g5'],
  'i08-c06.purpose': ['h0-g2 ~b9-c7 i0-h0'],
  'i08-c06.key': ['~h0-g2 b9-c7 i0-h0', '~h0-g2 g6-g5 i0-h0'],
  'i08-c06.tempt': [CHARIOT],
  'i08-c07.key': ['a0-a1 a6-a5 a1-d1'],
  'i08-c07.tempt': ['h0-h3 h9-h3'],
  'i08-c08.r.b0a2': ['b0-a2'],
  'i08-c08.purpose': ['b0-a2'],
  'i08-c08.key': ['~b0-a2 g6-g5 a0-b0'],
  'i08-c08.tempt': [C5],
  'i08-c08.r.c3c4': ['c3-c4 ~c5-c4 c2-c7'],
  'i08-c09.h9g7': ['~i0-h0 h9-g7'],
  'i08-c09.a9a8': ['~i0-h0 a9-a8'],
  'i08-c09.early': ['i0-h0'],
  'i08-c09.purpose': ['i0-h0'],
  'i08-c09.key': ['~i0-h0 h9-g7 b0-c2', '~i0-h0 a9-a8 b0-c2'],
  'i08-c09.tempt': [C5],
  'i08-c10.a9b9': ['~h0-g2 a9-b9'],
  'i08-c10.i9h9': ['~h0-g2 i9-h9'],
  'i08-c10.purpose': ['h0-g2 ~i9-h9 i0-h0'],
  'i08-c10.key': ['~h0-g2 a9-b9 i0-h0', '~h0-g2 i9-h9 i0-h0'],
  'i08-c10.tempt': [C5],
  'i08-c11.key': ['b0-c2 h9-g7 h0-h6'],
  'i08-c11.tempt': ['a0-a1 b3-b0'],
  'i08-c11.purpose': ['b0-c2'],
  'i08-c12.purpose': ['a0-b0'],
  'i08-c12.key': ['a0-b0 g6-g5 h0-h6'],
  'i08-c12.tempt': ['h0-h7 e7-h7'],
  'i08-c13.a': ['b2-c2'],
  'i08-c13.b': ['~e2-e6 c7-e6'],
  'i08-c13.c': [CHARIOT],
  'i08-c14.a': ['a1-d1'],
  'i08-c14.b': ['~e2-e6 c7-e6'],
  'i08-c14.c': ['a1-f1 f8-f1'],
  'i08-c15.purpose': ['g3-g4'],
  'i08-c15.key': ['g3-g4 a6-a5 g2-f4'],
  'i08-c15.tempt': ['c3-c4 c5-c4'],
  'i08-c16.purpose': ['a1-d1', 'a1-f1'],
  'i08-c16.key': ['a1-d1 a6-a5 i0-h0'],
  'i08-c16.tempt': [C5],
  'i08.r.r24': ['start: ~h2-e2 ~h9-g7 ~h0-g2 ~i9-h9 ~i0-h0 ~b9-c7 h0-h4'],
};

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
    if (x.startsWith('i08') && x.includes('.') && !/^i08\.m\d$/.test(x)) used.add(x);
  } else if (x && typeof x === 'object') Object.values(x).forEach(collect);
};
collect(i08);
collect(pool);
const mine = [...used].filter((k) => !k.startsWith('i08l3') && !k.startsWith('i08-g1'));
/** Texts about a wrong move: the last named move is what makes it wrong. */
const wrong = (ref: string) => ref.endsWith('.tempt') || (byId(ref.split('.')[0]) as ChoiceExercise | undefined)?.options?.some((o) => o.move && !o.correct && o.feedback === ref);

describe('the texts of i08', () => {
  it('exist in both languages, and none is left over', () => {
    expect([...used].filter((k) => !texts[k]?.en.trim() || !texts[k]?.vi.trim())).toEqual([]);
    expect(Object.keys(texts).filter((k) => k.startsWith('i08') && !used.has(k))).toEqual([]);
  });

  it('use the notation of the learner: no internal square name, no placeholder', () => {
    for (const k of mine)
      for (const l of languages) {
        expect(text(k, l), `${k} ${l}`).not.toMatch(/\b[a-i][0-9]\b/);
        expect(text(k, l), `${k} ${l}`).not.toMatch(/TODO|[{}]/);
      }
  });

  it('every move a text names is listed, in both languages', () => {
    expect(mine.filter((k) => named(k, 'en').length + named(k, 'vi').length > 0 && !LINES[k] && !k.startsWith('i08.r.'))).toEqual([]);
    for (const [ref, lines] of Object.entries(LINES))
      for (const l of languages) {
        const want = [...new Set(lines.flatMap((x) => plies(ref, x).filter((s) => s.named).map((s) => formatMove(mv(s.p, s.k), s.p, 'traditional', l))))].sort();
        expect(named(ref, l), `${ref} (${l})`).toEqual(want);
      }
  });

  it('a suggested continuation holds: every move of either side in it is sound', () => {
    for (const [ref, lines] of Object.entries(LINES)) {
      if (!/\.(key|purpose|early|a)$|^i08-c03\.b$/.test(ref) || /^i08l1-05|^i08-c01/.test(ref)) continue;
      for (const line of lines) for (const s of plies(ref, line)) expect(keeps(s.p, s.k, 4, s.p.turn === 'red' ? 1 : 1.5), `${ref}: ${s.k}`).toBe(true);
    }
  }, 120_000);

  it('a text about a wrong move names the reply that wins at least a Soldier', () => {
    for (const [ref, lines] of Object.entries(LINES)) {
      if (!wrong(ref) || ref === 'i08-c04.tempt' || ref === 'i08l1-06.tempt') continue;
      for (const line of lines) {
        const [first, reply] = plies(ref, line);
        expect(keeps(first.p, first.k, 4), `${ref}: ${first.k}`).toBe(false);
        expect(reply.p.board[mv(reply.p, reply.k).to], `${ref}: ${reply.k} captures`).toBeTruthy();
        expect(keeps(first.p, first.k, 6), `${ref}: ${first.k} at 6 plies`).toBe(false);
        // it is this reply that wins: Red stays a Soldier or more down after it
        const [before, now] = [materialBalance(first.p.board, 'red'), after(reply.p, reply.k)];
        expect(searchAtLeast(now, before - 1 + 1e-6, { depth: 4 }).value, `${ref}: ${reply.k} wins`).toBe(false);
      }
    }
  }, 120_000);

  it('i08l1-06: C8+7 trades a Cannon for a Horse and wins nothing', () => {
    const p = positionOf(byId('i08l1-06'));
    expect([p.board[mv(p, 'b2-b9').from]!.type, p.board[mv(p, 'b2-b9').to]!.type]).toEqual(['cannon', 'horse']);
    expect([keeps(p, 'b2-b9', 4), gains(p, 'b2-b9', 4)]).toEqual([true, false]);
  });

  it('i08-c04: after H2+3 the Soldier steps next to the Cannon line and can no longer be won', () => {
    const p = after(positionOf(byId('i08-c04')), 'h0-g2', 'e6-e5');
    expect(someMoveGains(p, 4, 1)).toBe(false);
    expect(['e5', 'g5', 'h5'].map((s) => p.board[Number(s[1]) * 9 + s.charCodeAt(0) - 97]?.type)).toEqual(['soldier', 'soldier', 'cannon']);
  });

  /** The right moves of `right` that a text names, unless the opponent's reply in its line is written the same way. */
  const leaks = (shown: string[], lines: Ply[], right: { p: Position; k: string }[], l: 'en' | 'vi') => {
    const theirs = lines.filter((s) => s.p.turn === 'black').map((s) => formatMove(mv(s.p, s.k), s.p, 'traditional', l));
    return right.map(({ p, k }) => formatMove(mv(p, k), p, 'traditional', l)).filter((w) => shown.includes(w) && !theirs.includes(w));
  };
  it('hints and common errors name no right move, and tempting texts only the wrong one', () => {
    for (const e of own) {
      const all = spotsOf(e).map((s) => accepted(s.table).map((k) => ({ p: s.p, k })));
      const f = (e as DecisionExercise | LineExercise).feedback;
      const refs = [...mine.filter((k) => k.startsWith(`${e.id}.hint`)), ...(f ? [f.commonError, f.temptingAlternative.text] : [])];
      for (const ref of refs) for (const l of languages) expect(leaks(named(ref, l), (LINES[ref] ?? []).flatMap((x) => plies(ref, x)), all.flat(), l), `${ref} (${l})`).toEqual([]);
    }
    // the check itself finds a leak: the key text of an item names its right move
    const s = spotsOf(byId('i08l1-07'))[0];
    expect(leaks(named('i08l1-07.key', 'en'), plies('i08l1-07.key', LINES['i08l1-07.key'][0]), accepted(s.table).map((k) => ({ p: s.p, k })), 'en')).toEqual(['R1=2']);
  });

  it('prompts of independent items (G0 and the pool) name no threat, danger or right piece', () => {
    for (const e of own.filter((x) => x.type !== 'learn' && x.assist === 'G0'))
      for (const l of languages) {
        const ref = (e as { prompt: string }).prompt;
        if (['i08.p.dev', 'i08.p.horse', 'i08.p.char'].includes(ref) || e.type === 'choice') continue;
        expect(text(ref, l), ref).not.toMatch(/threat|attack|hang|chariot|horse|dọa|tấn công|\bxe\b|\bmã\b/i);
      }
  });
});
