// TEST-ONLY. Frozen copies of the legacy Basic units u1–u4, retired in REL-1 (S3.4.c; their files `01`–`04` left
// src/content/lessons). Kept so that the reuse tests (T2: the new units keep the legacy positions, 05 §4) and the
// legacy-player fixtures still have real legacy lessons to point at. Never imported by app code or scripts, never
// loaded by the content globs, never served or validated as course content.
import { allUnits } from './index';
import { isNewCourseUnitId } from './release';
import type { Lesson, Unit } from './types';

const files = import.meta.glob<Unit>('./retired-legacy/*.json', { eager: true, import: 'default' });

/** The retired legacy units u1–u4, in order. */
export const retiredLegacyUnits: Unit[] = Object.keys(files)
  .sort()
  .map((path) => files[path]);

/** A retired legacy lesson (`u1l2`), or undefined. */
export const findRetiredLesson = (id: string): Lesson | undefined => retiredLegacyUnits.flatMap((u) => u.lessons).find((l) => l.id === id);

/**
 * The legacy course as it was before REL-1: u1–u4 (frozen copies) and the 27 live legacy lessons, in course order.
 * App tests of the generic mechanics (progress, jump tests, XP, hearts, language) inject this as `course`.
 */
export const preRel1Units: Unit[] = [...retiredLegacyUnits, ...allUnits.filter((u) => !isNewCourseUnitId(u.id))];
