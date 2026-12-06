// @vitest-environment jsdom
// S3.3b: when served levels must load (the course preview, published levels), App shows a loading state until the level
// chunks arrive, then Home with the loaded path and pools; a failed load offers a retry. The loader is mocked here;
// src/content/served.test.ts proves the real loader serves exactly the eager content.
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import type { ServedContent } from './content/served';
import type { Unit } from './content/types';
import { createMemoryStore } from './storage';

const loader = vi.hoisted(() => ({ calls: 0, next: [] as { resolve: (c: unknown) => void; reject: (e: unknown) => void }[] }));

vi.mock('./content/served', async (importOriginal) => {
  const m = await importOriginal<typeof import('./content/served')>();
  return {
    ...m,
    servedContentNow: () => null,
    loadServedContent: () => {
      loader.calls++;
      return new Promise((resolve, reject) => loader.next.push({ resolve, reject }));
    },
  };
});

afterEach(() => {
  cleanup();
  loader.calls = 0;
  loader.next.length = 0;
});

const unit: Unit = {
  id: 'u1',
  track: 'basics',
  title: 'u1.title',
  description: 'u1.desc',
  lessons: [{ id: 'u1l1', title: 'u1l1.title', exercises: [{ type: 'learn', pieces: { e0: 'K', d9: 'k' }, text: 'u1l1.e3' }] }],
} as unknown as Unit;
const content: ServedContent = { units: [unit], pools: [] };

describe('App while the served levels load', () => {
  it('shows the loading state, then Home with the loaded path', async () => {
    render(<App store={createMemoryStore()} />);
    expect(screen.getByRole('status').textContent).toBe('Loading the lessons…');
    expect(screen.queryByText('The board and the palace')).toBeNull();
    expect(loader.calls).toBe(1);
    await act(async () => loader.next[0].resolve(content));
    expect(screen.queryByRole('status', { name: /Loading/ })).toBeNull();
    expect(screen.getByText('The board and the palace')).toBeTruthy();
  });

  it('a failed load says so and retries on request', async () => {
    render(<App store={createMemoryStore()} />);
    await act(async () => loader.next[0].reject(new Error('offline')));
    expect(screen.getByRole('status').textContent).toBe('The lessons could not be loaded. Check your connection and try again.');
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(loader.calls).toBe(2);
    expect(screen.getByRole('status').textContent).toBe('Loading the lessons…');
    await act(async () => loader.next[1].resolve(content));
    expect(screen.getByText('The board and the palace')).toBeTruthy();
  });

  it('injected course and pools need no loading (tests, fixtures)', () => {
    render(<App store={createMemoryStore()} course={[unit]} pools={[]} />);
    expect(loader.calls).toBe(0);
    expect(screen.getByText('The board and the palace')).toBeTruthy();
  });
});
