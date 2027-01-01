import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import BrandLogo from '../src/components/Layout/BrandLogo';
import { MotionPreferenceContext } from '../src/lib/MotionPreferenceContext';

describe('BrandLogo', () => {
  it('uses the animated brand mark while motion is enabled', () => {
    const html = renderToStaticMarkup(
      <BrandLogo src="/logo-animated.svg" alt="Tanish Logistic Logo" className="h-12 w-12" />
    );

    expect(html).toContain('<img src="/logo-animated.svg" alt="Tanish Logistic Logo"');
    expect(html).not.toContain('<picture>');
  });

  it('uses the static twin when motion is disabled', () => {
    const html = renderToStaticMarkup(
      <MotionPreferenceContext.Provider value={{ motionEnabled: false }}>
        <BrandLogo src="/logo-animated.svg" alt="Tanish Logistic Logo" />
      </MotionPreferenceContext.Provider>
    );

    expect(html).toContain('<img src="/logo.svg" alt="Tanish Logistic Logo"');
  });

  it('leaves a user-configured logo URL unchanged', () => {
    const html = renderToStaticMarkup(
      <MotionPreferenceContext.Provider value={{ motionEnabled: false }}>
        <BrandLogo src="/uploads/customer-logo.svg" alt="Customer logo" />
      </MotionPreferenceContext.Provider>
    );

    expect(html).toContain('<img src="/uploads/customer-logo.svg" alt="Customer logo"');
    expect(html).not.toContain('prefers-reduced-motion');
  });
});
