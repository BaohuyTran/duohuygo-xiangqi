// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { allLessons, findLesson as findCurrentLesson } from '../content';
import { findRetiredLesson } from '../content/retired-legacy';
import type { CombinationExercise, DecisionExercise, Exercise } from '../content/types';
import { I18nProvider } from '../i18n/I18nProvider';
import { translate } from '../i18n/messages';
import { COMBINATION_REPLY_MS, LessonPlayer } from './LessonPlayer';

// u1–u4 were retired in REL-1 (their frozen copies are test fixtures); other lessons come from the served path.
const findLesson = (id: string) => findRetiredLesson(id) ?? findCurrentLesson(id);

afterEach(cleanup);

const tap = (square: string) => fireEvent.click(screen.getByRole('gridcell', { name: new RegExp(`^${square},`) }));
const press = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
/** In "The General" (u1l2): plays the first exercises up to the capture (General d2 takes e2). */
function toCapture() {
  press('Continue');
  for (const sq of ['e1', 'd2', 'f2']) tap(sq);
  press(/Check/);
  press('Continue');
  press('Continue');
}

function renderLesson(id: string, lang: 'en' | 'vi' = 'en') {
  const onComplete = vi.fn();
  const onExit = vi.fn();
  render(
    <I18nProvider initial={lang}>
      <LessonPlayer lesson={findLesson(id)!} onComplete={onComplete} onExit={onExit} />
    </I18nProvider>,
  );
  return { onComplete, onExit };
}

describe('LessonPlayer', () => {
  it('plays "The General" end to end, including wrong answers and retries', () => {
    const { onComplete } = renderLesson('u1l2');

    expect(screen.getByTestId('prompt').textContent).toMatch(/one point up, down, left or right/);
    press('Continue');

    // select-squares: General on e2 can reach e1, d2, f2. Pick only one -> wrong.
    expect(screen.getByRole('button', { name: /Check/ })).toHaveProperty('disabled', true);
    tap('d2');
    press(/Check/);
    expect(screen.getByRole('alert').textContent).toMatch(/Not quite/);
    press('Try again');
    tap('d2');
    tap('f2');
    tap('e1');
    press(/Check/);
    expect(screen.getByRole('alert').textContent).toMatch(/Correct!/);
    press('Continue');

    press('Continue'); // learn: capturing
    tap('d2');
    tap('e2');
    expect(screen.getByRole('alert').textContent).toMatch(/Correct!/);
    press('Continue');

    press('Continue'); // learn: safety
    // The "only safe point" move: e2 is attacked by the Chariot on e4, d1 is safe.
    tap('e1');
    tap('e2');
    expect(screen.getByRole('alert').textContent).toMatch(/General under attack/);
    press('Try again');
    tap('e1');
    tap('d1');
    expect(screen.getByRole('alert').textContent).toMatch(/Correct!/);
    press('Continue');

    // Completion screen: 4 of 6 right first time (the select and the last move had mistakes).
    expect(screen.getByText('Lesson complete!')).toBeTruthy();
    expect(screen.getByText('4 of 6 exercises right on the first try')).toBeTruthy();
    press('Continue');
    expect(onComplete).toHaveBeenCalledOnce();
  });

  it('shows file numbers on new-course boards (learn cards turn with the side), never on legacy lessons', () => {
    const edge = (side: string) => document.querySelector(`[data-edge="${side}"]`)?.getAttribute('data-side');
    renderLesson('u1l2');
    expect(document.querySelector('[data-edge]')).toBeNull();
    cleanup();
    // b01l4 (S3.1.a, preview-only) teaches each side's file numbers: card 1 is seen from Red, card 2 from Black.
    render(
      <I18nProvider initial="en">
        <LessonPlayer lesson={allLessons.find((l) => l.id === 'b01l4')!} onComplete={vi.fn()} onExit={vi.fn()} />
      </I18nProvider>,
    );
    expect(edge('bottom')).toBe('red');
    expect(edge('top')).toBe('black');
    press('Continue');
    expect(edge('bottom')).toBe('black');
    expect(edge('top')).toBe('red');
  });

  it('explains why a move is rejected and lets the learner retry', () => {
    renderLesson('u1l2');
    toCapture();

    // capture: General on d2 should take the soldier on e2. Try an illegal diagonal first.
    tap('d2');
    tap('e1');
    expect(screen.getByRole('alert').textContent).toMatch(/can’t move there/);
    press('Try again');
    tap('d2');
    tap('e2');
    expect(screen.getByRole('alert').textContent).toMatch(/Correct!/);
  });

  it('shows lesson text in Vietnamese and can be quit', () => {
    const { onExit } = renderLesson('u1l3', 'vi');
    expect(screen.getByTestId('prompt').textContent).toMatch(/Sĩ/);
    press('Thoát bài học');
    expect(onExit).toHaveBeenCalledOnce();
  });

  describe('hearts', () => {
    // Plays the role of the app: owns the hearts and takes one per mistake (never below 0).
    function WithHearts({ initial, onMistake }: { initial: number; onMistake: () => void }) {
      const [hearts, setHearts] = useState(initial);
      return (
        <I18nProvider initial="en">
          <LessonPlayer
            lesson={findLesson('u1l2')!}
            hearts={hearts}
            completionXp={10}
            onMistake={() => {
              onMistake();
              setHearts((h) => Math.max(0, h - 1));
            }}
            onComplete={vi.fn()}
            onExit={vi.fn()}
          />
        </I18nProvider>
      );
    }

    it('shows the hearts and loses one per wrong answer', () => {
      const onMistake = vi.fn();
      render(<WithHearts initial={5} onMistake={onMistake} />);
      expect(screen.getByTestId('lesson-hearts').textContent).toMatch(/Hearts: 5/);
      toCapture();

      tap('d2');
      tap('e1'); // illegal
      expect(onMistake).toHaveBeenCalledOnce();
      expect(screen.getByRole('alert').textContent).toMatch(/You lost a heart\. 4 left\./);
      expect(screen.getByTestId('lesson-hearts').textContent).toMatch(/Hearts: 4/);
      press('Try again');
      expect(screen.queryByRole('alert')).toBeNull();

      tap('d2');
      tap('e2'); // correct: no heart lost
      expect(screen.getByRole('alert').textContent).not.toMatch(/heart/);
      expect(onMistake).toHaveBeenCalledOnce();
      expect(screen.getByTestId('lesson-hearts').textContent).toMatch(/Hearts: 4/);
    });

    it('lets the learner finish the lesson after running out of hearts', () => {
      const onMistake = vi.fn();
      render(<WithHearts initial={1} onMistake={onMistake} />);
      toCapture();
      tap('d2');
      tap('e1');
      expect(screen.getByRole('alert').textContent).toMatch(/You lost a heart\. 0 left\./);
      expect(screen.getByTestId('lesson-hearts').textContent).toMatch(/Hearts: 0/);
      press('Try again');
      tap('d2');
      tap('e1');
      expect(screen.getByRole('alert').textContent).toMatch(/out of hearts, but you can finish this lesson/);
      expect(onMistake).toHaveBeenCalledTimes(2);
      press('Try again');
      tap('d2');
      tap('e2');
      expect(screen.getByRole('alert').textContent).toMatch(/Correct!/);
    });

    it('shows the XP earned on the completion screen', () => {
      const onComplete = vi.fn();
      render(
        <I18nProvider initial="en">
          <LessonPlayer lesson={findLesson('u1l1')!} hearts={5} completionXp={5} onComplete={onComplete} onExit={vi.fn()} />
        </I18nProvider>,
      );
      press('Continue');
      press('Continue');
      press('Continue');
      for (const sq of ['d0', 'e0', 'f0', 'd1', 'e1', 'f1', 'd2', 'e2', 'f2']) tap(sq);
      press(/Check/);
      press('Continue');
      expect(screen.getByText('Lesson complete!')).toBeTruthy();
      expect(screen.getByText('+5 XP')).toBeTruthy();
    });
  });

  it('plays a combination: wrong first move costs a heart, then the engine answers and Red mates', () => {
    vi.useFakeTimers();
    try {
      const onMistake = vi.fn();
      render(
        <I18nProvider initial="en">
          <LessonPlayer lesson={findLesson('u8l2')!} onComplete={vi.fn()} onExit={vi.fn()} hearts={5} onMistake={onMistake} />
        </I18nProvider>,
      );
      press('Continue'); // learn

      // Two Chariots, mate in 2 (Ri7-i8+, Ke8-e9, Rh6-h9#). A quiet first move does not force it.
      expect(screen.getByText('Combination')).toBeTruthy();
      expect(screen.getByTestId('combination-status').textContent).toMatch(/moves left: 2/);
      tap('h6');
      tap('h5');
      expect(screen.getByRole('alert').textContent).toMatch(/doesn’t guarantee checkmate/);
      expect(onMistake).toHaveBeenCalledOnce();
      press('Try again');

      // The hint marks the piece to move.
      press('Show a hint');
      expect(screen.getByText('Move the marked piece.')).toBeTruthy();

      tap('i7');
      tap('i8');
      expect(screen.getByTestId('combination-status').textContent).toMatch(/Black is answering/);
      act(() => vi.advanceTimersByTime(COMBINATION_REPLY_MS));
      expect(screen.getByRole('gridcell', { name: /^e9,/ }).getAttribute('aria-label')).toMatch(/Black General/i);
      expect(screen.getByTestId('combination-status').textContent).toMatch(/moves left: 1/);

      tap('h6');
      tap('h9');
      expect(screen.getByRole('alert').textContent).toMatch(/Correct!/);
      expect(screen.getByRole('alert').textContent).toMatch(/Chariots take turns/);
      press('Continue');
      expect(screen.getByTestId('combination-status').textContent).toMatch(/moves left: 2/);
    } finally {
      vi.useRealTimers();
    }
  });

  it('a combination that ends in stalemate speaks of a win, not of checkmate (`ending`)', () => {
    vi.useFakeTimers();
    try {
      // General and Soldier against the bare General: Kf1-e1 Kd8-d9 Pc7-c8 leaves Black without a legal move, not in check.
      const noMove: CombinationExercise = {
        type: 'combination',
        pieces: { c7: 'P', d8: 'k', f1: 'K' },
        prompt: 'u8l2.p1',
        goal: 'checkmate',
        moves: 2,
        solution: [
          { from: 'f1', to: 'e1' },
          { from: 'd8', to: 'd9' },
          { from: 'c7', to: 'c8' },
        ],
      };
      const play = (ending: CombinationExercise['ending']) =>
        render(
          <I18nProvider initial="en">
            <LessonPlayer lesson={{ id: 'x', title: 'u8l2.title', exercises: [{ ...noMove, ending }] }} onComplete={vi.fn()} onExit={vi.fn()} />
          </I18nProvider>,
        );
      play('stalemate');
      tap('c7');
      tap('d7');
      expect(screen.getByRole('alert').textContent).toContain(translate('en', 'combination.wrong.win'));
      expect(screen.getByRole('alert').textContent).not.toMatch(/checkmate/i);
      press('Try again');
      tap('f1');
      tap('e1');
      act(() => vi.advanceTimersByTime(COMBINATION_REPLY_MS));
      tap('c7');
      tap('c8');
      expect(screen.getByRole('alert').textContent).toMatch(/Correct!/);
      cleanup();

      // Without the field nothing changes.
      play(undefined);
      tap('c7');
      tap('d7');
      expect(screen.getByRole('alert').textContent).toContain(translate('en', 'combination.wrong.mate'));
    } finally {
      vi.useRealTimers();
    }
  });

  describe('jump-ahead test mode', () => {
    // One exercise: the General on d2 captures the Soldier on e2 (from "The General").
    const capture = findLesson('u1l2')!.exercises[3];
    const testLesson = { id: 'jump-x', title: 'jump.title', exercises: [capture] };
    const renderTest = () => {
      const onComplete = vi.fn();
      const onExit = vi.fn();
      const onMistake = vi.fn();
      render(
        <I18nProvider initial="en">
          <LessonPlayer lesson={testLesson} test hearts={5} onMistake={onMistake} onComplete={onComplete} onExit={onExit} />
        </I18nProvider>,
      );
      return { onComplete, onExit, onMistake };
    };

    it('has 3 lives of its own and ends the test when they run out', () => {
      const { onExit, onMistake } = renderTest();
      expect(screen.getByTestId('lesson-hearts').textContent).toMatch(/Hearts: 3/);
      for (const left of [2, 1]) {
        tap('d2');
        tap('e1');
        expect(screen.getByRole('alert').textContent).toMatch(new RegExp(`You lost a heart\\. ${left} left\\.`));
        press('Try again');
      }
      tap('d2');
      tap('e1');
      expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull();
      press('See result');
      expect(screen.getByText('Not this time')).toBeTruthy();
      press('Back to lessons');
      expect(onExit).toHaveBeenCalledOnce();
      expect(onMistake).not.toHaveBeenCalled(); // real hearts are never touched
    });

    it('shows the skipped-ahead screen when passed', () => {
      const { onComplete } = renderTest();
      tap('d2');
      tap('e2');
      press('Continue');
      expect(screen.getByText('You skipped ahead!')).toBeTruthy();
      press('Continue');
      expect(onComplete).toHaveBeenCalledOnce();
    });
  });

  describe('the opponent’s threat (field `threat`, S3.6.c)', () => {
    const play = (...ids: string[]) => {
      const items = allLessons.flatMap((l) => l.exercises);
      const exercises = ids.map((id) => items.find((e) => e.id === id)!);
      render(
        <I18nProvider initial="en">
          <LessonPlayer lesson={{ id: 'i07l1', title: 'u1l1.title', exercises }} onComplete={vi.fn()} onExit={vi.fn()} />
        </I18nProvider>,
      );
    };
    const arrow = () => screen.queryByTestId('threat-arrow') !== null;
    /** The line that names the threat; 'hidden' while a move is on the board (it keeps its place). */
    const line = () => {
      const p = screen.queryByTestId('threat-line');
      expect(p?.classList.contains('invisible') ?? false).toBe(p?.getAttribute('aria-hidden') === 'true');
      return p?.getAttribute('aria-hidden') ? 'hidden' : p?.textContent;
    };
    const named = (move: string) => translate('en', 'lesson.threat', { move });

    it('a card shows the arrow and names the move, in the notation of the opponent’s side', () => {
      play('i07l1-01');
      expect([arrow(), line()]).toEqual([true, named('R2=6')]); // Black threatens b3-f3
    });

    it('a guided move item shows both until the learner moves, and again for a retry', () => {
      play('i07l1-03', 'i07l1-04');
      expect([arrow(), line()]).toEqual([true, named('R8+6')]); // Red threatens b3-b9
      tap('g7');
      tap('h7');
      expect(screen.getByRole('alert').textContent).toMatch(/Not quite/);
      expect([arrow(), line()]).toEqual([false, 'hidden']);
      press('Try again');
      expect([arrow(), line()]).toEqual([true, named('R8+6')]);
      tap('e9');
      tap('f9');
      expect(screen.getByRole('alert').textContent).toMatch(/Correct!/);
      expect([arrow(), line()]).toEqual([false, 'hidden']);
      // the next item (G1) gives no such help
      press('Continue');
      expect([arrow(), line()]).toEqual([false, undefined]);
    });

    it('a guided decision and a guided combination do the same', () => {
      vi.useFakeTimers();
      try {
        play('i07l4-02');
        expect([arrow(), line()]).toEqual([true, named('R2+4')]);
        tap('f9');
        tap('g9');
        expect([screen.getByTestId('feedback-panel').dataset.tone, arrow(), line()]).toEqual(['correct', false, 'hidden']);
        cleanup();
        play('i07l3-02');
        expect([arrow(), line()]).toEqual([true, named('R2+4')]);
        tap('g8');
        tap('d8');
        expect([arrow(), line()]).toEqual([false, 'hidden']);
        act(() => vi.advanceTimersByTime(COMBINATION_REPLY_MS));
        expect(screen.getByTestId('combination-status').textContent).toMatch(/moves left: 1/);
        expect([arrow(), line()]).toEqual([false, 'hidden']);
      } finally {
        vi.useRealTimers();
      }
    });
  });

  describe('the marked points of the opponent’s General (`flightPoints`, S3.7.c)', () => {
    const line = () => screen.queryByTestId('flight-line')?.textContent;
    const marked = (points: string[]) => (points.length ? `${translate('en', 'lesson.flightPoints', { n: points.length })} (${points.join(', ')})` : translate('en', 'lesson.flightPoints.none'));
    /** The points with an amber square exactly on their cell, by the names of the cells. */
    const amber = () => {
      const centre = (r: Element) => [['x', 'width'], ['y', 'height']].map(([from, size]) => (Number(r.getAttribute(from)) + Number(r.getAttribute(size)) / 2).toFixed(2)).join();
      const cells = new Map(screen.getAllByRole('gridcell').map((g) => [centre(g.querySelector('rect')!), g.getAttribute('aria-label')!.slice(0, 2)]));
      return [...document.querySelectorAll('rect[fill="#f59e0b"]')].map((r) => cells.get(centre(r)));
    };
    /** The items below are written for a Red learner. For Black the colours are swapped and the ranks turned: the marks must then belong to the Red General. */
    const learner = (side: 'red' | 'black') => {
      const at = (s: string) => (side === 'red' ? s : s.replace(/\d/g, (r) => String(9 - Number(r))));
      const other = (p: string) => (p === p.toUpperCase() ? p.toLowerCase() : p.toUpperCase());
      const pieces = Object.fromEntries(Object.entries({ c7: 'P', d8: 'k', f1: 'K' }).map(([s, p]) => [at(s), side === 'red' ? p : other(p)]));
      /** The line under the prompt and the board show exactly these points; the learner's side is at the bottom. */
      const shows = (...points: string[]) => {
        const list = points.map(at).sort((a, b) => (a[1] + a[0] < b[1] + b[0] ? -1 : 1));
        expect([line(), amber(), screen.getByRole('grid').dataset.orientation]).toEqual([marked(list), list, side]);
      };
      return { at, pieces, shows };
    };
    const common = { id: 'i10l1-04', version: 1, assist: 'G2', strand: 'DE', nature: 'tactic', critical: false, misconceptions: [] as string[], prompt: 'u8l2.p1', flightPoints: true } as const;
    const show = (exercise: Exercise) =>
      render(
        <I18nProvider initial="en">
          <LessonPlayer lesson={{ id: 'i10l1', title: 'u1l1.title', exercises: [exercise] }} onComplete={vi.fn()} onExit={vi.fn()} />
        </I18nProvider>,
      );

    it.each(['red', 'black'] as const)('a guided combination counts them again after every move (%s to move)', (side) => {
      const { at, pieces, shows } = learner(side);
      vi.useFakeTimers();
      try {
        show({
          ...common,
          side,
          turn: side,
          type: 'combination',
          pieces,
          goal: 'checkmate',
          moves: 2,
          ending: 'stalemate',
          solution: [
            { from: at('f1'), to: at('e1') },
            { from: at('d8'), to: at('d9') },
            { from: at('c7'), to: at('c8') },
          ],
        });
        shows('e8', 'd9');
        // The check frees the General: it can take the Soldier.
        tap(at('c7'));
        tap(at('d7'));
        shows('d7', 'e8', 'd9');
        press('Try again');
        tap(at('f1'));
        tap(at('e1'));
        shows('d9');
        act(() => vi.advanceTimersByTime(COMBINATION_REPLY_MS));
        // The General can only go back to the point it has just left: marked, not in the colour of the last move.
        shows('d8');
        expect(document.querySelectorAll('rect[fill="#2563eb"]').length).toBe(1);
        tap(at('c7'));
        tap(at('c8'));
        shows();
      } finally {
        vi.useRealTimers();
      }
    });

    it.each(['red', 'black'] as const)('a guided decision shows them before and after the move; an item without the flag does not (%s to move)', (side) => {
      const { at, pieces, shows } = learner(side);
      const moves = ['f1-e1', 'f1-f2', 'f1-f0', 'c7-c8', 'c7-b7', 'c7-d7'];
      const decision: DecisionExercise = {
        ...common,
        side,
        turn: side,
        type: 'decision',
        pieces,
        alternatives: false,
        table: moves.map((move) => ({ move: at(move), class: move === 'f1-e1' ? 'target' : 'dubious', source: 'authored', reason: 'u8l2.e1' })),
      };
      show(decision);
      shows('e8', 'd9');
      tap(at('f1'));
      tap(at('e1'));
      shows('d9');
      cleanup();
      show({ ...decision, flightPoints: undefined });
      expect([line(), amber()]).toEqual([undefined, []]);
    });
  });

  it('ignores taps on the piece’s own point in a select-squares exercise', () => {
    renderLesson('u1l2');
    press('Continue'); // learn
    // The General stands on e2: tapping it selects nothing.
    tap('e2');
    expect(screen.getByRole('button', { name: /Check/ })).toHaveProperty('disabled', true);
    for (const sq of ['e1', 'd2', 'f2', 'e2']) tap(sq);
    expect(screen.getByRole('button', { name: /Check/ }).textContent).toMatch(/\(3 selected\)/);
    press(/Check/);
    expect(screen.getByRole('alert').textContent).toMatch(/Correct!/);
  });

  it('judges a mate-in-4 move after a short "checking" pause, then lets Black answer', () => {
    vi.useFakeTimers();
    try {
      // Expert track, Mate in 4: the main line starts Ra9-e9+ Ke7-d7.
      const mateIn4 = findLesson('u14l1')!.exercises[1];
      expect(mateIn4.type === 'combination' && mateIn4.moves).toBe(4);
      render(
        <I18nProvider initial="en">
          <LessonPlayer lesson={{ id: 'm4', title: 'u14l1.title', exercises: [mateIn4] }} onComplete={vi.fn()} onExit={vi.fn()} />
        </I18nProvider>,
      );
      expect(screen.getByTestId('combination-status').textContent).toMatch(/moves left: 4/);
      tap('a9');
      tap('e9');
      expect(screen.getByTestId('combination-status').textContent).toMatch(/Checking your move/);
      act(() => vi.advanceTimersByTime(30));
      expect(screen.getByTestId('combination-status').textContent).toMatch(/Black is answering/);
      act(() => vi.advanceTimersByTime(COMBINATION_REPLY_MS));
      expect(screen.getByTestId('combination-status').textContent).toMatch(/moves left: 3/);
      expect(screen.getByRole('gridcell', { name: /^d7,/ }).getAttribute('aria-label')).toMatch(/Black General/i);
    } finally {
      vi.useRealTimers();
    }
  });

  it('stops a mate-in-3 threat after a short "checking" pause', () => {
    vi.useFakeTimers();
    try {
      // Master challenge: Black threatens mate in 3 and only one move saves Red.
      const defend3 = findLesson('u15l3')!.exercises[1];
      if (defend3.type !== 'move' || defend3.goal.kind !== 'defend') throw new Error('expected a defend exercise');
      expect(defend3.goal.depth).toBe(3);
      render(
        <I18nProvider initial="en">
          <LessonPlayer lesson={{ id: 'd3', title: 'u15l3.title', exercises: [defend3] }} onComplete={vi.fn()} onExit={vi.fn()} />
        </I18nProvider>,
      );
      tap(defend3.solution.from);
      tap(defend3.solution.to);
      expect(screen.getByTestId('checking').textContent).toMatch(/Checking your move/);
      expect(screen.queryByRole('alert')).toBeNull();
      act(() => vi.advanceTimersByTime(30));
      expect(screen.getByRole('alert').textContent).toMatch(/Correct!/);
    } finally {
      vi.useRealTimers();
    }
  });
});

