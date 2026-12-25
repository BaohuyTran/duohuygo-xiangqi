// The flight points of a General: the points it could legally step to if its side were to move (02 i10). Pure; the engine decides.
import { legalMoves, type Color, type Position, type Square } from '../engine';

export function flightPoints(pos: Position, color: Color): Square[] {
  return legalMoves({ ...pos, turn: color })
    .filter((m) => pos.board[m.from]!.type === 'general')
    .map((m) => m.to)
    .sort((a, b) => a - b);
}
