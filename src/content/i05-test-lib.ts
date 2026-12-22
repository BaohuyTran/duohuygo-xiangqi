// TEST-ONLY helpers shared by pilot-i05.test.ts and pilot-i05-defence.test.ts (unit i05, S3.6.a).
import { poolFiles } from './pools';
import { allUnits } from './index';
import type { AssessmentItem, Exercise, Unit } from './types';

export { texts, languages, keyOf, mv, after, gain4, gainAt, guardOk, bestReplyKeys, notation } from './i04-test-lib';

export const i05 = allUnits.find((u) => u.id === 'i05') as Unit;
export const lessonItems = i05.lessons.flatMap((l) => l.exercises);
export const practice = lessonItems.filter((e) => e.type !== 'learn');
export const pool = poolFiles['i05-check'].items as AssessmentItem[];
export const own: Exercise[] = [...lessonItems, ...pool];
export const byId = (id: string) => own.find((e) => e.id === id) as Exercise;
/** The lesson an item tests: its own lesson, or a pool item's `objective`. */
export const lessonOf = (e: Exercise) => (e as AssessmentItem).objective ?? e.id!.slice(0, 5);
