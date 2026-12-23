// Dev-time: the planned items of unit i06 (S3.6.b) as data, their facts from the engine and their drafts in memory (text KEYS only).
// Writes no file: `npx tsx scripts/generate-i06.ts plan` prints the item rows of docs/curriculum-upgrade/i06-plan.md, checks that the
// plan contains them, and runs the content validators on the drafts; `npx tsx scripts/build-i06.ts` writes the two content files.
import { readFileSync } from 'node:fs';
import { legalMoves, makeMove, squareName, toFen, type Position } from '../src/engine';
import { positionOf } from '../src/lessons/answers';
import { bal, flip, gives, key, mv } from '../src/content/i04-patterns';
import { patternOf as cannonPattern, sample as sampleI05 } from '../src/content/i05-patterns';
import {
  anatomy, attackOf, cast, checkersOf, defenceOf, escapes, GENERATOR_VERSION, holds, inCheckOf, isQuiet, matesIn1, PATTERNS, patternsOf, sample, type Method, type Row,
} from '../src/content/i06-patterns';

/* eslint-disable @typescript-eslint/no-explicit-any */
const u8 = JSON.parse(readFileSync('src/content/lessons/08-horse-and-chariot-mates.json', 'utf8'));
const old = (ref: string) => u8.lessons.find((l: any) => l.id === ref.slice(0, 4)).exercises[Number(ref.slice(5))];
const isLegacy = (from: string) => from.startsWith('u8');
/** `u8l1#2` (legacy row), `i05:<seed>` (an i05 pattern) or a seed of i06-patterns.ts. */
export function positionFrom(from: string): Position {
  const p = isLegacy(from) ? positionOf(old(from)) : from.startsWith('i05:') ? sampleI05(from.slice(4)) : sample(from);
  if (!p) throw new Error(`no position for ${from}`);
  return p;
}
const sourceOf = (from: string) =>
  isLegacy(from)
    ? { kind: 'legacy', legacyRef: from }
    : from.startsWith('i05:')
      ? { kind: 'generated', generator: 'i05-patterns', generatorVersion: '1', seed: from.slice(4) }
      : { kind: 'generated', generator: 'i06-patterns', generatorVersion: GENERATOR_VERSION, seed: from };

/** Text family of an item: the lesson pattern its prompt, hint and shared feedback talk about. */
type Family = 'trough' | 'pair' | 'team' | 'general' | 'side' | 'chariot';
export interface Item {
  id: string;
  /** card · mate (one or two moves) · pick (which move is best: the right quiet one, i06.m1 and i06.m3) · defend · decision · answer (in check, i06.m2). */
  kind: 'card' | 'mate' | 'pick' | 'defend' | 'decision' | 'answer';
  from: string;
  assist?: 'G2' | 'G1' | 'G0' | 'TR';
  /** Prompt family at G2 / G1; feedback family (`fb`) when it differs. */
  family?: Family;
  fb?: Exclude<Family, 'side' | 'chariot'>;
  /** The tempting wrong move of a move item, or the wrong options of a pick / answer item with their misconception. */
  tempt?: string;
  wrong?: Record<string, string>;
  /** `defend`: the depth the judge uses (2 when a move stops the mate in one but allows a mate in two). */
  depth?: 2;
  /** `defend`: the stored solution. `decision` at G1: the accepted move the hint shows. */
  solution?: string;
  misconceptions?: string[];
  /** Marked points of a card; by default the pieces the finished mate needs. */
  highlight?: string[];
  /** Pool items: the lesson the item tests, and `critical` for every defending item (03 §4.1, DECISIONS D19). */
  objective?: string;
  critical?: boolean;
}

const M1 = 'i06.m1',
  M2 = 'i06.m2',
  M3 = 'i06.m3';
const LESSONS: Record<string, Item[]> = {
  i06l1: [
    { id: 'i06l1-01', kind: 'card', from: 'u8l1#0' },
    { id: 'i06l1-02', kind: 'card', from: '13217:trlean:back=g8-f8', misconceptions: [M1, M3], highlight: ['g8', 'f8', 'a7', 'c8'] },
    { id: 'i06l1-03', kind: 'mate', from: 'u8l1#2', assist: 'G2', family: 'trough' },
    { id: 'i06l1-04', kind: 'mate', from: 'u8l1#4', assist: 'G2', family: 'trough' },
    { id: 'i06l1-05', kind: 'mate', from: 'u8l1#1', assist: 'G1', family: 'side', fb: 'trough', tempt: 'e8-d8' },
    { id: 'i06l1-06', kind: 'mate', from: 'u8l1#5', assist: 'G1', family: 'trough', tempt: 'i9-g8' },
    { id: 'i06l1-07', kind: 'pick', from: '72786:tr:back=d2-e1:black', assist: 'G0', wrong: { 'a0-c1': M1, 'f1-f0': M1, 'f9-e8': M3 } },
    { id: 'i06l1-08', kind: 'mate', from: '14992:tr:black', assist: 'G0', fb: 'team', tempt: 'f3-d2' },
  ],
  i06l2: [
    { id: 'i06l2-01', kind: 'card', from: 'u8l2#0' },
    { id: 'i06l2-02', kind: 'mate', from: 'u8l2#2', assist: 'G2', family: 'pair' },
    { id: 'i06l2-03', kind: 'mate', from: 'u8l2#1', assist: 'G2', family: 'pair' },
    { id: 'i06l2-04', kind: 'mate', from: 'u8l2#4', assist: 'G1', family: 'pair', tempt: 'i9-g9' },
    { id: 'i06l2-05', kind: 'mate', from: 'u8l2#3', assist: 'G1', family: 'pair', tempt: 'a8-a7' },
    { id: 'i06l2-06', kind: 'pick', from: '9301:rr:back=i1-i9:black', assist: 'G0', wrong: { 'i8-d8': M1, 'f1-d1': M1, 'f1-f2': M3 } },
    { id: 'i06l2-07', kind: 'mate', from: '4174:rr:black', assist: 'G0', fb: 'pair', tempt: 'h5-h1' },
  ],
  i06l3: [
    { id: 'i06l3-01', kind: 'card', from: 'u8l3#0' },
    { id: 'i06l3-02', kind: 'mate', from: 'u8l1#3', assist: 'G2', family: 'team' },
    { id: 'i06l3-03', kind: 'mate', from: 'u8l3#2', assist: 'G2', family: 'team' },
    { id: 'i06l3-04', kind: 'mate', from: 'u8l3#1', assist: 'G1', family: 'team', tempt: 'd9-d8' },
    { id: 'i06l3-05', kind: 'mate', from: '15088:rh', assist: 'G1', family: 'team', tempt: 'i6-i9' },
    { id: 'i06l3-06', kind: 'mate', from: '558427:rh:back=g5-f7:black', assist: 'G0', fb: 'team', tempt: 'c4-d4' },
    { id: 'i06l3-07', kind: 'mate', from: '10341:rh:black', assist: 'G0', fb: 'team', tempt: 'c4-e4' },
  ],
  i06l4: [
    { id: 'i06l4-01', kind: 'card', from: 'u8l4#0' },
    { id: 'i06l4-02', kind: 'mate', from: 'u8l4#3', assist: 'G2', family: 'general' },
    { id: 'i06l4-03', kind: 'mate', from: 'u8l4#2', assist: 'G2', family: 'general' },
    { id: 'i06l4-04', kind: 'mate', from: 'u8l4#1', assist: 'G1', family: 'general', tempt: 'a6-a8' },
    { id: 'i06l4-05', kind: 'mate', from: 'u8l4#4', assist: 'G1', family: 'general', tempt: 'e7-f7' },
    { id: 'i06l4-06', kind: 'mate', from: 'u8l4#5', assist: 'G1', family: 'general', tempt: 'b4-f4' },
    { id: 'i06l4-07', kind: 'mate', from: '68811:tr:back=e0-f0:black', assist: 'G0', fb: 'general', tempt: 'h3-g1' },
    { id: 'i06l4-08', kind: 'mate', from: '8273:kgfull', assist: 'TR', fb: 'general', tempt: 'd5-e5' },
  ],
  i06l5: [
    { id: 'i06l5-01', kind: 'card', from: '100101:tr:def', highlight: ['i9', 'g8', 'h9'] },
    { id: 'i06l5-02', kind: 'card', from: '57679:rh:def', misconceptions: [M2], highlight: ['a7', 'a9', 'c9'] },
    { id: 'i06l5-03', kind: 'defend', from: '105236:tr:def', assist: 'G2', family: 'trough', solution: 'e8-d7' },
    { id: 'i06l5-04', kind: 'defend', from: '2224:rr:def', assist: 'G2', family: 'pair', depth: 2, solution: 'c8-c7' },
    { id: 'i06l5-05', kind: 'answer', from: '994:rh:after=b6-d7', assist: 'G1', wrong: { 'e9-e8': M2, 'e9-f9': M2, 'e9-d9': M2 } },
    { id: 'i06l5-06', kind: 'defend', from: '6063:rh:def', assist: 'G1', family: 'team', solution: 'f7-e8', tempt: 'd8-d7' },
    { id: 'i06l5-07', kind: 'decision', from: '115:kg:def', assist: 'G1', family: 'general', solution: 'f9-e8', tempt: 'd9-d8' },
    { id: 'i06l5-08', kind: 'decision', from: '103177:rr:def', assist: 'G0', tempt: 'e9-d9' },
    { id: 'i06l5-09', kind: 'decision', from: 'i05:21923:hc:def', assist: 'G0', tempt: 'e8-f8' },
    { id: 'i06l5-10', kind: 'decision', from: '2964:rrfull:def', assist: 'TR', tempt: 'i9-i0' },
  ],
};
const EXTRA: Item[] = [
  { id: 'i06-p01', kind: 'mate', from: 'u8l3#3', assist: 'G1', family: 'chariot', fb: 'general', tempt: 'b6-f6' },
  { id: 'i06-p02', kind: 'mate', from: 'u8l3#4', assist: 'G1', family: 'chariot', fb: 'general', tempt: 'b6-b9' },
];
const CHECKS: Item[] = [
  { id: 'i06-c01', kind: 'pick', from: '49681:tr:back=g8-f8', objective: 'i06l1', wrong: { 'b6-c8': M1, 'g8-e8': M1, 'e1-f1': M3 } },
  { id: 'i06-c02', kind: 'mate', from: '11277:tr:black', objective: 'i06l1', fb: 'team', tempt: 'h3-f2' },
  { id: 'i06-c03', kind: 'decision', from: '105187:tr:def', objective: 'i06l1', tempt: 'd8-d0' },
  { id: 'i06-c04', kind: 'mate', from: '5131:rr', objective: 'i06l2', fb: 'pair', tempt: 'c5-c8' },
  { id: 'i06-c05', kind: 'decision', from: '6463:rr:def', objective: 'i06l2', tempt: 'e9-d9' },
  { id: 'i06-c06', kind: 'answer', from: '1140:rr:after=a4-a8:black', objective: 'i06l2', wrong: { 'f1-f0': M2, 'b6-b1': 'b08.m1' } },
  { id: 'i06-c07', kind: 'mate', from: '15622:rh:black', objective: 'i06l3', fb: 'team', tempt: 'f5-e3' },
  { id: 'i06-c08', kind: 'mate', from: '11024:rh', objective: 'i06l3', fb: 'team', tempt: 'h8-g6' },
  { id: 'i06-c09', kind: 'decision', from: '733562:rh:def', objective: 'i06l3', tempt: 'd4-e4' },
  { id: 'i06-c10', kind: 'mate', from: '11373:kg:black', objective: 'i06l4', fb: 'general', tempt: 'e4-e0' },
  { id: 'i06-c11', kind: 'decision', from: '24238:kg:def:black', objective: 'i06l4', tempt: 'd5-b5' },
  { id: 'i06-c12', kind: 'answer', from: '105:kg:after=i6-g7', objective: 'i06l4', wrong: { 'e8-f8': M2, 'e8-d8': M2, 'e8-e9': M2 } },
  { id: 'i06-c13', kind: 'decision', from: '5756:tr:def', objective: 'i06l5', tempt: 'e9-e8' },
  { id: 'i06-c14', kind: 'decision', from: '104574:rr:def:black', objective: 'i06l5', tempt: 'f1-f2' },
  { id: 'i06-c15', kind: 'decision', from: '56089:kg:def', objective: 'i06l5', tempt: 'i5-f5' },
  { id: 'i06-c16', kind: 'decision', from: '28435:rh:def:black', objective: 'i06l5', tempt: 'f0-e0' },
].map((x) => ({ ...x, assist: 'G0' as const, critical: x.kind === 'decision' || x.kind === 'answer' }) as Item);
export const ITEMS: readonly Item[] = [...Object.values(LESSONS).flat(), ...EXTRA, ...CHECKS];

/**
 * Reason key of an accepted row, by the way it works. Every accepted capture of i06 is an even trade: a piece of the same value is lost elsewhere.
 * No table accepts a piece that steps onto the line of the coming check (`line`), so that way has no text.
 */
const REASON: Readonly<Partial<Record<Method, string>>> = {
  check: 'i05.r.check', step: 'i06.r.step', capture: 'i06.r.trade', exchange: 'i06.r.exchange', leg: 'i06.r.leg',
  stop: 'i05.r.stop', guard: 'i05.r.guard', file: 'i06.r.file', exit: 'i05.r.exit', back: 'i06.r.back', answer: 'i05.r.block',
};

const sol = (k: string) => ({ from: k.slice(0, 2), to: k.slice(3) });
const signed = (n: number) => (n > 0 ? `+${n}` : `${n}`.replace('-', '−'));
const plus = (p: Position, k: string) => `${k}${gives(p, mv(p, k)) ? '+' : ''}`;
/** Some reply to the attacker's move `k` leaves no forced mate within `SLOWER` more moves: `k` is wrong, not only slower. */
const fails = (p: Position, k: string) => escapes(p, mv(p, k), 2).some((r) => holds(p, mv(p, k), r));
/** A wrong attacking move with the reply that refutes it, or that delays the mate longest when the move mates all the same, only later. */
function spoiled(p: Position, k: string): string {
  const m = mv(p, k),
    two = escapes(p, m, 2);
  const reply = two.find((r) => holds(p, m, r));
  return `${plus(p, k)} ${key(reply ?? two[0] ?? escapes(p, m, 1)[0])}${reply ? '' : ' (a slower mate)'}`;
}
/** What a wrong defensive move allows. */
const punished = (p: Position, r: Row) => {
  const mate = r.mate === 1 ? matesIn1(makeMove(p, mv(p, r.move)))[0].move : null;
  return `${plus(p, r.move)} (${mate ? `then ${mate}#` : r.mate ? 'mate in two' : 'loses material'})`;
};
const tags = (z: Position) => `[${[...patternsOf(z), ...(cannonPattern(z) ? [`i05 ${cannonPattern(z)}`] : [])].join(' + ') || 'none of the four'}]`;
/** "Hc8 checks, needs Kd1 Rf8 [trough + general]" of a finished mate. */
function finish(z: Position): string {
  const a = anatomy(z);
  if (!a) throw new Error('no checkmate');
  const rest = a.needed.filter((s) => !a.checkers.includes(s));
  return `${cast(z, a.checkers)} checks${rest.length ? `, needs ${cast(z, rest)}` : ''} ${tags(z)}`;
}

export interface Draft {
  item: any;
  /** The engine facts of the plan's row. */
  facts: string;
  nodes: number;
}

const lineOf = (a: NonNullable<ReturnType<typeof attackOf>>) => [a.first, ...(a.moves === 2 ? [a.reply!, a.second!] : [])];

/** The item as it would be stored (text keys only) and its facts. Throws when a planned fact does not hold. */
export function draft(it: Item): Draft {
  const p = positionFrom(it.from);
  const need = (ok: unknown, why: string) => {
    if (!ok) throw new Error(`${it.id}: ${why}`);
  };
  const o = isLegacy(it.from) ? old(it.from) : null;
  const neutral = it.assist === 'G0' || it.assist === 'TR';
  /** The pool, the transfer items and all G0 decisions never say whether there is a mate or a threat (03 §4.2, DECISIONS D19); a G0 mate of a lesson states its goal. */
  const open = !!it.objective || it.assist === 'TR';
  const place = o ? { pieces: o.pieces, ...(o.type === 'learn' && o.turn ? { turn: o.turn } : {}) } : { fen: toFen(p) };
  const meta = (strand: string, nature: string, misconceptions: string[] = []) => ({
    id: it.id, version: 1, status: 'verified', source: sourceOf(it.from), side: p.turn, strand, nature, critical: it.critical ?? false, assist: it.assist, misconceptions,
    ...place, ...(it.objective ? { unit: 'i06', objective: it.objective } : {}),
  });
  const feedback = (family: string) => {
    need(it.tempt, 'needs a tempting move');
    return { purpose: `i06.fb.${family}.purpose`, keyReply: `i06.fb.${family}.key`, commonError: `i06.fb.${family}.error`, temptingAlternative: { move: it.tempt, text: `${it.id}.tempt` } };
  };
  const size = `${p.board.filter(Boolean).length}p ${signed(bal(p))}`;
  const wrongOptions = (label: (k: string) => string) => Object.entries(it.wrong ?? {}).map(([move, misconception], i) => ({ id: 'bcd'[i], move, correct: false, feedback: `${it.id}.${label(move)}`, misconception }));
  const pick = (right: string, prompt: string, strand: string, options: object[]) => ({
    type: 'choice', ...meta(strand, 'tactic', [...new Set(Object.values(it.wrong ?? {}))]), prompt, options: [{ id: 'a', move: right, correct: true, feedback: `${it.id}.ok` }, ...options],
  });

  if (it.kind === 'card') {
    const d = legalMoves(p).length ? defenceOf(p) : null;
    const a = legalMoves(p).length ? PATTERNS.map((x) => attackOf(p, x)).find(Boolean) : null;
    const facts = d ? defenceText(p, d) : a ? attackText(p, lineOf(a), a.loose.map((l) => spoiled(p, l.move))) : finish(p);
    const highlight = it.highlight ?? anatomy(p)?.needed.map(squareName);
    return {
      item: { type: 'learn', id: it.id, version: 1, status: 'verified', source: sourceOf(it.from), side: o ? 'red' : p.turn, misconceptions: it.misconceptions ?? [], ...place, ...(highlight ? { highlight } : {}), text: `${it.id}.text` },
      facts: `${size}; ${facts}`, nodes: d?.nodes ?? 0,
    };
  }

  if (it.kind === 'mate' || it.kind === 'pick') {
    const found = PATTERNS.map((x) => attackOf(p, x)).find(Boolean);
    const line = o ? (o.type === 'move' ? [`${o.solution.from}-${o.solution.to}`] : o.solution.map((s: any) => `${s.from}-${s.to}`)) : found ? lineOf(found) : [];
    need(line.length, 'no mate with an i06 pattern');
    if (it.kind === 'pick') {
      need(found!.kind === 'quiet', 'the first move is not quiet');
      for (const [m, why] of Object.entries(it.wrong!)) {
        need(why === M1 ? gives(p, mv(p, m)) : isQuiet(p, mv(p, m)), `${m} is no ${why === M1 ? 'check' : 'quiet move'}`);
        need(fails(p, m), `${m} mates by force too, only later`);
      }
      return { item: pick(line[0], `i01.n.c.${p.turn}`, 'TC', wrongOptions((m) => m.replace('-', ''))), facts: `${size}; ${attackText(p, line, Object.keys(it.wrong!).map((m) => spoiled(p, m)))}`, nodes: 0 };
    }
    if (open) need(fails(p, it.tempt!), `${it.tempt} mates by force too, only later: the prompt does not ask for a mate in ${line.length}`);
    const facts = `${size}; ${attackText(p, line, it.tempt ? [spoiled(p, it.tempt)] : [])}`;
    const prompt = !neutral ? `i06.p.${it.family}.mate${line.length === 1 ? 1 : 2}` : `${open ? 'a03.n' : line.length === 1 ? 'i05.n.mate1' : 'i03.n.mate'}.${p.turn}`;
    const fb = it.assist === 'G2' ? {} : { feedback: feedback(it.fb ?? it.family!) };
    const hint = isQuiet(p, mv(p, line[0])) ? 'quiet' : (it.fb ?? it.family);
    const item =
      line.length === 1
        ? { type: 'move', ...meta('TC', 'tactic'), prompt, goal: { kind: 'checkmate' }, solution: sol(line[0]), explanation: `${it.id}.x`, ...fb }
        : { type: 'combination', ...meta('TC', 'tactic'), prompt, goal: 'checkmate', moves: 2, solution: line.map(sol), ...(neutral ? {} : { hints: [`i06.h.${hint}`] }), explanation: `${it.id}.x`, ...fb };
    return { item, facts, nodes: 0 };
  }

  if (it.kind === 'answer') {
    const c = inCheckOf(p);
    need(c && c.hold.length === 1 && c.rows.filter((r) => r.cls === 'target').length === 1, 'not exactly one answer holds');
    const row = (m: string) => c!.rows.find((r) => r.move === m)!;
    for (const m of Object.keys(it.wrong!)) need(row(m)?.cls === 'error', `${m} is not an error`);
    return {
      item: pick(c!.hold[0].move, neutral ? `i01.n.c.${p.turn}` : 'i06.p.answer', 'DE', wrongOptions((m) => m.replace('-', ''))),
      facts: `${size}; in check from ${cast(p, checkersOf(p))}; holds ${c!.hold[0].move} (${c!.hold[0].method}); wrong ${Object.keys(it.wrong!).map((m) => punished(p, row(m))).join(', ')}; ${c!.rows.length} legal`, nodes: c!.nodes,
    };
  }

  const d = defenceOf(p);
  need(d, 'no defence position');
  const ok = d!.accepted;
  const quiet = ok.every((a) => isQuiet(p, mv(p, a.move)));
  const facts = `${size}; ${defenceText(p, d!)}${it.tempt ? `; tempting ${punished(p, d!.rows.find((r) => r.move === it.tempt)!)}` : ''}`;
  if (it.kind === 'defend') {
    // the judge only looks for a mate within `depth`: every move it accepts must also be sound
    const stops = d!.rows.filter((r) => !r.mate || r.mate > (it.depth ?? 1));
    need(stops.length === ok.length && ok.some((a) => a.move === it.solution), `a move stops the mate but is not sound: ${stops.filter((r) => r.cls !== 'target').map((r) => r.move)}`);
    return {
      item: { type: 'move', ...meta('DE', quiet ? 'quiet' : 'tactic'), prompt: `i06.p.stop.${it.family}`, goal: { kind: 'defend', ...(it.depth ? { depth: it.depth } : {}) }, solution: sol(it.solution!), explanation: `${it.id}.x`, ...(it.assist === 'G2' ? {} : { feedback: feedback('stop') }) },
      facts, nodes: d!.nodes,
    };
  }
  // i06.m2 is tagged only where moving the General never helps
  const tag = !d!.rows.some((r) => r.general && r.cls === 'target');
  const reason = (r: Row) => {
    if (r.cls === 'target') {
      const method = ok.find((a) => a.move === r.move)!.method;
      need(method && REASON[method], `${r.move}: no reason text for the method ${method}`);
      return REASON[method!]!;
    }
    need(r.cls === 'error', `${r.move} is ${r.cls}: it needs its own reason`);
    return r.mate === 1 ? 'i05.r.mate' : r.mate === 2 ? 'i05.r.mate2' : 'i06.r.loses';
  };
  const table = d!.rows.map((r) => ({ move: r.move, class: r.cls, source: 'authored', reason: reason(r), ...(tag && r.general && r.cls === 'error' ? { misconception: M2 } : {}) }));
  return {
    item: {
      type: 'decision', ...meta('DE', quiet ? 'quiet' : 'tactic', table.some((r) => 'misconception' in r) ? [M2] : []), prompt: neutral ? `a03.n.${p.turn}` : `i06.p.stop.${it.family}`,
      guard: { h: 3 }, table, ...(ok.length === 1 ? { alternatives: false } : {}), feedback: feedback('stop'), ...(neutral ? {} : { hints: { idea: 'i05.h.stop', move: it.solution } }),
    },
    facts, nodes: d!.nodes,
  };
}

function attackText(p: Position, line: string[], wrong: string[], short = false): string {
  const a = mv(p, line[0]);
  const first = `${line[0]}${line.length === 1 ? '#' : gives(p, a) ? '+' : p.board[a.to] ? ' (capture)' : ' (quiet)'}`;
  const tempting = wrong.length ? `; tempting ${wrong.join(', ')}` : '';
  const q = makeMove(p, a);
  if (line.length === 1) return `${first}; ${short ? tags(q) : finish(q)}${tempting}`;
  const end = makeMove(q, mv(q, line[1]));
  const z = makeMove(end, mv(end, line[2]));
  if (short) return `${first} ${line[1]} ${line[2]}#; ${tags(z)}`;
  // every other reply that needs another mating move
  const replies = legalMoves(q);
  const others = replies.flatMap((r) => {
    const mates = matesIn1(makeMove(q, r)).map((m) => m.move);
    return mates.includes(line[2]) ? [] : [`${key(r)} ${mates[0]}#`];
  });
  const answers = replies.length === 1 ? 'the only reply' : others.length ? `${replies.length} replies, also ${others.join(', ')}` : `the same mate after all ${replies.length} replies`;
  return `${first} ${line[1]} ${line[2]}#, ${answers}; ${finish(z)}${tempting}`;
}

function defenceText(p: Position, d: NonNullable<ReturnType<typeof defenceOf>>, short = false): string {
  const o = flip(p);
  const names = d.patterns.length ? d.patterns.join(' + ') : `i05 ${d.cannon}`;
  const threat = d.depth === 1 ? `threat ${d.threat}#, ${finish(makeMove(o, mv(o, d.threat)))}` : `threat ${plus(o, d.threat)} and mate in two [${names}]`;
  const holds = `holds ${d.accepted.map((a) => `${a.move}${a.method ? ` (${a.method})` : ''}`).join(', ')}`;
  if (short) return `threat ${d.threat}${d.depth === 1 ? '#' : ' and mate in two'} [${names}]; ${holds}; ${d.rows.length} legal`;
  const list = (rows: Row[]) => rows.map((r) => r.move).join(' ');
  const bad = [
    [d.rows.filter((r) => r.general && r.mate === 1), 'General mated at once'],
    [d.rows.filter((r) => r.general && r.mate === 2), 'General mated in two'],
    [d.rows.filter((r) => r.cls === 'error' && !r.mate), 'loses material'],
    [d.rows.filter((r) => r.cls === 'dubious'), 'dubious'],
  ] as const;
  return [threat, holds, ...bad.flatMap(([rows, text]) => (rows.length ? [`${text} ${list(rows as Row[])}`] : [])), `${d.rows.length} legal`].join('; ');
}

/** Vetted spare candidates (facts re-proven by `plan --spares`), by use. */
export const SPARES: Record<string, string[]> = {
  'Attack · Trough Horse': ['13993:tr:black', '16605:tr', '13755:tr', '9097:tr:back=d2-e1', '57223:trlean:back=a8-d8:black', '6672:trfull', '1243:trfull', '5028:trfull'],
  'Attack · Two Chariots': ['40437:rr:back=e1-f0:black', '10100:rr:black', '6337:rr:black', '17171:rr:back=d5-d8', '12215:rr', '11984:rrlean:back=c8-f8', '41941:rrlean:back=f1-f8', '57307:rrlean:back=e3-a3'],
  'Attack · Chariot and Horse': ['13284:rh', '6946:rh:black', '11430:rh', '59964:rh:back=d8-b7:black', '542187:rh:back=e5-d7:black', '137214:rhlean:back=c5-d7:black'],
  'Attack · General': ['14738:kg:black', '14596:kg', '5822:kg', '122141:kglean:back=e1-f1:black', '62997:tr:back=e0-f0:black', '78856:kglean:back=d2-e2:black'],
  'Defence · Trough Horse': ['1380:tr:def', '100273:tr:def', '13521:tr:def', '1025:tr:def', '104082:tr:def', '6101:tr:def', '1185:tr:def', '109569:tr:def', '201209:trfull:def'],
  'Defence · Two Chariots': ['7049:rr:def', '6367:rr:def', '4426:rr:def', '9251:rr:def', '6899:rr:def', '171:rr:def', '105529:rr:def', '35918:rrfull:def'],
  'Defence · Chariot and Horse': ['12119:rh:def', '56653:rh:def', '63545:rh:def', '7121:rh:def', '23533:rh:def', '721539:rh:def', '723593:rh:def', '739129:rh:def'],
  'Defence · General': ['61429:kg:def', '32888:kg:def', '34800:kg:def', '7076:kg:def', '208903:kgfull:def'],
  'Defence · i05 pattern': ['i05:25239:hc:def', 'i05:14777:dcfull:def'],
  'In check': ['28:tr:after=e7-g8', '770:rr:after=e5-e7', '516:rh:after=d7-e7', '961:kg:after=h5-g7'],
};
/** The generated row of a spare: `| seed | side | facts |`. */
export function spareText(from: string): { row: string; nodes: number } {
  const p = positionFrom(from);
  const c = inCheckOf(p),
    d = c ? null : defenceOf(p),
    a = c || d ? null : PATTERNS.map((x) => attackOf(p, x)).find(Boolean);
  if (!c && !d && !a) throw new Error(`${from}: no item`);
  const text = c
    ? `in check from ${cast(p, checkersOf(p))}; holds ${c.hold.map((h) => `${h.move} (${h.method})`).join(', ')}; General mated ${c.steps.map((s) => `${s.move} (${s.by ? `${s.by}#` : 'in two'})`).join(', ')}; ${c.rows.length} legal`
    : d
      ? defenceText(p, d, true)
      : attackText(p, lineOf(a!), [], true);
  return { row: `| \`${from}\` | ${p.turn === 'red' ? 'Red' : 'Black'} | ${p.board.filter(Boolean).length}p ${signed(bal(p))}; ${text} |`, nodes: c?.nodes ?? d?.nodes ?? 0 };
}

const TYPE: Record<Item['kind'], string> = { card: 'learn', mate: '', pick: 'choice', defend: 'move, defend', decision: 'decision', answer: 'choice, in check' };
/** The generated cells of the item's row in the plan: `| id | type assist | side | source | facts |`. */
export function rowText(it: Item, d: Draft): string {
  const type = it.kind === 'mate' ? (d.item.type === 'move' ? 'move, checkmate' : 'combination') : it.kind === 'defend' && it.depth ? `move, defend ${it.depth}` : TYPE[it.kind];
  const flags = [it.kind === 'card' ? '' : it.assist, it.critical ? 'critical' : ''].filter(Boolean).join(' ');
  return `| ${it.id} | ${type}${flags ? ` · ${flags}` : ''} | ${d.item.side === 'red' ? 'Red' : 'Black'} | \`${it.from}\` | ${d.facts} |`;
}

/** The unit and its check pool in memory, for the validators. */
export function build(drafts: ReadonlyMap<string, Draft>) {
  const at = (it: Item) => drafts.get(it.id)!.item;
  const unit = { id: 'i06', track: 'intermediate', title: 'i06.title', description: 'i06.desc', lessons: Object.entries(LESSONS).map(([id, items]) => ({ id, title: `${id}.title`, exercises: items.map(at) })), pool: EXTRA.map(at) };
  const pool = { id: 'i06-check', kind: 'check', unit: 'i06', primaryStrand: 'TC', version: 1, items: CHECKS.map(at) };
  return { unit, pool };
}
