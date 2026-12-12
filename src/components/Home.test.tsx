// @vitest-environment jsdom
// MU5 (S3.4.c): the one-time notice for returning learners on Home. Shown only when asked, dismissible, en + vi.
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Unit } from '../content/types';
import { I18nProvider } from '../i18n/I18nProvider';
import { Home, type HomeProps } from './Home';

afterEach(cleanup);

const unit: Unit = {
  id: 'u7',
  track: 'intermediate',
  title: 'u1.title',
  description: 'u1.desc',
  lessons: [{ id: 'u7l1', title: 'u1l1.title', exercises: [{ type: 'learn', pieces: { e0: 'K', d9: 'k' }, text: 'u1l1.e3' }] }],
} as unknown as Unit;

function renderHome(props: Partial<HomeProps> = {}, lang: 'en' | 'vi' = 'en') {
  render(
    <I18nProvider initial={lang}>
      <Home
        units={[unit]}
        states={new Map([['u7l1', 'available']])}
        onStart={vi.fn()}
        onJump={vi.fn()}
        onReset={vi.fn()}
        onGoalChange={vi.fn()}
        stats={{ totalXp: 0, todayXp: 0, dailyGoal: 20, goalMet: false, streak: 0, bestStreak: 0, hearts: 5, maxHearts: 5, nextHeartInMs: null }}
        {...props}
      />
    </I18nProvider>,
  );
}

describe('Home migration notice (MU5)', () => {
  it('is absent by default', () => {
    renderHome();
    expect(screen.queryByTestId('migration-notice')).toBeNull();
  });

  it('shows the text with a dismiss button of at least 44px height that calls back', () => {
    const onDismiss = vi.fn();
    renderHome({ migrationNotice: true, onDismissMigrationNotice: onDismiss });
    const notice = screen.getByTestId('migration-notice');
    expect(notice.textContent).toContain('The Basics course is new. Lessons you finished before still count as completed, but new lessons in between must be done in order, or you can test out of them. Take a unit check to show mastery.');
    const button = screen.getByRole('button', { name: 'Got it' });
    expect(button.className).toContain('min-h-11');
    fireEvent.click(button);
    expect(onDismiss).toHaveBeenCalledOnce();
  });

  it('is available in Vietnamese', () => {
    renderHome({ migrationNotice: true }, 'vi');
    expect(screen.getByTestId('migration-notice').textContent).toMatch(/đã hoàn thành/);
    expect(screen.getByRole('button', { name: 'Đã hiểu' })).toBeTruthy();
  });
});
