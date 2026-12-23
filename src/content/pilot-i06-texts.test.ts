// Unit i06 (S3.6.b): what the bilingual texts must say. Every move a text relies on is named in the learner's notation of its
// language: first move and finish of an attack (with the reply, where the finish depends on it), threat and answer of a defence,
// and a reply that refutes a wrong move. A text shown before a retry never names a right move.
// The chess of these lines is proven in pilot-i06.test.ts and pilot-i06-defence.test.ts.
import { describe, expect, it } from 'vitest';
import { legalMoves, makeMove, type Position } from '../engine';
import { positionOf } from '../lessons/answers';
import { formatMove } from '../notation/format';
import { flip } from './i04-patterns';
import { escapes, holds, matesIn1 } from './i06-patterns';
import type { ChoiceExercise, CombinationExercise, DecisionExercise, Exercise, MoveExercise } from './types';
import { i06, own, pool, practice, byId, texts, languages, keyOf, mv, after, punishers } from './i06-test-lib';

const text = (ref: string, l: 'en' | 'vi') => texts[ref]?.[l] ?? '';
const write = (p: Position, k: string, l: 'en' | 'vi') => formatMove(mv(p, k), p, 'traditional', l);
const step = (s: { from: string; to: string }) => `${s.from}-${s.to}`;

/** `ref` names the move `k` of `p` in both languages. */
function names(ref: string, p: Position, k: string, what: string) {
  for (const l of languages) expect(text(ref, l), `${ref} (${l}) names ${what}`).toContain(write(p, k, l));
}
/** `ref` names at least one of the moves `ks` of `p`, the same one in both languages. Returns the ones it names. */
function namesOneOf(ref: string, p: Position, ks: string[], what: string): string[] {
  const found = ks.filter((k) => languages.every((l) => text(ref, l).includes(write(p, k, l))));
  expect(found.length, `${ref} names ${what}: ${ks.map((k) => `${write(p, k, 'en')} · ${write(p, k, 'vi')}`).join(' or ')}`).toBeGreaterThan(0);
  return found;
}
/** `ref` answers the wrong move `k`: it names one of the replies that refute it, and no right move (unless a reply is written the same way). Returns the replies. */
function refutes(ref: string, p: Position, k: string, replies: string[], right: string[]): string[] {
  const q = after(p, k);
  const found = namesOneOf(ref, q, replies, 'the reply that refutes the move');
  for (const l of languages)
    for (const r of right) if (!replies.some((x) => write(q, x, l) === write(p, r, l))) expect(text(ref, l), `${ref} (${l}) gives the answer away`).not.toContain(write(p, r, l));
  return found;
}
/** The replies named after an attacker's wrong move `k` really end the attack: no mate is forced within four more moves (`SLOWER`). */
const endTheAttack = (ref: string, p: Position, k: string, replies: string[]) => {
  for (const r of replies) expect(holds(p, mv(p, k), mv(after(p, k), r)), `${ref}: ${write(after(p, k), r, 'en')} only delays the mate`).toBe(true);
};
/** Replies to an attacker's wrong move after which no mate is forced within two moves, else at least none follows at once. */
const parries = (p: Position, k: string) => (escapes(p, mv(p, k), 2).length ? escapes(p, mv(p, k), 2) : escapes(p, mv(p, k), 1)).map(keyOf);
/** Mating moves that work after every reply to `k`. */
function finishes(p: Position, k: string): string[] {
  const q = after(p, k);
  return legalMoves(q)
    .map((r) => matesIn1(makeMove(q, r)).map((m) => m.move))
    .reduce((all, some) => all.filter((m) => some.includes(m)));
}

const used = new Set<string>();
const collect = (x: unknown): void => {
  if (typeof x === 'string') {
    if (x.startsWith('i06') && x.includes('.') && !/^i06\.m\d$/.test(x)) used.add(x);
  } else if (x && typeof x === 'object') Object.values(x).forEach(collect);
};
collect(i06);
collect(pool);

describe('the texts of i06', () => {
  it('exist in both languages, and none is left over', () => {
    expect([...used].filter((k) => !texts[k]?.en.trim() || !texts[k]?.vi.trim())).toEqual([]);
    expect(Object.keys(texts).filter((k) => k.startsWith('i06') && !used.has(k))).toEqual([]);
  });

  it('use the notation of the learner: no internal square name, no placeholder', () => {
    for (const k of used)
      for (const l of languages) {
        expect(text(k, l), `${k} ${l}`).not.toMatch(/\b[a-i][0-9]\b/);
        expect(text(k, l), `${k} ${l}`).not.toMatch(/TODO|[{}]/);
      }
  });

  it('name no colour where both colours use them (prompts, hints, shared feedback, reasons)', () => {
    for (const k of [...used].filter((x) => /^i06\.(p|h|fb|r)\./.test(x)))
      for (const l of languages) expect(text(k, l), `${k} ${l}`).not.toMatch(/\b(red|black)\b|đỏ|đen/i);
  });

  it('independent prompts name no pattern, piece, threat or method (03 §4.2)', () => {
    for (const e of [...pool, ...practice.filter((x) => x.assist === 'G0' || x.assist === 'TR')])
      for (const l of languages)
        expect(text((e as { prompt: string }).prompt, l), e.id).not.toMatch(/trough|chariot|horse|cannon|general|threat|defend|stop|block|quiet|escape|ngọa tào|\bxe\b|\bmã\b|pháo|tướng|dọa|ngăn|chặn|êm|thoát/i);
  });

  it('a wrong try in a mating combination does not send the learner back to checks: the right first move may be quiet (i06.m1)', () => {
    for (const k of ['combination.wrong.mate', 'combination.wrong.mate.neutral'])
      for (const l of languages) expect(text(k, l), `${k} ${l}`).not.toMatch(/look for checks|checks first|tìm các nước chiếu/i);
  });
});

/** A quiet attacking move is right because no reply helps: the texts of the i06.m1 items say so, not only what happens after one reply. */
const saysEveryReply = (ref: string) => {
  expect(text(ref, 'en'), `${ref} (en) speaks of every reply`).toMatch(/\b(every|any|whatever|no reply|no move|none|nothing|all)\b/i);
  expect(text(ref, 'vi'), `${ref} (vi) speaks of every reply`).toMatch(/mọi|dù|bất kỳ|bất kể|không (có )?(cách|nước) nào/i);
};

describe('cards', () => {
  it('i06l1-02 (i06.m1): the check that lets the General out, the quiet move and the mate after every reply', () => {
    const p = positionOf(byId('i06l1-02')),
      ref = 'i06l1-02.text';
    names(ref, p, 'a7-c8', 'the hasty check');
    namesOneOf(ref, after(p, 'a7-c8'), parries(p, 'a7-c8'), 'the escape');
    names(ref, p, 'g8-f8', 'the quiet move');
    expect(finishes(p, 'g8-f8')).toEqual(['a7-c8']);
    names(ref, after(after(p, 'g8-f8'), 'e7-g5'), 'a7-c8', 'the mate');
    saysEveryReply(ref);
  });
  it('i06l5-01: the threat and a move that stops it', () => {
    const p = positionOf(byId('i06l5-01')),
      ref = 'i06l5-01.text';
    names(ref, flip(p), 'i9-g8', 'the threat');
    names(ref, p, 'g9-h9', 'the block of the Horse’s leg');
  });
  it('i06l5-02 (i06.m2): the threat, the General move that is mated all the same, and the interposition that holds', () => {
    const p = positionOf(byId('i06l5-02')),
      ref = 'i06l5-02.text';
    names(ref, flip(p), 'a7-a9', 'the threat');
    names(ref, p, 'd9-e9', 'the General move that fails');
    expect(punishers(p, 'd9-e9')).toEqual(['a7-a9']);
    names(ref, p, 'a9-c9', 'the interposition');
  });
});

/** The first moves the item accepts. */
const accepted = (e: Exercise): string[] =>
  e.type === 'decision' ? e.table.filter((r) => r.class === 'target').map((r) => r.move) : e.type === 'choice' ? e.options.filter((o) => o.correct).map((o) => o.move!) : [step(e.type === 'combination' ? e.solution[0] : (e as MoveExercise).solution)];

describe('explanations and wrong answers', () => {
  for (const e of own.filter((x) => x.type === 'combination' || (x.type === 'move' && x.goal.kind === 'checkmate')) as (CombinationExercise | MoveExercise)[])
    it(`${e.id}: the line${e.feedback ? ' and the tempting move' : ''}`, () => {
      const p = positionOf(e),
        line = (e.type === 'combination' ? e.solution : [e.solution]).map(step);
      names(e.explanation!, p, line[0], 'the first move');
      if (line.length > 1) {
        const q = after(p, line[0]);
        names(e.explanation!, after(q, line[1]), line[2], 'the finish');
        if (!finishes(p, line[0]).includes(line[2])) names(e.explanation!, q, line[1], 'the reply on which the finish depends');
      }
      if (!e.feedback) return;
      const t = e.feedback.temptingAlternative;
      names(t.text, p, t.move, 'the tempting move');
      const replies = refutes(t.text, p, t.move, parries(p, t.move), [line[0]]);
      // where the prompt states the number of moves, a slower mate is wrong too
      if (e.prompt.startsWith('a03.n.')) endTheAttack(t.text, p, t.move, replies);
    }, 120000);

  for (const e of own.filter((x) => x.type === 'move' && x.goal.kind === 'defend') as MoveExercise[])
    it(`${e.id}: the threat and the move that stops it${e.feedback ? ', and the tempting move' : ''}`, () => {
      const p = positionOf(e);
      names(e.explanation!, p, step(e.solution), 'the answer');
      for (const m of matesIn1(flip(p))) names(e.explanation!, flip(p), m.move, 'the threat');
      if (!e.feedback) return;
      const t = e.feedback.temptingAlternative;
      names(t.text, p, t.move, 'the tempting move');
      refutes(t.text, p, t.move, punishers(p, t.move), accepted(e));
    });

  for (const e of own.filter((x) => x.type === 'decision') as DecisionExercise[])
    it(`${e.id}: the tempting move and what it allows`, () => {
      const p = positionOf(e),
        t = e.feedback!.temptingAlternative;
      names(t.text, p, t.move, 'the tempting move');
      refutes(t.text, p, t.move, punishers(p, t.move), accepted(e));
    });

  for (const e of own.filter((x) => x.type === 'choice') as ChoiceExercise[])
    it(`${e.id}: the right move, and the reply to every wrong one`, () => {
      const p = positionOf(e),
        right = e.options.find((o) => o.correct)!,
        attack = e.strand === 'TC';
      names(right.feedback, p, right.move!, 'the right move');
      if (attack) {
        namesOneOf(right.feedback, makeMove(after(p, right.move!), legalMoves(after(p, right.move!))[0]), finishes(p, right.move!), 'the mate that follows');
        saysEveryReply(right.feedback);
      }
      for (const o of e.options.filter((x) => !x.correct)) {
        const replies = refutes(o.feedback, p, o.move!, attack ? parries(p, o.move!) : punishers(p, o.move!), [right.move!]);
        if (attack) endTheAttack(o.feedback, p, o.move!, replies);
      }
    }, 120000);
});
