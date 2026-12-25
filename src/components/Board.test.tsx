// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { START_FEN, makeMove, parseFen, parseSquare } from '../engine';
import { I18nProvider } from '../i18n/I18nProvider';
import { translate } from '../i18n/messages';
import { Board, type BoardProps } from './Board';

afterEach(cleanup);

describe('Board move and capture animation', () => {
  it('slides the moved piece and fades the captured one out (decorative only)', () => {
    // Red cannon b2 takes the Black horse on b9.
    const before = parseFen(START_FEN);
    const move = { from: parseSquare('b2'), to: parseSquare('b9') };
    const victim = before.board[move.to]!;
    const { container } = render(
      <I18nProvider initial="en">
        <Board position={makeMove(before, move)} animateMove={move} captured={{ at: move.to, piece: victim }} />
      </I18nProvider>,
    );
    expect(container.querySelectorAll('.piece-slide')).toHaveLength(1);
    const ghost = container.querySelectorAll('.piece-captured');
    expect(ghost).toHaveLength(1);
    expect(ghost[0].getAttribute('aria-hidden')).toBe('true');
    expect(ghost[0].textContent).toBe('馬');
  });

  it('draws no animation without a move', () => {
    const { container } = render(
      <I18nProvider initial="en">
        <Board position={parseFen(START_FEN)} />
      </I18nProvider>,
    );
    expect(container.querySelector('.piece-slide, .piece-captured')).toBeNull();
  });
});

describe('Board marks and the last move', () => {
  const count = (container: HTMLElement, fill: string) => container.querySelectorAll(`rect[fill="${fill}"]`).length;
  it.each([
    ['flight', 1],
    ['zone', 2],
  ] as const)('a %s mark on the point the last move left: %s point(s) in the colour of the last move', (tone, blue) => {
    const [from, to] = [parseSquare('d8'), parseSquare('d9')];
    const { container } = render(
      <I18nProvider initial="en">
        <Board position={parseFen('3k5/9/9/9/9/9/9/9/4K4/9 w')} marks={new Map([[from, tone]])} lastMove={{ from, to }} />
      </I18nProvider>,
    );
    expect(count(container, '#f59e0b')).toBe(1);
    expect(count(container, '#2563eb')).toBe(blue);
  });
});

describe('Board orientation (playing Black)', () => {
  const pos = parseFen(START_FEN);
  // Grid units: CELL 10, MARGIN 5.5 (+ the number band when file numbers are shown).
  const centre = (container: HTMLElement, name: string) => {
    const cell = [...container.querySelectorAll('[role="gridcell"]')].find((g) => g.getAttribute('aria-label')?.startsWith(`${name},`))!;
    const hit = cell.querySelector('rect')!;
    return { x: Number(hit.getAttribute('x')) + 5, y: Number(hit.getAttribute('y')) + 5 };
  };

  it('draws Red at the bottom by default: (file, 9 − rank)', () => {
    const { container } = render(
      <I18nProvider initial="en">
        <Board position={pos} />
      </I18nProvider>,
    );
    expect(centre(container, 'a0')).toEqual({ x: 5.5, y: 95.5 });
    expect(centre(container, 'i9')).toEqual({ x: 85.5, y: 5.5 });
    expect(container.querySelector('svg')!.getAttribute('viewBox')).toBe('0 0 91 101');
    expect(screen.getByTestId('river-left').textContent).toBe('楚 河');
    expect(screen.getByRole('grid', { name: 'Xiangqi board' })).toBeTruthy();
    expect(container.querySelector('[data-edge]')).toBeNull();
  });

  it('turns the board 180° with Black at the bottom: (8 − file, rank), river labels swapped', () => {
    const { container } = render(
      <I18nProvider initial="en">
        <Board position={pos} orientation="black" />
      </I18nProvider>,
    );
    expect(centre(container, 'a0')).toEqual({ x: 85.5, y: 5.5 });
    expect(centre(container, 'i9')).toEqual({ x: 5.5, y: 95.5 });
    expect(centre(container, 'e9')).toEqual({ x: 45.5, y: 95.5 });
    expect(screen.getByTestId('river-left').textContent).toBe('漢 界');
    expect(screen.getByTestId('river-right').textContent).toBe('楚 河');
    expect(screen.getByRole('grid', { name: 'Xiangqi board, Black at the bottom' })).toBeTruthy();
  });

  it('keeps accessible names on the right points and sends taps to the right square', () => {
    const taps: number[] = [];
    const { container } = render(
      <I18nProvider initial="vi">
        <Board position={pos} orientation="black" onSquareClick={(sq) => taps.push(sq)} />
      </I18nProvider>,
    );
    // The bottom-left point of a Black-oriented board is i9, a Black Chariot.
    const cells = [...container.querySelectorAll('[role="gridcell"]')];
    const bottomLeft = cells.find((g) => {
      const r = g.querySelector('rect')!;
      return r.getAttribute('x') === '0.5' && r.getAttribute('y') === '90.5';
    })!;
    expect(bottomLeft.getAttribute('aria-label')).toBe('i9, Đen Xe');
    fireEvent.click(bottomLeft);
    fireEvent.click(screen.getByRole('gridcell', { name: /^e0, Đỏ Tướng/ }));
    expect(taps).toEqual([parseSquare('i9'), parseSquare('e0')]);
  });

  it('shows each side’s file numbers 1–9 along its own edge', () => {
    const numbers = (container: HTMLElement, edge: string) =>
      [...container.querySelectorAll(`[data-edge="${edge}"] text`)]
        .map((el) => ({ x: Number(el.getAttribute('x')), n: el.textContent }))
        .sort((a, b) => a.x - b.x)
        .map((e) => e.n)
        .join('');
    const red = render(
      <I18nProvider initial="en">
        <Board position={pos} fileNumbers />
      </I18nProvider>,
    );
    // Red at the bottom: Red counts from its right (file i = 1), Black from its right (file a = 1).
    expect(numbers(red.container, 'bottom')).toBe('987654321');
    expect(numbers(red.container, 'top')).toBe('123456789');
    expect(red.container.querySelector('[data-edge="bottom"]')!.getAttribute('data-side')).toBe('red');
    expect(red.container.querySelector('[data-edge="bottom"]')!.getAttribute('aria-hidden')).toBe('true');
    expect(red.container.querySelector('svg')!.getAttribute('viewBox')).toBe('0 0 91 110');
    expect(centre(red.container, 'a0')).toEqual({ x: 5.5, y: 100 });
    cleanup();
    const black = render(
      <I18nProvider initial="en">
        <Board position={pos} orientation="black" fileNumbers />
      </I18nProvider>,
    );
    // Black at the bottom: Black's numbers there, 1 on the learner's right; Red's at the top.
    expect(numbers(black.container, 'bottom')).toBe('987654321');
    expect(black.container.querySelector('[data-edge="bottom"]')!.getAttribute('data-side')).toBe('black');
    expect(numbers(black.container, 'top')).toBe('123456789');
    expect(black.container.querySelector('[data-edge="top"]')!.getAttribute('data-side')).toBe('red');
  });

  it('has colour-neutral {side} text in both languages', () => {
    expect(translate('en', 'side.toMove', { side: translate('en', 'color.black') })).toBe('Black to move');
    expect(translate('vi', 'side.toMove', { side: translate('vi', 'color.black') })).toBe('Đen đi');
  });
});

describe('Board threat arrow (S3.6.c)', () => {
  const show = (props: Partial<BoardProps>) =>
    render(
      <I18nProvider initial="en">
        <Board position={parseFen(START_FEN)} {...props} />
      </I18nProvider>,
    ).container.querySelector('[data-testid="threat-arrow"]');
  const threat = { from: parseSquare('b7'), to: parseSquare('b0') };

  it.each([
    // b7 and b0 are drawn at (15.5, 25.5) and (15.5, 95.5), on the turned board at (75.5, 75.5) and (75.5, 5.5)
    ['red', [15.5, 29.9, 15.5, 91.5], [15.5, 94.9]],
    ['black', [75.5, 71.1, 75.5, 9.5], [75.5, 6.1]],
  ] as const)('points from the rim of the piece to its target (%s at the bottom)', (orientation, line, tip) => {
    const arrow = show({ threat, orientation })!;
    const round = (s: string | null) => Math.round(Number(s) * 10) / 10;
    const shaft = arrow.querySelector('line')!;
    expect(['x1', 'y1', 'x2', 'y2'].map((a) => round(shaft.getAttribute(a)))).toEqual(line);
    expect(arrow.querySelector('polygon')!.getAttribute('points')!.split(' ')[0].split(',').map(round)).toEqual(tip);
  });

  it('is decoration: hidden from screen readers, transparent to taps, and absent without a threat', () => {
    const taps: number[] = [];
    const arrow = show({ threat, onSquareClick: (sq) => taps.push(sq) })!;
    expect([arrow.getAttribute('aria-hidden'), arrow.getAttribute('pointer-events')]).toEqual(['true', 'none']);
    fireEvent.click(screen.getByRole('gridcell', { name: /^b0,/ }));
    expect(taps).toEqual([threat.to]);
    cleanup();
    expect(show({})).toBeNull();
    cleanup();
    expect(show({ threat: null })).toBeNull();
  });
});

describe('Board keyboard (roving tabIndex, S2.19 W2)', () => {
  const pos = parseFen(START_FEN);
  const cell = (name: string) => screen.getByRole('gridcell', { name: new RegExp(`^${name},`) });
  const tabStops = (container: HTMLElement) => [...container.querySelectorAll('[role="gridcell"]')].filter((g) => g.getAttribute('tabindex') === '0');

  it('a board without onSquareClick has no tab stop at all', () => {
    const { container } = render(
      <I18nProvider initial="en">
        <Board position={pos} />
      </I18nProvider>,
    );
    expect(container.querySelector('[role="gridcell"][tabindex]')).toBeNull();
  });

  it('an interactive board is one tab stop (the mover’s General first, else the selected point)', () => {
    const { container, rerender } = render(
      <I18nProvider initial="en">
        <Board position={pos} onSquareClick={() => {}} />
      </I18nProvider>,
    );
    expect(tabStops(container)).toHaveLength(1);
    expect(tabStops(container)[0].getAttribute('aria-label')).toMatch(/^e0, Red General/);
    expect(container.querySelectorAll('[role="gridcell"][tabindex="-1"]')).toHaveLength(89);
    rerender(
      <I18nProvider initial="en">
        <Board position={pos} selected={parseSquare('h2')} onSquareClick={() => {}} />
      </I18nProvider>,
    );
    expect(tabStops(container)[0].getAttribute('aria-label')).toMatch(/^h2,/);
  });

  it('arrow keys move the focus point in the screen direction and Enter / Space tap it (Red at the bottom)', () => {
    const taps: string[] = [];
    const { container } = render(
      <I18nProvider initial="en">
        <Board position={pos} onSquareClick={(sq) => taps.push(String(sq))} />
      </I18nProvider>,
    );
    const e0 = cell('e0');
    e0.focus();
    expect(document.activeElement).toBe(e0);
    fireEvent.keyDown(e0, { key: 'ArrowUp' });
    expect(document.activeElement).toBe(cell('e1'));
    fireEvent.keyDown(cell('e1'), { key: 'ArrowRight' });
    expect(document.activeElement).toBe(cell('f1'));
    fireEvent.keyDown(cell('f1'), { key: 'Enter' });
    fireEvent.keyDown(cell('f1'), { key: ' ' });
    expect(taps).toEqual([String(parseSquare('f1')), String(parseSquare('f1'))]);
    // Still a single tab stop, now on the focused point.
    expect(tabStops(container)).toEqual([cell('f1')]);
    // The edge stops the focus.
    fireEvent.keyDown(cell('f1'), { key: 'ArrowDown' });
    fireEvent.keyDown(cell('f0'), { key: 'ArrowDown' });
    expect(document.activeElement).toBe(cell('f0'));
  });

  it('follows the screen for Black at the bottom (turned board)', () => {
    render(
      <I18nProvider initial="en">
        <Board position={{ ...pos, turn: 'black' }} orientation="black" onSquareClick={() => {}} />
      </I18nProvider>,
    );
    const e9 = cell('e9');
    expect(e9.getAttribute('tabindex')).toBe('0');
    e9.focus();
    // Up on the screen = towards Red (rank down); right on the screen = file towards a.
    fireEvent.keyDown(e9, { key: 'ArrowUp' });
    expect(document.activeElement).toBe(cell('e8'));
    fireEvent.keyDown(cell('e8'), { key: 'ArrowRight' });
    expect(document.activeElement).toBe(cell('d8'));
    fireEvent.keyDown(cell('d8'), { key: 'ArrowLeft' });
    fireEvent.keyDown(cell('e8'), { key: 'ArrowDown' });
    expect(document.activeElement).toBe(cell('e9'));
  });

  it('keeps clicks and accessible names unchanged; a click moves the tab stop', () => {
    const taps: number[] = [];
    const { container } = render(
      <I18nProvider initial="en">
        <Board position={pos} onSquareClick={(sq) => taps.push(sq)} />
      </I18nProvider>,
    );
    expect(cell('a0').getAttribute('aria-label')).toBe('a0, Red Chariot');
    fireEvent.click(cell('a0'));
    expect(taps).toEqual([parseSquare('a0')]);
    fireEvent.focus(cell('a0'));
    expect(tabStops(container)).toEqual([cell('a0')]);
    expect(cell('a0').querySelector('.board-focus-ring')).not.toBeNull();
  });
});
