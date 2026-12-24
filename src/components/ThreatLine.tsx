import { parseSquare, type Move, type Position } from '../engine';
import type { ExerciseMeta } from '../content/types';
import { useI18n } from '../i18n/I18nProvider';
import { formatMove } from '../notation/format';

/** The opponent's threat of a guided item (`threat`), for the board's arrow; null without one. */
export const threatMove = (exercise: ExerciseMeta): Move | null =>
  exercise.threat ? { from: parseSquare(exercise.threat.from), to: parseSquare(exercise.threat.to) } : null;

/**
 * Names the threat the arrow shows, for everybody and for screen readers. `start` is the position before the learner's move. Once a move is on the
 * board (`played`) the threat no longer describes it: the line goes with the arrow, but keeps its height, so the board does not jump.
 */
export function ThreatLine({ threat, start, played }: { threat: Move | null; start: Position; played: boolean }) {
  const { t, lang } = useI18n();
  if (!threat) return null;
  const waiting: Position = { ...start, turn: start.turn === 'red' ? 'black' : 'red' };
  return (
    <p className={`mb-2 text-sm font-semibold text-orange-800 ${played ? 'invisible' : ''}`} aria-hidden={played || undefined} data-testid="threat-line">
      {t('lesson.threat', { move: formatMove(threat, waiting, 'traditional', lang) })}
    </p>
  );
}
