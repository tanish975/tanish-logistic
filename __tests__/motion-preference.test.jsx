/** @jest-environment jsdom */
import React from 'react';
import { render, screen } from '@testing-library/react';
import {
  MotionPreferenceProvider,
  useMotionPreference,
} from '../src/lib/MotionPreferenceContext';

const LEGACY_STORAGE_KEY = 'tanish-logistic-motion-preference';
const matchMediaDescriptor = Object.getOwnPropertyDescriptor(window, 'matchMedia');

function MotionStateProbe() {
  const { motionEnabled } = useMotionPreference();
  return <p data-testid="motion-state">{motionEnabled ? 'on' : 'off'}</p>;
}

describe('always-on site motion', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.localStorage.setItem(LEGACY_STORAGE_KEY, 'off');
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: jest.fn().mockReturnValue({ matches: true }),
    });
  });

  afterAll(() => {
    if (matchMediaDescriptor) {
      Object.defineProperty(window, 'matchMedia', matchMediaDescriptor);
    } else {
      delete window.matchMedia;
    }
  });

  it('keeps motion enabled despite a saved opt-out or system reduced-motion preference', () => {
    render(
      <MotionPreferenceProvider>
        <MotionStateProbe />
      </MotionPreferenceProvider>
    );

    expect(screen.getByTestId('motion-state').textContent).toBe('on');
    expect(window.matchMedia).not.toHaveBeenCalled();
  });
});
