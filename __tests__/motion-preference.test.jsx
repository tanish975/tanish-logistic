/** @jest-environment jsdom */
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import {
  MotionPreferenceProvider,
  useMotionPreference,
} from '../src/lib/MotionPreferenceContext';

const STORAGE_KEY = 'tanish-logistic-motion-preference';
const matchMediaDescriptor = Object.getOwnPropertyDescriptor(window, 'matchMedia');

function MotionPreferenceProbe() {
  const { motionEnabled, preference, setMotionEnabled, resetMotionPreference } =
    useMotionPreference();

  return (
    <div>
      <p data-testid="motion-state">{motionEnabled ? 'on' : 'off'}</p>
      <p data-testid="motion-source">{preference}</p>
      <button type="button" onClick={() => setMotionEnabled(!motionEnabled)}>
        Toggle motion
      </button>
      <button type="button" onClick={resetMotionPreference}>
        Use system preference
      </button>
    </div>
  );
}

function renderWithMotionPreference() {
  return render(
    <MotionPreferenceProvider>
      <MotionPreferenceProbe />
    </MotionPreferenceProvider>
  );
}

beforeEach(() => {
  window.localStorage.clear();
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: jest.fn().mockImplementation((media) => ({
      matches: media.includes('prefers-reduced-motion'),
      media,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    })),
  });
});

afterAll(() => {
  if (matchMediaDescriptor) {
    Object.defineProperty(window, 'matchMedia', matchMediaDescriptor);
  } else {
    delete window.matchMedia;
  }
  delete document.documentElement.dataset.motion;
});

describe('site motion preference', () => {
  it('honors reduced motion by default and lets the visitor explicitly enable effects', async () => {
    renderWithMotionPreference();

    await waitFor(() =>
      expect(screen.getByTestId('motion-state').textContent).toBe('off')
    );
    expect(document.documentElement.dataset.motion).toBe('off');

    fireEvent.click(screen.getByRole('button', { name: 'Toggle motion' }));

    expect(screen.getByTestId('motion-state').textContent).toBe('on');
    expect(screen.getByTestId('motion-source').textContent).toBe('on');
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('on');
    expect(document.documentElement.dataset.motion).toBe('on');
  });

  it('restores an explicit motion-on choice even when the device prefers reduced motion', async () => {
    window.localStorage.setItem(STORAGE_KEY, 'on');
    renderWithMotionPreference();

    await waitFor(() =>
      expect(screen.getByTestId('motion-state').textContent).toBe('on')
    );
    expect(document.documentElement.dataset.motion).toBe('on');
  });

  it('returns to the system preference when the visitor resets the motion setting', async () => {
    window.localStorage.setItem(STORAGE_KEY, 'on');
    renderWithMotionPreference();

    await screen.findByText('on', { selector: '[data-testid="motion-state"]' });
    fireEvent.click(
      screen.getByRole('button', { name: 'Use system preference' })
    );

    await waitFor(() =>
      expect(screen.getByTestId('motion-state').textContent).toBe('off')
    );
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
    expect(document.documentElement.dataset.motion).toBe('off');
  });
});
