import type { ExerciseMeta } from '../content/types';
import { opposite, squareName, type Position, type Square } from '../engine';
import { useI18n } from '../i18n/I18nProvider';
import { flightPoints } from '../lessons/flight';

/** The points a guided item marks on the position it shows (`flightPoints`): where the opponent's General could go; null for other items. */
export const flightMarks = (exercise: ExerciseMeta, shown: Position): Square[] | null =>
  exercise.flightPoints ? flightPoints(shown, opposite(exercise.side ?? 'red')) : null;

/** Says what the marked points are and how many are left. The names are for screen readers: the board marks are drawn only. */
export function FlightLine({ points }: { points: Square[] | null }) {
  const { t } = useI18n();
  if (!points) return null;
  return (
    <p className="mb-2 text-sm font-semibold text-amber-800" data-testid="flight-line">
      {points.length === 0 ? (
        t('lesson.flightPoints.none')
      ) : (
        <>
          {t('lesson.flightPoints', { n: points.length })}
          <span className="sr-only"> ({points.map(squareName).join(', ')})</span>
        </>
      )}
    </p>
  );
}
