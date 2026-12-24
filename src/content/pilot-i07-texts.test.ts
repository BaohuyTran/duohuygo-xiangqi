// Unit i07 (S3.6.c): what the bilingual texts must say. Every move a text relies on is named in the learner's notation of its language: the threat and
// an answer of a defence, the line of a faster attack, and a reply that refutes a wrong move. A text shown before a retry never names a right move.
// The chess of these lines is proven in pilot-i07.test.ts, pilot-i07-defence.test.ts and pilot-i07-task.test.ts. Run one item with `-t "i07-c05:"`.
import { describe, expect, it } from 'vitest';
import { legalMoves, makeMove, type Position } from '../engine';
import { positionOf } from '../lessons/answers';
import { formatMove } from '../notation/format';
import { flip } from './i04-patterns';
import { escapes } from './i06-patterns';
import type { ChoiceExercise, CombinationExercise, DecisionExercise, LineExercise, MoveExercise, PlayExercise } from './types';
import { i07, own, pool, practice, byId, texts, languages, keyOf, mv, after, punishers, classesOf, misconceptionOf, threatened, threatsIn } from './i07-test-lib';

const text = (ref: string, l: 'en' | 'vi') => texts[ref]?.[l] ?? '';
const write = (p: Position, k: string, l: 'en' | 'vi') => formatMove(mv(p, k), p, 'traditional', l);
const both = (p: Position, k: string) => languages.map((l) => write(p, k, l)).join(' · ');
const step = (s: { from: string; to: string }) => `${s.from}-${s.to}`;
/** The position after several moves. */
const line = (p: Position, ...ks: string[]) => ks.reduce(after, p);

/** `ref` names the move `k` of `p` in both languages. */
function names(ref: string, p: Position, k: string, what: string) {
  for (const l of languages) expect(text(ref, l), `${ref} (${l}) names ${what} (${both(p, k)})`).toContain(write(p, k, l));
}
/** `ref` names at least `n` of the moves `ks` of `p`, the same ones in both languages. */
function namesSome(ref: string, p: Position, ks: string[], what: string, n = 1) {
  const found = ks.filter((k) => languages.every((l) => text(ref, l).includes(write(p, k, l))));
  expect(found.length, `${ref} names ${n} of: ${what} (${ks.map((k) => both(p, k)).join(' or ')})`).toBeGreaterThanOrEqual(n);
}
/** `ref` does not name the moves `ks` of `p`, unless a move it must name is written the same way. */
function hides(ref: string, p: Position, ks: string[], allowed: string[][]) {
  languages.forEach((l, i) => {
    for (const k of ks) if (!allowed[i].includes(write(p, k, l))) expect(text(ref, l), `${ref} (${l}) gives the answer ${write(p, k, l)} away`).not.toContain(write(p, k, l));
  });
}
/** `ref` answers the wrong move `k`: it names a reply that refutes it, and no right move. */
function refutes(ref: string, p: Position, k: string, right: string[], replies = punishers(p, k)) {
  const q = after(p, k);
  namesSome(ref, q, replies, 'a reply that refutes the move');
  hides(ref, p, right, languages.map((l) => [write(p, k, l), ...replies.map((r) => write(q, r, l))]));
}
/** `ref` names the threat: the mating move, the first move of a mate in two, or one of the threatened captures. */
const namesThreat = (ref: string, p: Position) => namesSome(ref, flip(p), threatsIn(p).moves, 'the threat');
const accepted = (e: DecisionExercise) => e.table.filter((r) => r.class === 'target').map((r) => r.move);

const used = new Set<string>();
const collect = (x: unknown): void => {
  if (typeof x === 'string') {
    if (x.startsWith('i07') && x.includes('.') && !/^i07\.m\d$/.test(x)) used.add(x);
  } else if (x && typeof x === 'object') Object.values(x).forEach(collect);
};
collect(i07);
collect(pool);

describe('the texts of i07', () => {
  it('exist in both languages, and none is left over', () => {
    expect([...used].filter((k) => !texts[k]?.en.trim() || !texts[k]?.vi.trim())).toEqual([]);
    expect(Object.keys(texts).filter((k) => k.startsWith('i07') && !used.has(k))).toEqual([]);
  });

  it('use the notation of the learner: no internal square name, no placeholder', () => {
    for (const k of used)
      for (const l of languages) {
        expect(text(k, l), `${k} ${l}`).not.toMatch(/\b[a-i][0-9]\b/);
        expect(text(k, l), `${k} ${l}`).not.toMatch(/TODO|[{}]/);
      }
  });

  it('name no colour where both colours use them (prompts, hints, shared feedback, reasons)', () => {
    for (const k of [...used].filter((x) => /^i07\.(p|h|fb|r)\./.test(x)))
      for (const l of languages) expect(text(k, l), `${k} ${l}`).not.toMatch(/\b(red|black)\b|đỏ|đen/i);
  });

  it('independent prompts name no threat, piece or method (03 §4.2)', () => {
    for (const e of [...pool, ...practice.filter((x) => x.assist === 'G0')])
      for (const l of languages)
        expect(text((e as { prompt: string }).prompt, l), e.id).not.toMatch(/chariot|horse|cannon|general|threat|defend|stop|block|trade|exchange|counter|\bxe\b|\bmã\b|pháo|tướng|dọa|ngăn|chặn|đổi|phản/i);
  });
});

describe('cards', () => {
  const card = (id: string) => ({ p: positionOf(byId(id)), ref: `${id}.text` });
  it('i07l1-01 (i07.m1): the threat, the one move that stops it, and the attack that goes on', () => {
    const { p, ref } = card('i07l1-01');
    namesThreat(ref, p);
    names(ref, p, 'g9-e8', 'the only move that stops it');
    namesSome(ref, after(p, 'g9-e8'), punishers(p, 'g9-e8'), 'the start of the next mate');
  });
  it('i07l1-05: the first check, both answers of the General and the mate after each', () => {
    const { p, ref } = card('i07l1-05'),
      o = flip(p);
    names(ref, o, 'd3-b2', 'the first check');
    const z = after(o, 'd3-b2');
    expect(legalMoves(z).map(keyOf).sort()).toEqual(['d1-d0', 'd1-e1']);
    names(ref, z, 'd1-e1', 'the step to the middle');
    names(ref, after(z, 'd1-e1'), 'a0-a1', 'the mate after it');
    names(ref, z, 'd1-d0', 'the capture of the Soldier');
    names(ref, after(z, 'd1-d0'), 'a0-c0', 'the mate after it');
    // the next exercise of the same family is solved by d2-e1
    hides(ref, p, ['d2-e1'], [[], []]);
  });
  it('i07l2-01: the threat and the exchange that ends it', () => {
    const { p, ref } = card('i07l2-01');
    namesThreat(ref, p);
    names(ref, p, 'g9-g8', 'the exchange');
  });
  it('i07l2-04 (i07.m3): the threat, the right trade and the wrong one with its answer', () => {
    const { p, ref } = card('i07l2-04');
    namesThreat(ref, p);
    names(ref, p, 'a9-a8', 'the trade that removes the attacker');
    names(ref, p, 'b5-b8', 'the trade that does not');
    namesSome(ref, after(p, 'b5-b8'), punishers(p, 'b5-b8'), 'what follows the wrong trade');
  });
  it('i07l3-01: the threatened capture, the counter-threat, the mate if the opponent takes, and what the learner does after the best answer', () => {
    const { p, ref } = card('i07l3-01');
    names(ref, flip(p), 'g9-i7', 'the threat');
    names(ref, p, 'i6-c6', 'the counter-threat');
    names(ref, line(p, 'i6-c6', 'g9-i7'), 'c6-c9', 'the mate');
    names(ref, after(p, 'i6-c6'), 'd9-e9', 'the best answer');
    names(ref, line(p, 'i6-c6', 'd9-e9'), 'i7-i8', 'the move that saves the Cannon');
  });
  it('i07l3-04 (i07.m2): the threat, a counter-attack that comes too late, a move that holds', () => {
    const { p, ref } = card('i07l3-04'),
      t = threatened(p, 'mate1 h6-f6');
    namesThreat(ref, p);
    const slow = [...classesOf('i07l3-04', p)].filter(([k, c]) => c.cls === 'error' && misconceptionOf(p, k, t, c.mate) === 'i07.m2').map(([k]) => k);
    namesSome(ref, p, slow, 'a counter-attack that is too slow');
    namesSome(ref, p, ['g2-f2', 'i1-f1'], 'a move that holds');
  }, 120000);
  it('i07l4-01 (i07.m1): the threat, a move that stops it and loses, the move that holds', () => {
    const { p, ref } = card('i07l4-01');
    namesThreat(ref, p);
    const late = ['d9-c9', 'd9-b9', 'd9-a9', 'd9-d8', 'd9-d6'].filter((k) => languages.every((l) => text(ref, l).includes(write(p, k, l))));
    expect(late.length, `${ref} names a move that stops the mate and loses`).toBeGreaterThan(0);
    namesSome(ref, after(p, late[0]), punishers(p, late[0]), 'what it loses to');
    names(ref, p, 'd9-d7', 'the move that holds');
  });
});

describe('explanations and wrong answers', () => {
  for (const e of own.filter((x) => x.type === 'move') as MoveExercise[])
    it(`${e.id}: the threat and the answers${e.feedback ? ', and the tempting move' : ''}`, () => {
      const p = positionOf(e),
        right = [...classesOf(e.id!, p)].filter(([, c]) => c.cls === 'target').map(([k]) => k);
      names(e.explanation!, p, step(e.solution), 'the answer');
      namesSome(e.explanation!, p, right, 'the moves that hold', Math.min(2, right.length));
      namesThreat(e.explanation!, p);
      if (!e.feedback) return;
      const t = e.feedback.temptingAlternative;
      names(t.text, p, t.move, 'the tempting move');
      refutes(t.text, p, t.move, right);
    }, 120000);

  for (const e of own.filter((x) => x.type === 'decision') as DecisionExercise[])
    it(`${e.id}: ${e.explanation ? 'the threat and the answers' : ''}${e.explanation && e.feedback ? ', ' : ''}${e.feedback ? 'the tempting move and what it allows' : ''}`, () => {
      const p = positionOf(e),
        right = accepted(e);
      if (e.explanation) {
        namesThreat(e.explanation, p);
        namesSome(e.explanation, p, right, 'the moves that hold', Math.min(2, right.length));
      }
      if (!e.feedback) return;
      const t = e.feedback.temptingAlternative;
      names(t.text, p, t.move, 'the tempting move');
      refutes(t.text, p, t.move, right);
    });

  for (const e of own.filter((x) => x.type === 'choice') as ChoiceExercise[])
    it(`${e.id}: the right move, and the reply to every wrong one`, () => {
      const p = positionOf(e),
        right = e.options.find((o) => o.correct)!;
      names(right.feedback, p, right.move!, 'the right move');
      for (const o of e.options.filter((x) => !x.correct)) refutes(o.feedback, p, o.move!, [right.move!]);
    }, 120000);

  for (const e of own.filter((x) => x.type === 'combination') as CombinationExercise[])
    it(`${e.id}: the opponent's threat, the faster mate${e.feedback ? ' and the tempting check' : ''}`, () => {
      const p = positionOf(e),
        [first, reply, second] = e.solution.map(step);
      namesThreat(e.explanation!, p);
      names(e.explanation!, p, first, 'the first check');
      names(e.explanation!, line(p, first, reply), second, 'the mate');
      if (!e.feedback) return;
      const t = e.feedback.temptingAlternative;
      names(t.text, p, t.move, 'the tempting check');
      refutes(t.text, p, t.move, [first], escapes(p, mv(p, t.move), 2).map(keyOf));
    }, 120000);
});

describe('the line and the task', () => {
  it('i07l4-04: both threats and both answers; the tempting move meets only the first', () => {
    const e = byId('i07l4-04') as LineExercise,
      p = positionOf(e),
      q = line(p, 'g9-i7', 'g6-c6');
    names('i07l4-04.n1.reply', after(p, 'g9-i7'), 'g6-c6', 'the reply');
    names('i07l4-04.n1.reply', flip(q), 'c6-c9', 'the next threat');
    hides('i07l4-04.n1.reply', q, ['c9-e7'], [[], []]);
    names('i07l4-04.x', p, 'g9-i7', 'the first answer');
    names('i07l4-04.x', q, 'c9-e7', 'the second answer');
    names('i07l4-04.tempt', p, 'f8-h8', 'the tempting move');
    refutes('i07l4-04.tempt', p, 'f8-h8', ['g9-i7']);
  });

  it('i07-g1: every step names its move, every reply its threat, every refused move its refutation', () => {
    const e = byId('i07-g1') as PlayExercise,
      p1 = positionOf(e),
      p2 = line(p1, 'f8-f7', 'f6-f7'),
      p3 = line(p2, 'e8-d8', 'f7-f8');
    // without a threat of the learner's own at the end the task cannot be passed (R5), so the prompt asks for it
    expect(text('i07-g1.p', 'en')).toMatch(/threat of your own|counter-threat/i);
    expect(text('i07-g1.p', 'vi')).toMatch(/dọa lại|đòn dọa của (riêng )?(bạn|mình)/i);
    names('i07-g1.n1.f8f7', p1, 'f8-f7', 'the exchange');
    names('i07-g1.n1.reply', after(p1, 'f8-f7'), 'f6-f7', 'the recapture');
    names('i07-g1.n1.reply', flip(p2), 'f7-f8', 'the next threat');
    names('i07-g1.n2.e8d8', p2, 'e8-d8', 'the step');
    names('i07-g1.n2.e5f5', p2, 'e5-f5', 'the move that loses');
    refutes('i07-g1.n2.e5f5', p2, 'e5-f5', ['e8-d8']);
    names('i07-g1.n2.reply', after(p2, 'e8-d8'), 'f7-f8', 'the check');
    names('i07-g1.n3.d8d7', p3, 'd8-d7', 'the move that loses');
    refutes('i07-g1.n3.d8d7', p3, 'd8-d7', ['d9-e8', 'f9-e8']);
    for (const [block, n] of [['d9-e8', 'n4a'], ['f9-e8', 'n4b']]) {
      const p4 = line(p3, block, 'h9-h8');
      names(`i07-g1.n3.${block.replace('-', '')}`, p3, block, 'the block');
      names('i07-g1.n3.reply', after(p3, block), 'h9-h8', 'the Cannon move');
      names('i07-g1.n3.reply', flip(p4), 'f8-f5', 'the discovered check it prepares');
      hides('i07-g1.n3.reply', p4, ['e5-h5', 'e7-g6'], [[], []]);
      for (const k of ['e5-h5', 'e7-g6']) {
        names(`i07-g1.${n}.${k.replace('-', '')}`, p4, k, 'the counter-threat');
        // the threat it makes: the Horse joins the attack on the Cannon, or takes the Chariot
        names(`i07-g1.${n}.${k.replace('-', '')}`, flip(makeMove(p4, mv(p4, k))), k === 'e5-h5' ? 'e7-g6' : 'g6-f8', 'what it threatens');
      }
    }
  }, 120000);
});
