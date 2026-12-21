// Scratch authoring script (deleted at the end): list candidates for the plan, or write the 13 battery items.
import { readFileSync, writeFileSync } from 'node:fs';
import { checkers, flip, game, key, sample } from '../src/content/i03-patterns';
import { legalMoves, makeMove, materialBalance, searchScore, squareName, toFen, type Move, type Position } from '../src/engine';
import { searchMove } from '../src/analysis/search';
import { formatMove } from '../src/notation/format';
import { defset, guardOf, upperBound } from './i03-defset';
import { discoveries, gain } from '../src/content/i03-patterns';

import { existsSync } from 'node:fs';
const [mode, planFile, outDir, only] = process.argv.slice(2);
const plan = (JSON.parse(readFileSync(planFile, 'utf8')) as any[]).filter((e) => !only || e.id === only);
const cacheOf = (entry: any, p: Position) => {
  const file = `${outDir}/cache-${entry.id}.json`;
  if (existsSync(file)) {
    const c = JSON.parse(readFileSync(file, 'utf8'));
    if (c.fen === toFen(p)) return c;
  }
  const d = defset(p, true);
  const c = { fen: toFen(p), d, tempt: d ? temptCandidates(p, d) : [], wrongs: d ? errorRows(p, d).filter((m) => gain(p, m) <= -2 && !guardOf(p, m)).map(key) : [] };
  writeFileSync(file, JSON.stringify(c));
  return c;
};
const R = 'D:/Projects/duohuygo-xiangqi/src/content/';
const lessonPath = R + 'lessons/i03-discovered-attacks.json';
const poolPath = R + 'assessment/i03-check.json';

function positionOf(entry: any): { p: Position; source: any; seq?: string } {
  if (entry.game) {
    const s = [...game(entry.game.seed, 20)].find((x) => x.seq.split(' ').length === entry.game.ply);
    if (!s) throw Error('game position not found');
    return { p: s.p, source: { kind: 'generated', generator: 'i03-selfplay', generatorVersion: '1', seed: entry.game.seed }, seq: s.seq };
  }
  return { p: sample(entry.source)!, source: { kind: 'generated', generator: 'i03-patterns', generatorVersion: '1', seed: entry.source } };
}
const g6of = (p: Position, m: Move) => searchMove(p, m, { depth: 6, maxNodes: 4e8 }).score - materialBalance(p.board, p.turn);

const mvOf = (p: Position, k: string) => legalMoves(p).find((m) => key(m) === k)!;
function errorRows(p: Position, d: NonNullable<ReturnType<typeof defset>>) {
  const acc = new Set(d.accepted.map((a) => a.move));
  const dub = new Set(d.dubious);
  return legalMoves(p).filter((m) => !acc.has(key(m)) && !dub.has(key(m)));
}
function temptCandidates(p: Position, d: NonNullable<ReturnType<typeof defset>>) {
  const out: any[] = [];
  for (const m of errorRows(p, d)) {
    const g4 = gain(p, m);
    if (g4 > -1 || !upperBound(p, m, -1)) continue;
    const z = makeMove(p, m);
    const scored = legalMoves(z).map((r) => ({ r, s: searchScore(makeMove(z, r), 3) }));
    const min = Math.min(...scored.map((x) => x.s));
    const best = scored.filter((x) => x.s === min).filter((x) => d.b.wins.includes(key(x.r)) && discoveries(z, key(x.r)).some((y) => y.front === d.b.front && y.rear === d.b.rear));
    if (!best.length) continue;
    out.push({ move: key(m), reply: key(best[0].r), capture: !!p.board[m.to], check: checkers(z).length > 0, g4, g6: g6of(p, m), mover: p.board[m.from]?.type });
  }
  return out;
}

if (mode === 'list') {
  for (const entry of plan) {
    const { p } = positionOf(entry);
    const cache = cacheOf(entry, p);
    const d = cache.d;
    console.log('==', entry.id, entry.source ?? JSON.stringify(entry.game), toFen(p));
    if (!d) {
      console.log('  NO DEFSET');
      continue;
    }
    console.log('  battery', JSON.stringify(d.b), 'legal', d.legal, 'guardPass', d.guardPass, 'dubious', d.dubious.join(' '));
    console.log('  accepted', d.accepted.map((a) => `${a.move}:${a.method}(${a.g4}/${a.g6})`).join(' '));
    const t = cache.tempt;
    console.log('  tempt', t.map((x) => `${x.move}${x.capture ? 'x' : ''}${x.check ? '+' : ''}→${x.reply}[${x.g4}/${x.g6}]`).join(' '));
    console.log('  wrong candidates', cache.wrongs.map((k: string) => k + (p.board[mvOf(p, k).to] ? 'x' : '') + (mvOf(p, k).from === d.b.target ? 'T' : '')).join(' '));
  }
} else if (mode === 'write') {
  const lesson = JSON.parse(readFileSync(lessonPath, 'utf8'));
  const pool = JSON.parse(readFileSync(poolPath, 'utf8'));
  const items = [...lesson.lessons.flatMap((l: any) => l.exercises), ...pool.items];
  const info: any[] = [];
  for (const entry of plan) {
    const item = items.find((x: any) => x.id === entry.id);
    const { p, source, seq } = positionOf(entry);
    const cache = cacheOf(entry, p);
    const d = cache.d!;
    const tag = d.b.kind === 'chariot' ? 'i03.m3' : 'i03.m2';
    const side = p.turn;
    const acc = d.accepted.map((a) => a.move);
    const accSet = new Set(acc);
    const dub = new Set(d.dubious);
    const rank = ['block', 'screen', 'capture rear', 'capture front', 'move target', 'attack', 'guard', 'counter-check'];
    const primary = entry.primary ?? [...d.accepted].sort((a, b) => rank.indexOf(a.method) - rank.indexOf(b.method))[0].move;
    const reasonOf: Record<string, string> = {
      block: 'i03.r.block', screen: 'i03.r.screen', 'capture rear': 'i03.r.takerear', 'capture front': 'i03.r.takefront',
      'move target': 'i03.r.target', 'counter-check': 'i03.r.check', attack: 'i03.r.attack', guard: 'i03.r.guard',
    };
    item.source = source;
    item.side = side;
    item.misconceptions = [tag];
    item.fen = toFen(p);
    const isPool = item.id.startsWith('i03-c');
    if (isPool) item.prompt = item.type === 'choice' ? `i02.n.defc.${side}` : `i02.n.def.${side}`;
    const texts: Record<string, { en: string; vi: string }> = {};
    const fm = (m: Move, q: Position, l: 'en' | 'vi') => formatMove(m, q, 'traditional', l);
    const name = (s: number, l: 'en' | 'vi') => {
      const t = p.board[s]?.type as string;
      return ({ en: { general: 'General', advisor: 'Advisor', elephant: 'Elephant', horse: 'Horse', chariot: 'Chariot', cannon: 'Cannon', soldier: 'Soldier' }, vi: { general: 'Tướng', advisor: 'Sĩ', elephant: 'Tượng', horse: 'Mã', chariot: 'Xe', cannon: 'Pháo', soldier: 'Tốt' } } as any)[l][t];
    };
    const mvOf = (k: string) => legalMoves(p).find((m) => key(m) === k)!;
    if (item.type === 'decision') {
      const rows = legalMoves(p).map((m) => {
        const k = key(m);
        const a = d.accepted.find((x) => x.move === k);
        if (a) return { move: k, class: k === primary ? 'target' : 'sound', source: 'authored', reason: reasonOf[a.method] };
        if (dub.has(k)) return { move: k, class: 'dubious', source: 'authored', reason: 'i03.r.trade' };
        return { move: k, class: 'error', source: 'authored', reason: 'i02.r.fails', misconception: tag };
      });
      rows.sort((a, b) => (a.move < b.move ? -1 : 1));
      item.table = rows;
      if (acc.length === 1) item.alternatives = false;
      else delete item.alternatives;
      const t = entry.tempt ?? [...cache.tempt].sort((a: any, b: any) => Number(b.capture) - Number(a.capture) || Number(b.check) - Number(a.check))[0]?.move;
      if (!t) throw Error('no tempt for ' + entry.id);
      const tc = cache.tempt.find((x: any) => x.move === t)!;
      const z = makeMove(p, mvOf(t));
      const rm = legalMoves(z).find((m) => key(m) === tc.reply)!;
      const claim = (l: 'en' | 'vi') => (tc.g6 < -1000 ? (l === 'en' ? 'get checkmated' : 'bị chiếu bí') : tc.g6 < 0 ? (l === 'en' ? 'lose material' : 'mất quân') : l === 'en' ? 'win nothing' : 'không thắng được gì');
      texts[`${item.id}.tempt`] = {
        en: `After ${fm(mvOf(t), p, 'en')}, your opponent replies ${fm(rm, z, 'en')} and you ${claim('en')}.`,
        vi: `Sau ${fm(mvOf(t), p, 'vi')}, đối phương đáp ${fm(rm, z, 'vi')} và bạn ${claim('vi')}.`,
      };
      item.feedback = {
        purpose: 'i03.fb.battery.purpose',
        keyReply: 'i03.fb.battery.key',
        commonError: d.b.kind === 'chariot' ? 'i03.fb.battery.error' : d.b.kind === 'cannon-in' ? 'i03.fb.screen.error' : 'i03.fb.cannonout.error',
        temptingAlternative: { move: t, text: `${item.id}.tempt` },
      };
      item.hints = { idea: 'i03.h.battery', move: primary };
    } else {
      const right = entry.right ?? primary;
      const rm = mvOf(right);
      const method = d.accepted.find((a) => a.move === right)!.method;
      const z = makeMove(p, rm);
      const mover = (l: 'en' | 'vi') => name(rm.from, l);
      const tail = { en: 'After this move your opponent has no move that wins material.', vi: 'Sau nước này, đối phương không còn nước nào thắng được quân.' };
      const M = (l: 'en' | 'vi') => fm(rm, p, l);
      const reach = (s: number) => (z.board[rm.to] ? [...legalMoves({ ...z, turn: p.turn }).filter((x) => x.from === rm.to).map((x) => x.to)] : []).includes(s);
      const text: Record<string, { en: string; vi: string }> = {
        block: {
          en: `${M('en')} puts your ${mover('en')} on the line. The enemy ${name(d.b.rear, 'en')} cannot attack your ${name(d.b.target, 'en')} when its ${name(d.b.front, 'en')} moves. ${tail.en}`,
          vi: `${M('vi')} đưa ${mover('vi')} của bạn vào đường tấn công. ${name(d.b.rear, 'vi')} đối phương không tấn công được ${name(d.b.target, 'vi')} của bạn khi ${name(d.b.front, 'vi')} của họ đi. ${tail.vi}`,
        },
        screen: {
          en: `${M('en')} puts one more piece on the line. A Cannon needs exactly one screen, so the enemy Cannon cannot attack your ${name(d.b.target, 'en')} when its ${name(d.b.front, 'en')} moves. ${tail.en}`,
          vi: `${M('vi')} đưa thêm một quân vào đường. Pháo cần đúng một ngòi, nên Pháo đối phương không tấn công được ${name(d.b.target, 'vi')} của bạn khi ${name(d.b.front, 'vi')} của họ đi. ${tail.vi}`,
        },
        'capture front': {
          en: `${M('en')} takes the enemy ${name(d.b.front, 'en')}, the piece that would open the line. ${tail.en}`,
          vi: `${M('vi')} ăn ${name(d.b.front, 'vi')} của đối phương, quân sẽ mở đường. ${tail.vi}`,
        },
        'capture rear': {
          en: `${M('en')} takes the enemy ${name(d.b.rear, 'en')} behind the front piece, so no attack stays hidden. ${tail.en}`,
          vi: `${M('vi')} ăn ${name(d.b.rear, 'vi')} của đối phương nằm sau quân đứng trước, nên không còn đòn nào bị che. ${tail.vi}`,
        },
        'move target': {
          en: `${M('en')} moves your ${name(d.b.target, 'en')} away from the line. ${tail.en}`,
          vi: `${M('vi')} đưa ${name(d.b.target, 'vi')} của bạn ra khỏi đường tấn công. ${tail.vi}`,
        },
        'counter-check': {
          en: `${M('en')} gives check, and your opponent must answer it. ${tail.en}`,
          vi: `${M('vi')} chiếu, và đối phương phải đỡ. ${tail.vi}`,
        },
        attack: {
          en: `${M('en')} attacks the enemy ${name(reach(d.b.rear) ? d.b.rear : d.b.front, 'en')}. ${tail.en}`,
          vi: `${M('vi')} tấn công ${name(reach(d.b.rear) ? d.b.rear : d.b.front, 'vi')} của đối phương. ${tail.vi}`,
        },
        guard: {
          en: `${M('en')} guards your ${name(d.b.target, 'en')}. ${tail.en}`,
          vi: `${M('vi')} bảo vệ ${name(d.b.target, 'vi')} của bạn. ${tail.vi}`,
        },
      };
      texts[`${item.id}.ok`] = text[method];
      const wrongs: string[] = entry.wrongs;
      const labels = ['a', 'b', 'c'];
      const opts = [{ move: right, correct: true, feedback: `${item.id}.ok` }, ...wrongs.map((w) => ({ move: w, correct: false, feedback: 'i02.r.fails', misconception: tag }))];
      // keep the order given by the plan: the right option position
      const at = entry.rightAt ?? 0;
      const ordered = [...opts.slice(1)];
      ordered.splice(at, 0, opts[0]);
      item.options = ordered.map((o, i) => ({ id: labels[i], ...o }));
    }
    if (seq) item.__seq = seq;
    info.push({ id: item.id, source: entry.source ?? entry.game, accepted: d.accepted, legal: d.legal, guardPass: d.guardPass, dubious: d.dubious, battery: d.b });
    writeFileSync(`${outDir}/texts-${item.id}.json`, JSON.stringify(texts, null, 2));
  }
  for (const it of items) delete it.__seq;
  writeFileSync(lessonPath, JSON.stringify(lesson, null, 2) + '\n');
  writeFileSync(poolPath, JSON.stringify(pool, null, 2) + '\n');
  writeFileSync(`${outDir}/info.json`, JSON.stringify(info, null, 2));
  console.log('written', info.length);
}
void flip;
void squareName;
