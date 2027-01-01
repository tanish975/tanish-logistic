import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import BrandLogo from '../src/components/Layout/BrandLogo';

describe('BrandLogo', () => {
  it('renders the configured animated brand mark without a static fallback', () => {
    const html = renderToStaticMarkup(
      <BrandLogo src="/logo-animated.svg" alt="Tanish Logistic Logo" className="h-12 w-12" />
    );

    expect(html).toContain('<img src="/logo-animated.svg" alt="Tanish Logistic Logo"');
    expect(html).not.toContain('<picture>');
  });

  it('leaves a user-configured logo URL unchanged', () => {
    const html = renderToStaticMarkup(
      <BrandLogo src="/uploads/customer-logo.svg" alt="Customer logo" />
    );

    expect(html).toContain('<img src="/uploads/customer-logo.svg" alt="Customer logo"');
    expect(html).not.toContain('prefers-reduced-motion');
  });
});
