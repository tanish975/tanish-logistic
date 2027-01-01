import React from 'react';
import { renderToString } from 'react-dom/server';
import { PageTransition } from '../src/components/Layout/PageTransition';

jest.mock('next/router', () => ({
  useRouter: () => ({ pathname: '/' }),
}));

describe('PageTransition (SSR)', () => {
  it('renders page content on the initial server response without a hidden entrance state', () => {
    const html = renderToString(
      <PageTransition>
        <main>Home hero content</main>
      </PageTransition>
    );

    expect(html).toContain('Home hero content');
    expect(html).not.toContain('Loading page');
    expect(html).not.toMatch(/opacity:\s*0(?:;|")/);
  });

  it('uses the existing logo loader as the route cover while preserving page markup', () => {
    const html = renderToString(
      <PageTransition isLoading>
        <main>Home hero content</main>
      </PageTransition>
    );

    expect(html).toContain('Home hero content');
    expect(html).toContain('role="status"');
    expect(html).toContain('aria-label="Loading page"');
    expect(html).toContain('src="/logo-animated.svg"');
  });
});
