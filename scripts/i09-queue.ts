// Dev-time: builds i09 drafts in child processes, at most 14 at a time, one position each (full-board searches: seconds per position).
// An answer is remembered in the git-ignored ui-check-output/i09/cache under its item and the source of the rules, so that a changed item
// is the only one searched again. `--fresh` ignores the remembered drafts.
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { draft, ITEMS, positionsOf, type Draft, type Judged } from './i09-items';

const WORKERS = 14;
const DIR = 'ui-check-output/i09/cache';
const SOURCE = readFileSync('scripts/i09-items.ts', 'utf8');
export const RULES = SOURCE.split('// ---------- Drafts ----------')[1].split('// ---------- Items as JSON ----------')[0] + SOURCE.split('/* ITEMS */')[0];
export type Timed = Draft & { seconds: number };
/** Runs `work` on every element with at most WORKERS at a time. */
export async function inQueue<T>(list: readonly T[], work: (x: T) => Promise<void>, workers = WORKERS): Promise<void> {
  const queue = [...list];
  await Promise.all(Array.from({ length: Math.min(workers, queue.length) }, async () => { for (let x = queue.shift(); x !== undefined; x = queue.shift()) await work(x); }));
}
export const child = (args: string[]) =>
  new Promise<string>((ok, fail) =>
    execFile(process.execPath, ['--import', 'tsx', 'scripts/generate-i09.ts', ...args], { maxBuffer: 1 << 26 }, (e, stdout, stderr) => (e ? fail(new Error(`${args.join(' ')}: ${stderr}`)) : ok(stdout))),
  );
/** A child's answer, remembered under everything it depends on. */
export async function remembered<T>(args: string[], id: string, fresh: boolean): Promise<{ value: T; seconds: number }> {
  const it = JSON.stringify(ITEMS.find((x) => x.id === id));
  const file = `${DIR}/${id}-${createHash('sha256').update(args.join(' ') + it + RULES).digest('hex').slice(0, 16)}.json`;
  if (!fresh && existsSync(file)) return { value: JSON.parse(readFileSync(file, 'utf8')), seconds: 0 };
  const at = Date.now();
  const text = await child(args);
  writeFileSync(file, text);
  return { value: JSON.parse(text), seconds: Math.round((Date.now() - at) / 1000) };
}
export async function drafts(ids: readonly string[], fresh = false): Promise<Map<string, Timed>> {
  mkdirSync(DIR, { recursive: true });
  const judged = new Map<string, Record<string, Judged & { reply?: string[] }>>();
  const done = new Map<string, Timed>();
  const spent = new Map<string, number>();
  const item = (id: string) => ITEMS.find((it) => it.id === id)!;
  const jobs = ids.flatMap((id) => {
    const paths = [...positionsOf(item(id)).keys()];
    return paths.length ? paths.map((path) => ({ id, path })) : [{ id, path: null as string | null }];
  });
  await inQueue([...jobs.filter((j) => j.path !== null), ...jobs.filter((j) => j.path === null)], async ({ id, path }) => {
    if (path === null) {
      const r = await remembered<Draft>(['one', id], id, fresh);
      return void done.set(id, { ...r.value, seconds: r.seconds });
    }
    const r = await remembered<Judged>(['judge', id, ...path.split(' ').filter(Boolean)], id, fresh);
    const reply = path ? await remembered<string[]>(['reply', id, ...path.split(' ')], id, fresh) : undefined;
    judged.set(id, { ...judged.get(id), [path]: { ...r.value, reply: reply?.value } });
    spent.set(id, (spent.get(id) ?? 0) + r.seconds);
  });
  return new Map(ids.map((id) => [id, done.get(id) ?? { ...draft(item(id), judged.get(id)), seconds: spent.get(id)! }]));
}
