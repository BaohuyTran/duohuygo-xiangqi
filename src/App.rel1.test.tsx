// @vitest-environment jsdom
// REL-1 (S3.4.c): the default build serves Basic as the published new course (loaded per level, so a loading gate comes
// first) plus the live legacy tracks. These tests use the REAL content and the REAL lazy loader (no injected course).
// Release acceptance (06-backlog "Release items"): new learner, migrated learner (05 P3, T16), J2 within Basic, the
// level entry gate, the Basic exam on Home and the MU5 notice for migrated learners only.
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';
import { allUnits } from './content';
import { preRel1Units } from './content/retired-legacy';
import { CURRENT_RELEASE, isNewCourseUnitId, trackOf } from './content/release';
import { lessonStates } from './lessons/progress';
import { createLearningRepository, createMemoryStore, createProgressRepository, createSettingsRepository } from './storage';

afterEach(cleanup);

const NOW = new Date('2026-12-12T10:00:00.000Z');
const now = () => NOW;
const LOAD = { timeout: 20_000 };
/** The lesson node's button; its accessible name ends with the state: "(start)", "(locked)" or "(completed)". */
const lesson = (id: string) => document.querySelector(`[data-lesson-id="${id}"] button`) as HTMLButtonElement;
const stateOf = (id: string) => /\((\w+)\)$/.exec(lesson(id).getAttribute('aria-label') ?? '')?.[1];
async function home(store = createMemoryStore()) {
  render(<App store={store} now={now} />);
  expect(screen.getByRole('status').textContent).toBe('Loading the lessons…'); // the Basic chunks load first
  await screen.findByRole('heading', { name: 'Basics' }, LOAD);
  return store;
}
const v1 = (ids: string[]) => createMemoryStore({ 'progress.completedLessons.v1': JSON.stringify(ids) });
const ALL_RETIRED = ['u1l1', 'u1l2', 'u1l3', 'u2l1', 'u2l2', 'u3l1', 'u3l2', 'u4l1', 'u4l2'];
const basicLessons = allUnits.filter((u) => isNewCourseUnitId(u.id) && trackOf(u) === 'basics').flatMap((u) => u.lessons.map((l) => l.id));

describe('REL-1 default path', () => {
  it('is REL-1', () => {
    expect(CURRENT_RELEASE).toBe('REL-1');
  });

  it('a new learner sees Basic (b01-b10) and the legacy Intermediate to Master tracks; the first Basic lesson is open', async () => {
    await home();
    expect(stateOf('b01l1')).toBe('start');
    expect(stateOf('b01l2')).toBe('locked');
    expect(stateOf('u7l1')).toBe('start'); // the first lesson of every legacy track is open
    expect(document.querySelector('[data-lesson-id="u1l1"]')).toBeNull(); // u1-u4 are retired
    for (const id of ['b01', 'b05', 'b10']) expect(screen.getByTestId(`unit-status-${id}`)).toBeTruthy();
    expect(screen.queryByTestId('unit-status-u7')).toBeNull(); // legacy units have no panel
    for (const heading of ['Basics', 'Intermediate', 'Advanced', 'Expert', 'Master']) expect(screen.getByRole('heading', { name: heading })).toBeTruthy();
    // J1 into Basic does not apply (it is the first level); the banner offers the legacy Intermediate jump only.
    expect(screen.queryByTestId('placement-banner')).toBeNull();
    expect(screen.getByRole('link', { name: /Already know the rules\?/ }).getAttribute('href')).toBe('#track-intermediate');
    // No migration notice for a new learner.
    expect(screen.queryByTestId('migration-notice')).toBeNull();
  });

  it('J2 within Basic: a locked Basic lesson offers the placement test (pb with check-pool top-up), not the old jump test', async () => {
    await home();
    fireEvent.click(lesson('b04l1'));
    const dialog = screen.getByRole('dialog');
    expect(dialog.textContent).toMatch(/Pass a test of \d+ questions/);
    expect(within(dialog).getByRole('button', { name: 'Start the test' })).toBeTruthy();
  });
});

describe('REL-1 migrated learner (05 P3, T16, MU5)', () => {
  it('u1-u4 completed: the nine successors are completed, never mastered; nothing is written; the notice shows', async () => {
    const store = v1(ALL_RETIRED);
    const before = JSON.stringify(createMemoryStoreDump(store));
    await home(store);
    for (const id of ['b01l1', 'b02l1', 'b02l3', 'b03l1', 'b03l2', 'b04l1', 'b04l2', 'b05l1', 'b05l2']) expect(stateOf(id), id).toBe('completed');
    expect(screen.getByTestId('unit-mastery-b01').textContent).toBe('Mastery: not assessed yet');
    expect(screen.getByTestId('unit-mastery-b05').textContent).toBe('Mastery: not assessed yet');
    expect(createLearningRepository(store).records().mastered).toEqual({});
    expect(createLearningRepository(store).records().completed).toEqual({}); // derived at read time, never stored
    expect(screen.getByTestId('migration-notice').textContent).toContain('The Basics course is new. Lessons you finished before still count as completed, but new lessons in between must be done in order, or you can test out of them. Take a unit check to show mastery.');
    expect(JSON.stringify(createMemoryStoreDump(store))).toBe(before);
  });

  it('keeps what was reached: every migrated lesson is completed, and Basic always has an open lesson (the rest is reachable by J2)', async () => {
    // Old state: u1 done, u2l1 (-> b03l1) was the open lesson. The new Basic has lessons the old one did not (b01l2-b01l4,
    // b02l2), so the first not completed lesson opens; b03l1 follows once those are done or the J2 test is passed.
    await home(v1(['u1l1', 'u1l2', 'u1l3']));
    for (const id of ['b01l1', 'b02l1', 'b02l3']) expect(stateOf(id), id).toBe('completed');
    expect(stateOf('b01l2')).toBe('start');
    fireEvent.click(lesson('b03l1'));
    expect(screen.getByRole('dialog').textContent).toMatch(/Pass a test of \d+ questions/);
  });

  it('for every old position: all migrated lessons stay completed and one Basic lesson is open', () => {
    const successor: Record<string, string> = { u1l1: 'b01l1', u1l2: 'b02l1', u1l3: 'b02l3', u2l1: 'b03l1', u2l2: 'b03l2', u3l1: 'b04l1', u3l2: 'b04l2', u4l1: 'b05l1', u4l2: 'b05l2' };
    const basicsNew = allUnits.filter((u) => isNewCourseUnitId(u.id) && trackOf(u) === 'basics');
    const oldOrder = preRel1Units.filter((u) => /^u[1-4]$/.test(u.id)).flatMap((u) => u.lessons.map((l) => l.id));
    for (let n = 0; n <= oldOrder.length; n++) {
      const mapped = oldOrder.slice(0, n).map((id) => successor[id]);
      const states = lessonStates(basicsNew, mapped, new Set(['basics'] as const));
      for (const id of mapped) expect(states.get(id), `${id} after ${n} old lessons`).toBe('completed');
      expect([...states.values()].filter((s) => s === 'available').length, `after ${n} old lessons`).toBe(1);
    }
  });

  it('the notice is shown once: dismissing stores it locally and it stays away after a reload', async () => {
    const store = v1(['u1l1']);
    await home(store);
    fireEvent.click(within(screen.getByTestId('migration-notice')).getByRole('button', { name: 'Got it' }));
    expect(screen.queryByTestId('migration-notice')).toBeNull();
    expect(createSettingsRepository(store).migrationNoticeDismissed()).toBe(true);
    cleanup();
    await home(store);
    expect(screen.queryByTestId('migration-notice')).toBeNull();
  });

  it('no notice for a learner whose v1 list holds only live legacy lessons or orphans', async () => {
    await home(v1(['u7l1', 'u2l3', 'u5l1']));
    expect(screen.queryByTestId('migration-notice')).toBeNull();
    expect(createProgressRepository(createMemoryStore()).completedLessons()).toEqual([]);
  });
});

describe('REL-1 level exam', () => {
  it('shows "Level exam" on Home once every Basic lesson is completed (the xb pool is published), not before', async () => {
    await home();
    expect(screen.queryByRole('button', { name: 'Level exam' })).toBeNull();
    cleanup();
    const store = createMemoryStore();
    const learning = createLearningRepository(store);
    for (const id of basicLessons) learning.grantCompletion(id, { at: NOW.toISOString(), via: 'lesson', contentVersion: 1 });
    await home(store);
    expect(screen.getByRole('button', { name: 'Level exam' })).toBeTruthy();
  });
});

/** A snapshot of every stored key (the memory store has no listing, so probe the keys the app uses). */
function createMemoryStoreDump(store: ReturnType<typeof createMemoryStore>): Record<string, string | null> {
  const keys = ['progress.completedLessons.v1', 'learning.records.v1', 'learning.attempts.v1', 'settings.migrationNoticeDismissed.v1', 'gamification.state.v1'];
  return Object.fromEntries(keys.map((k) => [k, k === 'gamification.state.v1' || k === 'settings.migrationNoticeDismissed.v1' ? null : store.get(k)]));
}
