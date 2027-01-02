/** @jest-environment jsdom */
import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { useRouter } from 'next/router';
import Header from '../src/components/Layout/Header';

jest.mock('next/router', () => ({ useRouter: jest.fn() }));

jest.mock('next/link', () => {
  const React = require('react');
  const LinkMock = React.forwardRef(({ href, children, ...props }, ref) =>
    React.createElement('a', { ...props, href, ref }, children)
  );
  LinkMock.displayName = 'LinkMock';
  return { __esModule: true, default: LinkMock };
});

const originalFetch = global.fetch;

beforeEach(() => {
  global.fetch = jest.fn().mockResolvedValue({ json: async () => ({}) });
});

afterAll(() => {
  global.fetch = originalFetch;
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('primary navigation active capsule', () => {
  it('tracks nested routes and slides the frosted capsule to the current page', () => {
    useRouter.mockReturnValue({ pathname: '/services/ftl' });
    const { rerender } = render(<Header />);
    const primaryNav = screen.getByRole('navigation', { name: 'Primary navigation' });

    const servicesLink = within(primaryNav).getByRole('link', { name: 'Services' });
    expect(servicesLink.getAttribute('aria-current')).toBe('page');
    const servicesCapsule = servicesLink.querySelector('[aria-hidden="true"]');
    expect(servicesCapsule).toBeTruthy();
    expect(servicesCapsule.className).toContain('backdrop-blur-md');
    expect(servicesCapsule.className).toContain('bg-white/15');
    expect(
      within(primaryNav)
        .getAllByRole('link')
        .filter((link) => link.getAttribute('aria-current') === 'page')
    ).toHaveLength(1);

    useRouter.mockReturnValue({ pathname: '/contact' });
    rerender(<Header />);

    const contactLink = within(primaryNav).getByRole('link', { name: 'Contact' });
    expect(contactLink.getAttribute('aria-current')).toBe('page');
    expect(contactLink.querySelector('[aria-hidden="true"]')).toBeTruthy();
    expect(servicesLink.getAttribute('aria-current')).toBeNull();
    expect(servicesLink.querySelector('[aria-hidden="true"]')).toBeNull();
  });

  it('shows the active capsule in the keyboard-operable mobile drawer', () => {
    useRouter.mockReturnValue({ pathname: '/Gallery' });
    render(<Header />);

    const primaryNav = screen.getByRole('navigation', { name: 'Primary navigation' });
    const openMenuButton = screen.getByRole('button', { name: 'Open navigation menu' });
    expect(primaryNav.className).toContain('xl:flex');
    expect(openMenuButton.parentElement.className).not.toContain('xl:hidden');
    expect(openMenuButton.textContent).toContain('Menu');
    fireEvent.click(openMenuButton);
    expect(primaryNav.className).toContain('xl:hidden');
    const closeMenuButton = screen.getByRole('button', { name: 'Close navigation menu' });
    expect(closeMenuButton.getAttribute('data-menu-state')).toBe('open');
    expect(closeMenuButton.getAttribute('aria-expanded')).toBe('true');
    expect(closeMenuButton.querySelector('[aria-hidden="true"]').children).toHaveLength(3);

    const mobileMenu = document.getElementById('mobile-menu');
    expect(mobileMenu.className).not.toContain('xl:hidden');
    const galleryLink = within(mobileMenu).getByRole('link', { name: 'Fleet & Gallery' });
    const galleryCapsule = galleryLink.querySelector('span[aria-hidden="true"]');

    expect(galleryLink.getAttribute('aria-current')).toBe('page');
    expect(galleryCapsule).toBeTruthy();
    expect(galleryCapsule.className).toContain('backdrop-blur-md');
  });

  it('keeps the booking call-to-action marked as current on the booking page', () => {
    useRouter.mockReturnValue({ pathname: '/book/' });
    render(<Header />);

    const bookingLink = screen.getByRole('link', { name: 'Book Transport' });
    expect(bookingLink.getAttribute('aria-current')).toBe('page');
    expect(bookingLink.querySelector('[aria-hidden="true"]')).toBeTruthy();
  });

  it('does not expose controls for turning motion off in the header or mobile drawer', () => {
    useRouter.mockReturnValue({ pathname: '/' });
    render(<Header />);

    expect(
      screen.queryByRole('button', { name: /motion effects|animations and effects/i })
    ).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));

    expect(
      screen.queryByRole('button', { name: /motion effects|animations and effects/i })
    ).toBeNull();
  });
});
