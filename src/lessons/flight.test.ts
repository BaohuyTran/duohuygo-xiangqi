import { describe, expect, it } from 'vitest';
import { makeMove, parseSquare, positionFromPieces, squareName, type Position } from '../engine';
import { flightPoints } from './flight';

const points = (p: Position, color: 'red' | 'black') => flightPoints(p, color).map(squareName).sort();
const move = (p: Position, k: string) => makeMove(p, { from: parseSquare(k.slice(0, 2)), to: parseSquare(k.slice(3)) });

describe('flight points of a General', () => {
  // Red General f1 and Soldier c7 against the General d8: d7 is taken by the Soldier, d9 and e8 are free.
  const start = positionFromPieces({ f1: 'K', c7: 'P', d8: 'k' }, 'red');

  it('are its legal steps, whoever is to move', () => {
    expect(points(start, 'black')).toEqual(['d9', 'e8']);
    expect(points({ ...start, turn: 'black' }, 'black')).toEqual(['d9', 'e8']);
    // f2 and f0; e1 faces nobody because the enemy General stands on the d-file.
    expect(points(start, 'red')).toEqual(['e1', 'f0', 'f2']);
  });

  it('fall when a General takes the open file, and grow after a check that the General answers by taking', () => {
    expect(points(move(start, 'f1-e1'), 'black')).toEqual(['d9']);
    expect(points(move(start, 'c7-d7'), 'black')).toEqual(['d7', 'd9', 'e8']);
  });

  it('are none in a finished game', () => {
    const over = move(move(move(start, 'f1-e1'), 'd8-d9'), 'c7-c8');
    expect(points(over, 'black')).toEqual([]);
  });
});
